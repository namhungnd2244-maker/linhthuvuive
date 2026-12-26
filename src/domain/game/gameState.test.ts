import { describe, expect, it } from 'vitest';
import { createInitialGameState, normalizeGameState, reduceGameState } from './gameState';

describe('game state', () => {
  it('starts with comfort and accessibility preferences only', () => {
    const state = createInitialGameState();
    expect(state.schemaVersion).toBe(3);
    expect(state.settings).toEqual({
      reducedMotion: false, soundEffects: false, highContrast: false, largeText: false,
    });
    expect(Object.keys(state)).toEqual(['schemaVersion', 'settings']);
  });

  it('updates each preference independently', () => {
    let state = createInitialGameState();
    state = reduceGameState(state, { type: 'settings/reduced-motion', enabled: true });
    state = reduceGameState(state, { type: 'settings/sound-effects', enabled: true });
    state = reduceGameState(state, { type: 'settings/high-contrast', enabled: true });
    state = reduceGameState(state, { type: 'settings/large-text', enabled: true });
    expect(state.settings).toEqual({
      reducedMotion: true, soundEffects: true, highContrast: true, largeText: true,
    });
  });

  it('resets to quiet defaults', () => {
    const changed = reduceGameState(createInitialGameState(), { type: 'settings/sound-effects', enabled: true });
    expect(reduceGameState(changed, { type: 'game/reset' })).toEqual(createInitialGameState());
  });

  it('migrates v1 and v2 preferences without progression data', () => {
    expect(normalizeGameState({
      schemaVersion: 1, selectedPetId: 'cloud-fox',
      unlockedPetIds: ['silver-wolf', 'cloud-fox'], settings: { reducedMotion: true },
    })).toEqual({
      schemaVersion: 3,
      settings: { reducedMotion: true, soundEffects: false, highContrast: false, largeText: false },
    });
    expect(normalizeGameState({
      schemaVersion: 2, settings: { reducedMotion: true, soundEffects: true },
    }).settings).toEqual({
      reducedMotion: true, soundEffects: true, highContrast: false, largeText: false,
    });
  });

  it('sanitizes unknown or malformed saved data', () => {
    expect(normalizeGameState({ schemaVersion: 99, selectedPetId: 'dragon' })).toEqual(createInitialGameState());
    expect(normalizeGameState(null)).toEqual(createInitialGameState());
  });
});
