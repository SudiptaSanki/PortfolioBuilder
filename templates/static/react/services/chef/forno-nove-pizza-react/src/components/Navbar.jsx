import { useEffect, useRef, useState } from 'react';
import Magnetic from './Magnetic.jsx';
import { NAV_LINKS, VENUE } from '../data/site.js';

function FlameMark() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        d="M12.4 1.8c1.3 3 4.9 4.7 4.9 9.1a5.3 5.3 0 0 1-10.6 0c0-2 .8-3.3 2-4.6.1 1.7.8 2.6 1.7 3.1-.5-2.7.4-5.3 2-7.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

// Floating Dynamic Pill Navbar with magnetic links + live oven status.
export default function Navbar({ onReserve }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    document.documentElement.classList.add('menu-open');
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const t = window.setTimeout(() => {
      if (menuRef.current) menuRef.current.focus({ preventScroll: true });
    }, 30);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('menu-open');
    };
  }, [open]);

  const close = () => setOpen(false);
  const reserve = () => {
    setOpen(false);
    onReserve();
  };

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}`} data-nav>
      <div className="nav-pill">
        <a className="nav-brand" href="#home" aria-label="Forno Nove — back to top">
          <span className="nav-flame">
            <FlameMark />
          </span>
          <span className="nav-brand-word">
            Forno <b>Nove</b>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <Magnetic key={l.href} as="a" href={l.href} className="nav-link" strength={0.28}>
              {l.label}
            </Magnetic>
          ))}
        </nav>

        <div className="nav-right">
          <span className="nav-status" data-status title="The oven is lit. Kitchen open until 23:00.">
            <i className="status-dot" aria-hidden="true" />
            <span className="status-text">Oven Lit</span>
            <span className="status-sep">·</span>
            <span className="status-open">Open Till 23:00</span>
          </span>
          <Magnetic as="button" className="btn btn-ember btn-sm nav-cta" onClick={() => onReserve()} strength={0.18} data-reserve-cta>
            Reserve
          </Magnetic>
          <button
            type="button"
            className={`nav-burger${open ? ' is-open' : ''}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="mobile-menu" role="dialog" aria-modal="true" aria-label="Site menu" ref={menuRef} tabIndex={-1}>
          <nav className="mobile-nav" aria-label="Mobile">
            {NAV_LINKS.map((l, i) => (
              <a key={l.href} href={l.href} className="mobile-link" style={{ '--i': i }} onClick={close}>
                <span>{l.label}</span>
                <small>{['Build a pie', 'Pies, wine & catering menu', 'Private events', 'Chef & sourcing', 'Guest reviews'][i]}</small>
              </a>
            ))}
          </nav>
          <div className="mobile-foot">
            <div className="mobile-status">
              <i className="status-dot" aria-hidden="true" />
              Oven Lit · Open Till 23:00
            </div>
            <button type="button" className="btn btn-ember btn-lg mobile-reserve" onClick={reserve}>
              Reserve a table
            </button>
            <p className="mobile-contact">
              {VENUE.address}
              <br />
              <a href={VENUE.phoneHref}>{VENUE.phone}</a>
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
