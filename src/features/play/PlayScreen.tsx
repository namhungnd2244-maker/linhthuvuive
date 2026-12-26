import { useState } from 'react';
import { PageHeader } from '../../shared/components/PageHeader';

const STARTING_BUBBLES = [
  { id: 'bubble-1', emoji: '🌸', label: 'Bong bóng hoa' },
  { id: 'bubble-2', emoji: '⭐', label: 'Bong bóng sao' },
  { id: 'bubble-3', emoji: '🍃', label: 'Bong bóng lá' },
  { id: 'bubble-4', emoji: '🫧', label: 'Bong bóng xà phòng' },
  { id: 'bubble-5', emoji: '🌙', label: 'Bong bóng trăng' },
  { id: 'bubble-6', emoji: '💛', label: 'Bong bóng trái tim' },
] as const;

const POP_MESSAGES = [
  'Tách! Một cánh hoa bé xíu bay ra. 🌸',
  'Bụp! Một ngôi sao lấp lánh vừa chào bạn. ⭐',
  'Chiếc lá xoay một vòng rồi bay lên cao. 🍃',
  'Bong bóng vỡ thành một làn sương mềm. ☁️',
  'Một vầng trăng tí hon đang mỉm cười. 🌙',
  'Lấp lánh! Khu vườn vừa sáng lên một chút. ✨',
];

export function PlayScreen() {
  const [remaining, setRemaining] = useState<string[]>(STARTING_BUBBLES.map((bubble) => bubble.id));
  const [poppedCount, setPoppedCount] = useState(0);
  const [message, setMessage] = useState('Chạm thử một bong bóng nhé. Không có điểm số hay đồng hồ — chỉ có những tiếng “bụp” vui tai.');

  function popBubble(id: string) {
    if (!remaining.includes(id)) return;
    const bubble = STARTING_BUBBLES.find((item) => item.id === id);
    if (!bubble) return;

    setRemaining((current) => current.filter((item) => item !== id));
    setMessage(POP_MESSAGES[poppedCount % POP_MESSAGES.length] ?? 'Một điều dễ thương vừa xuất hiện!');
    setPoppedCount((count) => count + 1);
  }

  function blowMore() {
    setRemaining(STARTING_BUBBLES.map((bubble) => bubble.id));
    setPoppedCount(0);
    setMessage('Một làn bong bóng mới bay vào vườn. Bạn chơi tiếp hay chỉ ngắm thôi cũng được!');
  }

  return (
    <div className="screen-stack">
      <PageHeader
        kicker="CHƠI MỘT CHÚT CŨNG ĐỦ VUI"
        title="Bong Bóng Bất Ngờ"
        description="Chạm vào những quả bong bóng đang bay. Không có thắng–thua, không giới hạn thời gian và không mất gì khi dừng lại."
      />

      <section className="bubble-game-card">
        <div className="bubble-sky">
          {remaining.length > 0 ? (
            STARTING_BUBBLES.filter((bubble) => remaining.includes(bubble.id)).map((bubble, index) => (
              <button
                className={`play-bubble play-bubble-${index + 1}`}
                key={bubble.id}
                type="button"
                aria-label={bubble.label}
                onClick={() => popBubble(bubble.id)}
              >
                {bubble.emoji}
              </button>
            ))
          ) : (
            <div className="bubble-finished">
              <span aria-hidden="true">🌈</span>
              <strong>Bầu trời đang trong veo!</strong>
              <span>Bạn có thể thổi thêm bong bóng hoặc kết thúc ở đây.</span>
            </div>
          )}
        </div>
        <div className="bubble-game-footer">
          <p aria-live="polite">{message}</p>
          <button className="button button-primary" type="button" onClick={blowMore}>
            🫧 Thổi thêm bong bóng
          </button>
        </div>
      </section>

      <p className="gentle-note">Bạn không cần chạm hết tất cả. Một quả bong bóng cũng đã là một khoảnh khắc vui.</p>
    </div>
  );
}
