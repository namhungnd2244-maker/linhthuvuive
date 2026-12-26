/**
 * Tiny original UI sound, synthesized only after a player gesture.
 * Nothing plays automatically; browsers may decline audio and the game remains usable.
 */
export function playBubblePop(enabled: boolean): void {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioContextConstructor = window.AudioContext;
    if (!AudioContextConstructor) return;
    const context = new AudioContextConstructor();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const now = context.currentTime;

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(620, now);
    oscillator.frequency.exponentialRampToValueAtTime(260, now + 0.09);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.13);
    oscillator.addEventListener('ended', () => { void context.close(); }, { once: true });
  } catch {
    // Audio is an optional flourish, never a dependency of play.
  }
}
