import { useCallback, useEffect, useRef, useState } from 'react';
import IndexMenu from './IndexMenu';

const NAV_LINKS = [
  { href: '#lookbook', label: 'Lookbook' },
  { href: '#commissions', label: 'Commissions' },
  { href: '#archive', label: 'Archive' },
  { href: '#studio', label: 'Studio' }
];

export default function Navbar({ onOpenFitting, reduced }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 26);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = useCallback((restoreFocus) => {
    setOpen(false);
    if (restoreFocus && toggleRef.current) {
      setTimeout(() => toggleRef.current && toggleRef.current.focus(), 40);
    }
  }, []);

  const toggleMenu = () => {
    setOpen((v) => {
      const next = !v;
      if (!next && toggleRef.current) setTimeout(() => toggleRef.current && toggleRef.current.focus(), 40);
      return next;
    });
  };

  const bookFromNav = () => {
    setOpen(false);
    onOpenFitting({ interest: 'Private Fitting' });
  };

  const handleAnchor = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (!el) return;
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY,
      behavior: reduced ? 'auto' : 'smooth'
    });
  };

  return (
    <>
      <header className={`site-nav${scrolled ? ' is-scrolled' : ''}`} data-site-nav>
        <div className="site-nav-inner">
          <a
            href="#hero"
            className="brand"
            onClick={(e) => handleAnchor(e, '#hero')}
            data-cursor-label="TOP"
            aria-label="Soraia Atelier — back to top"
          >
            <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
              <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeOpacity=".22" strokeDasharray="2.5 3" />
              <path d="M25.5 12.5c-8 0-10.5 4.6-10.5 7.4 0 6.8 12 4 12 9.1 0 2.4-2.8 3.5-6.3 3.5-3.4 0-5.8-1.1-7.4-2.9" fill="none" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="28.6" cy="10.4" r="1.9" fill="#FB7185" />
            </svg>
            <span className="brand-text">
              <span className="brand-word">SORAIA</span>
              <span className="brand-sub">ATELIER</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="nav-link"
                onClick={(e) => handleAnchor(e, l.href)}
                data-cursor-label="VIEW"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <span className="nav-status" aria-hidden="true">
              <i />
              SS26 open
            </span>
            <button
              type="button"
              ref={toggleRef}
              className={`nav-index-btn${open ? ' is-open' : ''}`}
              onClick={toggleMenu}
              aria-expanded={open}
              aria-controls="index-menu"
              data-cursor-label={open ? 'CLOSE' : 'INDEX'}
            >
              <span className="nav-index-lines" aria-hidden="true">
                <i />
                <i />
              </span>
              <span className="nav-index-label">{open ? 'Close' : 'Index'}</span>
            </button>
            <button
              type="button"
              className="btn btn-copper nav-cta"
              onClick={bookFromNav}
              data-open-fitting
              data-magnetic
              data-cursor-label="BOOK"
            >
              <span className="nav-cta-long">Book a fitting</span>
              <span className="nav-cta-short">Book</span>
            </button>
          </div>
        </div>
      </header>

      <IndexMenu open={open} onClose={closeMenu} onOpenFitting={onOpenFitting} reduced={reduced} />
    </>
  );
}
