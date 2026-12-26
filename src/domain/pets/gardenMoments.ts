import type { PetGesture, SpiritPet } from './types';

export interface GardenMoment {
  readonly id: string;
  readonly petId: string;
  readonly petName: string;
  readonly emoji: string;
  readonly text: string;
  readonly gesture: PetGesture;
}

/**
 * Selects one small idle-life moment without repeating the immediately
 * previous moment. Randomness is injected so the rule stays deterministic
 * and testable; it is not a reward, task, or progression mechanic.
 */
export function getNextGardenMoment(
  pets: readonly SpiritPet[],
  previousMomentId: string | null,
  random: () => number = Math.random,
): GardenMoment | null {
  const moments = pets.flatMap((pet) =>
    pet.idleBehaviors.map((text, index) => ({
      id: `${pet.id}:idle:${index}`,
      petId: pet.id,
      petName: pet.name,
      emoji: pet.emoji,
      text,
      gesture: pet.idleGesture,
    })),
  );

  if (moments.length === 0) return null;

  const candidates = moments.filter((moment) => moment.id !== previousMomentId);
  const pool = candidates.length > 0 ? candidates : moments;
  const sample = random();
  const safeSample = Number.isFinite(sample) ? Math.min(Math.max(sample, 0), 0.999999999) : 0;
  return pool[Math.floor(safeSample * pool.length)]!;
}
