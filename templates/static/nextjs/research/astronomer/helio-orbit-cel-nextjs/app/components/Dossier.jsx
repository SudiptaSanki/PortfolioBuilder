'use client';

import { useEffect, useRef } from 'react';

/* Compact comic-panel dossier for the focused world. Opens as a side sheet on desktop
   and a bottom sheet on phones; Escape or the ✕ returns the camera to the chapter view. */
export default function Dossier({ planet, onClose, onInquire }) {
  const closeRef = useRef(null);
  useEffect(() => {
    const t = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 60);
    return () => window.clearTimeout(t);
  }, [planet.id]);

  const d = planet.dossier;

  return (
    <aside
      className="dossier"
      role="dialog"
      aria-modal="false"
      aria-labelledby="dossier-title"
      data-testid="dossier"
      data-planet={planet.id}
      data-kind={d.kind}
    >
      <div className="dossier__halftone" aria-hidden="true" />

      <header className="dossier__head">
        <span className="dossier__tag">{d.tag}</span>
        <span className="dossier__planet">
          <i style={{ background: planet.color }} aria-hidden="true" />
          {planet.name} · {planet.designation}
        </span>
        <button ref={closeRef} type="button" className="dossier__close" data-testid="dossier-close" onClick={onClose} aria-label="Close dossier">
          ✕
        </button>
      </header>

      <h2 className="dossier__title" id="dossier-title" data-testid="dossier-title">{d.title}</h2>

      <dl className="dossier__meta">
        {d.meta.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>

      {d.excerpt ? (
        <blockquote className="dossier__excerpt" data-testid="dossier-excerpt">
          <p>{d.excerpt}</p>
        </blockquote>
      ) : (
        <div className="dossier__body" data-testid="dossier-body">
          {d.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}

      <p className="dossier__note">{d.note}</p>

      <footer className="dossier__foot">
        <button
          type="button"
          className="btn btn--ink btn--sm"
          data-testid="dossier-cta"
          onClick={() => onInquire(d.ctaType, d.ctaContext)}
        >
          {d.cta} <span aria-hidden="true">↗</span>
        </button>
        <button type="button" className="textlink" onClick={onClose}>Back to the orbit</button>
      </footer>
    </aside>
  );
}
