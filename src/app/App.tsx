/**
 * Block 00 — application shell only.
 * The first playable interaction is intentionally deferred to Block 01.
 */
export default function App() {
  return (
    <main className="app-shell">
      <header className="brand-header" aria-label="Linh Thú Viên">
        <div className="brand-mark" aria-hidden="true">✿</div>
        <div>
          <p className="eyebrow">MỘT KHU VƯỜN NHỎ · VÔ VÀN NIỀM VUI</p>
          <h1>Linh Thú Viên</h1>
        </div>
      </header>

      <section className="welcome-card" aria-labelledby="welcome-title">
        <div className="garden-scene" aria-hidden="true">
          <span className="sun sun-one" />
          <span className="cloud cloud-one" />
          <span className="cloud cloud-two" />
          <span className="hill hill-back" />
          <span className="hill hill-front" />
          <span className="flower flower-one">✿</span>
          <span className="flower flower-two">✿</span>
          <span className="flower flower-three">✿</span>
          <div className="pet-stone">
            <span className="pet-emoji">🐺</span>
            <span className="pet-sparkle sparkle-one">✦</span>
            <span className="pet-sparkle sparkle-two">✧</span>
          </div>
        </div>

        <div className="welcome-copy">
          <p className="welcome-kicker">CHÀO MỪNG BẠN GHÉ VƯỜN</p>
          <h2 id="welcome-title">Một nơi để thảnh thơi và mỉm cười.</h2>
          <p className="welcome-description">
            Sói Xám Bạc đang chờ được làm quen. Khu vườn đang được vun trồng
            từng chút một — không vội, không nhiệm vụ, không áp lực.
          </p>
          <div className="pet-note">
            <span className="pet-note-icon" aria-hidden="true">🐾</span>
            <span>
              <strong>Sói Xám Bạc</strong>
              <small>Linh thú khởi nguồn · Điềm tĩnh và tò mò</small>
            </span>
            <span className="coming-soon">SẮP GẶP</span>
          </div>
        </div>
      </section>

      <footer className="gentle-footer">
        <p>Vào chơi một chút — vui cả ngày.</p>
        <span>Khung nền ban đầu · Gameplay sẽ được bổ sung sau khi kiểm chứng.</span>
      </footer>
    </main>
  );
}
