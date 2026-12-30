import { beforeEach, describe, expect, it, vi } from 'vitest';

const storageMap = vi.hoisted(() => {
  const map = new Map<string, string>();
  const mockLocalStorage: Storage = {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(key, value);
    },
  };

  Object.defineProperty(globalThis, 'localStorage', {
    value: mockLocalStorage,
    configurable: true,
    writable: true,
  });

  return map;
});

import { useGameStore } from './useGameStore';

function setupFourPlayerGame(config?: {
  maxSteals?: number;
  allowFinalTurn?: boolean;
}) {
  const store = useGameStore.getState();
  store.resetGame();
  store.setLocale('th');
  store.updateConfig({
    maxSteals: config?.maxSteals ?? 3,
    allowFinalTurn: config?.allowFinalTurn ?? true,
  });
  store.addPlayersBulk('Alice\nBob\nCharlie\nDiana');
  const startRes = useGameStore.getState().startGame();
  expect(startRes.ok).toBe(true);
  return useGameStore.getState().players;
}

describe('useGameStore - White Elephant Game Rules', () => {
  beforeEach(() => {
    storageMap.clear();
    useGameStore.getState().resetGame();
    useGameStore.getState().setLocale('th');
    useGameStore
      .getState()
      .updateConfig({ maxSteals: 3, allowFinalTurn: true });
  });

  it('defaults locale to "th" and persists locale changes to localStorage', async () => {
    expect(useGameStore.getState().locale).toBe('th');

    useGameStore.getState().toggleLocale();
    expect(useGameStore.getState().locale).toBe('en');

    // Verify Zustand persist wrote the updated locale to localStorage
    const persistedRaw = localStorage.getItem('white-elephant-game-storage');
    expect(persistedRaw).not.toBeNull();
    const parsed = JSON.parse(persistedRaw!);
    expect(parsed.state.locale).toBe('en');

    // Simulate a fresh page reload where initial state is 'th' and storage holds 'en'
    useGameStore.setState({ locale: 'th' });
    localStorage.setItem('white-elephant-game-storage', persistedRaw!);
    await useGameStore.persist.rehydrate();
    expect(useGameStore.getState().locale).toBe('en');
  });

  it('validates at least 2 players before starting a game', () => {
    const store = useGameStore.getState();
    expect(store.startGame().ok).toBe(false);

    store.addPlayer('Alice');
    expect(useGameStore.getState().startGame().ok).toBe(false);

    store.addPlayer('Bob');
    const res = useGameStore.getState().startGame();
    expect(res.ok).toBe(true);
    expect(useGameStore.getState().phase).toBe('PLAYING');
    expect(useGameStore.getState().currentTurnOrder).toBe(1);
    expect(useGameStore.getState().lastAction).toEqual({ type: 'GAME_START' });
  });

  it('enforces the 3-steal lock rule and blocks stealing locked gifts', () => {
    const players = setupFourPlayerGame({ maxSteals: 3 });
    const [p1, p2, p3, p4] = players;

    // Turn 1: Alice opens Gift 1
    useGameStore.getState().openNewGift('Coffee Maker');
    const giftId = useGameStore.getState().gifts[0].id;
    expect(useGameStore.getState().activePlayerId).toBe(p2.id);

    // Turn 2: Bob steals Gift 1 (steal #1) -> Alice's immediate turn
    const steal1 = useGameStore.getState().stealGift(giftId);
    expect(steal1.ok).toBe(true);
    expect(steal1.becameLocked).toBe(false);
    expect(useGameStore.getState().gifts[0].stealCount).toBe(1);
    expect(useGameStore.getState().gifts[0].isLocked).toBe(false);

    // Alice opens Gift 2 -> advances to Turn 3 (Charlie)
    useGameStore.getState().openNewGift('Board Game');
    expect(useGameStore.getState().activePlayerId).toBe(p3.id);

    // Turn 3: Charlie steals Gift 1 from Bob (steal #2) -> Bob's immediate turn
    const steal2 = useGameStore.getState().stealGift(giftId);
    expect(steal2.ok).toBe(true);
    expect(steal2.becameLocked).toBe(false);
    expect(useGameStore.getState().gifts[0].stealCount).toBe(2);
    expect(useGameStore.getState().gifts[0].isLocked).toBe(false);

    // Bob opens Gift 3 -> advances to Turn 4 (Diana)
    useGameStore.getState().openNewGift('Headphones');
    expect(useGameStore.getState().activePlayerId).toBe(p4.id);

    // Turn 4: Diana steals Gift 1 from Charlie (steal #3 -> LOCKED!)
    const steal3 = useGameStore.getState().stealGift(giftId);
    expect(steal3.ok).toBe(true);
    expect(steal3.becameLocked).toBe(true);

    const lockedGift = useGameStore
      .getState()
      .gifts.find((g) => g.id === giftId)!;
    expect(lockedGift.stealCount).toBe(3);
    expect(lockedGift.isLocked).toBe(true);
    expect(lockedGift.currentOwnerId).toBe(p4.id);

    // Charlie's immediate turn: trying to steal the locked gift must fail
    expect(useGameStore.getState().activePlayerId).toBe(p3.id);
    const blockedSteal = useGameStore.getState().stealGift(giftId);
    expect(blockedSteal.ok).toBe(false);
    expect(blockedSteal.reason).toBe('LOCKED');
    expect(
      useGameStore.getState().gifts.find((g) => g.id === giftId)!.stealCount,
    ).toBe(3);
    expect(p1.id).toBeDefined();
  });

  it('enforces the No Steal-Backs rule and clears it after a new gift is opened', () => {
    const players = setupFourPlayerGame();
    const [p1, p2] = players;

    // Turn 1: Alice opens Mug
    useGameStore.getState().openNewGift('Mug');
    const mugId = useGameStore.getState().gifts[0].id;

    // Turn 2: Bob steals Mug from Alice
    expect(useGameStore.getState().activePlayerId).toBe(p2.id);
    const stealRes = useGameStore.getState().stealGift(mugId);
    expect(stealRes.ok).toBe(true);
    expect(useGameStore.getState().activePlayerId).toBe(p1.id);
    expect(useGameStore.getState().gifts[0].lastStolenFromId).toBe(p1.id);

    // Alice tries to immediately steal Mug back -> MUST BE BLOCKED
    const stealBack = useGameStore.getState().stealGift(mugId);
    expect(stealBack.ok).toBe(false);
    expect(stealBack.reason).toBe('NO_STEAL_BACK');

    // Alice opens a new gift instead -> clears lastStolenFromId on ALL gifts
    useGameStore.getState().openNewGift('Candle');
    expect(
      useGameStore.getState().gifts.every((g) => g.lastStolenFromId === null),
    ).toBe(true);
  });

  it('handles a 3-step steal chain without incrementing currentTurnOrder until a new gift is opened', () => {
    const players = setupFourPlayerGame({ allowFinalTurn: true });
    const [p1, p2, p3, p4] = players;

    // Turns 1, 2, 3: Alice, Bob, Charlie open gifts
    useGameStore.getState().openNewGift('Gift A');
    useGameStore.getState().openNewGift('Gift B');
    useGameStore.getState().openNewGift('Gift C');

    const [giftA, giftB, giftC] = useGameStore.getState().gifts;
    expect(useGameStore.getState().currentTurnOrder).toBe(4);
    expect(useGameStore.getState().activePlayerId).toBe(p4.id);

    // Chain step 1: Diana steals Gift C from Charlie
    expect(useGameStore.getState().stealGift(giftC.id).ok).toBe(true);
    expect(useGameStore.getState().currentTurnOrder).toBe(4);
    expect(useGameStore.getState().activePlayerId).toBe(p3.id);

    // Chain step 2: Charlie steals Gift B from Bob
    expect(useGameStore.getState().stealGift(giftB.id).ok).toBe(true);
    expect(useGameStore.getState().currentTurnOrder).toBe(4);
    expect(useGameStore.getState().activePlayerId).toBe(p2.id);

    // Chain step 3: Bob steals Gift A from Alice
    expect(useGameStore.getState().stealGift(giftA.id).ok).toBe(true);
    expect(useGameStore.getState().currentTurnOrder).toBe(4);
    expect(useGameStore.getState().activePlayerId).toBe(p1.id);

    // Alice opens the final gift (Gift D) -> all 4 gifts opened -> FINAL_TURN for Player #1
    useGameStore.getState().openNewGift('Gift D');
    const state = useGameStore.getState();
    expect(state.gifts).toHaveLength(4);
    expect(state.phase).toBe('FINAL_TURN');
    expect(state.activePlayerId).toBe(p1.id);
    expect(state.gifts.every((g) => g.lastStolenFromId === null)).toBe(true);
  });

  it('handles Player #1 Final Turn: keepCurrentGift and finalSwapGift (and skipping when disabled)', () => {
    // 1) Test finalSwapGift
    const players = setupFourPlayerGame({ maxSteals: 2, allowFinalTurn: true });
    const [p1, p2] = players;

    useGameStore.getState().openNewGift('Gift 1');
    useGameStore.getState().openNewGift('Gift 2');
    useGameStore.getState().openNewGift('Gift 3');
    useGameStore.getState().openNewGift('Gift 4');

    expect(useGameStore.getState().phase).toBe('FINAL_TURN');
    expect(useGameStore.getState().activePlayerId).toBe(p1.id);

    const p1Gift = useGameStore
      .getState()
      .gifts.find((g) => g.currentOwnerId === p1.id)!;
    const p2Gift = useGameStore
      .getState()
      .gifts.find((g) => g.currentOwnerId === p2.id)!;

    // Cannot swap with own gift
    expect(useGameStore.getState().finalSwapGift(p1Gift.id).ok).toBe(false);

    // Swap with Bob's gift
    const swapRes = useGameStore.getState().finalSwapGift(p2Gift.id);
    expect(swapRes.ok).toBe(true);

    const afterSwap = useGameStore.getState();
    expect(afterSwap.phase).toBe('FINISHED');
    expect(afterSwap.activePlayerId).toBeNull();
    expect(afterSwap.lastAction?.type).toBe('FINAL_SWAP');
    expect(afterSwap.players.find((p) => p.id === p1.id)?.currentGiftId).toBe(
      p2Gift.id,
    );
    expect(afterSwap.players.find((p) => p.id === p2.id)?.currentGiftId).toBe(
      p1Gift.id,
    );
    expect(afterSwap.gifts.find((g) => g.id === p2Gift.id)?.stealCount).toBe(1);

    // 2) Undo back to FINAL_TURN and test keepCurrentGift
    useGameStore.getState().undo();
    expect(useGameStore.getState().phase).toBe('FINAL_TURN');
    expect(useGameStore.getState().activePlayerId).toBe(p1.id);

    const keepRes = useGameStore.getState().keepCurrentGift();
    expect(keepRes.ok).toBe(true);
    expect(useGameStore.getState().phase).toBe('FINISHED');
    expect(useGameStore.getState().lastAction).toEqual({
      type: 'KEEP',
      actorName: 'Alice',
    });

    // 3) Test allowFinalTurn = false finishes immediately
    setupFourPlayerGame({ allowFinalTurn: false });
    useGameStore.getState().openNewGift('G1');
    useGameStore.getState().openNewGift('G2');
    useGameStore.getState().openNewGift('G3');
    useGameStore.getState().openNewGift('G4');
    expect(useGameStore.getState().phase).toBe('FINISHED');
    expect(useGameStore.getState().activePlayerId).toBeNull();
  });

  it('restores state cleanly on undo() and clears game on resetGame() while keeping locale intact', () => {
    const players = setupFourPlayerGame();
    const [p1, p2] = players;

    useGameStore.getState().setLocale('en');
    useGameStore.getState().openNewGift('Speaker');
    const giftId = useGameStore.getState().gifts[0].id;

    useGameStore.getState().stealGift(giftId);
    expect(useGameStore.getState().activePlayerId).toBe(p1.id);
    expect(useGameStore.getState().gifts[0].stealCount).toBe(1);

    // Undo steal -> Bob is active again, Alice owns Speaker with 0 steals, locale remains 'en'
    useGameStore.getState().undo();
    expect(useGameStore.getState().activePlayerId).toBe(p2.id);
    expect(useGameStore.getState().gifts[0].stealCount).toBe(0);
    expect(useGameStore.getState().gifts[0].currentOwnerId).toBe(p1.id);
    expect(useGameStore.getState().locale).toBe('en');

    // Undo open -> back to Turn 1 with 0 gifts
    useGameStore.getState().undo();
    expect(useGameStore.getState().gifts).toHaveLength(0);
    expect(useGameStore.getState().activePlayerId).toBe(p1.id);
    expect(useGameStore.getState().currentTurnOrder).toBe(1);
    expect(useGameStore.getState().locale).toBe('en');

    // Reset game -> back to SETUP, players & gifts cleared, locale still 'en'
    useGameStore.getState().resetGame();
    expect(useGameStore.getState().phase).toBe('SETUP');
    expect(useGameStore.getState().players).toHaveLength(0);
    expect(useGameStore.getState().gifts).toHaveLength(0);
    expect(useGameStore.getState().locale).toBe('en');
  });

  it('reorders players manually and updates turnOrder 1..N', () => {
    useGameStore.getState().addPlayersBulk('Alice\nBob\nCharlie\nDiana');

    // Move Alice (index 0) to index 2 -> Bob, Charlie, Alice, Diana
    useGameStore.getState().reorderPlayers(0, 2);
    const reordered = useGameStore.getState().players;
    expect(reordered.map((p) => p.name)).toEqual([
      'Bob',
      'Charlie',
      'Alice',
      'Diana',
    ]);
    expect(reordered.map((p) => p.turnOrder)).toEqual([1, 2, 3, 4]);

    // Out-of-bounds indices should be safely ignored
    useGameStore.getState().reorderPlayers(-1, 2);
    useGameStore.getState().reorderPlayers(0, 99);
    expect(useGameStore.getState().players.map((p) => p.name)).toEqual([
      'Bob',
      'Charlie',
      'Alice',
      'Diana',
    ]);
  });
});
