import { useEffect, useRef } from 'react';
import { PLATES } from '../data/plates.js';
import { ChevronLeft, ChevronRight, Close } from './Icons.jsx';

export default function PlateDialog({ index, onClose, onPrev, onNext }) {
  const dlgRef = useRef(null);
  const open = index !== null && index !== undefined;
  const plate = open ? PLATES[index] : null;

  // Sync the native <dialog> with React state.
  useEffect(() => {
    const dlg = dlgRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      dlg.showModal();
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open]);

  const handleCancel = (e) => {
    e.preventDefault();
    onClose();
  };

  const handleBackdrop = (e) => {
    if (e.target === dlgRef.current) onClose();
  };

  const handleKey = (e) => {
    if (!open) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      onNext();
    }
  };

  return (
    <dialog
      ref={dlgRef}
      className="plate-dialog"
      aria-labelledby="plate-dialog-title"
      onCancel={handleCancel}
      onClick={handleBackdrop}
      onKeyDown={handleKey}
      data-testid="plate-dialog"
    >
      {plate && (
        <div className="pd" data-plate-open={plate.no}>
          <button
            className="pd__close"
            type="button"
            aria-label="Close plate inspector"
            onClick={onClose}
            data-testid="plate-close"
          >
            <Close />
          </button>
          <figure className="pd__media">
            <img
              key={plate.id}
              className="pd__img"
              src={plate.img}
              alt={plate.alt}
              width={plate.w}
              height={plate.h}
              style={{ objectPosition: plate.pos }}
              data-testid="plate-dialog-img"
            />
            <figcaption className="pd__media-tag">
              PL. {plate.no} — {plate.title.toUpperCase()}
            </figcaption>
          </figure>
          <div className="pd__panel">
            <p className="pd__kicker">
              PLATE {plate.no} <span>/ 06</span>
            </p>
            <h3 className="pd__title" id="plate-dialog-title" data-testid="plate-dialog-title">
              {plate.title}
            </h3>
            <p className="pd__line">
              <em>{plate.line}</em>
            </p>
            <dl className="pd__specs">
              {plate.specs.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="pd__nav">
              <button
                type="button"
                className="pd__arrow"
                onClick={onPrev}
                aria-label="Previous plate"
                data-testid="plate-prev"
              >
                <ChevronLeft /> Prev
              </button>
              <span className="pd__dots" aria-hidden="true">
                {PLATES.map((p, i) => (
                  <span key={p.id} className={i === index ? 'is-on' : ''} />
                ))}
              </span>
              <button
                type="button"
                className="pd__arrow"
                onClick={onNext}
                aria-label="Next plate"
                data-testid="plate-next"
              >
                Next <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
