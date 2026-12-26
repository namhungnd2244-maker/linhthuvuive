import { PageHeader } from '../../shared/components/PageHeader';

const AREAS = [
  {
    id: 'sunny-meadow',
    name: 'Đồng Cỏ Nắng',
    emoji: '🌼',
    description: 'Một bãi cỏ mềm, hoa nhỏ đung đưa và ánh nắng dịu.',
    status: 'Góc vườn khởi đầu',
    active: true,
  },
  {
    id: 'firefly-wood',
    name: 'Rừng Đom Đóm',
    emoji: '✨',
    description: 'Những đốm sáng bé xíu và lối đi dưới tán cây.',
    status: 'Ý tưởng đang vun trồng',
    active: false,
  },
  {
    id: 'rainbow-stream',
    name: 'Suối Cầu Vồng',
    emoji: '🌈',
    description: 'Một nơi để nghe tiếng nước và chơi cùng những viên sỏi.',
    status: 'Ý tưởng đang vun trồng',
    active: false,
  },
  {
    id: 'cloud-lotus',
    name: 'Hồ Sen Mây',
    emoji: '🪷',
    description: 'Mặt hồ yên ả, hoa sen và những chiếc lá trôi chầm chậm.',
    status: 'Ý tưởng đang vun trồng',
    active: false,
  },
];

export function ExploreScreen() {
  return (
    <div className="screen-stack">
      <PageHeader
        kicker="ĐI DẠO THẬT CHẬM"
        title="Những góc vườn"
        description="Khám phá bằng sự tò mò, không bằng danh sách nhiệm vụ hay đồng hồ đếm ngược."
      />
      <div className="area-grid">
        {AREAS.map((area) => (
          <article className="area-card" key={area.id}>
            <div className="area-illustration" aria-hidden="true">{area.emoji}</div>
            <div>
              <span className={area.active ? 'soft-tag' : 'muted-tag'}>{area.status}</span>
              <h2>{area.name}</h2>
              <p>{area.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
