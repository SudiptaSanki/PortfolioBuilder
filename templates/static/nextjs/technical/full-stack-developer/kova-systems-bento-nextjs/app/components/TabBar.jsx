'use client';

import NotchMark from './NotchMark';

export default function TabBar({ tab, stuck, onNav, onOpenCV, onTop }) {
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
          <a
            href="#work"
            className={`tab${tab === 'work' ? ' is-active' : ''}`}
            aria-current={tab === 'work' ? 'true' : undefined}
            data-testid="tab-work"
            onClick={(e) => handleSection(e, 'work')}
          >
            <span>Work</span>
            <i className="tab__dot" aria-hidden="true" />
          </a>
          <a
            href="#play"
            className={`tab${tab === 'play' ? ' is-active' : ''}`}
            aria-current={tab === 'play' ? 'true' : undefined}
            data-testid="tab-play"
            onClick={(e) => handleSection(e, 'play')}
          >
            <span>Play</span>
            <i className="tab__dot" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="tab tab--btn"
            aria-haspopup="dialog"
            data-testid="tab-cv"
            onClick={onOpenCV}
          >
            <span>CV</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
