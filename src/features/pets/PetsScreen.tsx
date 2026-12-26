import { useGame } from '../../application/game/GameProvider';
import { SPIRIT_PETS } from '../../domain/pets/catalog';
import { PageHeader } from '../../shared/components/PageHeader';
import { PetPortrait } from '../../shared/components/PetPortrait';

export function PetsScreen() {
  const { state, dispatch } = useGame();

  return (
    <div className="screen-stack">
      <PageHeader
        kicker="NHỮNG NGƯỜI BẠN NHỎ"
        title="Sổ linh thú"
        description="Mỗi linh thú có một cá tính riêng. Không có linh thú nào quý giá hơn vì độ mạnh hay độ hiếm."
      />

      <div className="pet-grid">
        {SPIRIT_PETS.map((pet) => {
          const isOwned = state.unlockedPetIds.includes(pet.id);
          const isSelected = state.selectedPetId === pet.id;

          return (
            <article className={`pet-card ${isSelected ? 'pet-card-selected' : ''}`} key={pet.id}>
              <PetPortrait emoji={pet.emoji} name={pet.name} />
              <div className="pet-card-copy">
                <p className="eyebrow">{pet.subtitle}</p>
                <h2>{pet.name}</h2>
                <p>{pet.introduction}</p>
                <p className="muted">{pet.personality}</p>
              </div>
              {isOwned ? (
                <button
                  className={isSelected ? 'button button-soft' : 'button button-primary'}
                  type="button"
                  disabled={isSelected}
                  onClick={() => dispatch({ type: 'pet/select', petId: pet.id })}
                >
                  {isSelected ? 'Đang đồng hành' : 'Chọn làm bạn'}
                </button>
              ) : (
                <span className="soft-tag">Đang được vun trồng</span>
              )}
            </article>
          );
        })}
      </div>
      <p className="gentle-note">Các thẻ “Đang được vun trồng” là bản xem trước ý tưởng, chưa phải nội dung có thể mở khóa hoặc mua.</p>
    </div>
  );
}
