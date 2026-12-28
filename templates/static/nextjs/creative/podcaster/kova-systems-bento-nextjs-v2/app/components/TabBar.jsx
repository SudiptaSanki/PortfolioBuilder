'use client';

import NotchMark from './NotchMark';

const TABS = [
  { id: 'work', label: 'Work' },
  { id: 'play', label: 'Play' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function TabBar({ tab, stuck, onNav, onTop }) {
  const handleSection = (e, id) => {
    e.preventDefault();
    onNav(id);
  };

  return (
    <header className={`tabbar${stuck ? ' is-stuck' : ''}`} data-testid="tabbar">
      <div className="tabbar__tab">
        <a
          className="wordmark"
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onTop();
          }}
          aria-label="Kova Systems, back to top"
        >
          <NotchMark className="wordmark__mark" />
          <span className="wordmark__text">Kova Systems</span>
        </a>
        <nav className="tabs" aria-label="Portfolio sections">
          {TABS.map((t) => (
            <a
              key={t.id}
              href={`#${t.id}`}
              className={`tab${tab === t.id ? ' is-active' : ''}`}
              aria-current={tab === t.id ? 'true' : undefined}
              data-testid={`tab-${t.id}`}
              onClick={(e) => handleSection(e, t.id)}
            >
              <span>{t.label}</span>
              <i className="tab__dot" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
