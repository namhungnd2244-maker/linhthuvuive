export interface PetAction {
  readonly id: string;
  readonly label: string;
  readonly emoji: string;
  readonly responses: readonly string[];
}

export interface SpiritPet {
  readonly id: string;
  readonly name: string;
  readonly subtitle: string;
  readonly emoji: string;
  readonly personality: string;
  readonly magicalQuirk: string;
  readonly likes: readonly string[];
  readonly idleBehaviors: readonly string[];
  readonly actions: readonly PetAction[];
}
