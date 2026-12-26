export type PetGesture =
  | 'nuzzle'
  | 'bound'
  | 'wander'
  | 'peek'
  | 'cloud-pop'
  | 'pounce'
  | 'greet'
  | 'mirror-pose'
  | 'settle';

export interface PetAction {
  readonly id: string;
  readonly label: string;
  readonly emoji: string;
  readonly gesture: PetGesture;
  readonly responses: readonly string[];
}

export interface SpiritPet {
  readonly id: string;
  readonly name: string;
  readonly subtitle: string;
  readonly emoji: string;
  readonly personality: string;
  readonly magicalQuirk: string;
  readonly motionStyle: 'calm' | 'mischief' | 'guardian';
  readonly motionDescription: string;
  readonly idleGesture: PetGesture;
  readonly likes: readonly string[];
  readonly idleBehaviors: readonly string[];
  readonly actions: readonly PetAction[];
}
