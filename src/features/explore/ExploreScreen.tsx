import { useState } from 'react';
import {
  chooseBackdrop,
  createGardenStudio,
  GARDEN_BACKDROPS,
  GARDEN_COMPANIONS,
  GARDEN_DECORATIONS,
  toggleCompanion,
  toggleDecoration,
} from '../../domain/creativity/gardenStudio';
import { loadGardenStudio, saveGardenStudio } from '../../infrastructure/persistence/gardenStudioStorage';
import { PageHeader } from '../../shared/components/PageHeader';

const GARDEN_SPOTS = [
  {
    id: 'flower-bed',
    name: 'Luống Hoa Thì Thầm',
    emoji: '🌷',
    description: 'Những bông hoa nhỏ đang nghiêng mình trong gió.',
    discoveries: [
      'Một chú bướm vừa đậu lên cánh hoa rồi khẽ xòe cánh.',
      'Có một giọt sương tròn xoe, phản chiếu cả khu vườn.',
      'Một cánh hoa rơi xuống đúng chiếc mũi đang tò mò của Cáo Mây.',
    ],
  },
  {
    id: 'little-pond',
    name: 'Hồ Nước Lấp Lánh',
    emoji: '🪷',
    description: 'Mặt nước yên ả, vài chiếc lá trôi thật chậm.',
    discoveries: [
      'Một chú cá nhỏ ngoi lên tạo thành ba vòng tròn trên mặt hồ.',
      'Chiếc lá sen khẽ rung khi Nghê Con bước tới gần.',
      'Ánh nắng nhảy múa trên mặt nước như những hạt kim tuyến.',
    ],
  },
  {
    id: 'old-tree',
    name: 'Gốc Cây Kể Chuyện',
    emoji: '🌳',
    description: 'Một gốc cây già có chỗ ngồi rất êm.',
    discoveries: [
      'Một chiếc lông bạc nằm cạnh rễ cây. Có lẽ Sói vừa đi qua.',
      'Trong hốc cây có một chiếc chuông gió bé xíu.',
      'Bóng cây tạo thành hình một chú thỏ đang ngủ.',
    ],
  },
  {
    id: 'cloud-hill',
    name: 'Đồi Mây Nhỏ',
    emoji: '☁️',
    description: 'Gió mát và những đám mây trôi ngang tầm mắt.',
    discoveries: [
      'Đám mây vừa rồi trông giống hệt chiếc đuôi của Cáo Mây!',
      'Một cơn gió nhẹ đưa chiếc lá bay vòng quanh bạn.',
      'Từ đây có thể nhìn thấy cả ba người bạn trong vườn.',
    ],
  },
];

