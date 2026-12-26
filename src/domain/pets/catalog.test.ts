import { describe, expect, it } from 'vitest';
import { SPIRIT_PETS } from './catalog';

describe('spirit pet catalog', () => {
  it('starts with the three charter companions', () => {
    expect(SPIRIT_PETS.map((pet) => pet.id)).toEqual([
      'silver-wolf',
      'cloud-fox',
      'little-nghe',
    ]);
  });

  it('gives every companion a personality, magical quirk and idle life', () => {
    for (const pet of SPIRIT_PETS) {
      expect(pet.personality.length).toBeGreaterThan(10);
      expect(pet.magicalQuirk.length).toBeGreaterThan(10);
      expect(pet.idleBehaviors.length).toBeGreaterThanOrEqual(3);
      expect(pet.actions.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('provides multiple playful responses for every action', () => {
    for (const pet of SPIRIT_PETS) {
      for (const action of pet.actions) {
        expect(action.label.length).toBeGreaterThan(0);
        expect(action.responses.length).toBeGreaterThanOrEqual(2);
        expect(new Set(action.responses).size).toBe(action.responses.length);
      }
    }
  });
});
