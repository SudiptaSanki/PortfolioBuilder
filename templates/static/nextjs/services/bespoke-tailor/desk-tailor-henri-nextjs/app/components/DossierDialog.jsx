'use client';
import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { SWATCHES } from '../data/content.js';

// The garment dossier opened from the active swatch in the book.
export default function DossierDialog({ index, onClose, onChange }) {
  const dlg = useRef(null);
  const open = index != null;
  const sw = open ? SWATCHES[index] : null;

  useEffect(() => {
    const el = dlg.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const step = (dir) => {
    if (!open) return;
    const n = (index + dir + SWATCHES.length) % SWATCHES.length;
    onChange(n);
  };

  const backdrop = (e) => {
    if (e.target === dlg.current) dlg.current.close();
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    }
  };

  return (
    <dialog
      ref={dlg}
      className="sheet-dialog dossier-dialog"
      aria-labelledby="dd-title"
      data-dialog="dossier"
      onClose={() => {
        if (open) onClose();
      }}
      onClick={backdrop}
      onKeyDown={onKeyDown}
    >
      {sw && (
        <>
          <div className="rc-topline" aria-hidden="true" style={{ '--rc-accent': sw.accent }} />
          <div
            className="dlg-scroll"
            style={{ '--rc-accent': sw.accent, '--rc-accent-deep': sw.accentDeep }}
          >
            <button type="button" className="dlg-close" aria-label="Close dossier" onClick={() => dlg.current.close()}>
              <X size={18} strokeWidth={2} aria-hidden="true" />
            </button>
            <header className="rc-head">
              <p className="rc-kicker">
                <span className="rc-kind">{sw.kind}</span>
                <span>Commission {sw.no} of 06</span>
                <span>{sw.lead}</span>
              </p>
              <h2 id="dd-title" className="rc-title">{sw.title}</h2>
              <p className="rc-note">“{sw.note}”</p>
            </header>

            <p className="rc-story">{sw.story}</p>

            <div className="rc-cols">
              <section className="rc-sec" aria-label="The cloth">
                <h3>{sw.cloth}</h3>
                <dl className="rc-facts">
                  <div>
                    <dt>Mill</dt>
                    <dd>{sw.mill}, {sw.millPlace}</dd>
                  </div>
                  <div>
                    <dt>Weight</dt>
                    <dd>{sw.weight} g/m²</dd>
                  </div>
                  <div>
                    <dt>Weave</dt>
                    <dd>{sw.weave}</dd>
                  </div>
                  <div>
                    <dt>Composition</dt>
                    <dd>{sw.comp}</dd>
                  </div>
                  <div>
                    <dt>Fittings</dt>
                    <dd>{sw.fittingNote}</dd>
                  </div>
                  <div>
                    <dt>Guide price</dt>
                    <dd>{sw.guide} · {sw.lead}</dd>
                  </div>
                </dl>
              </section>

              <section className="rc-sec" aria-label="Silhouette">
                <h3>Silhouette</h3>
                <p className="rc-para">{sw.silhouette}</p>
              </section>

              <section className="rc-sec rc-sec--wide" aria-label="How it is cut">
                <h3>How it is cut</h3>
                <ul className="rc-method">
                  {sw.cut.map((c) => (
                    <li key={c.t}>
                      <strong>{c.t}</strong> — {c.d}
                    </li>
                  ))}
                </ul>
              </section>

              <div className="rc-detail">
                <h3>In the cutter’s hand</h3>
                <p>{sw.hand}</p>
              </div>
            </div>

            <footer className="rc-foot">
              <button type="button" className="ghost-btn" data-dossier-prev onClick={() => step(-1)}>
                <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
                Previous cloth
              </button>
              <span className="rc-count" aria-live="polite">
                {index + 1} / {SWATCHES.length}
              </span>
              <button type="button" className="ghost-btn ghost-btn--solid" data-dossier-next onClick={() => step(1)}>
                Next cloth
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </button>
            </footer>
          </div>
        </>
      )}
    </dialog>
  );
}
