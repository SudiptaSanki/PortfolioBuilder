import { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SPECIMENS } from '../data/profile.js';

export default function SpecimenDialog({ index, open, onClose, onSelect }) {
  const ref = useRef(null);
  const spec = SPECIMENS[index] || SPECIMENS[0];
  const total = SPECIMENS.length;
  const prev = SPECIMENS[(index - 1 + total) % total];
  const next = SPECIMENS[(index + 1) % total];

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      try { d.showModal(); } catch (e) { d.setAttribute('open', ''); }
    }
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return undefined;
    // Esc → 'cancel' (handled here); the queued native 'close' event is intentionally not
    // wired back to onClose: it can arrive late on slow frames and close a freshly reopened dialog.
    const onCancel = (e) => { e.preventDefault(); onClose(); };
    const onClick = (e) => { if (e.target === d) onClose(); };
    d.addEventListener('cancel', onCancel);
    d.addEventListener('click', onClick);
    return () => {
      d.removeEventListener('cancel', onCancel);
      d.removeEventListener('click', onClick);
    };
  }, [onClose]);

  const step = useCallback((dir) => {
    onSelect((index + dir + total) % total);
  }, [index, onSelect, total]);

  return (
    <dialog ref={ref} className="sheet-dialog work-dialog" aria-labelledby="spec-dialog-title" data-specimen-dialog>
      <div className="dlg-inner">
        <header className="dlg-head">
          <div>
            <p className="dlg-kicker">{spec.family} — {spec.province}, Sweden</p>
            <h2 id="spec-dialog-title" className="dlg-title dlg-title--latin">{spec.latin}</h2>
            <p className="dlg-sub">{spec.authority} · {spec.common} ({spec.swedish}) · {spec.no}</p>
          </div>
          <button type="button" className="dlg-close" data-specimen-close aria-label="Close specimen dossier" onClick={onClose}>
            <X size={20} strokeWidth={2} aria-hidden="true" />
          </button>
        </header>

        <div className="dlg-metrics" data-specimen-metrics>
          <div><span>Collection no.</span><strong>{spec.no}</strong></div>
          <div><span>Elevation</span><strong>{spec.elevation}</strong></div>
          <div><span>Collected</span><strong>{spec.date}</strong></div>
          <div><span>Sheet</span><strong>{spec.sheet.replace('Sheet ', '')}</strong></div>
        </div>

        <div className="dlg-cols">
          <div className="dlg-col">
            <p className="dlg-prose">{spec.summary}</p>
            <p className="dlg-prose dlg-prose--soft">{spec.detail}</p>
            <h3 className="dlg-h">Field characters</h3>
            <ul className="dlg-list">
              {spec.characters.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
          <div className="dlg-col">
            <h3 className="dlg-h">Collection record</h3>
            <dl className="spec-list">
              {spec.specs.map(([k, v]) => (
                <div key={k} className="spec-row">
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <h3 className="dlg-h">Determination &amp; duplicate</h3>
            <p className="dlg-prose dlg-prose--soft">{spec.status}.</p>
            <p className="dlg-prose dlg-prose--soft">{spec.duplicate}.</p>
          </div>
        </div>

        <footer className="dlg-foot">
          <button type="button" className="dlg-step dlg-step--prev" data-specimen-prev onClick={() => step(-1)}>
            <ChevronLeft size={17} strokeWidth={2} aria-hidden="true" />
            <span>
              <em>Previous</em>
              <i>{prev.latin}</i>
            </span>
          </button>
          <span className="dlg-count">Sheet {index + 1} of {total}</span>
          <button type="button" className="dlg-step dlg-step--next" data-specimen-next onClick={() => step(1)}>
            <span>
              <em>Next</em>
              <i>{next.latin}</i>
            </span>
            <ChevronRight size={17} strokeWidth={2} aria-hidden="true" />
          </button>
        </footer>
      </div>
    </dialog>
  );
}
