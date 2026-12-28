'use client';

import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { NAV, BRAND } from '../lib/data.js';
import { useAudio } from './AudioProvider.jsx';
import { useBooking } from './BookingProvider.jsx';

export default function BottomSheet({ open, onClose, pathname = '/' }) {
  const sheetRef = useRef(null);
  const closeRef = useRef(null);
  const { enabled, toggle, play } = useAudio();
  const { openBooking } = useBooking();

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => { if (closeRef.current) closeRef.current.focus(); }, 90);
    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key === 'Tab' && sheetRef.current) {
        const f = Array.from(sheetRef.current.querySelectorAll('a[href], button:not([disabled])'));
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  const isActive = (href) => {
    if (href === '/') return pathname === '/' || pathname === '/index.html';
    const base = href.replace(/\/$/, '');
    return pathname === base || pathname.startsWith(`${base}/`) || pathname === `${base}.html`;
  };

  return createPortal(
    <div className="sheet-root" data-testid="nav-sheet-root">
      <div className="sheet-scrim" onClick={onClose} data-testid="nav-sheet-scrim" aria-hidden="true" />
      <div className="sheet" role="dialog" aria-modal="true" aria-label="Site menu" ref={sheetRef} data-testid="nav-sheet">
        <div className="sheet__grab" aria-hidden="true"><i /></div>
        <div className="sheet__head">
          <span className="sheet__title">Menu</span>
          <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label="Close menu" data-testid="nav-sheet-close">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
              <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <nav className="sheet__nav" aria-label="Mobile">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`sheet__link${isActive(item.href) ? ' is-active' : ''}`}
              aria-current={isActive(item.href) ? 'page' : undefined}
              onClick={() => { onClose(); play('tick'); }}
              data-testid={`sheet-link-${item.n}`}
            >
              <span className="sheet__n">{item.n}</span>
              <span className="sheet__label">{item.label}</span>
              <span className="sheet__arrow" aria-hidden="true">→</span>
            </a>
          ))}
        </nav>
        <div className="sheet__actions">
          <button
            type="button"
            className="btn btn--emerald sheet__book"
            onClick={() => { onClose(); play('chime'); openBooking(); }}
            data-testid="sheet-book"
          >
            Book a wrap kickoff <span aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            className={`btn btn--ghost sheet__audio${enabled ? ' is-on' : ''}`}
            aria-pressed={enabled}
            onClick={() => { toggle(); play('tick'); }}
            data-testid="sheet-audio"
          >
            <span className="audio-bars" aria-hidden="true"><i /><i /><i /><i /></span>
            Sound {enabled ? 'on' : 'off'}
          </button>
        </div>
        <p className="sheet__foot">
          {BRAND.hours}<br />{BRAND.address}
        </p>
      </div>
    </div>,
    document.body,
  );
}
