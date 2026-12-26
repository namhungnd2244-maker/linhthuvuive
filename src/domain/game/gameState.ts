export const GAME_STATE_VERSION = 3 as const;

export interface GameSettings {
  reducedMotion: boolean;
  soundEffects: boolean;
  highContrast: boolean;
  largeText: boolean;
}

export interface GameState {
  schemaVersion: typeof GAME_STATE_VERSION;
  settings: GameSettings;
}

export type GameAction =
  | { type: 'settings/reduced-motion'; enabled: boolean }
  | { type: 'settings/sound-effects'; enabled: boolean }
  | { type: 'settings/high-contrast'; enabled: boolean }
  | { type: 'settings/large-text'; enabled: boolean }
  | { type: 'game/reset' };

export function createInitialGameState(): GameState {
  return {
    schemaVersion: GAME_STATE_VERSION,
    settings: {
      reducedMotion: false,
      soundEffects: false,
      highContrast: false,
      largeText: false,
    },
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function normalizeGameState(value: unknown): GameState {
  const initial = createInitialGameState();
  if (!isRecord(value)) return initial;
  if (value.schemaVersion !== 1 && value.schemaVersion !== 2 && value.schemaVersion !== GAME_STATE_VERSION) {
    return initial;
  }
  const incoming = isRecord(value.settings) ? value.settings : {};
  return {
    schemaVersion: GAME_STATE_VERSION,
    settings: {
      reducedMotion: typeof incoming.reducedMotion === 'boolean' ? incoming.reducedMotion : false,
      soundEffects: typeof incoming.soundEffects === 'boolean' ? incoming.soundEffects : false,
      highContrast: typeof incoming.highContrast === 'boolean' ? incoming.highContrast : false,
      largeText: typeof incoming.largeText === 'boolean' ? incoming.largeText : false,
    },
  };
}

export function reduceGameState(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'settings/reduced-motion':
      return { ...state, settings: { ...state.settings, reducedMotion: action.enabled } };
    case 'settings/sound-effects':
      return { ...state, settings: { ...state.settings, soundEffects: action.enabled } };
    case 'settings/high-contrast':
      return { ...state, settings: { ...state.settings, highContrast: action.enabled } };
    case 'settings/large-text':
      return { ...state, settings: { ...state.settings, largeText: action.enabled } };
    case 'game/reset':
      return createInitialGameState();
    default: {
      const exhaustive: never = action;
      return exhaustive;
    }
  }
}
