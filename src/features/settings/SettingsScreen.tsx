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
    const confirmed = window.confirm('Đặt lại các lựa chọn trên thiết bị này? Hành động không thể hoàn tác.');
    if (!confirmed) return;
    reset();
    setNotice('Đã đặt lại các lựa chọn. Khu vườn vẫn luôn chào đón bạn.');
  }

  function updatePreference(key: 'reducedMotion' | 'soundEffects' | 'highContrast' | 'largeText', enabled: boolean) {
    switch (key) {
      case 'reducedMotion': dispatch({ type: 'settings/reduced-motion', enabled }); break;
      case 'soundEffects': dispatch({ type: 'settings/sound-effects', enabled }); break;
      case 'highContrast': dispatch({ type: 'settings/high-contrast', enabled }); break;
      case 'largeText': dispatch({ type: 'settings/large-text', enabled }); break;
    }
  }

  const preferences = [
    {
      key: 'reducedMotion' as const,
      title: 'Giảm chuyển động',
      description: 'Tắt hoặc giảm hoạt ảnh trang trí.',
      action: 'settings/reduced-motion' as const,
    },
    {
      key: 'soundEffects' as const,
      title: 'Âm thanh vui',
      description: 'Âm thanh nhỏ chỉ phát sau khi bạn chạm; mặc định tắt.',
      action: 'settings/sound-effects' as const,
    },
    {
      key: 'highContrast' as const,
      title: 'Tương phản cao',
      description: 'Làm rõ chữ, đường viền và trạng thái điều khiển.',
      action: 'settings/high-contrast' as const,
    },
    {
      key: 'largeText' as const,
      title: 'Chữ lớn hơn',
      description: 'Tăng cỡ chữ giao diện để dễ đọc.',
      action: 'settings/large-text' as const,
    },
  ];

  return (
    <div className="screen-stack">
      <PageHeader kicker="THEO CÁCH BẠN THÍCH" title="Cài đặt" description="Bạn có thể điều chỉnh khu vườn để dễ chịu hơn. Mọi lựa chọn đều có thể đổi lại." />

      <section className="settings-card" aria-labelledby="comfort-settings-title">
        <h2 id="comfort-settings-title">Cảm giác và khả năng tiếp cận</h2>
        {preferences.map((preference) => (
          <label className="setting-row" key={preference.key}>
            <span>
              <strong>{preference.title}</strong>
              <small>{preference.description}</small>
            </span>
            <input
              type="checkbox"
              checked={state.settings[preference.key]}
              onChange={(event) => dispatch({
                type: preference.action,
                enabled: event.currentTarget.checked,
              })}
            />
          </label>
        ))}
        <p className="settings-hint">Âm thanh không tự phát khi mở game. Bạn có thể chơi trọn vẹn khi tắt âm thanh hoặc chuyển động.</p>
      </section>

      <section className="settings-card" aria-labelledby="data-settings-title">
        <h2 id="data-settings-title">Dữ liệu trên thiết bị</h2>
        <p className="muted">Không cần tài khoản hoặc đồng bộ đám mây. Game chỉ lưu các lựa chọn cài đặt và góc vườn bạn chủ động lưu trong trình duyệt này.</p>
        <div className="settings-actions">
          <button className="button button-primary" type="button" onClick={exportData}>Xuất cài đặt</button>
          <button className="button button-danger" type="button" onClick={resetData}>Đặt lại cài đặt</button>
        </div>
        <p className="notice" role="status" aria-live="polite">{notice}</p>
      </section>

      <section className="settings-footnote">
        <strong>Lời hứa của Linh Thú Viên</strong>
        <p>Không có nhiệm vụ bắt buộc, thanh đói, năng lượng, streak, gacha, quảng cáo chen ngang hay hình phạt khi bạn nghỉ chơi.</p>
      </section>
    </div>
  );
}
