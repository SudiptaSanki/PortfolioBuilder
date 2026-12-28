import { useRef } from 'react';
import useSheet from '../hooks/useSheet.js';
import { FORMATS } from '../data/content.js';

export default function FormatDialog({ format, onClose, onConsult }) {
  const ref = useRef(null);
  const last = useRef(null);
  if (format) last.current = format;
  const shown = format || last.current;
  const open = !!format;
  const handlers = useSheet(ref, open, onClose);

  if (!shown) return null;
  const index = FORMATS.findIndex((f) => f.id === shown.id) + 1;

  return (
    <dialog
      ref={ref}
      id="format-dialog"
      className="sheet sheet--format"
      aria-labelledby="format-title"
      data-format-dialog
      {...handlers}
    >
      <div className="sheet__inner">
        <div className="sheet__bar">
          <span className="sheet__eyebrow">
            Advisory · {String(index).padStart(2, '0')} / {String(FORMATS.length).padStart(2, '0')}
          </span>
          <button type="button" className="sheet__close" onClick={onClose} data-sheet-close>
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="sheet__body">
          <h2 className="sheet__title" id="format-title">
            {shown.title}
          </h2>
          <p className="sheet__lede">{shown.lede}</p>

          <p className="sheet__label">What we work on</p>
          <ul className="sheet__list" role="list">
            {shown.workOn.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <dl className="sheet__pair">
            <dt>Cadence</dt>
            <dd>{shown.cadence}</dd>
            <dt>Engagement</dt>
            <dd>{shown.engagement}</dd>
            <dt>Meta</dt>
            <dd>{shown.meta}</dd>
          </dl>

          <p className="sheet__fit">
            <span className="sheet__fit-label">Good fit</span>
            {shown.fit}
          </p>

          <div className="sheet__cta">
            <button type="button" className="btn btn--solid" onClick={() => onConsult(shown.id)} data-format-consult>
              Ask about this format
              <span aria-hidden="true">→</span>
            </button>
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Back to advisory
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
