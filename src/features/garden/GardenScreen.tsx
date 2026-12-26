import { useState } from 'react';
import { getNextGardenMoment } from '../../domain/pets/gardenMoments';
import { SPIRIT_PETS } from '../../domain/pets/catalog';
import type { PetAction, PetGesture, SpiritPet } from '../../domain/pets/types';
import { PageHeader } from '../../shared/components/PageHeader';
import { PetPortrait } from '../../shared/components/PetPortrait';
import './garden-moments.css';

interface GardenMoment {
  id: string;
  petId: string | null;
  petName: string;
  emoji: string | null;
  text: string;
  gesture: PetGesture | null;
}

const WELCOME_MOMENT: GardenMoment = {
  id: 'welcome',
  petId: null,
  petName: 'Khu vườn',
  emoji: null,
  text: 'Gió đang khẽ lay những bông hoa. Ba người bạn nhỏ đang ở quanh đây — bạn cứ thong thả ngắm nhé.',
  gesture: null,
};

export function GardenScreen() {
  const [actionCounts, setActionCounts] = useState<Record<string, number>>({});
  const [moment, setMoment] = useState<GardenMoment>(WELCOME_MOMENT);

  function playWith(pet: SpiritPet, action: PetAction) {
    const key = `${pet.id}:${action.id}`;
    const nextIndex = actionCounts[key] ?? 0;
    const response = action.responses[nextIndex % action.responses.length] ?? action.responses[0]!;

    setMoment({
      id: `action:${key}:${nextIndex}`,
      petId: pet.id,
      petName: pet.name,
      emoji: pet.emoji,
      text: response,
      gesture: action.gesture,
    });
    setActionCounts((current) => ({ ...current, [key]: nextIndex + 1 }));
  }

  function findASurprise() {
    const nextMoment = getNextGardenMoment(SPIRIT_PETS, moment.id);
    if (!nextMoment) return;
    setMoment(nextMoment);
  }

  return (
    <div className="screen-stack">
      <PageHeader
        kicker="BẠN GHÉ VƯỜN RỒI!"
        title="Chào mừng về nhà"
        description="Không có việc gì phải hoàn thành. Hãy chơi, ngắm nhìn hoặc chỉ ở đây một chút."
      />

      <section className="garden-welcome-card">
        <div className="living-garden" aria-label="Khu vườn nắng ấm của ba linh thú">
          <span className="garden-sun" aria-hidden="true" />
          <span className="garden-cloud cloud-left" aria-hidden="true" />
          <span className="garden-cloud cloud-right" aria-hidden="true" />
          <span className="garden-hill hill-one" aria-hidden="true" />
          <span className="garden-hill hill-two" aria-hidden="true" />
          <span className="garden-flower flower-left" aria-hidden="true">✿</span>
          <span className="garden-flower flower-right" aria-hidden="true">✿</span>
          <div className="living-pets" aria-hidden="true">
            {SPIRIT_PETS.map((pet, index) => (
              <span
                className={[
                  'living-pet',
                  `living-pet-${index + 1}`,
                  `pet-${pet.motionStyle}`,
                  `pet-${pet.id}`,
                  moment.petId === pet.id ? 'living-pet-active' : '',
                  moment.petId === pet.id && moment.gesture ? `gesture-${moment.gesture}` : '',
                ].filter(Boolean).join(' ')}
                key={`${pet.id}:${moment.petId === pet.id ? moment.id : 'idle'}`}
              >
                {pet.emoji}
              </span>
            ))}
          </div>
          <span className="garden-sign">Một nơi để thảnh thơi 🌼</span>
        </div>

        <div className="garden-moment-panel" aria-live="polite">
          <span className="moment-sparkle" aria-hidden="true">✦</span>
          {moment.emoji && (
            <p className="garden-moment-attribution">
              <span aria-hidden="true">{moment.emoji}</span>
              {moment.petName}
            </p>
          )}
          {!moment.emoji && <p className="eyebrow">{moment.petName}</p>}
          <p className="garden-moment-text">{moment.text}</p>
          <button className="button button-soft" type="button" onClick={findASurprise}>
            <span aria-hidden="true">✨</span> Xem một chuyện bất ngờ
          </button>
        </div>
      </section>

      <section className="garden-friends-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">NHỮNG NGƯỜI BẠN NHỎ</p>
            <h2>Ai muốn chơi cùng bạn?</h2>
          </div>
          <span className="soft-tag">Cả ba đều ở đây</span>
        </div>

        <div className="garden-friends-grid">
          {SPIRIT_PETS.map((pet) => (
            <article
              className={`garden-friend-card${moment.petId === pet.id ? ' garden-friend-card-active' : ''}`}
              key={pet.id}
            >
              <div className="friend-card-top">
                <PetPortrait emoji={pet.emoji} name={pet.name} petId={pet.id} className="friend-portrait" />
                <div>
                  <p className="eyebrow">{pet.subtitle}</p>
                  <h3>{pet.name}</h3>
                  <p className="friend-personality">{pet.personality}</p>
                </div>
              </div>
              <p className="friend-quirk">{pet.magicalQuirk}</p>
              <p className="friend-motion"><span aria-hidden="true">↝</span> {pet.motionDescription}</p>
              <div className="friend-actions" aria-label={`Chơi cùng ${pet.name}`}>
                {pet.actions.map((action) => (
                  <button
                    className="button button-primary friend-action"
                    key={action.id}
                    type="button"
                    onClick={() => playWith(pet, action)}
                    title={action.label}
                  >
                    <span aria-hidden="true">{action.emoji}</span>
                    {action.label}
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="small-note-card">
        <span className="note-icon" aria-hidden="true">🌿</span>
        <div>
          <strong>Cứ vui theo cách của bạn</strong>
          <p>Bạn có thể rời vườn bất cứ lúc nào. Không ai buồn, không có gì mất đi — lần sau khu vườn vẫn chào đón bạn.</p>
        </div>
      </section>
    </div>
  );
}
