'use client';

import { useEffect, useRef } from 'react';
import { BRAND, CHAPTERS } from '../lib/data.js';

/* The index: a quiet full-screen list of the five chapters, plus one way to write. */
export default function MobileMenu({ active, open, onClose, onJump, onBook }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 40);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="menu-sheet"
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Index"
      data-testid="mobile-menu"
    >
      <div className="menu-sheet__top">
        <p className="menu-sheet__eyebrow">Index</p>
        <button type="button" ref={closeRef} className="menu-sheet__close" data-testid="menu-close" onClick={onClose} aria-label="Close index">
          ✕
        </button>
      </div>

      <nav aria-label="Chapters">
        <ol className="menu-sheet__list">
          {CHAPTERS.map((c, i) => (
            <li key={c.id}>
              <button
                type="button"
                className={`menu-sheet__link${active === i ? ' is-active' : ''}`}
                data-testid={`menu-link-${i}`}
                onClick={() => onJump(i)}
                aria-current={active === i ? 'step' : undefined}
              >
                <span className="menu-sheet__num">{c.num}</span>
                <span className="menu-sheet__label">{c.label}</span>
                <span className="menu-sheet__kicker">{c.kicker}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div className="menu-sheet__foot">
        <button type="button" className="textlink textlink--light" data-testid="menu-book" onClick={() => { onClose(); onBook('Keynote'); }}>
          Booking inquiry ↗
        </button>
        <a className="menu-sheet__mail" href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
      </div>
    </div>
  );
}
