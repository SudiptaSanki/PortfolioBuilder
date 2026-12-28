import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV } from '../data/site.js';

export default function SiteHeader({ stuck, activeSection }) {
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

  const handleNav = () => setMenuOpen(false);

  return (
    <header className={`site-header${stuck ? ' is-stuck' : ''}`}>
      <a className="site-header__mark" href="#hall" aria-label="Korsholm Sculpture Hall, back to the top">
        <span className="site-header__name">{BRAND.short}</span>
        <span className="site-header__sub">Sculpture Hall</span>
      </a>

      <nav className="site-header__nav" aria-label="Primary">
        {NAV.map((n) => {
          const active = activeSection === n.id;
          return (
            <a key={n.id} href={`#${n.id}`} className={`site-header__link${active ? ' is-active' : ''}`} aria-current={active ? 'location' : undefined}>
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
            <p className="menu-sheet__label">{BRAND.name}</p>
            <button type="button" className="icon-btn" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
              <X size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
          <nav className="menu-sheet__nav" aria-label="Menu">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={`menu-sheet__link${activeSection === n.id ? ' is-active' : ''}`}
                onClick={handleNav}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <p className="menu-sheet__foot">
            Havnegade 21, Aarhus C
            <br />
            Free entry, Tuesday to Sunday
          </p>
        </div>
      </dialog>
    </header>
  );
}
