import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { z } from 'zod';
import type {
  ActionLogEvent,
  GameConfig,
  GamePhase,
  GameSnapshot,
  Gift,
  Locale,
  Player,
} from '../types/game';

const MAX_HISTORY_SNAPSHOTS = 50;

const playerNameSchema = z.string().trim().min(1);
const startGameSchema = z.object({
  players: z
    .array(z.object({ id: z.string().min(1), name: playerNameSchema }))
    .min(2),
  config: z.object({
    maxSteals: z.number().int().min(1).max(10),
    allowFinalTurn: z.boolean(),
  }),
});
const giftNameSchema = z.string().trim().min(1);

function generateId(): string {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

function createSnapshot(state: {
  players: Player[];
  gifts: Gift[];
  currentTurnOrder: number;
  activePlayerId: string | null;
  phase: GamePhase;
  lastAction: ActionLogEvent | null;
}): GameSnapshot {
  return {
    players: state.players.map((p) => ({ ...p })),
    gifts: state.gifts.map((g) => ({ ...g })),
    currentTurnOrder: state.currentTurnOrder,
    activePlayerId: state.activePlayerId,
    phase: state.phase,
    lastAction: state.lastAction ? { ...state.lastAction } : null,
  };
}

function pushSnapshot(
  stack: GameSnapshot[],
  snapshot: GameSnapshot,
): GameSnapshot[] {
  const next = [...stack, snapshot];
  if (next.length > MAX_HISTORY_SNAPSHOTS) {
    return next.slice(next.length - MAX_HISTORY_SNAPSHOTS);
  }
  return next;
}

export interface ActionResult {
  ok: boolean;
  reason?: string;
  becameLocked?: boolean;
}

export interface GameState {
  locale: Locale;
  phase: GamePhase;
  players: Player[];
  gifts: Gift[];
  config: GameConfig;
  currentTurnOrder: number;
  activePlayerId: string | null;
  lastAction: ActionLogEvent | null;
  historyStack: GameSnapshot[];

  // Locale
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;

  // Setup
  addPlayer: (name: string) => boolean;
  addPlayersBulk: (rawText: string) => number;
  removePlayer: (playerId: string) => void;
  clearPlayers: () => void;
  shufflePlayers: () => void;
  reorderPlayers: (fromIndex: number, toIndex: number) => void;
  updateConfig: (partial: Partial<GameConfig>) => void;
  startGame: () => ActionResult;

  // Playing
  openNewGift: (giftName: string) => ActionResult;
  stealGift: (giftId: string) => ActionResult;

  // Final Turn
  keepCurrentGift: () => ActionResult;
  finalSwapGift: (targetGiftId: string) => ActionResult;

  // Controls
  undo: () => void;
  resetGame: () => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      locale: 'th',
      phase: 'SETUP',
      players: [],
      gifts: [],
      config: {
        maxSteals: 3,
        allowFinalTurn: true,
      },
      currentTurnOrder: 0,
      activePlayerId: null,
      lastAction: null,
      historyStack: [],

      setLocale: (locale) => set({ locale }),

      toggleLocale: () =>
        set((state) => ({
          locale: state.locale === 'th' ? 'en' : 'th',
        })),

      addPlayer: (name) => {
        const parsed = playerNameSchema.safeParse(name);
        if (!parsed.success) return false;
        set((state) => {
          const nextOrder = state.players.length + 1;
          return {
            players: [
              ...state.players,
              {
                id: generateId(),
                name: parsed.data,
                turnOrder: nextOrder,
                currentGiftId: null,
              },
            ],
          };
        });
        return true;
      },

      addPlayersBulk: (rawText) => {
        const names = rawText
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter((line) => line.length > 0);
        if (names.length === 0) return 0;

        set((state) => {
          const startOrder = state.players.length + 1;
          const newPlayers: Player[] = names.map((name, idx) => ({
            id: generateId(),
            name,
            turnOrder: startOrder + idx,
            currentGiftId: null,
          }));
          return {
            players: [...state.players, ...newPlayers],
          };
        });
        return names.length;
      },

      removePlayer: (playerId) =>
        set((state) => ({
          players: state.players
            .filter((p) => p.id !== playerId)
            .map((p, idx) => ({ ...p, turnOrder: idx + 1 })),
        })),

      clearPlayers: () => set({ players: [] }),

      shufflePlayers: () =>
        set((state) => {
          const copy = [...state.players];
          for (let i = copy.length - 1; i > 0; i -= 1) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
          }
          return {
            players: copy.map((p, idx) => ({ ...p, turnOrder: idx + 1 })),
          };
        }),

      reorderPlayers: (fromIndex, toIndex) =>
        set((state) => {
          if (
            fromIndex === toIndex ||
            fromIndex < 0 ||
            toIndex < 0 ||
            fromIndex >= state.players.length ||
            toIndex >= state.players.length
          ) {
            return state;
          }
          const copy = [...state.players];
          const [moved] = copy.splice(fromIndex, 1);
          copy.splice(toIndex, 0, moved);
          return {
            players: copy.map((p, idx) => ({ ...p, turnOrder: idx + 1 })),
          };
        }),

      updateConfig: (partial) =>
        set((state) => {
          const nextMaxSteals =
            partial.maxSteals !== undefined
              ? Math.min(10, Math.max(1, Math.floor(partial.maxSteals)))
              : state.config.maxSteals;
          return {
            config: {
              ...state.config,
              ...partial,
              maxSteals: nextMaxSteals,
            },
          };
        }),

      startGame: () => {
        const state = get();
        const validation = startGameSchema.safeParse({
          players: state.players,
          config: state.config,
        });

        if (!validation.success) {
          return { ok: false, reason: 'MIN_PLAYERS' };
        }

        const orderedPlayers = state.players.map((p, idx) => ({
          ...p,
          turnOrder: idx + 1,
          currentGiftId: null,
        }));

        const firstPlayer = orderedPlayers.find((p) => p.turnOrder === 1)!;

        set({
          players: orderedPlayers,
          gifts: [],
          phase: 'PLAYING',
          currentTurnOrder: 1,
          activePlayerId: firstPlayer.id,
          lastAction: { type: 'GAME_START' },
          historyStack: [],
        });

        return { ok: true };
      },

      openNewGift: (giftName) => {
        const state = get();
        if (state.phase !== 'PLAYING' || !state.activePlayerId) {
          return { ok: false, reason: 'INVALID_PHASE' };
        }

        const parsedName = giftNameSchema.safeParse(giftName);
        if (!parsedName.success) {
          return { ok: false, reason: 'EMPTY_GIFT_NAME' };
        }

        const activePlayer = state.players.find(
          (p) => p.id === state.activePlayerId,
        );
        if (!activePlayer) {
          return { ok: false, reason: 'NO_ACTIVE_PLAYER' };
        }

        const snapshot = createSnapshot(state);
        const newGift: Gift = {
          id: generateId(),
          name: parsedName.data,
          stealCount: 0,
          isLocked: false,
          currentOwnerId: activePlayer.id,
          lastStolenFromId: null,
          openedByPlayerId: activePlayer.id,
        };

        // Clear lastStolenFromId on ALL gifts because opening a new gift ends any steal chain
        const updatedGifts: Gift[] = [
          ...state.gifts.map((g) => ({ ...g, lastStolenFromId: null })),
          newGift,
        ];

        const updatedPlayers: Player[] = state.players.map((p) =>
          p.id === activePlayer.id ? { ...p, currentGiftId: newGift.id } : p,
        );

        const allGiftsOpened = updatedGifts.length === updatedPlayers.length;

        let nextPhase: GamePhase = 'PLAYING';
        let nextTurnOrder = state.currentTurnOrder;
        let nextActivePlayerId: string | null = null;

        if (allGiftsOpened) {
          if (state.config.allowFinalTurn) {
            nextPhase = 'FINAL_TURN';
            const playerOne = updatedPlayers.find((p) => p.turnOrder === 1);
            nextActivePlayerId = playerOne?.id ?? null;
          } else {
            nextPhase = 'FINISHED';
            nextActivePlayerId = null;
          }
        } else {
          nextTurnOrder = state.currentTurnOrder + 1;
          const nextPlayer = updatedPlayers.find(
            (p) => p.turnOrder === nextTurnOrder,
          );
          nextActivePlayerId = nextPlayer?.id ?? null;
        }

        set({
          players: updatedPlayers,
          gifts: updatedGifts,
          phase: nextPhase,
          currentTurnOrder: nextTurnOrder,
          activePlayerId: nextActivePlayerId,
          lastAction: {
            type: 'OPEN',
            actorName: activePlayer.name,
            giftName: newGift.name,
          },
          historyStack: pushSnapshot(state.historyStack, snapshot),
        });

        return { ok: true };
      },

      stealGift: (giftId) => {
        const state = get();
        if (state.phase !== 'PLAYING' || !state.activePlayerId) {
          return { ok: false, reason: 'INVALID_PHASE' };
        }

        const activePlayer = state.players.find(
          (p) => p.id === state.activePlayerId,
        );
        const targetGift = state.gifts.find((g) => g.id === giftId);

        if (!activePlayer || !targetGift) {
          return { ok: false, reason: 'NOT_FOUND' };
        }

        // Strict validation rules
        if (targetGift.isLocked) {
          return { ok: false, reason: 'LOCKED' };
        }
        if (targetGift.lastStolenFromId === activePlayer.id) {
          return { ok: false, reason: 'NO_STEAL_BACK' };
        }
        if (targetGift.currentOwnerId === activePlayer.id) {
          return { ok: false, reason: 'OWN_GIFT' };
        }

        const victimId = targetGift.currentOwnerId;
        const victim = state.players.find((p) => p.id === victimId);
        if (!victim) {
          return { ok: false, reason: 'VICTIM_NOT_FOUND' };
        }

        const snapshot = createSnapshot(state);
        const nextStealCount = targetGift.stealCount + 1;
        const becameLocked = nextStealCount >= state.config.maxSteals;

        const updatedGifts: Gift[] = state.gifts.map((g) =>
          g.id === targetGift.id
            ? {
                ...g,
                currentOwnerId: activePlayer.id,
                stealCount: nextStealCount,
                isLocked: becameLocked,
                lastStolenFromId: victimId,
              }
            : g,
        );

        const updatedPlayers: Player[] = state.players.map((p) => {
          if (p.id === activePlayer.id) {
            return { ...p, currentGiftId: targetGift.id };
          }
          if (p.id === victimId) {
            return { ...p, currentGiftId: null };
          }
          return p;
        });

        set({
          players: updatedPlayers,
          gifts: updatedGifts,
          // Immediate turn switch to victim WITHOUT incrementing currentTurnOrder
          activePlayerId: victimId,
          lastAction: {
            type: 'STEAL',
            actorName: activePlayer.name,
            victimName: victim.name,
            giftName: targetGift.name,
          },
          historyStack: pushSnapshot(state.historyStack, snapshot),
        });

        return { ok: true, becameLocked };
      },

      keepCurrentGift: () => {
        const state = get();
        if (state.phase !== 'FINAL_TURN' || !state.activePlayerId) {
          return { ok: false, reason: 'INVALID_PHASE' };
        }

        const playerOne = state.players.find(
          (p) => p.id === state.activePlayerId,
        );
        if (!playerOne) {
          return { ok: false, reason: 'NO_ACTIVE_PLAYER' };
        }

        const snapshot = createSnapshot(state);

        set({
          phase: 'FINISHED',
          activePlayerId: null,
          lastAction: {
            type: 'KEEP',
            actorName: playerOne.name,
          },
          historyStack: pushSnapshot(state.historyStack, snapshot),
        });

        return { ok: true };
      },

      finalSwapGift: (targetGiftId) => {
        const state = get();
        if (state.phase !== 'FINAL_TURN' || !state.activePlayerId) {
          return { ok: false, reason: 'INVALID_PHASE' };
        }

        const playerOne = state.players.find(
          (p) => p.id === state.activePlayerId,
        );
        const targetGift = state.gifts.find((g) => g.id === targetGiftId);
        if (!playerOne || !targetGift) {
          return { ok: false, reason: 'NOT_FOUND' };
        }

        if (targetGift.isLocked) {
          return { ok: false, reason: 'LOCKED' };
        }
        if (targetGift.currentOwnerId === playerOne.id) {
          return { ok: false, reason: 'OWN_GIFT' };
        }

        const victimId = targetGift.currentOwnerId;
        const victim = state.players.find((p) => p.id === victimId);
        if (!victim) {
          return { ok: false, reason: 'VICTIM_NOT_FOUND' };
        }

        const playerOneGiftId = playerOne.currentGiftId;
        const snapshot = createSnapshot(state);

        const nextStealCount = targetGift.stealCount + 1;
        const becameLocked = nextStealCount >= state.config.maxSteals;

        const updatedGifts: Gift[] = state.gifts.map((g) => {
          if (g.id === targetGift.id) {
            return {
              ...g,
              currentOwnerId: playerOne.id,
              stealCount: nextStealCount,
              isLocked: becameLocked,
              lastStolenFromId: victimId,
            };
          }
          if (playerOneGiftId && g.id === playerOneGiftId) {
            return {
              ...g,
              currentOwnerId: victimId,
            };
          }
          return g;
        });

        const updatedPlayers: Player[] = state.players.map((p) => {
          if (p.id === playerOne.id) {
            return { ...p, currentGiftId: targetGift.id };
          }
          if (p.id === victimId) {
            return { ...p, currentGiftId: playerOneGiftId };
          }
          return p;
        });

        set({
          players: updatedPlayers,
          gifts: updatedGifts,
          phase: 'FINISHED',
          activePlayerId: null,
          lastAction: {
            type: 'FINAL_SWAP',
            actorName: playerOne.name,
            victimName: victim.name,
            giftName: targetGift.name,
          },
          historyStack: pushSnapshot(state.historyStack, snapshot),
        });

        return { ok: true, becameLocked };
      },

      undo: () => {
        const state = get();
        if (state.historyStack.length === 0) return;

        const lastSnapshot = state.historyStack[state.historyStack.length - 1];
        set({
          players: lastSnapshot.players,
          gifts: lastSnapshot.gifts,
          currentTurnOrder: lastSnapshot.currentTurnOrder,
          activePlayerId: lastSnapshot.activePlayerId,
          phase: lastSnapshot.phase,
          lastAction: lastSnapshot.lastAction,
          historyStack: state.historyStack.slice(0, -1),
        });
      },

      resetGame: () =>
        set((state) => ({
          locale: state.locale,
          phase: 'SETUP',
          players: [],
          gifts: [],
          currentTurnOrder: 0,
          activePlayerId: null,
          lastAction: null,
          historyStack: [],
        })),
    }),
    {
      name: 'white-elephant-game-storage',
      storage: createJSONStorage(() => globalThis.localStorage),
      partialize: (state) => ({
        locale: state.locale,
        phase: state.phase,
        players: state.players,
        gifts: state.gifts,
        config: state.config,
        currentTurnOrder: state.currentTurnOrder,
        activePlayerId: state.activePlayerId,
        lastAction: state.lastAction,
        historyStack: state.historyStack,
      }),
    },
  ),
);
