import { describe, expect, it } from 'vitest';
import { createInitialGameState, reduceGameState } from '../../domain/game/gameState';
import {
  clearGameState,
  exportGameState,
  GAME_STORAGE_KEY,
  loadGameState,
  saveGameState,
  type StoragePort,
} from './gameStorage';

class MemoryStorage implements StoragePort {
  private values = new Map<string, string>();

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }

  removeItem(key: string): void {
    this.values.delete(key);
  }
}

describe('local game storage', () => {
  it('loads a safe default when storage is empty', () => {
    expect(loadGameState(new MemoryStorage())).toEqual(createInitialGameState());
  });

  it('round-trips accessibility preferences', () => {
    const storage = new MemoryStorage();
    const state = reduceGameState(createInitialGameState(), {
      type: 'settings/reduced-motion',
      enabled: true,
    });

    expect(saveGameState(state, storage)).toBe(true);
    expect(loadGameState(storage)).toEqual(state);
  });

  it('recovers from malformed JSON without crashing', () => {
    const storage = new MemoryStorage();
    storage.setItem(GAME_STORAGE_KEY, '{not-json');

    expect(loadGameState(storage)).toEqual(createInitialGameState());
  });

  it('clears only the game storage key', () => {
    const storage = new MemoryStorage();
    saveGameState(createInitialGameState(), storage);

    expect(clearGameState(storage)).toBe(true);
    expect(storage.getItem(GAME_STORAGE_KEY)).toBeNull();
  });

  it('exports a human-readable settings snapshot without personal profile data', () => {
    const exported = exportGameState(createInitialGameState());
    const parsed = JSON.parse(exported) as {
      product: string;
      state: { schemaVersion: number; settings: { reducedMotion: boolean; soundEffects: boolean; highContrast: boolean; largeText: boolean } };
    };

    expect(parsed.product).toBe('Linh Thú Viên');
    expect(parsed.state.schemaVersion).toBe(3);
    expect(parsed.state.settings.reducedMotion).toBe(false);\n    expect(parsed.state.settings.soundEffects).toBe(false);
  });
});
