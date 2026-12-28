import { useEffect, useRef } from 'react';
import { PLATES } from '../data/site.js';
import { ArrowLeft, ArrowRight, Close } from './Icons.jsx';

export default function PlateDialog({ index, onClose, onPrev, onNext, onJump }) {
  const ref = useRef(null);
  const open = index !== null;
  const plate = open ? PLATES[index] : null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      if (typeof d.showModal === 'function') d.showModal();
      else d.setAttribute('open', '');
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  const onBackdrop = (e) => {
    if (e.target === ref.current) onClose();
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      onNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onPrev();
    }
  };

  return (
    <dialog
      ref={ref}
      className="pdlg"
      data-testid="plate-dialog"
      aria-label={plate ? `Plate ${plate.no} — ${plate.title}` : 'Plate inspector'}
      onClick={onBackdrop}
      onKeyDown={onKeyDown}
      onClose={onClose}
    >
      {plate && (
        <div className="pdlg__in" data-testid="plate-dialog-inner" onClick={(e) => e.stopPropagation()}>
          <div className="pdlg__media">
            <img
              key={plate.id}
              data-testid="plate-dialog-img"
              src={plate.img}
              alt={plate.alt}
              width={plate.w}
              height={plate.h}
              style={{ objectPosition: plate.pos }}
              draggable="false"
            />
            <span className="pdlg__stamp" aria-hidden="true">
              {plate.no} / {String(PLATES.length).padStart(2, '0')}
            </span>
          </div>

          <div className="pdlg__info">
            <div className="pdlg__top">
              <span className="pdlg__count" data-testid="plate-dialog-count">
                {plate.no} / {String(PLATES.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="pdlg__close"
                onClick={onClose}
                aria-label="Close plate inspector"
                data-testid="plate-close"
              >
                <Close />
              </button>
            </div>

            <p className="pdlg__kick">
              {plate.kicker} · {plate.place} · {plate.year}
            </p>
            <h2 className="pdlg__title" data-testid="plate-dialog-title">
              {plate.title}
            </h2>
            <p className="pdlg__line">{plate.line}</p>

            <dl className="pdlg__facts">
              {plate.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>

            <div className="pdlg__nav">
              <button type="button" className="pdlg__step" onClick={onPrev} data-testid="plate-prev">
                <ArrowLeft /> Prev
              </button>
              <div className="pdlg__dots" aria-label="Plates">
                {PLATES.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`pdlg__dot${i === index ? ' is-on' : ''}`}
                    onClick={() => onJump(i)}
                    aria-label={`Plate ${p.no} — ${p.title}`}
                    aria-current={i === index ? 'true' : undefined}
                    data-testid={`plate-dot-${i}`}
                  />
                ))}
              </div>
              <button type="button" className="pdlg__step" onClick={onNext} data-testid="plate-next">
                Next <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
