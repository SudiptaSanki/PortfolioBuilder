import React, { useEffect, useRef } from 'react';
import TracksView from './TracksView.jsx';
import AboutView from './AboutView.jsx';
import ContactView from './ContactView.jsx';

const STAFF = [15, 26, 37, 50, 63, 74, 85];
const TABS = [
  { id: 'score', no: '01', label: 'Score', hint: 'RETURN' },
  { id: 'tracks', no: '02', label: 'Tracks', hint: '08' },
  { id: 'about', no: '03', label: 'About', hint: '3 LINES' },
  { id: 'contact', no: '04', label: 'Contact', hint: 'OPEN' }
];

export default function MenuOverlay({ tab, onSelectTab, onOpenCase }) {
  const overlayRef = useRef(null);

  useEffect(() => {
    if (overlayRef.current) {
      overlayRef.current.focus({ preventScroll: true });
    }
  }, []);

  return (
    <div
      id="menu-overlay"
      ref={overlayRef}
      className="menu-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Sora Kurosawa — index"
      tabIndex={-1}
      data-testid="menu-overlay"
      data-tab={tab}
    >
      {/* inverted staff echo */}
      <div className="menu-staff" aria-hidden="true">
        {STAFF.map((top) => (
          <span key={top} className="menu-staff-line" style={{ top: `${top}%` }} />
        ))}
      </div>

      <header className="menu-head">
        <span className="mono menu-eyebrow">INDEX — SORA KUROSAWA</span>
        <span className="mono menu-eyebrow menu-eyebrow--right">SCORE 2026 · 08 TRACKS · 01 DESIGNER</span>
      </header>

      <div className="menu-body">
        <nav className="menu-nav" aria-label="Index sections">
          {TABS.map((t) => {
            const current = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                className={`menu-tab ${current ? 'is-current' : ''}`}
                data-testid={`menu-tab-${t.id}`}
                aria-current={current ? 'page' : undefined}
                onClick={() => onSelectTab(t.id)}
              >
                <span className="menu-tab-no mono">{t.no}</span>
                <span className="menu-tab-name">{t.label}</span>
                <span className="menu-tab-hint mono">{t.hint}</span>
              </button>
            );
          })}
        </nav>

        <div className="menu-panel" data-tab={tab} data-testid="menu-panel">
          {tab === 'tracks' && <TracksView onOpen={onOpenCase} />}
          {tab === 'about' && <AboutView />}
          {tab === 'contact' && <ContactView />}
        </div>
      </div>
    </div>
  );
}
