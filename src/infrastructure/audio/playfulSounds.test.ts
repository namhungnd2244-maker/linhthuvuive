import { describe, expect, it } from 'vitest';
import { playBubblePop } from './playfulSounds';

describe('optional playful sound', () => {
  it('does nothing when sound is disabled', () => {
    expect(() => playBubblePop(false)).not.toThrow();
  });

  it('fails quietly when browser audio is unavailable', () => {
    expect(() => playBubblePop(true)).not.toThrow();
  });
});
