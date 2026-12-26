import { describe, expect, it } from 'vitest';
import type { StoragePort } from '../persistence/gameStorage';
import { chooseBackdrop, createGardenStudio, toggleDecoration } from '../../domain/creativity/gardenStudio';
import {
  clearGardenStudio,
  GARDEN_STUDIO_STORAGE_KEY,
  loadGardenStudio,
  normalizeGardenStudio,
  saveGardenStudio,
} from './gardenStudioStorage';

class MemoryStorage implements StoragePort {
  private values = new Map<string, string>();
  getItem(key: string) { return this.values.get(key) ?? null; }
  setItem(key: string, value: string) { this.values.set(key, value); }
  removeItem(key: string) { this.values.delete(key); }
}

describe('garden studio persistence', () => {
  it('loads a default scene when no saved choice exists', () => {
    expect(loadGardenStudio(new MemoryStorage())).toEqual(createGardenStudio());
    expect(loadGardenStudio(null)).toEqual(createGardenStudio());
  });

  it('saves and restores only the scene the player chose to keep', () => {
    const storage = new MemoryStorage();
    const scene = toggleDecoration(chooseBackdrop(createGardenStudio(), 'moonlit-pond'), 'star');
    expect(saveGardenStudio(scene, storage)).toBe(true);
    expect(loadGardenStudio(storage)).toEqual(scene);
    expect(storage.getItem(GARDEN_STUDIO_STORAGE_KEY)).toContain('moonlit-pond');
  });

  it('normalizes malformed and unknown values safely', () => {
    const normalized = normalizeGardenStudio({
      backdrop: 'unknown',
      decorations: ['star', 'star', 'fake'],
      companions: ['cloud-fox', 4, 'fake'],
    });
    expect(normalized.backdrop).toBe('sunny-meadow');
    expect(normalized.decorations).toEqual(['star']);
    expect(normalized.companions).toEqual(['cloud-fox']);
  });

  it('falls back safely for corrupt saved JSON', () => {
    const storage = new MemoryStorage();
    storage.setItem(GARDEN_STUDIO_STORAGE_KEY, '{not-json');
    expect(loadGardenStudio(storage)).toEqual(createGardenStudio());
  });

  it('clears an explicitly saved scene', () => {
    const storage = new MemoryStorage();
    saveGardenStudio(createGardenStudio(), storage);
    expect(clearGardenStudio(storage)).toBe(true);
    expect(loadGardenStudio(storage)).toEqual(createGardenStudio());
  });
});
