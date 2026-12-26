import { describe, expect, it } from 'vitest';
import {
  createInitialGameState,
  normalizeGameState,
  reduceGameState,
} from './gameState';

describe('game state', () => {
  it('starts with the silver wolf and a comfortable default', () => {
    const state = createInitialGameState();

    expect(state.selectedPetId).toBe('silver-wolf');
    expect(state.unlockedPetIds).toEqual(['silver-wolf']);
    expect(state.settings.reducedMotion).toBe(false);
  });

  it('allows selection only for an owned starter pet', () => {
    const state = createInitialGameState();
    const next = reduceGameState(state, { type: 'pet/select', petId: 'cloud-fox' });

    expect(next).toBe(state);
    expect(next.selectedPetId).toBe('silver-wolf');
  });

  it('updates accessibility preferences without creating care meters or streaks', () => {
    const state = createInitialGameState();
    const next = reduceGameState(state, {
      type: 'settings/reduced-motion',
      enabled: true,
    });

    expect(next.settings.reducedMotion).toBe(true);
    expect('hunger' in next).toBe(false);
    expect('energy' in next).toBe(false);
    expect('streak' in next).toBe(false);
  });

  it('resets to the welcoming default state', () => {
    const changed = reduceGameState(createInitialGameState(), {
      type: 'settings/reduced-motion',
      enabled: true,
    });
    const reset = reduceGameState(changed, { type: 'game/reset' });

    expect(reset).toEqual(createInitialGameState());
  });

  it('sanitizes unknown or malformed saved data', () => {
    expect(normalizeGameState({ version: 999, selectedPetId: 'dragon' })).toEqual(
      createInitialGameState(),
    );
  });

  it('does not allow a planned creature to become selected through storage edits', () => {
    const state = normalizeGameState({
      schemaVersion: 1,
      selectedPetId: 'cloud-fox',
      unlockedPetIds: ['silver-wolf', 'cloud-fox'],
      settings: { reducedMotion: false },
    });

    expect(state.selectedPetId).toBe('silver-wolf');
    expect(state.unlockedPetIds).toEqual(['silver-wolf']);
  });
});
