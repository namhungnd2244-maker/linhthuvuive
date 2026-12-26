import { useState } from 'react';
import { useGame } from '../../application/game/GameProvider';
import { getPetById } from '../../domain/pets/catalog';
import { PageHeader } from '../../shared/components/PageHeader';
import { PetPortrait } from '../../shared/components/PetPortrait';

export function GardenScreen() {
  const { state } = useGame();
  const pet = getPetById(state.selectedPetId);
  const [responseIndex, setResponseIndex] = useState(0);
  const [lastMoment, setLastMoment] = useState(
    'Khu vườn đang yên bình. Bạn có thể ngắm cảnh hoặc bắt đầu một tương tác nhỏ.',
  );

  function interact(responses: readonly string[]) {
    if (responses.length === 0) return;
    setLastMoment(responses[responseIndex % responses.length] ?? responses[0]!);
    setResponseIndex((current) => current + 1);
  }

  return (
    <div className="screen-stack">
      <PageHeader
        kicker="GÓC NHỎ CỦA BẠN"
        title="Khu vườn bình yên"
        description="Không có nhiệm vụ phải hoàn thành. Hôm nay mình chơi theo cách bạn thích nhé."
      />

      <section className="garden-card">
        <div className="garden-art" aria-label="Minh họa khu vườn xanh với Sói Xám Bạc">
          <span className="garden-sun" aria-hidden="true" />
          <span className="garden-cloud cloud-left" aria-hidden="true" />
          <span className="garden-cloud cloud-right" aria-hidden="true" />
          <span className="garden-hill hill-one" aria-hidden="true" />
          <span className="garden-hill hill-two" aria-hidden="true" />
          <span className="garden-flower flower-left" aria-hidden="true">✿</span>
          <span className="garden-flower flower-right" aria-hidden="true">✿</span>
          <PetPortrait emoji={pet.emoji} name={pet.name} className="garden-pet" />
          <span className="garden-sign">Vườn vui mỗi ngày</span>
        </div>

        <div className="garden-content">
          <div className="pet-heading">
            <div>
              <p className="eyebrow">BẠN ĐỒNG HÀNH</p>
              <h2>{pet.name}</h2>
              <p className="muted">{pet.personality}</p>
            </div>
            <span className="soft-tag">Ở bên bạn</span>
          </div>

          <div className="moment-box" aria-live="polite" aria-atomic="true">
            <span aria-hidden="true">💬</span>
            <p>{lastMoment}</p>
          </div>

          <div className="interaction-list" aria-label="Tương tác với linh thú">
            {pet.interactions.map((interaction) => (
              <button
                className="button button-primary"
                key={interaction.id}
                type="button"
                onClick={() => interact(interaction.responses)}
              >
                {interaction.label}
              </button>
            ))}
          </div>
          <p className="gentle-note">Tương tác chỉ để vui. Không có chỉ số nào giảm khi bạn rời vườn.</p>
        </div>
      </section>

      <section className="small-note-card">
        <span className="note-icon" aria-hidden="true">🌿</span>
        <div>
          <strong>Không cần vội vàng</strong>
          <p>Bạn có thể rời đi bất cứ lúc nào. Linh thú vẫn bình yên chờ lần ghé thăm tiếp theo.</p>
        </div>
      </section>
    </div>
  );
}
