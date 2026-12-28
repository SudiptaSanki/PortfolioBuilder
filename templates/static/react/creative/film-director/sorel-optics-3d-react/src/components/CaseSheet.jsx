import { useCallback, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { WORKS } from '../data/content.js';
import WorkArt from './WorkArt.jsx';

// Native <dialog> case sheet: modal focus trap, Escape and backdrop close,
// arrow-key stepping and animated enter / exit (instant under reduced motion).
export default function CaseSheet({ index, onClose, onStep }) {
  const dialogRef = useRef(null);
  const closeTimer = useRef(0);
  const closingRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const onStepRef = useRef(onStep);
  onStepRef.current = onStep;

  const finish = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    const d = dialogRef.current;
    if (d) {
      d.classList.remove('is-closing');
      d.classList.remove('is-open');
      if (d.open) d.close();
    }
    document.documentElement.classList.remove('is-locked');
    closingRef.current = false;
    onCloseRef.current();
  }, []);

  const requestClose = useCallback(() => {
    const d = dialogRef.current;
    if (!d || !d.open || closingRef.current) return;
    closingRef.current = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    d.classList.remove('is-open');
    if (!reduced) d.classList.add('is-closing');
    if (reduced) {
      finish();
      return;
    }
    closeTimer.current = window.setTimeout(finish, 240);
  }, [finish]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (index !== null) {
      if (closingRef.current) {
        closingRef.current = false;
        window.clearTimeout(closeTimer.current);
        d.classList.remove('is-closing');
      }
      if (!d.open) {
        d.showModal();
        document.documentElement.classList.add('is-locked');
        requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('is-open')));
      } else {
        d.classList.add('is-open');
      }
    }
  }, [index]);

  // Arrow keys step between cases while the sheet is open — listened on window
  // because stepping re-renders the inner content and drops button focus.
  useEffect(() => {
    if (index === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onStepRef.current(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onStepRef.current(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index]);

  useEffect(
    () => () => {
      window.clearTimeout(closeTimer.current);
      document.documentElement.classList.remove('is-locked');
    },
    []
  );

  const work = index !== null ? WORKS[index] : null;

  return (
    <dialog
      ref={dialogRef}
      className="case-sheet"
      aria-labelledby="case-title"
      data-case-sheet
      onCancel={(e) => {
        e.preventDefault();
        requestClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) requestClose();
      }}
    >
      {work && (
        <div className="case-inner" key={work.id} data-case={work.id}>
          <button type="button" className="case-close" onClick={requestClose} data-case-close aria-label="Close case sheet">
            <X size={20} strokeWidth={2} />
          </button>

          <div className="case-art">
            <WorkArt kind={work.art} />
            <span className="plate-grain" aria-hidden="true" />
          </div>

          <div className="case-body">
            <p className="case-eyebrow">
              Case {work.index} / 0{WORKS.length} · {work.kind}
            </p>
            <h3 id="case-title" className="case-title">
              {work.title}
            </h3>
            <p className="case-sub">{work.subtitle}</p>
            <p className="case-note">{work.note}</p>

            <dl className="case-meta">
              <div>
                <dt>Year</dt>
                <dd>{work.year}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{work.role}</dd>
              </div>
              <div>
                <dt>Client</dt>
                <dd>{work.client}</dd>
              </div>
              <div>
                <dt>Format</dt>
                <dd>{work.format}</dd>
              </div>
              <div>
                <dt>Camera</dt>
                <dd>{work.camera}</dd>
              </div>
              <div>
                <dt>Lens</dt>
                <dd>{work.lens}</dd>
              </div>
              <div>
                <dt>Runtime</dt>
                <dd>{work.runtime}</dd>
              </div>
              <div className="case-meta-wide">
                <dt>Deliverables</dt>
                <dd>{work.deliverables.join(' · ')}</dd>
              </div>
            </dl>

            <div className="case-foot">
              <div className="case-steps">
                <button type="button" className="step-btn" onClick={() => onStepRef.current(-1)} data-case-prev aria-label="Previous case">
                  <ArrowLeft size={17} strokeWidth={2} />
                </button>
                <span className="case-count" data-case-count>
                  {work.index} / 0{WORKS.length}
                </span>
                <button type="button" className="step-btn" onClick={() => onStepRef.current(1)} data-case-next aria-label="Next case">
                  <ArrowRight size={17} strokeWidth={2} />
                </button>
              </div>
              <span className="case-hint">← → to move between cases</span>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
