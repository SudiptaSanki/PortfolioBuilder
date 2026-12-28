import { useRef } from 'react';
import useSheet from '../hooks/useSheet.js';

export default function EssayDialog({ note, onClose }) {
  const ref = useRef(null);
  const last = useRef(null);
  if (note) last.current = note;
  const shown = note || last.current;
  const open = !!note;
  const handlers = useSheet(ref, open, onClose);

  if (!shown) return null;

  return (
    <dialog
      ref={ref}
      id="essay-dialog"
      className="sheet sheet--essay"
      aria-labelledby="essay-title"
      data-essay-dialog
      {...handlers}
    >
      <div className="sheet__inner">
        <div className="sheet__bar">
          <span className="sheet__eyebrow">
            Client note · {shown.minutes} read · {shown.year}
          </span>
          <button type="button" className="sheet__close" onClick={onClose} data-sheet-close>
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="sheet__body">
          <article className="essay">
            <h2 className="essay__title" id="essay-title">
              {shown.title}
            </h2>
            <p className="essay__dek">{shown.dek}</p>
            <div className="essay__body">
              {shown.paragraphs.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
            <footer className="essay__foot">
              <i aria-hidden="true" />
              <span className="essay__sig" aria-hidden="true">
                Camila
              </span>
            </footer>
          </article>
        </div>
      </div>
    </dialog>
  );
}
