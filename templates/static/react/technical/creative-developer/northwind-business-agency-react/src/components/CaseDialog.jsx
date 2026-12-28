import { useEffect, useRef } from 'react';
import { CASES } from '../data/site.js';
import { ArrowLeft, ArrowRight, Close } from './Icons.jsx';

export default function CaseDialog({ index, onClose, onPrev, onNext, onJump }) {
  const ref = useRef(null);
  const open = index !== null;
  const c = open ? CASES[index] : null;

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
      className="cdlg"
      data-testid="case-dialog"
      aria-label={c ? `Case study ${c.no} — ${c.client}` : 'Case study'}
      onClick={onBackdrop}
      onKeyDown={onKeyDown}
      onClose={onClose}
    >
      {c && (
        <div className="cdlg__in" data-testid="case-dialog-inner" onClick={(e) => e.stopPropagation()}>
          <div className="cdlg__media">
            <img
              key={c.id}
              data-testid="case-dialog-img"
              src={c.img}
              alt={c.alt}
              width={c.w}
              height={c.h}
              style={{ objectPosition: c.pos }}
              draggable="false"
            />
            <span className="cdlg__stamp" aria-hidden="true">
              {c.no} / {String(CASES.length).padStart(2, '0')}
            </span>
            <div className="cdlg__headline">
              <p className="cdlg__kick">
                {c.sector} · {c.year}
              </p>
              <h2 className="cdlg__title" data-testid="case-dialog-title">
                {c.client}
              </h2>
              <p className="cdlg__sub">{c.headline}</p>
            </div>
          </div>

          <div className="cdlg__info">
            <div className="cdlg__top">
              <span className="cdlg__count" data-testid="case-dialog-count">
                Case {c.no} / {String(CASES.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="pdlg__close"
                onClick={onClose}
                aria-label="Close case study"
                data-testid="case-close"
              >
                <Close />
              </button>
            </div>

            <div className="cdlg__metrics" data-testid="case-dialog-metrics">
              {c.outcomes.map(([v, k]) => (
                <div className="cdlg__metric" key={k}>
                  <strong>{v}</strong>
                  <span>{k}</span>
                </div>
              ))}
            </div>

            <div className="cdlg__block">
              <h3 className="cdlg__label">The challenge</h3>
              <p className="cdlg__text">{c.challenge}</p>
            </div>

            <div className="cdlg__block">
              <h3 className="cdlg__label">What we did</h3>
              <ul className="cdlg__list">
                {c.approach.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>

            <blockquote className="cdlg__quote">
              <p>“{c.quote.text}”</p>
              <footer>
                <strong>{c.quote.name}</strong>
                <span>{c.quote.role}</span>
              </footer>
            </blockquote>

            <div className="cdlg__services" aria-label="Services delivered">
              {c.services.map((s) => (
                <span className="chip" key={s}>
                  {s}
                </span>
              ))}
            </div>

            <div className="cdlg__nav">
              <button type="button" className="cdlg__step" onClick={onPrev} data-testid="case-prev">
                <ArrowLeft /> Prev
              </button>
              <div className="cdlg__dots" aria-label="Case studies">
                {CASES.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`cdlg__dot${i === index ? ' is-on' : ''}`}
                    onClick={() => onJump(i)}
                    aria-label={`Case ${p.no} — ${p.client}`}
                    aria-current={i === index ? 'true' : undefined}
                    data-testid={`case-dot-${i}`}
                  />
                ))}
              </div>
              <button type="button" className="cdlg__step" onClick={onNext} data-testid="case-next">
                Next <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
