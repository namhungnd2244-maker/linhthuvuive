import { useEffect, useRef, useState } from 'react';
import { GameProvider, useGame } from '../application/game/GameProvider';
import { ExploreScreen } from '../features/explore/ExploreScreen';
import { GardenScreen } from '../features/garden/GardenScreen';
import { PetsScreen } from '../features/pets/PetsScreen';
import { PlayScreen } from '../features/play/PlayScreen';
import { SettingsScreen } from '../features/settings/SettingsScreen';
import { FeedbackScreen } from '../features/feedback/FeedbackScreen';
import { NAVIGATION_ITEMS, type PageId } from './navigation';

function AppFrame() {
  const [activePage, setActivePage] = useState<PageId>('garden');
  const mainRef = useRef<HTMLElement>(null);
  const { state } = useGame();

  useEffect(() => {
    mainRef.current?.focus();
  }, [activePage]);

  function renderPage() {
    switch (activePage) {
      case 'garden': return <GardenScreen />;
      case 'pets': return <PetsScreen />;
      case 'explore': return <ExploreScreen />;
      case 'play': return <PlayScreen />;
      case 'feedback': return <FeedbackScreen />;
      case 'settings': return <SettingsScreen />;
      default: {
        const exhaustive: never = activePage;
        return exhaustive;
      }
    }
  }

  const classes = [
    'app',
    state.settings.reducedMotion ? 'app-reduced-motion' : '',
    state.settings.highContrast ? 'app-high-contrast' : '',
    state.settings.largeText ? 'app-large-text' : '',
  ].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      <a className="skip-link" href="#main-content">Bỏ qua điều hướng, đến nội dung</a>
      <div className="page-backdrop" aria-hidden="true" />
      <header className="app-topbar">
        <a className="brand" href="#garden" onClick={(event) => { event.preventDefault(); setActivePage('garden'); }}>
          <span className="brand-symbol" aria-hidden="true">✿</span>
          <span><strong>Linh Thú Viên</strong><small>Một khu vườn nhỏ · Vô vàn niềm vui</small></span>
        </a>
        <span className="topbar-promise"><span aria-hidden="true">☀</span> Vui vẻ là số 1</span>
      </header>

      <nav className="main-navigation" aria-label="Điều hướng chính">
        {NAVIGATION_ITEMS.map((item) => (
          <button
            aria-current={activePage === item.id ? 'page' : undefined}
            className={activePage === item.id ? 'nav-item nav-item-active' : 'nav-item'}
            key={item.id}
            type="button"
            onClick={() => setActivePage(item.id)}
          >
            <span aria-hidden="true">{item.emoji}</span><span>{item.label}</span>
          </button>
        ))}
      </nav>

      <main className="main-content" id="main-content" ref={mainRef} tabIndex={-1} aria-label="Nội dung Linh Thú Viên" key={activePage}>
        {renderPage()}
      </main>

      <footer className="app-footer">
        <span>Vào chơi một chút — vui cả ngày.</span>
        <span>Không vội · Không áp lực · Luôn được chào đón</span>
      </footer>
    </div>
  );
}

export default function App() {
  return <GameProvider><AppFrame /></GameProvider>;
}
