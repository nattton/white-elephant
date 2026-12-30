export type Locale = 'th' | 'en';
export type GamePhase = 'SETUP' | 'PLAYING' | 'FINAL_TURN' | 'FINISHED';

export interface Player {
  id: string;
  name: string;
  turnOrder: number; // 1..N
  currentGiftId: string | null;
}

export interface Gift {
  id: string;
  name: string;
  stealCount: number; // 0..maxSteals
  isLocked: boolean; // true when stealCount >= maxSteals
  currentOwnerId: string;
  lastStolenFromId: string | null; // Enforces No Steal-Backs rule
  openedByPlayerId: string;
}

export interface GameConfig {
  maxSteals: number; // Default: 3
  allowFinalTurn: boolean; // Default: true
}

// Structured log so switching TH/EN translates the latest action dynamically
export interface ActionLogEvent {
  type: 'GAME_START' | 'OPEN' | 'STEAL' | 'FINAL_SWAP' | 'KEEP';
  actorName?: string;
  victimName?: string;
  giftName?: string;
}

export interface GameSnapshot {
  players: Player[];
  gifts: Gift[];
  currentTurnOrder: number;
  activePlayerId: string | null;
  phase: GamePhase;
  lastAction: ActionLogEvent | null;
}
