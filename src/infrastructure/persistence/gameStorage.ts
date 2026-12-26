import {
  createInitialGameState,
  normalizeGameState,
  type GameState,
} from '../../domain/game/gameState';

export const GAME_STORAGE_KEY = 'linh-thu-vui:game-state:v1';

export interface StoragePort {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function getBrowserStorage(): StoragePort | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null;
  }
}

export function loadGameState(storage: StoragePort | null = getBrowserStorage()): GameState {
  if (!storage) return createInitialGameState();

  try {
    const serialized = storage.getItem(GAME_STORAGE_KEY);
    if (!serialized) return createInitialGameState();
    return normalizeGameState(JSON.parse(serialized) as unknown);
  } catch {
    return createInitialGameState();
  }
}

export function saveGameState(
  state: GameState,
  storage: StoragePort | null = getBrowserStorage(),
): boolean {
  if (!storage) return false;

  try {
    storage.setItem(GAME_STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    // Storage may be disabled or full. The game remains usable in memory.
    return false;
  }
}

export function clearGameState(storage: StoragePort | null = getBrowserStorage()): boolean {
  if (!storage) return false;

  try {
    storage.removeItem(GAME_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

export function exportGameState(state: GameState): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      product: 'Linh Thú Viên',
      state,
    },
    null,
    2,
  );
}
