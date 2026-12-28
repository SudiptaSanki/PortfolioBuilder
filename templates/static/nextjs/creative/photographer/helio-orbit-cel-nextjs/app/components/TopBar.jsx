'use client';

function Mark() {
  return (
    <svg className="topbar__mark" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="6.5" />
      <ellipse cx="20" cy="20" rx="17" ry="6.4" transform="rotate(-24 20 20)" />
      <ellipse cx="20" cy="20" rx="15" ry="10.5" transform="rotate(38 20 20)" />
      <circle className="topbar__mark-dot" cx="35.4" cy="13.4" r="2.2" />
    </svg>
  );
}

/* Quiet top bar: one wordmark, one index button. Everything else lives in the story. */
export default function TopBar({ menuOpen, onBrand, onMenu }) {
  return (
    <header className="topbar" data-testid="topbar">
      <a
        className="topbar__brand"
        href="#ignition"
        onClick={(e) => {
          e.preventDefault();
          onBrand();
        }}
        aria-label="Helio & Orbit — back to the beginning"
        data-testid="brand-link"
      >
        <Mark />
        <span className="topbar__word">Helio <em>&amp;</em> Orbit</span>
      </a>

      <button
        type="button"
        className="topbar__menu-btn"
        data-testid="menu-button"
        aria-expanded={menuOpen}
        aria-controls="site-menu"
        aria-label={menuOpen ? 'Close index' : 'Open index'}
        onClick={onMenu}
      >
        <span>Index</span>
        <span className="topbar__bars" aria-hidden="true"><i /><i /></span>
      </button>
    </header>
  );
}
