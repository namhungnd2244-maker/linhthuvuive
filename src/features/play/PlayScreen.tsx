import { PageHeader } from '../../shared/components/PageHeader';

const PLAY_IDEAS = [
  {
    id: 'firefly',
    emoji: '✨',
    title: 'Đom Đóm Tinh Nghịch',
    description: 'Chạm bắt những đốm sáng đang nhảy múa trong khu vườn.',
    duration: 'Dự kiến 30–60 giây',
  },
  {
    id: 'leaf-slide',
    emoji: '🍃',
    title: 'Đường Trượt Lá',
    description: 'Cùng linh thú trượt trên một chiếc lá thật lớn.',
    duration: 'Dự kiến 30–90 giây',
  },
  {
    id: 'flower-treasure',
    emoji: '🌸',
    title: 'Tìm Kho Báu Hoa',
    description: 'Quan sát và tìm những món đồ dễ thương được giấu trong vườn.',
    duration: 'Dự kiến 30–90 giây',
  },
];

export function PlayScreen() {
  return (
    <div className="screen-stack">
      <PageHeader
        kicker="CHƠI MỘT CHÚT CŨNG ĐỦ VUI"
        title="Phòng trò vui"
        description="Những trò ngắn, dễ học và không phạt khi bạn chơi chưa tốt. Đây là khung ý tưởng, chưa mở gameplay."
      />
      <div className="play-grid">
        {PLAY_IDEAS.map((idea) => (
          <article className="play-card" key={idea.id}>
            <div className="play-emoji" aria-hidden="true">{idea.emoji}</div>
            <div>
              <span className="muted-tag">Đang chuẩn bị</span>
              <h2>{idea.title}</h2>
              <p>{idea.description}</p>
              <small>{idea.duration}</small>
            </div>
          </article>
        ))}
      </div>
      <div className="kindness-banner">
        <span aria-hidden="true">💛</span>
        <p>Không có thắng–thua làm bạn xấu hổ. Mục tiêu là có một khoảnh khắc vui.</p>
      </div>
    </div>
  );
}
