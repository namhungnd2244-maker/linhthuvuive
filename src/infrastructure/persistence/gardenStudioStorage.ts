import type { StoragePort } from '../persistence/gameStorage';
import {
  createGardenStudio,
  GARDEN_BACKDROPS,
  GARDEN_COMPANIONS,
  GARDEN_DECORATIONS,
  type GardenStudioState,
} from '../../domain/creativity/gardenStudio';

export const GARDEN_STUDIO_STORAGE_KEY = 'linh-thu-vui:garden-studio:v1';

function getBrowserStorage(): StoragePort | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function normalizeGardenStudio(value: unknown): GardenStudioState {
  const fallback = createGardenStudio();
  if (!isRecord(value)) return fallback;

  const backdrop = GARDEN_BACKDROPS.find((item) => item.id === value.backdrop)?.id ?? fallback.backdrop;
  const decorations = Array.isArray(value.decorations)
    ? [...new Set(value.decorations.filter((id): id is string =>
        typeof id === 'string' && GARDEN_DECORATIONS.some((item) => item.id === id),
      ))]
    : fallback.decorations;
  const companions = Array.isArray(value.companions)
    ? [...new Set(value.companions.filter((id): id is string =>
        typeof id === 'string' && GARDEN_COMPANIONS.some((pet) => pet.id === id),
      ))]
    : fallback.companions;

  return { backdrop, decorations, companions };
}

export function loadGardenStudio(storage: StoragePort | null = getBrowserStorage()): GardenStudioState {
  if (!storage) return createGardenStudio();
  try {
    const serialized = storage.getItem(GARDEN_STUDIO_STORAGE_KEY);
    return serialized ? normalizeGardenStudio(JSON.parse(serialized) as unknown) : createGardenStudio();
  } catch {
    return createGardenStudio();
  }
}

export function saveGardenStudio(
  state: GardenStudioState,
  storage: StoragePort | null = getBrowserStorage(),
): boolean {
  if (!storage) return false;
  try {
    storage.setItem(GARDEN_STUDIO_STORAGE_KEY, JSON.stringify(normalizeGardenStudio(state)));
    return true;
  } catch {
    return false;
  }
}

export function clearGardenStudio(storage: StoragePort | null = getBrowserStorage()): boolean {
  if (!storage) return false;
  try {
    storage.removeItem(GARDEN_STUDIO_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
