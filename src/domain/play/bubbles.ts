export interface Bubble {
  readonly id: string;
  readonly emoji: string;
  readonly label: string;
}

export const STARTING_BUBBLES: readonly Bubble[] = [
  { id: 'bubble-1', emoji: '🌸', label: 'Bong bóng hoa' },
  { id: 'bubble-2', emoji: '⭐', label: 'Bong bóng sao' },
  { id: 'bubble-3', emoji: '🍃', label: 'Bong bóng lá' },
  { id: 'bubble-4', emoji: '🫧', label: 'Bong bóng xà phòng' },
  { id: 'bubble-5', emoji: '🌙', label: 'Bong bóng trăng' },
  { id: 'bubble-6', emoji: '💛', label: 'Bong bóng trái tim' },
] as const;

export const POP_MESSAGES: readonly string[] = [
  'Tách! Một cánh hoa bé xíu bay ra. 🌸',
  'Bụp! Một ngôi sao lấp lánh vừa chào bạn. ⭐',
  'Chiếc lá xoay một vòng rồi bay lên cao. 🍃',
  'Bong bóng vỡ thành một làn sương mềm. ☁️',
  'Một vầng trăng tí hon đang mỉm cười. 🌙',
  'Lấp lánh! Khu vườn vừa sáng lên một chút. ✨',
];

export function getPopMessage(popCount: number): string {
  const safeCount = Number.isFinite(popCount) ? Math.max(0, Math.floor(popCount)) : 0;
  return POP_MESSAGES[safeCount % POP_MESSAGES.length] ?? 'Một điều dễ thương vừa xuất hiện!';
}

export function popBubble(remaining: readonly string[], bubbleId: string): string[] {
  if (!remaining.includes(bubbleId)) return [...remaining];
  return remaining.filter((id) => id !== bubbleId);
}

export function resetBubbles(): string[] {
  return STARTING_BUBBLES.map((bubble) => bubble.id);
}
