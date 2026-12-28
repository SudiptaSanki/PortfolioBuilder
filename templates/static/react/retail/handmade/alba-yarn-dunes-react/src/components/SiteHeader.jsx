import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV } from '../data/site.js';
import useFocusTrap from '../hooks/useFocusTrap.js';

// Quiet fixed header: one wordmark, four plain text links on wide screens, and a
// single menu trigger that opens a native <dialog> sheet on narrow ones.
export default function SiteHeader({ stuck, activeSection }) {
  const dlgRef = useRef(null);
  const [open, setOpen] = useState(false);
  useFocusTrap(dlgRef);

  useEffect(() => {
    const d = dlgRef.current;
    if (!d) return;
    if (open && !d.open) {
      try {
        d.showModal();
      } catch (err) {
        d.setAttribute('open', '');
      }
    }
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', open);
    return () => document.documentElement.classList.remove('is-locked');
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header${stuck ? ' is-stuck' : ''}`}>
      <a className="site-header__mark" href="#top" aria-label="Alba &amp; Yarn, back to top">
        Alba <em>&amp;</em> Yarn
      </a>

      <nav className="site-header__nav" aria-label="Sections">
        {NAV.map((n) => (
          <a
            key={n.id}
            href={`#${n.id}`}
            aria-current={activeSection === n.id ? 'true' : undefined}
          >
            {n.label}
          </a>
        ))}
      </nav>

      <button
        type="button"
        className="icon-btn site-header__menu-btn"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <Menu size={22} strokeWidth={1.6} aria-hidden="true" />
      </button>

      <dialog
        ref={dlgRef}
        className="menu"
        aria-label="Menu"
        onClose={() => {
          if (open) close();
        }}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onPointerDown={(e) => {
          if (e.target === dlgRef.current) close();
        }}
      >
        <div className="menu__inner">
          <div className="menu__bar">
            <span className="menu__mark">
              Alba <em>&amp;</em> Yarn
            </span>
            <button type="button" className="icon-btn" aria-label="Close menu" onClick={close}>
              <X size={20} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
          <nav className="menu__nav" aria-label="Sections">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={close}>
                {n.label}
              </a>
            ))}
          </nav>
          <a className="menu__mail" href={`mailto:${BRAND.email}`}>
            {BRAND.email}
          </a>
        </div>
      </dialog>
    </header>
  );
}
