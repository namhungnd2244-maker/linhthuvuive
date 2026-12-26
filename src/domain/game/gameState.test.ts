import { describe, expect, it } from 'vitest';
import {
  createInitialGameState,
  normalizeGameState,
  reduceGameState,
} from './gameState';

describe('game state', () => {
  it('starts with only a comfort preference and no progression system', () => {
    const state = createInitialGameState();

    expect(state.schemaVersion).toBe(2);
    expect(state.settings.reducedMotion).toBe(false);
    expect(Object.keys(state)).toEqual(['schemaVersion', 'settings']);
  });

  it('updates accessibility preferences', () => {
    const state = createInitialGameState();
    const next = reduceGameState(state, {
      type: 'settings/reduced-motion',
      enabled: true,
    });

    expect(next.settings.reducedMotion).toBe(true);
  });

  it('resets to the welcoming default state', () => {
    const changed = reduceGameState(createInitialGameState(), {
      type: 'settings/reduced-motion',
      enabled: true,
    });
    const reset = reduceGameState(changed, { type: 'game/reset' });

    expect(reset).toEqual(createInitialGameState());
  });

  it('migrates the previous prototype preferences without ranks or unlocks', () => {
    const state = normalizeGameState({
      schemaVersion: 1,
      selectedPetId: 'cloud-fox',
      unlockedPetIds: ['silver-wolf', 'cloud-fox'],
      settings: { reducedMotion: true },
    });

    expect(state).toEqual({
      schemaVersion: 2,
      settings: { reducedMotion: true },
    });
  });

  it('sanitizes unknown or malformed saved data', () => {
    expect(normalizeGameState({ schemaVersion: 99, selectedPetId: 'dragon' })).toEqual(
      createInitialGameState(),
    );
    expect(normalizeGameState(null)).toEqual(createInitialGameState());
  });
});
