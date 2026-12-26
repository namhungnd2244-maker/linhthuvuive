import { useState } from 'react';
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
