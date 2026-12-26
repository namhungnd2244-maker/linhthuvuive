import { describe, expect, it } from 'vitest';
import { SPIRIT_PETS } from './catalog';
import { getNextGardenMoment } from './gardenMoments';

describe('garden moments', () => {
  it('returns a grounded idle behavior belonging to a real companion', () => {
    const moment = getNextGardenMoment(SPIRIT_PETS, null, () => 0);

    expect(moment).not.toBeNull();
    expect(SPIRIT_PETS.some((pet) => pet.id === moment?.petId && pet.name === moment.petName)).toBe(true);
    expect(moment?.text.length).toBeGreaterThan(10);
    expect(moment?.gesture).toBe(SPIRIT_PETS.find((pet) => pet.id === moment?.petId)?.idleGesture);
  });

  it('does not repeat the immediately previous moment when alternatives exist', () => {
    const first = getNextGardenMoment(SPIRIT_PETS, null, () => 0)!;
    const next = getNextGardenMoment(SPIRIT_PETS, first.id, () => 0)!;

    expect(next.id).not.toBe(first.id);
  });

  it('handles an empty garden without throwing', () => {
    expect(getNextGardenMoment([], null, () => 0)).toBeNull();
  });

  it('clamps invalid random samples safely', () => {
    const moment = getNextGardenMoment(SPIRIT_PETS, null, () => Number.NaN);

    expect(moment?.id).toBe('silver-wolf:idle:0');
  });
});
