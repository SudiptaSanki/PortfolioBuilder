import { useEffect, useRef } from 'react';
import { setLock } from '../lib/scrollLock';
import PlanDrawing from './PlanDrawing';

// Lean commission case sheet — a native <dialog> opened from a register row, the preview plate or a 3D pin.
export default function CommissionDialog({ commission, onClose, onBriefFrom }) {
  const dlgRef = useRef(null);
  const innerRef = useRef(null);
  const closeRef = useRef(null);
  const open = !!commission;
  const id = commission ? commission.id : '';

  useEffect(() => {
    const dlg = dlgRef.current;
    if (!dlg) return;
    if (open) {
      if (!dlg.open) {
        try {
          dlg.showModal();
        } catch (err) {
          dlg.setAttribute('open', '');
        }
      }
      setLock('dialog-open', true);
      if (innerRef.current) innerRef.current.scrollTop = 0;
      if (closeRef.current) closeRef.current.focus({ preventScroll: true });
    } else {
      if (dlg.open) dlg.close();
      setLock('dialog-open', false);
    }
  }, [open, id]);

  useEffect(
    () => () => {
      setLock('dialog-open', false);
    },
    []
  );

  const handleNativeClose = () => {
    // a stale close event from a previous dismissal must not close a freshly opened sheet
    if (dlgRef.current && dlgRef.current.open) return;
    if (onClose) onClose();
  };

  return (
    <dialog
      ref={dlgRef}
      className="sheet-dialog"
      aria-labelledby="sheet-title"
      onClose={handleNativeClose}
      onClick={(e) => {
        if (e.target === dlgRef.current) onClose();
      }}
      data-dialog="sheet"
    >
      {commission && (
        <div className="sheet-dialog__inner" ref={innerRef}>
          <div className="sheet-dialog__bar">
            <span className="sheet-dialog__stamp">
              COMMISSION {commission.no} <i>·</i> SHEET {commission.sheet}
            </span>
            <span className="sheet-dialog__status" data-status={commission.status.toLowerCase().replace(/\s+/g, '-')}>
              {commission.status}
            </span>
            <button type="button" className="sheet-dialog__close" ref={closeRef} onClick={onClose} aria-label="Close case sheet">
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <header className="sheet-dialog__head">
            <h3 id="sheet-title" className="sheet-dialog__title">
              {commission.title}
            </h3>
            <p className="sheet-dialog__sub">{commission.subtitle}</p>
          </header>

          <figure className="sheet-dialog__plan">
            <PlanDrawing no={commission.no} title={commission.title} />
            <figcaption>
              Fig. {commission.no} — {commission.program}
            </figcaption>
          </figure>

          <p className="sheet-dialog__desc">{commission.description}</p>

          <dl className="sheet-dialog__facts">
            <div>
              <dt>Client sector</dt>
              <dd>{commission.sector}</dd>
            </div>
            <div>
              <dt>City</dt>
              <dd>{commission.city}</dd>
            </div>
            <div>
              <dt>Floor area</dt>
              <dd>{commission.area}</dd>
            </div>
            <div>
              <dt>Build cost</dt>
              <dd>{commission.budget}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{commission.timeline}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{commission.year}</dd>
            </div>
          </dl>

          <div className="sheet-dialog__cols">
            <div className="sheet-dialog__block">
              <h4>Scope &amp; deliverables</h4>
              <ol className="sheet-dialog__scope">
                {commission.scope.map((s, i) => (
                  <li key={s}>
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
            <div className="sheet-dialog__block">
              <h4>Materials</h4>
              <ul className="chipmat">
                {commission.materials.map((m) => (
                  <li key={m.name}>
                    <i style={{ background: m.hex }} aria-hidden="true" />
                    {m.name}
                  </li>
                ))}
              </ul>
              <h4>Result</h4>
              <p className="sheet-dialog__outcome">{commission.outcome}</p>
            </div>
          </div>

          <footer className="sheet-dialog__foot">
            <button type="button" className="btn btn--red" onClick={() => onBriefFrom(commission)} data-sheet-brief>
              Brief a project like this <span aria-hidden="true">↗</span>
            </button>
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Back to the sheet
            </button>
            <span className="sheet-dialog__addr">studio@atelierplume.fr · +33 2 40 91 07 28</span>
          </footer>
        </div>
      )}
    </dialog>
  );
}
