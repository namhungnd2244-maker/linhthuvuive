export type PetAvailability = 'starter' | 'planned';

export interface PetInteraction {
  readonly id: string;
  readonly label: string;
  readonly responses: readonly string[];
}

export interface SpiritPet {
  readonly id: string;
  readonly name: string;
  readonly subtitle: string;
  readonly emoji: string;
  readonly personality: string;
  readonly introduction: string;
  readonly availability: PetAvailability;
  readonly interactions: readonly PetInteraction[];
}
