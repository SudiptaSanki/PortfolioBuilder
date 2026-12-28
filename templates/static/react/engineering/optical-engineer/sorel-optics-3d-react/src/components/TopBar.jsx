import { useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV } from '../data/content.js';
import Mark from './Mark.jsx';

export default function TopBar({ scrolled, active, menuOpen, onMenu }) {
  const btnRef = useRef(null);
  const menuRef = useRef(null);

  // Escape closes the mobile menu and returns focus to its trigger.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onMenu(false);
        if (btnRef.current) btnRef.current.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    if (menuRef.current) {
      const first = menuRef.current.querySelector('a');
      if (first) first.focus({ preventScroll: true });
    }
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, onMenu]);

  return (
    <>
      <header className={`topbar${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-menu' : ''}`}>
        <a className="brand" href="#top" aria-label="Sorel Optics — back to top">
          <Mark size={22} />
          <span className="brand-name">{BRAND.name}</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link${active === item.id ? ' is-active' : ''}`}
              data-nav={item.id}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          ref={btnRef}
          type="button"
          className="menu-btn"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => onMenu(!menuOpen)}
          data-menu-btn
        >
          {menuOpen ? (
            <>
              <X size={18} strokeWidth={2} /> Close
            </>
          ) : (
            <>
              <Menu size={18} strokeWidth={2} /> Menu
            </>
          )}
        </button>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
        data-menu
      >
        <nav className="mobile-nav" aria-label="Mobile">
          {NAV.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="mobile-link"
              style={{ '--i': i }}
              onClick={() => onMenu(false)}
              data-mobile-link={item.id}
            >
              <span className="mobile-link-index">0{i + 1}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <a href={`mailto:${BRAND.email}`} className="mono-link">
            {BRAND.email}
          </a>
          <p className="mobile-menu-note">Director &amp; optical artist · Working worldwide</p>
        </div>
      </div>
    </>
  );
}
