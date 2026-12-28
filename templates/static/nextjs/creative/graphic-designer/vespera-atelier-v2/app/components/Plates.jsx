'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { PROJECTS, photo } from '../data.js';

const TOTAL = PROJECTS.length;
const coverW = (shape) => (shape === 'tall' ? 1100 : 1400);

export default function Plates() {
  const [selected, setSelected] = useState(null);
  const [photoIdx, setPhotoIdx] = useState(0);
  const dialogRef = useRef(null);
  const openerRef = useRef(null);

  const openPlate = (i, event) => {
    openerRef.current = event.currentTarget || document.activeElement;
    setPhotoIdx(0);
    setSelected(i);
  };

  const closeSheet = useCallback(() => {
    setSelected(null);
  }, []);

  const step = useCallback((dir) => {
    setSelected((s) => (s === null ? null : (s + dir + TOTAL) % TOTAL));
    setPhotoIdx(0);
  }, []);

  /* Open / close the native <dialog> in sync with `selected`. */
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return undefined;
    if (selected !== null) {
      if (!dlg.open) {
        if (typeof dlg.showModal === 'function') dlg.showModal();
        else dlg.setAttribute('open', '');
      }
      document.documentElement.classList.add('is-locked');
      return undefined;
    }
    if (dlg.open) dlg.close();
    document.documentElement.classList.remove('is-locked');
    if (openerRef.current && typeof openerRef.current.focus === 'function') {
      openerRef.current.focus({ preventScroll: true });
    }
    return undefined;
  }, [selected]);

  useEffect(() => () => {
    document.documentElement.classList.remove('is-locked');
  }, []);

  /* Arrow keys page through the six plates while the sheet is open. */
  useEffect(() => {
    if (selected === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        step(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        step(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, step]);

  const current = selected !== null ? PROJECTS[selected] : null;
  const activePhoto = current ? (current.photos[photoIdx] || current.photos[0]) : null;

  return (
    <section className="work" id="work" data-testid="work" aria-labelledby="work-title">
      <div className="shell">
        <header className="work__head">
          <div>
            <p className="work__kicker"><i aria-hidden="true" />01 — Selected works</p>
            <h2 className="work__title" id="work-title" data-testid="work-title">
              Six monoliths, <em>held in light.</em>
            </h2>
          </div>
          <div className="work__aside">
            <span className="work__count">06 plates · 2024—2026</span>
            <span className="work__hint">Click a plate to inspect</span>
          </div>
        </header>

        <div className="plates" data-testid="plates">
          {PROJECTS.map((p, i) => (
            <article key={p.no} className="plate" data-shape={p.shape} data-testid={`plate-${i}`}>
              <button
                type="button"
                className="plate__btn"
                data-testid={`plate-btn-${i}`}
                aria-haspopup="dialog"
                aria-controls="plate-dialog"
                aria-label={`Inspect ${p.title} — ${p.program}, ${p.place}, ${p.year}`}
                onClick={(e) => openPlate(i, e)}
              >
                <span className="plate__frame">
                  <img
                    className="plate__img"
                    data-testid={`plate-img-${i}`}
                    src={photo(p.photos[0].id, coverW(p.shape))}
                    alt={p.photos[0].alt}
                    width="1400"
                    height={p.shape === 'tall' ? 1750 : 875}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  <span className="plate__veil" aria-hidden="true" />
                  <span className="plate__no" aria-hidden="true">{p.no}</span>
                  <span className="plate__view" aria-hidden="true">
                    Inspect
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </span>
                <span className="plate__cap">
                  <span className="plate__name">{p.title}</span>
                  <span className="plate__meta">{p.program} · {p.place} · {p.year}</span>
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        id="plate-dialog"
        className="sheet"
        data-testid="sheet"
        aria-labelledby="sheet-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeSheet();
        }}
        onCancel={(e) => {
          e.preventDefault();
          closeSheet();
        }}
        onClose={() => {
          if (selected !== null) setSelected(null);
          if (openerRef.current && typeof openerRef.current.focus === 'function') {
            openerRef.current.focus({ preventScroll: true });
          }
        }}
      >
        {current && activePhoto ? (
          <div className="sheet__panel" data-testid="sheet-panel">
            <button
              type="button"
              className="sheet__close"
              data-testid="sheet-close"
              aria-label="Close work"
              onClick={closeSheet}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="m3 3 10 10M13 3 3 13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>

            <div className="sheet__media">
              <div className="sheet__frame">
                <img
                  className="sheet__img"
                  data-testid="sheet-img"
                  key={`${current.no}-${photoIdx}`}
                  src={photo(activePhoto.id, 1600)}
                  alt={activePhoto.alt}
                  width="1600"
                  height="1000"
                  decoding="async"
                />
                <span className="sheet__count" data-testid="sheet-count">
                  {String(photoIdx + 1).padStart(2, '0')} / {String(current.photos.length).padStart(2, '0')}
                </span>
              </div>
              <div className="sheet__thumbs" role="group" aria-label={`${current.title} views`}>
                {current.photos.map((ph, k) => (
                  <button
                    key={ph.id}
                    type="button"
                    className="sheet__thumb"
                    data-testid={`sheet-thumb-${k}`}
                    data-active={k === photoIdx ? '1' : '0'}
                    aria-label={`Show view ${k + 1}: ${ph.cap}`}
                    aria-pressed={k === photoIdx}
                    onClick={() => setPhotoIdx(k)}
                  >
                    <img
                      src={photo(ph.id, 420)}
                      alt=""
                      width="420"
                      height="262"
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="sheet__side">
              <p className="sheet__kicker" data-testid="sheet-kicker">
                Plate {current.no} — {current.program}
              </p>
              <h3 className="sheet__title" id="sheet-title" data-testid="sheet-title">
                {current.title}
              </h3>
              <p className="sheet__meta" data-testid="sheet-meta">
                {current.place} · {current.year}
              </p>
              <p className="sheet__cap" data-testid="sheet-cap">{activePhoto.cap}</p>
              <p className="sheet__brief" data-testid="sheet-brief">{current.brief}</p>
              <p className="sheet__note">{current.note}</p>

              <div className="sheet__nav">
                <button
                  type="button"
                  className="sheet__step"
                  data-testid="sheet-prev"
                  aria-label="Previous plate"
                  onClick={() => step(-1)}
                >
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M13 8H2M7.5 3.5 3 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Prev
                </button>
                <span className="sheet__index" data-testid="sheet-index">
                  {current.no} / {String(TOTAL).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  className="sheet__step"
                  data-testid="sheet-next"
                  aria-label="Next plate"
                  onClick={() => step(1)}
                >
                  Next
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3 8h11M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
