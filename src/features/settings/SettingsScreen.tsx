import { useState } from 'react';
import { useGame } from '../../application/game/GameProvider';
import { exportGameState } from '../../infrastructure/persistence/gameStorage';
import { PageHeader } from '../../shared/components/PageHeader';

export function SettingsScreen() {
  const { state, dispatch, reset } = useGame();
  const [notice, setNotice] = useState('');

  function exportData() {
    try {
      const blob = new Blob([exportGameState(state)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'linh-thu-vien-cai-dat.json';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setNotice('Đã tạo bản xuất cài đặt trên thiết bị.');
    } catch {
      setNotice('Trình duyệt không hỗ trợ xuất tệp trong phiên này.');
    }
  }

  function resetData() {
    const confirmed = window.confirm(
      'Đặt lại cài đặt trên thiết bị này? Hành động không thể hoàn tác.',
    );
    if (!confirmed) return;
    reset();
    setNotice('Đã đặt lại cài đặt. Khu vườn vẫn luôn chào đón bạn.');
  }

  return (
    <div className="screen-stack">
      <PageHeader
        kicker="THEO CÁCH BẠN THÍCH"
        title="Cài đặt"
        description="Một vài lựa chọn nhỏ để khu vườn dễ chịu hơn với bạn."
      />

      <section className="settings-card">
        <h2>Khả năng tiếp cận</h2>
        <label className="setting-row">
          <span>
            <strong>Giảm chuyển động</strong>
            <small>Giảm các chuyển động trang trí trong giao diện.</small>
          </span>
          <input
            type="checkbox"
            checked={state.settings.reducedMotion}
            onChange={(event) =>
              dispatch({
                type: 'settings/reduced-motion',
                enabled: event.currentTarget.checked,
              })
            }
          />
        </label>
      </section>

      <section className="settings-card">
        <h2>Dữ liệu trên thiết bị</h2>
        <p className="muted">Prototype chưa có tài khoản hoặc đồng bộ đám mây. Chỉ lưu lựa chọn giảm chuyển động và góc vườn mà bạn chủ động bấm lưu, trên trình duyệt này.</p>
        <div className="settings-actions">
          <button className="button button-primary" type="button" onClick={exportData}>
            Xuất cài đặt
          </button>
          <button className="button button-danger" type="button" onClick={resetData}>
            Đặt lại
          </button>
        </div>
        <p className="notice" aria-live="polite">{notice}</p>
      </section>

      <section className="settings-footnote">
        <strong>Lời hứa của Linh Thú Viên</strong>
        <p>Không có nhiệm vụ bắt buộc, thanh đói, năng lượng, streak, gacha, quảng cáo chen ngang hay hình phạt khi bạn nghỉ chơi.</p>
      </section>
    </div>
  );
}
