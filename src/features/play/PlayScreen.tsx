import { useState } from 'react';
import { getPopMessage, popBubble, resetBubbles, STARTING_BUBBLES } from '../../domain/play/bubbles';
import { PageHeader } from '../../shared/components/PageHeader';

export function PlayScreen() {
  const [remaining, setRemaining] = useState<string[]>(() => resetBubbles());
  const [poppedCount, setPoppedCount] = useState(0);
  const [message, setMessage] = useState('Chạm thử một bong bóng nhé. Không có điểm số hay đồng hồ — chỉ có những tiếng “bụp” vui tai.');

  function pop(id: string) {
    setRemaining((current) => {
      if (!current.includes(id)) return current;
      setMessage(getPopMessage(poppedCount));
      setPoppedCount((count) => count + 1);
      return popBubble(current, id);
    });
  }

  function blowMore() {
    setRemaining(resetBubbles());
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
                onClick={() => pop(bubble.id)}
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
