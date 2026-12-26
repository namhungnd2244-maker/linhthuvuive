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
      expect(pet.motionDescription.length).toBeGreaterThan(30);
      expect(pet.idleBehaviors.length).toBeGreaterThanOrEqual(3);
      expect(pet.actions.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('gives the three friends distinct movement signatures and idle gestures', () => {
    expect(new Set(SPIRIT_PETS.map((pet) => pet.motionStyle)).size).toBe(3);
    expect(new Set(SPIRIT_PETS.map((pet) => pet.idleGesture)).size).toBe(3);
    expect(SPIRIT_PETS.map((pet) => pet.motionStyle)).toEqual(['calm', 'mischief', 'guardian']);
    expect(SPIRIT_PETS.map((pet) => pet.actions.map((action) => action.gesture))).toEqual([
      ['nuzzle', 'bound', 'wander'],
      ['peek', 'cloud-pop', 'pounce'],
      ['greet', 'mirror-pose', 'settle'],
    ]);
    for (const pet of SPIRIT_PETS) {
      expect(pet.idleGesture).toBeTruthy();
      expect(pet.actions.every((action) => Boolean(action.gesture))).toBe(true);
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
