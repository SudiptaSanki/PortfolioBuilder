'use client';

import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import PointCloud from './PointCloud';
import { COLORWAYS, PRODUCT } from '../lib/content';

export default function ColorwaySection({ reduced, colorway, setColorway, navRef }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const ctrlRef = useRef({ colorway: 0, highlight: -1, pointerX: 0, pointerY: 0, pointerK: 0, previewReset: undefined });
  const apiRef = useRef(null);
  const visualRef = useRef(null);
  const dlgRef = useRef(null);
  const cw = COLORWAYS[colorway];

  // tint the preview cloud when the colorway changes (also repaints once under reduced motion)
  useEffect(() => {
    ctrlRef.current.colorway = colorway;
    apiRef.current?.renderOnce?.();
  }, [colorway, reduced]);

  // pointer vortex on the preview panel (hover devices only)
  useEffect(() => {
    const el = visualRef.current;
    if (!el) return undefined;
    if (!window.matchMedia('(hover: hover)').matches) return undefined;
    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      const c = ctrlRef.current;
      c.pointerX = ((e.clientX - r.left) / r.width) * 2 - 1;
      c.pointerY = -(((e.clientY - r.top) / r.height) * 2 - 1);
      c.pointerK = 1;
    };
    const onLeave = () => {
      ctrlRef.current.pointerK = 0;
    };
    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // native <dialog> open/close driven by state (Escape + backdrop close come back through onClose)
  useEffect(() => {
    const dlg = dlgRef.current;
    if (!dlg) return;
    if (dialogOpen && !dlg.open) dlg.showModal();
    else if (!dialogOpen && dlg.open) dlg.close();
  }, [dialogOpen]);

  const openDialog = () => setDialogOpen(true);
  const closeDialog = () => setDialogOpen(false);
  const onDialogClick = (e) => {
    if (e.target === dlgRef.current) closeDialog();
  };
  // Scroll only once the dialog has actually closed (the native close event fires after focus is handed back),
  // otherwise focus restore would pull the page back to the trigger.
  const pendingReserve = useRef(false);
  const onDialogClose = () => {
    setDialogOpen(false);
    if (pendingReserve.current) {
      pendingReserve.current = false;
      requestAnimationFrame(() => navRef?.current?.goReserve?.(true));
    }
  };
  const reserveThis = () => {
    pendingReserve.current = true;
    closeDialog();
  };

  return (
    <section id="colorways" className="section colorways">
      <div className="section-inner">
        <header className="section-head">
          <h2>Three finishes for the first run.</h2>
          <p>Same plate, same foam, same fork at the forefoot. Pick the finish you would not mind getting dirty.</p>
        </header>

        <div className="cw-grid">
          <figure className="cw-visual" ref={visualRef}>
            <PointCloud variant="preview" ctrlRef={ctrlRef} apiRef={apiRef} />
            <div className="cloud-fallback cloud-fallback-mini" aria-hidden="true">
              <span style={{ background: cw.cloud.base }} />
              <span style={{ background: cw.cloud.foam }} />
              <span style={{ background: cw.cloud.accent }} />
              <span style={{ background: cw.cloud.outsole }} />
            </div>
            <figcaption className="cw-caption">
              <span className="cw-caption-name">{cw.name}</span>
              <span className="cw-caption-line">{cw.line}</span>
            </figcaption>
          </figure>

          <div className="cw-side">
            <div className="cw-list">
              {COLORWAYS.map((c, i) => (
                <div key={c.id} className={`cw-card${i === colorway ? ' is-active' : ''}`}>
                  <button
                    type="button"
                    className="cw-pick"
                    aria-pressed={i === colorway}
                    onClick={() => setColorway(i)}
                  >
                    <span className="cw-swatches" aria-hidden="true">
                      {c.swatches.map((s) => (
                        <span key={s} style={{ background: s }} />
                      ))}
                    </span>
                    <span className="cw-text">
                      <span className="cw-name">{c.name}</span>
                      <span className="cw-line">{c.line}</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    className="cw-more"
                    aria-haspopup="dialog"
                    aria-label={`${c.name} details`}
                    onClick={() => {
                      setColorway(i);
                      openDialog();
                    }}
                  >
                    Details
                  </button>
                </div>
              ))}
            </div>

            <div className="spec-card" aria-live="polite">
              <div className="spec-card-head">
                <h3>{cw.name}</h3>
                <span className="spec-price">${cw.price} USD</span>
              </div>
              <dl className="spec-list">
                <div>
                  <dt>Weight</dt>
                  <dd>255 g (US M9)</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>40 mm heel, 34 mm forefoot</dd>
                </div>
                <div>
                  <dt>Drop</dt>
                  <dd>6 mm</dd>
                </div>
                <div>
                  <dt>Plate</dt>
                  <dd>Forked carbon composite, 0.9 mm</dd>
                </div>
                <div>
                  <dt>Upper</dt>
                  <dd>3-layer ripstop, welded overlays</dd>
                </div>
                <div>
                  <dt>Outsole</dt>
                  <dd>5 mm lugs, 17 rows</dd>
                </div>
                <div>
                  <dt>First run</dt>
                  <dd>{cw.edition}</dd>
                </div>
              </dl>
              <div className="spec-card-actions">
                <button type="button" className="pill" onClick={() => navRef?.current?.goReserve?.()}>
                  Reserve in {cw.name}
                </button>
                <button type="button" className="ghost-btn" aria-haspopup="dialog" onClick={openDialog}>
                  Full details
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <dialog ref={dlgRef} className="sheet" aria-labelledby="cw-dialog-title" onClose={onDialogClose} onClick={onDialogClick}>
        <div className="sheet-inner">
          <header className="sheet-head">
            <div className="sheet-title">
              <span className="cw-swatches" aria-hidden="true">
                {cw.swatches.map((s) => (
                  <span key={s} style={{ background: s }} />
                ))}
              </span>
              <h2 id="cw-dialog-title">
                {cw.name} <span>VR-01 Summit</span>
              </h2>
            </div>
            <button type="button" className="icon-btn" aria-label="Close details" onClick={closeDialog} autoFocus={false}>
              <X size={20} strokeWidth={1.75} />
            </button>
          </header>

          <p className="sheet-lede">{cw.line}</p>
          <p className="sheet-body">{cw.detail}</p>

          <h3 className="sheet-sub">What changes between finishes</h3>
          <p className="sheet-body">
            Nothing structural. The upper dye, foam tint, plate finish and rubber compound change with the colorway.
            Weight, fit and sizing are the same pair in every finish.
          </p>
          <ul className="sheet-ticks">
            {cw.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>

          <h3 className="sheet-sub">The pair in short</h3>
          <dl className="spec-list spec-list-wide">
            <div>
              <dt>Price</dt>
              <dd>${cw.price} USD</dd>
            </div>
            <div>
              <dt>Weight</dt>
              <dd>255 g (US M9)</dd>
            </div>
            <div>
              <dt>Stack and drop</dt>
              <dd>40 mm heel, 34 mm forefoot, 6 mm drop</dd>
            </div>
            <div>
              <dt>Plate</dt>
              <dd>Forked carbon composite, 0.9 mm, split under the ball of the foot</dd>
            </div>
            <div>
              <dt>Outsole</dt>
              <dd>5 mm multi-directional lugs, 17 rows, deeper edge columns</dd>
            </div>
            <div>
              <dt>First run</dt>
              <dd>{cw.edition}</dd>
            </div>
          </dl>
          <p className="sheet-note">{cw.fitNote}</p>

          <footer className="sheet-foot">
            <button type="button" className="pill" onClick={reserveThis}>
              Reserve in {cw.name}
            </button>
            <button type="button" className="ghost-btn" onClick={closeDialog}>
              Back to the colorways
            </button>
          </footer>
        </div>
      </dialog>
    </section>
  );
}
