import { describe, expect, it } from 'vitest';
import { getPopMessage, popBubble, resetBubbles, STARTING_BUBBLES } from './bubbles';

describe('bubble play domain', () => {
  it('starts with six distinct, labelled bubbles', () => {
    expect(STARTING_BUBBLES).toHaveLength(6);
    expect(new Set(STARTING_BUBBLES.map((bubble) => bubble.id)).size).toBe(6);
    expect(STARTING_BUBBLES.every((bubble) => bubble.label.length > 0)).toBe(true);
  });

  it('removes only the bubble that was tapped', () => {
    const ids = resetBubbles();
    expect(popBubble(ids, 'bubble-3')).toEqual(['bubble-1', 'bubble-2', 'bubble-4', 'bubble-5', 'bubble-6']);
  });

  it('does not change the game when a bubble is tapped twice or is unknown', () => {
    const ids = ['bubble-1', 'bubble-2'];
    expect(popBubble(ids, 'bubble-1')).toEqual(['bubble-2']);
    expect(popBubble(['bubble-2'], 'bubble-1')).toEqual(['bubble-2']);
    expect(popBubble(ids, 'not-a-bubble')).toEqual(ids);
  });

  it('cycles through playful messages without a score or reward', () => {
    expect(getPopMessage(0)).not.toBe(getPopMessage(1));
    expect(getPopMessage(0)).toBe(getPopMessage(6));
  });

  it('handles invalid counters safely', () => {
    expect(getPopMessage(Number.NaN)).toBe(getPopMessage(0));
    expect(getPopMessage(-4)).toBe(getPopMessage(0));
  });

  it('restores a fresh set of bubbles', () => {
    const first = resetBubbles();
    first.pop();
    expect(resetBubbles()).toHaveLength(6);
  });
});
