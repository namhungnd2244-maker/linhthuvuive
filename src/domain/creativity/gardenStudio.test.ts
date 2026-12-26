import { describe, expect, it } from 'vitest';
import {
  chooseBackdrop,
  createGardenStudio,
  toggleCompanion,
  toggleDecoration,
} from './gardenStudio';

describe('garden studio', () => {
  it('opens with a welcoming scene and all three companions', () => {
    const studio = createGardenStudio();
    expect(studio.backdrop).toBe('sunny-meadow');
    expect(studio.companions).toEqual(['silver-wolf', 'cloud-fox', 'little-nghe']);
    expect(studio.decorations).toEqual(['flower', 'butterfly']);
  });

  it('lets the player change the scene without mutating the previous scene', () => {
    const initial = createGardenStudio();
    const next = chooseBackdrop(initial, 'moonlit-pond');
    expect(next.backdrop).toBe('moonlit-pond');
    expect(initial.backdrop).toBe('sunny-meadow');
  });

  it('adds and removes decorations freely', () => {
    const initial = createGardenStudio();
    const decorated = toggleDecoration(initial, 'star');
    expect(decorated.decorations).toContain('star');
    const cleared = toggleDecoration(decorated, 'flower');
    expect(cleared.decorations).not.toContain('flower');
  });

  it('ignores unknown decoration and companion identifiers', () => {
    const initial = createGardenStudio();
    expect(toggleDecoration(initial, 'unknown')).toBe(initial);
    expect(toggleCompanion(initial, 'unknown')).toBe(initial);
  });

  it('lets the player arrange companions, including an empty scene', () => {
    let scene = createGardenStudio();
    scene = toggleCompanion(scene, 'cloud-fox');
    expect(scene.companions).not.toContain('cloud-fox');
    scene = toggleCompanion(scene, 'silver-wolf');
    scene = toggleCompanion(scene, 'little-nghe');
    expect(scene.companions).toEqual([]);
  });
});
