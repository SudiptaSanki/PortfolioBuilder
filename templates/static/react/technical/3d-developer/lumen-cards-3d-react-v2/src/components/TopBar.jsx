import { useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export const NAV = [
  { id: 'editions', label: 'Editions' },
  { id: 'framing', label: 'Framing' },
  { id: 'provenance', label: 'Provenance' },
  { id: 'vault', label: 'Vault' },
  { id: 'reserve', label: 'Reserve' },
];

export default function TopBar({ scrolled, active, menuOpen, onMenuToggle, onMenuClose }) {
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onMenuClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, onMenuClose]);

  // The mobile panel is removed in the same tap that closes it, so the anchor's
  // own jump would be lost; scroll to the section explicitly once the panel has
  // left the DOM (two frames) so nothing cancels the smooth scroll.
  const jumpFromMenu = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    onMenuClose();
    if (!target) return;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 56);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top, behavior: reduce ? 'instant' : 'smooth' });
      });
    });
  };

  return (
    <header className={`top${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-menu' : ''}`} data-top>
      <div className="top-inner">
        <a className="wordmark" href="#top" aria-label="Lumen Atelier, back to top" onClick={onMenuClose}>
          <svg className="wordmark-mark" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 1.9 22.1 12 12 22.1 1.9 12Z" fill="none" stroke="currentColor" strokeWidth="1.3" />
            <path d="M12 7.3 16.7 12 12 16.7 7.3 12Z" fill="currentColor" />
          </svg>
          <span className="wordmark-text">
            Lumen <em>Atelier</em>
          </span>
        </a>

        <nav className="top-nav" aria-label="Primary">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} data-nav={n.id} aria-current={active === n.id ? 'true' : undefined}>
              {n.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="top-menu-btn"
          data-menu-toggle
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={onMenuToggle}
        >
          {menuOpen ? <X size={20} strokeWidth={1.8} aria-hidden="true" /> : <Menu size={20} strokeWidth={1.8} aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <>
          <button type="button" className="menu-scrim" aria-label="Close menu" tabIndex={-1} onClick={onMenuClose} />
          <nav id="mobile-nav" className="mobile-nav" aria-label="Primary, mobile">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                data-mobile-nav={n.id}
                aria-current={active === n.id ? 'true' : undefined}
                onClick={(e) => jumpFromMenu(e, n.id)}
              >
                {n.label}
              </a>
            ))}
            <p className="mobile-nav-note">
              Studio 4, 18 Rua do Farol, Lisbon. Viewings Tuesday to Saturday by appointment.
            </p>
          </nav>
        </>
      )}
    </header>
  );
}
