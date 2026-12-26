export type GardenBackdropId = 'sunny-meadow' | 'moonlit-pond' | 'cloud-hill';

export interface GardenStudioState {
  readonly backdrop: GardenBackdropId;
  readonly decorations: readonly string[];
  readonly companions: readonly string[];
}

export const GARDEN_BACKDROPS: readonly { id: GardenBackdropId; label: string; description: string }[] = [
  { id: 'sunny-meadow', label: 'Đồng cỏ nắng', description: 'Nắng ấm và hoa nhỏ.' },
  { id: 'moonlit-pond', label: 'Hồ trăng', description: 'Ánh trăng dịu bên mặt hồ.' },
  { id: 'cloud-hill', label: 'Đồi mây', description: 'Mây bồng bềnh trên đồi.' },
] as const;

export const GARDEN_DECORATIONS = [
  { id: 'flower', label: 'Hoa', emoji: '🌼' },
  { id: 'butterfly', label: 'Bướm', emoji: '🦋' },
  { id: 'star', label: 'Sao', emoji: '⭐' },
  { id: 'lantern', label: 'Đèn lồng', emoji: '🏮' },
  { id: 'mushroom', label: 'Nấm nhỏ', emoji: '🍄' },
] as const;

export const GARDEN_COMPANIONS = [
  { id: 'silver-wolf', name: 'Sói Xám Bạc', emoji: '🐺' },
  { id: 'cloud-fox', name: 'Cáo Mây', emoji: '🦊' },
  { id: 'little-nghe', name: 'Nghê Con', emoji: '🦁' },
] as const;

export function createGardenStudio(): GardenStudioState {
  return {
    backdrop: 'sunny-meadow',
    decorations: ['flower', 'butterfly'],
    companions: GARDEN_COMPANIONS.map((pet) => pet.id),
  };
}

export function chooseBackdrop(state: GardenStudioState, backdrop: GardenBackdropId): GardenStudioState {
  return { ...state, backdrop };
}

export function toggleDecoration(state: GardenStudioState, decorationId: string): GardenStudioState {
  if (!GARDEN_DECORATIONS.some((item) => item.id === decorationId)) return state;
  const decorations = state.decorations.includes(decorationId)
    ? state.decorations.filter((id) => id !== decorationId)
    : [...state.decorations, decorationId];
  return { ...state, decorations };
}

export function toggleCompanion(state: GardenStudioState, companionId: string): GardenStudioState {
  if (!GARDEN_COMPANIONS.some((pet) => pet.id === companionId)) return state;
  const companions = state.companions.includes(companionId)
    ? state.companions.filter((id) => id !== companionId)
    : [...state.companions, companionId];
  return { ...state, companions };
}
