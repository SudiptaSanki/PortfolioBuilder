'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { CASES } from '../lib/content.js';
import CoverCanvas from './CoverCanvas';

export default function CaseDialog({ index, onChange, onClosed }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const closingRef = useRef(false);
  const timerRef = useRef(null);
  const [shown, setShown] = useState(index);

  const unlock = useCallback(() => {
    document.documentElement.classList.remove('modal-open');
    document.documentElement.style.removeProperty('--sbw');
  }, []);

  const beginClose = useCallback(() => {
    const d = dialogRef.current;
    if (!d || !d.open || closingRef.current) return;
    closingRef.current = true;
    d.classList.add('is-closing');
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wait = reduce ? 14 : 280;
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      try {
        d.close();
      } catch {
        /* noop */
      }
      d.classList.remove('is-closing');
      closingRef.current = false;
      unlock();
      if (onClosed) onClosed();
    }, wait);
  }, [onClosed, unlock]);

  // Open when the parent hands us a case index. The <dialog> is always
  // rendered (closed by default) so its ref exists before the first open.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (index === null || index === undefined) return;
    setShown(index);
    closingRef.current = false;
    d.classList.remove('is-closing');
    if (!d.open) {
      const sbw = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.setProperty('--sbw', `${Math.max(0, sbw)}px`);
      document.documentElement.classList.add('modal-open');
      d.showModal();
      requestAnimationFrame(() => {
        const btn = closeBtnRef.current;
        if (btn) btn.focus();
      });
    }
    d.scrollTop = 0;
  }, [index]);

  // Cleanup on unmount.
  useEffect(
    () => () => {
      window.clearTimeout(timerRef.current);
      unlock();
    },
    [unlock]
  );

  const step = (dir) => {
    const cur = shown ?? 0;
    const next = (cur + dir + CASES.length) % CASES.length;
    setShown(next);
    if (onChange) onChange(next);
    const d = dialogRef.current;
    if (d) d.scrollTop = 0;
  };

  const c = CASES[shown ?? 0];
  const prev = CASES[((shown ?? 0) - 1 + CASES.length) % CASES.length];
  const next = CASES[((shown ?? 0) + 1) % CASES.length];

  return (
    <dialog
      ref={dialogRef}
      className="case-dialog"
      aria-labelledby="case-title"
      data-testid="case-dialog"
      data-case={c.id}
      onCancel={(e) => {
        e.preventDefault();
        beginClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) beginClose();
      }}
      onClose={unlock}
    >
      <div className="case-sheet">
        <div className="case-top">
          <p className="case-kicker">
            {c.type}, {c.year}
          </p>
          <button
            ref={closeBtnRef}
            type="button"
            className="case-close"
            aria-label="Close colophon sheet"
            data-testid="case-close"
            onClick={beginClose}
          >
            <X size={20} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="case-cover" style={{ aspectRatio: c.ratio }}>
          <CoverCanvas artKey={c.art} />
        </div>

        <h2 id="case-title" className="case-title">
          {c.name}
        </h2>
        <p className="case-blurb">{c.blurb}</p>

        <section className="case-block">
          <h3>Scope</h3>
          <p>{c.scope}</p>
        </section>
        <section className="case-block">
          <h3>Stack</h3>
          <p>{c.stack}</p>
        </section>
        <section className="case-block">
          <h3>Outcome</h3>
          <p>{c.outcome}</p>
        </section>
        <section className="case-block">
          <h3>Deliverables</h3>
          <ul className="case-list">
            {c.deliverables.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </section>

        <blockquote className="case-quote">
          <p>&ldquo;{c.quote.text}&rdquo;</p>
          <footer>{c.quote.who}</footer>
        </blockquote>

        <nav className="case-nav" aria-label="More cases">
          <button
            type="button"
            className="case-step is-prev"
            data-testid="case-prev"
            onClick={() => step(-1)}
          >
            <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
            <span>
              <small>Previous</small>
              {prev.name}
            </span>
          </button>
          <button
            type="button"
            className="case-step is-next"
            data-testid="case-next"
            onClick={() => step(1)}
          >
            <span>
              <small>Next</small>
              {next.name}
            </span>
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
          </button>
        </nav>
      </div>
    </dialog>
  );
}
