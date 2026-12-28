'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { NAV } from '../lib/data.js';
import { useAudio } from './AudioProvider.jsx';
import { useBooking } from './BookingProvider.jsx';
import BottomSheet from './BottomSheet.jsx';

export function BrandMark({ size = 26 }) {
  return (
    <svg viewBox="0 0 36 32" width={size} height={size} fill="none" aria-hidden="true" className="brand__glyph">
      <path d="M6 6v20M12.5 6v20M19 6v20M25.5 6v20" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" />
      <path d="M2.5 25.5 30 7" stroke="#F59E0B" strokeWidth="2.7" strokeLinecap="round" />
    </svg>
  );
}

export default function SiteHeader() {
  const pathname = usePathname() || '/';
  const [sheetOpen, setSheetOpen] = useState(false);
  const { enabled, toggle, play } = useAudio();
  const { openBooking } = useBooking();

  useEffect(() => { setSheetOpen(false); }, [pathname]);

  useEffect(() => {
    if (!sheetOpen) return undefined;
    const onResize = () => { if (window.innerWidth > 1024) setSheetOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [sheetOpen]);

  const isActive = (href) => {
    if (href === '/') return pathname === '/' || pathname === '/index.html';
    const base = href.replace(/\/$/, '');
    return pathname === base || pathname.startsWith(`${base}/`) || pathname === `${base}.html`;
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a href="/" className="brand" aria-label="Verve & Tally — Studio" onClick={() => play('tick')}>
          <span className="brand__mark"><BrandMark /></span>
          <span className="brand__text">
            <span className="brand__word">VERVE <i>&amp;</i> TALLY</span>
            <span className="brand__sub">Year-end wrap studio · Lisbon</span>
          </span>
        </a>

        <nav className="nav" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav__link${isActive(item.href) ? ' is-active' : ''}`}
              aria-current={isActive(item.href) ? 'page' : undefined}
              onClick={() => play('tick')}
              data-testid={`nav-${item.n}`}
            >
              <span className="nav__n">{item.n}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className={`audio-btn${enabled ? ' is-on' : ''}`}
            aria-pressed={enabled}
            aria-label={enabled ? 'Turn sound off' : 'Turn sound on'}
            title={enabled ? 'Turn the sound off' : 'Turn on the opt-in studio chime'}
            onClick={() => { toggle(); play('tick'); }}
            data-testid="audio-toggle"
          >
            <span className="audio-bars" aria-hidden="true"><i /><i /><i /><i /></span>
            <span className="audio-btn__label">Sound {enabled ? 'on' : 'off'}</span>
          </button>

          <button
            type="button"
            className="btn btn--emerald header-cta"
            onClick={() => { play('tick'); openBooking(); }}
            data-testid="header-book"
          >
            <span className="header-cta__long">Book a kickoff</span>
            <span className="header-cta__short">Book</span>
          </button>

          <button
            type="button"
            className={`nav-toggle${sheetOpen ? ' is-open' : ''}`}
            aria-expanded={sheetOpen}
            aria-controls="nav-sheet"
            aria-label={sheetOpen ? 'Close menu' : 'Open menu'}
            onClick={() => { setSheetOpen((v) => !v); play('tick'); }}
            data-testid="nav-toggle"
          >
            <span aria-hidden="true"><i /><i /><i /></span>
          </button>
        </div>
      </div>
      <div className="site-header__rule" aria-hidden="true" />

      <BottomSheet open={sheetOpen} onClose={() => setSheetOpen(false)} pathname={pathname} />
    </header>
  );
}