export function ExploreScreen() {
  const [moments, setMoments] = useState<Record<string, number>>({});
  const [discovery, setDiscovery] = useState('Khu vườn còn nhiều điều nhỏ bé đang chờ bạn để ý.');
  const [studio, setStudio] = useState(() => loadGardenStudio());
  const [studioNotice, setStudioNotice] = useState('');

  function lookAround(spotId: string) {
    const spot = GARDEN_SPOTS.find((item) => item.id === spotId);
    if (!spot) return;
    const index = moments[spotId] ?? 0;
    setDiscovery(spot.discoveries[index % spot.discoveries.length] ?? spot.description);
    setMoments((current) => ({ ...current, [spotId]: index + 1 }));
  }

  return (
    <div className="screen-stack">
      <PageHeader
        kicker="ĐI DẠO THẬT CHẬM"
        title="Những góc nhỏ trong vườn"
        description="Không có bản đồ nhiệm vụ. Chỉ là vài nơi xinh xắn để ghé qua khi bạn tò mò."
      />

      <section className="garden-studio-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">GÓC SÁNG TẠO</p>
            <h2>Sắp một góc vườn theo ý bạn</h2>
          </div>
          <span className="soft-tag">Thích thì đổi, không có mẫu đúng</span>
        </div>

        <div className="studio-print-area">
          <div className={`studio-stage studio-backdrop-${studio.backdrop}`} role="img" aria-label="Góc vườn do bạn tự sắp đặt">
            <span className="studio-sun" aria-hidden="true" />
            <div className="studio-decorations" aria-hidden="true">
              {GARDEN_DECORATIONS.filter((item) => studio.decorations.includes(item.id)).map((item, index) => (
                <span className={`studio-decoration studio-decoration-${index + 1}`} key={item.id}>{item.emoji}</span>
              ))}
            </div>
            <div className="studio-companions" aria-hidden="true">
              {GARDEN_COMPANIONS.filter((pet) => studio.companions.includes(pet.id)).map((pet) => (
                <span className={`studio-companion studio-companion-${pet.id}`} key={pet.id} title={pet.name}>{pet.emoji}</span>
              ))}
              {studio.companions.length === 0 && <span className="studio-empty">Một góc vườn yên bình 🌿</span>}
            </div>
            <span className="studio-caption">Góc nhỏ của riêng bạn ✿</span>
          </div>
        </div>

        <div className="studio-controls">
          <div className="studio-control-group">
            <strong>Chọn khung cảnh</strong>
            <div className="studio-choice-row">
              {GARDEN_BACKDROPS.map((backdrop) => (
                <button
                  aria-pressed={studio.backdrop === backdrop.id}
                  className={studio.backdrop === backdrop.id ? 'studio-choice studio-choice-active' : 'studio-choice'}
                  key={backdrop.id}
                  type="button"
                  onClick={() => setStudio((current) => chooseBackdrop(current, backdrop.id))}
                >
                  {backdrop.label}
                </button>
              ))}
            </div>
          </div>

          <div className="studio-control-group">
            <strong>Thêm hoặc bớt đồ trang trí</strong>
            <div className="studio-choice-row">
              {GARDEN_DECORATIONS.map((item) => (
                <button
                  aria-pressed={studio.decorations.includes(item.id)}
                  className={studio.decorations.includes(item.id) ? 'studio-choice studio-choice-active' : 'studio-choice'}
                  key={item.id}
                  type="button"
                  onClick={() => setStudio((current) => toggleDecoration(current, item.id))}
                >
                  <span aria-hidden="true">{item.emoji}</span> {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="studio-control-group">
            <strong>Mời bạn nhỏ vào khung hình</strong>
            <div className="studio-choice-row">
              {GARDEN_COMPANIONS.map((pet) => (
                <button
                  aria-pressed={studio.companions.includes(pet.id)}
                  className={studio.companions.includes(pet.id) ? 'studio-choice studio-choice-active' : 'studio-choice'}
                  key={pet.id}
                  type="button"
                  onClick={() => setStudio((current) => toggleCompanion(current, pet.id))}
                >
                  <span aria-hidden="true">{pet.emoji}</span> {pet.name}
                </button>
              ))}
            </div>
          </div>

          <div className="studio-actions">
            <button className="button button-soft" type="button" onClick={() => {
              const scene = createGardenStudio();
              setStudio(scene);
              setStudioNotice(saveGardenStudio(scene) ? 'Góc vườn đã được đặt lại và lưu trên thiết bị.' : 'Đã đặt lại trong phiên này; trình duyệt chưa cho phép lưu.');
            }}>
              Đặt lại góc vườn
            </button>
            <button className="button button-primary" type="button" onClick={() => setStudioNotice(saveGardenStudio(studio) ? 'Đã lưu góc vườn trên thiết bị này.' : 'Không thể lưu trong trình duyệt này; bạn vẫn có thể in cảnh.')}>
              Lưu góc vườn
            </button>
            <button className="button button-soft" type="button" onClick={() => window.print()}>
              In / lưu thành PDF
            </button>
          </div>
          <p className="studio-hint">Chỉ những gì bạn chủ động lưu mới được giữ trên thiết bị này. Bạn có thể đổi hoặc đặt lại bất cứ lúc nào.</p>
          <p className="studio-hint" role="status" aria-live="polite">{studioNotice}</p>
        </div>
      </section>

      <section className="discovery-note" aria-live="polite">
        <span aria-hidden="true">🔎</span>
        <p>{discovery}</p>
      </section>

      <div className="garden-spots-grid">
        {GARDEN_SPOTS.map((spot) => (
          <article className="garden-spot-card" key={spot.id}>
            <div className="spot-art" aria-hidden="true">{spot.emoji}</div>
            <div className="spot-copy">
              <h2>{spot.name}</h2>
              <p>{spot.description}</p>
              <button className="button button-soft" type="button" onClick={() => lookAround(spot.id)}>
                Ngắm quanh đây
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
