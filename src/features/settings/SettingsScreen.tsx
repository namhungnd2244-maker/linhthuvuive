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
      link.download = 'linh-thu-vien-du-lieu-cuc-bo.json';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setNotice('Đã tạo bản xuất dữ liệu cục bộ.');
    } catch {
      setNotice('Trình duyệt không hỗ trợ xuất tệp trong phiên này.');
    }
  }

  function resetData() {
    const confirmed = window.confirm(
      'Đặt lại lựa chọn linh thú và cài đặt trên thiết bị này? Hành động không thể hoàn tác.',
    );
    if (!confirmed) return;
    reset();
    setNotice('Đã đặt lại dữ liệu cục bộ. Khu vườn vẫn luôn chào đón bạn.');
  }

  return (
    <div className="screen-stack">
      <PageHeader
        kicker="THEO CÁCH BẠN THÍCH"
        title="Cài đặt"
        description="Bạn có thể tùy chỉnh trải nghiệm, xuất dữ liệu hoặc đặt lại dữ liệu trên thiết bị."
      />

      <section className="settings-card">
        <h2>Trải nghiệm</h2>
        <label className="setting-row">
          <span>
            <strong>Âm thanh</strong>
            <small>Mặc định tắt. Bạn tự chọn khi muốn nghe.</small>
          </span>
          <input
            type="checkbox"
            checked={state.settings.soundEnabled}
            onChange={(event) =>
              dispatch({ type: 'settings/sound', enabled: event.currentTarget.checked })
            }
          />
        </label>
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
        <p className="muted">Prototype chưa có tài khoản hoặc đồng bộ đám mây. Dữ liệu chỉ được lưu cục bộ trên trình duyệt.</p>
        <div className="settings-actions">
          <button className="button button-primary" type="button" onClick={exportData}>
            Xuất dữ liệu
          </button>
          <button className="button button-danger" type="button" onClick={resetData}>
            Đặt lại dữ liệu
          </button>
        </div>
        <p className="notice" aria-live="polite">{notice}</p>
      </section>

      <section className="settings-footnote">
        <strong>Cam kết của Linh Thú Viên</strong>
        <p>Không có streak, nhiệm vụ ép buộc, thanh đói, năng lượng, gacha, quảng cáo chen ngang hoặc hình phạt khi bạn nghỉ chơi.</p>
      </section>
    </div>
  );
}
