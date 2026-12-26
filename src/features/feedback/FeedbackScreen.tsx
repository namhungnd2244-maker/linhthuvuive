import { useState } from 'react';
import { createPlaytestFeedbackReport, serializePlaytestFeedback } from '../../domain/playtest/playtestFeedback';
import { PageHeader } from '../../shared/components/PageHeader';

export function FeedbackScreen() {
  const [enjoyment, setEnjoyment] = useState<number | null>(null);
  const [favoriteMoment, setFavoriteMoment] = useState('');
  const [discomfort, setDiscomfort] = useState('');
  const [nextWish, setNextWish] = useState('');
  const [notice, setNotice] = useState('');

  function exportFeedback() {
    try {
      const report = createPlaytestFeedbackReport({ enjoyment, favoriteMoment, discomfort, nextWish });
      const blob = new Blob([serializePlaytestFeedback(report)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'linh-thu-vien-gop-y.json';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setNotice('Đã tạo tệp góp ý trên thiết bị. Tệp chưa được gửi đi đâu cả.');
    } catch {
      setNotice('Không thể tạo tệp trong trình duyệt này. Bạn vẫn có thể bỏ qua góp ý.');
    }
  }

  return (
    <div className="screen-stack">
      <PageHeader
        kicker="NẾU BẠN MUỐN CHIA SẺ"
        title="Gửi khu vườn một lời góp ý"
        description="Không bắt buộc. Bạn có thể bỏ qua toàn bộ và tiếp tục chơi như bình thường."
      />

      <form className="feedback-card" onSubmit={(event) => { event.preventDefault(); exportFeedback(); }}>
        <fieldset className="feedback-rating">
          <legend>Khoảnh khắc này vui với bạn đến mức nào?</legend>
          <p className="feedback-helper">Chỉ là cảm nhận của bạn, không có điểm tốt hay xấu.</p>
          <div className="feedback-rating-options">
            {[1, 2, 3, 4, 5].map((value) => (
              <label className={enjoyment === value ? 'feedback-rating-choice feedback-rating-selected' : 'feedback-rating-choice'} key={value}>
                <input type="radio" name="enjoyment" value={value} checked={enjoyment === value} onChange={() => setEnjoyment(value)} />
                <span>{value}</span>
              </label>
            ))}
          </div>
          <div className="feedback-rating-ends"><span>Chưa vui lắm</span><span>Rất vui</span></div>
        </fieldset>

        <label className="feedback-field">
          <span>Khoảnh khắc nào bạn thích nhất?</span>
          <textarea value={favoriteMoment} maxLength={1200} rows={3} onChange={(event) => setFavoriteMoment(event.currentTarget.value)} placeholder="Ví dụ: Cáo Mây trốn rồi để lộ chiếc đuôi..." />
        </label>
        <label className="feedback-field">
          <span>Có điều gì làm bạn khó chịu, chán hoặc thấy bị ép không?</span>
          <textarea value={discomfort} maxLength={1200} rows={3} onChange={(event) => setDiscomfort(event.currentTarget.value)} placeholder="Bạn có thể để trống nếu không có." />
        </label>
        <label className="feedback-field">
          <span>Nếu muốn, bạn mong gặp điều gì trong vườn?</span>
          <textarea value={nextWish} maxLength={1200} rows={3} onChange={(event) => setNextWish(event.currentTarget.value)} placeholder="Một hành vi mới, góc vườn, trò chơi..." />
        </label>

        <div className="feedback-privacy">
          <span aria-hidden="true">🔒</span>
          <p>Không hỏi tên, email hay thông tin cá nhân. Góp ý chỉ được tải thành tệp trên thiết bị khi bạn chủ động bấm nút; game không tự gửi dữ liệu.</p>
        </div>
        <div className="feedback-actions">
          <button className="button button-primary" type="submit">Tải góp ý về máy</button>
          <button className="button button-soft" type="button" onClick={() => { setEnjoyment(null); setFavoriteMoment(''); setDiscomfort(''); setNextWish(''); setNotice('Đã xóa nội dung đang nhập.'); }}>Xóa nội dung</button>
        </div>
        <p className="notice" role="status" aria-live="polite">{notice}</p>
      </form>
      <p className="gentle-note">Bạn không cần gửi góp ý để được chơi. Cảm ơn vì đã ghé vườn, dù chỉ một chút.</p>
    </div>
  );
}
