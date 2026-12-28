import { Moon, Sun } from 'lucide-react';
import { HERO_COPY, NAV } from '../data/albums.js';

export default function SiteHeader({ theme, onToggleTheme, layout, onLayout, stuck, activeSection }) {
  return (
    <header className={`site-header${stuck ? ' is-stuck' : ''}`} data-header>
      <a className="brand" href="#top" aria-label="SPIN ARCHIVE, back to top">
        <svg className="brand__mark" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9.1" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="12" cy="12" r="3.3" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="12" cy="12" r="1" fill="currentColor" />
          <path d="M12 2.9 A9.1 9.1 0 0 1 20.4 8.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="brand__name">SPIN ARCHIVE</span>
      </a>

      <nav className="site-nav" aria-label="Sections">
        {NAV.map((n) => (
          <a
            key={n.href}
            href={n.href}
            className={`site-nav__link${activeSection && `#${activeSection}` === n.href ? ' is-active' : ''}`}
            data-nav={n.href.slice(1)}
          >
            {n.label}
          </a>
        ))}
      </nav>

      <div className="header-controls">
        <div className="seg" role="group" aria-label={HERO_COPY.layoutLabel} data-layout-toggle>
          <button
            type="button"
            className={`seg__btn${layout === 'wave' ? ' is-on' : ''}`}
            aria-pressed={layout === 'wave'}
            data-layout="wave"
            onClick={() => onLayout('wave')}
          >
            {HERO_COPY.layoutWave}
          </button>
          <button
            type="button"
            className={`seg__btn${layout === 'shelf' ? ' is-on' : ''}`}
            aria-pressed={layout === 'shelf'}
            data-layout="shelf"
            onClick={() => onLayout('shelf')}
          >
            {HERO_COPY.layoutShelf}
          </button>
        </div>
        <button
          type="button"
          className="icon-btn theme-btn"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-pressed={theme === 'light'}
          data-theme-toggle
        >
          {theme === 'dark' ? <Sun size={17} strokeWidth={1.5} /> : <Moon size={17} strokeWidth={1.5} />}
        </button>
      </div>
    </header>
  );
}
