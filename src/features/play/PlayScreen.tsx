import { useState } from 'react';
import { getPopMessage, popBubble, resetBubbles, STARTING_BUBBLES } from '../../domain/play/bubbles';
import { useGame } from '../../application/game/GameProvider';
import { playBubblePop } from '../../infrastructure/audio/playfulSounds';
import { PageHeader } from '../../shared/components/PageHeader';

interface BubbleGameState {
  readonly remaining: string[];
  readonly poppedCount: number;
  readonly message: string;
}

const INITIAL_MESSAGE = 'Chạm thử một bong bóng nhé. Không có điểm số hay đồng hồ — chỉ có những tiếng “bụp” vui tai.';

export function PlayScreen() {
  const { state } = useGame();
  const [game, setGame] = useState<BubbleGameState>(() => ({
    remaining: resetBubbles(),
    poppedCount: 0,
    message: INITIAL_MESSAGE,
  }));

  function pop(id: string) {
    if (!game.remaining.includes(id)) return;
    playBubblePop(state.settings.soundEffects);
    setGame((current) => {
      if (!current.remaining.includes(id)) return current;
      return {
        remaining: popBubble(current.remaining, id),
        poppedCount: current.poppedCount + 1,
        message: getPopMessage(current.poppedCount),
      };
    });
  }

  function blowMore() {
    setGame({
      remaining: resetBubbles(),
      poppedCount: 0,
      message: 'Một làn bong bóng mới bay vào vườn. Bạn chơi tiếp hay chỉ ngắm thôi cũng được!',
    });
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
          {game.remaining.length > 0 ? (
            STARTING_BUBBLES.filter((bubble) => game.remaining.includes(bubble.id)).map((bubble, index) => (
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
          <p aria-live="polite">{game.message}</p>
          <button className="button button-primary" type="button" onClick={blowMore}>
            🫧 Thổi thêm bong bóng
          </button>
        </div>
      </section>

      <p className="gentle-note">Bạn không cần chạm hết tất cả. Một quả bong bóng cũng đã là một khoảnh khắc vui.</p>
    </div>
  );
}
