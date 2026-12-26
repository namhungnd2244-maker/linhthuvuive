import { getStarterPetIds, STARTER_PET_ID } from '../pets/catalog';

export const GAME_STATE_VERSION = 1 as const;

export interface GameSettings {
  soundEnabled: boolean;
  reducedMotion: boolean;
}

export interface GameState {
  schemaVersion: typeof GAME_STATE_VERSION;
  selectedPetId: string;
  unlockedPetIds: string[];
  settings: GameSettings;
}

export type GameAction =
  | { type: 'pet/select'; petId: string }
  | { type: 'settings/sound'; enabled: boolean }
  | { type: 'settings/reduced-motion'; enabled: boolean }
  | { type: 'game/reset' };

export function createInitialGameState(): GameState {
  return {
    schemaVersion: GAME_STATE_VERSION,
    selectedPetId: STARTER_PET_ID,
    unlockedPetIds: getStarterPetIds(),
    settings: {
      soundEnabled: false,
      reducedMotion: false,
    },
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function normalizeGameState(value: unknown): GameState {
  const initial = createInitialGameState();

  if (!isRecord(value) || value.schemaVersion !== GAME_STATE_VERSION) {
    return initial;
  }

  const allowedStarterIds = new Set(getStarterPetIds());
  const incomingIds = Array.isArray(value.unlockedPetIds)
    ? value.unlockedPetIds.filter(
        (id): id is string => typeof id === 'string' && allowedStarterIds.has(id),
      )
    : [];

  const unlockedPetIds = Array.from(new Set([STARTER_PET_ID, ...incomingIds]));
  const selectedPetId =
    typeof value.selectedPetId === 'string' && unlockedPetIds.includes(value.selectedPetId)
      ? value.selectedPetId
      : STARTER_PET_ID;

  const incomingSettings = isRecord(value.settings) ? value.settings : {};

  return {
    schemaVersion: GAME_STATE_VERSION,
    selectedPetId,
    unlockedPetIds,
    settings: {
      soundEnabled:
        typeof incomingSettings.soundEnabled === 'boolean'
          ? incomingSettings.soundEnabled
          : initial.settings.soundEnabled,
      reducedMotion:
        typeof incomingSettings.reducedMotion === 'boolean'
          ? incomingSettings.reducedMotion
          : initial.settings.reducedMotion,
    },
  };
}

export function reduceGameState(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'pet/select':
      if (!state.unlockedPetIds.includes(action.petId)) return state;
      return { ...state, selectedPetId: action.petId };

    case 'settings/sound':
      return {
        ...state,
        settings: { ...state.settings, soundEnabled: action.enabled },
      };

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
