export const GAME_STATE_VERSION = 2 as const;

export interface GameSettings {
  reducedMotion: boolean;
}

export interface GameState {
  schemaVersion: typeof GAME_STATE_VERSION;
  settings: GameSettings;
}

export type GameAction =
  | { type: 'settings/reduced-motion'; enabled: boolean }
  | { type: 'game/reset' };

export function createInitialGameState(): GameState {
  return {
    schemaVersion: GAME_STATE_VERSION,
    settings: {
      reducedMotion: false,
    },
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function normalizeGameState(value: unknown): GameState {
  const initial = createInitialGameState();

  if (!isRecord(value)) return initial;

  // Migrate the previous prototype state without carrying over pet ranks or unlocks.
  if (value.schemaVersion !== 1 && value.schemaVersion !== GAME_STATE_VERSION) {
    return initial;
  }

  const incomingSettings = isRecord(value.settings) ? value.settings : {};

  return {
    schemaVersion: GAME_STATE_VERSION,
    settings: {
      reducedMotion:
        typeof incomingSettings.reducedMotion === 'boolean'
          ? incomingSettings.reducedMotion
          : initial.settings.reducedMotion,
    },
  };
}

export function reduceGameState(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'settings/reduced-motion':
      return {
        ...state,
        settings: { ...state.settings, reducedMotion: action.enabled },
      };

    case 'game/reset':
      return createInitialGameState();

    default: {
      const exhaustive: never = action;
      return exhaustive;
    }
  }
}
