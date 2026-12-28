import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV } from '../data/site.js';

export default function SiteHeader({ stuck, activeSection, onReserveJump }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (menuOpen && !d.open) d.showModal();
    if (!menuOpen && d.open) d.close();
    document.documentElement.classList.toggle('is-menu-open', menuOpen);
  }, [menuOpen]);

  useEffect(
    () => () => {
      document.documentElement.classList.remove('is-menu-open');
    },
    []
  );

  const close = () => setMenuOpen(false);

  return (
    <header className={`site-header${stuck ? ' is-stuck' : ''}`}>
      <a className="site-header__mark" href="#top" aria-label="Vexor Instruments, back to the top">
        <span className="site-header__glyph" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <path d="M4 7.5h4.2l3.8 9 3.8-9H20" />
            <circle cx="12" cy="19" r="1.4" fill="currentColor" stroke="none" />
            <path d="M8.2 7.5 12 15l3.8-7.5" opacity="0.45" />
          </svg>
        </span>
        <span className="site-header__name">Vexor</span>
        <span className="site-header__sub">Instruments</span>
      </a>

      <nav className="site-header__nav" aria-label="Primary">
        {NAV.map((n) => {
          const active = activeSection === n.id;
          if (n.id === 'reserve') {
            return (
              <a
                key={n.id}
                href="#reserve"
                className={`site-header__link site-header__link--cta${active ? ' is-active' : ''}`}
                aria-current={active ? 'location' : undefined}
              >
                {n.label}
              </a>
            );
          }
          return (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`site-header__link${active ? ' is-active' : ''}`}
              aria-current={active ? 'location' : undefined}
            >
              {n.label}
            </a>
          );
        })}
      </nav>

      <button
        type="button"
        className="site-header__menu"
        aria-haspopup="dialog"
        aria-expanded={menuOpen}
        aria-label="Open menu"
        onClick={() => setMenuOpen(true)}
      >
        <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
        <span>Menu</span>
      </button>

      <dialog
        ref={dialogRef}
        className="menu-sheet"
        aria-label="Site menu"
        onClose={() => setMenuOpen(false)}
        onCancel={(e) => {
          e.preventDefault();
          setMenuOpen(false);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setMenuOpen(false);
        }}
      >
        <div className="menu-sheet__inner">
          <div className="menu-sheet__bar">
            <p className="menu-sheet__label">
              {BRAND.name}
              <span>Vexor R1</span>
            </p>
            <button type="button" className="icon-btn" aria-label="Close menu" onClick={close}>
              <X size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
          <nav className="menu-sheet__nav" aria-label="Menu">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={`menu-sheet__link${activeSection === n.id ? ' is-active' : ''}`}
                onClick={close}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <p className="menu-sheet__foot">
            {BRAND.address}
            <br />
            First run ships February 2027
          </p>
        </div>
      </dialog>
    </header>
  );
}
