import { SPIRIT_PETS } from '../../domain/pets/catalog';
import { PageHeader } from '../../shared/components/PageHeader';
import { PetPortrait } from '../../shared/components/PetPortrait';

export function PetsScreen() {
  return (
    <div className="screen-stack">
      <PageHeader
        kicker="MỖI BẠN MỘT CÁ TÍNH"
        title="Những người bạn trong vườn"
        description="Không có ai mạnh hơn hay quý hơn ai. Mỗi linh thú mang đến một kiểu niềm vui riêng."
      />

      <div className="pet-gallery">
        {SPIRIT_PETS.map((pet) => (
          <article className="pet-gallery-card" key={pet.id}>
            <PetPortrait emoji={pet.emoji} name={pet.name} petId={pet.id} className="gallery-portrait" />
            <div className="pet-gallery-copy">
              <p className="eyebrow">{pet.subtitle}</p>
              <h2>{pet.name}</h2>
              <p>{pet.personality}</p>
              <div className="motion-description"><strong>Cách bạn ấy chuyển động:</strong> {pet.motionDescription}</div>
              <div className="magical-quirk">
                <span aria-hidden="true">✨</span>
                <span>{pet.magicalQuirk}</span>
              </div>
              <p className="likes-line"><strong>Thích:</strong> {pet.likes.join(' · ')}</p>
              <div className="idle-list">
                <strong>Đôi khi bạn có thể bắt gặp:</strong>
                <ul>
                  {pet.idleBehaviors.slice(0, 2).map((behavior) => (
                    <li key={behavior}>{behavior}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="gentle-note">Sổ linh thú chỉ để bạn làm quen với các bạn nhỏ. Không có độ hiếm, cấp bậc hay điều kiện mở khóa.</p>
    </div>
  );
}
