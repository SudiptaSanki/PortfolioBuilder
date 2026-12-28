import { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { WORKS } from '../data/profile.js';

export default function WorkDialog({ index, open, onClose, onSelect }) {
  const ref = useRef(null);
  const work = WORKS[index] || WORKS[0];
  const total = WORKS.length;
  const prev = WORKS[(index - 1 + total) % total];
  const next = WORKS[(index + 1) % total];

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
    <dialog ref={ref} className="sheet-dialog work-dialog" aria-labelledby="work-dialog-title" data-work-dialog>
      <div className="dlg-inner">
        <header className="dlg-head">
          <div>
            <p className="dlg-kicker">{work.kind} — {work.place}</p>
            <h2 id="work-dialog-title" className="dlg-title">{work.title}</h2>
            <p className="dlg-sub">{work.year} · {work.area.toLocaleString('en-US')} m² · {work.status}</p>
          </div>
          <button type="button" className="dlg-close" data-work-close aria-label="Close case sheet" onClick={onClose}>
            <X size={20} strokeWidth={2} aria-hidden="true" />
          </button>
        </header>

        <div className="dlg-metrics" data-work-metrics>
          <div><span>Gross floor area</span><strong>{work.area.toLocaleString('en-US')} m²</strong></div>
          <div><span>Completed</span><strong>{work.year}</strong></div>
          <div><span>Site</span><strong>{work.site}</strong></div>
          <div><span>Storeys</span><strong>{work.storeys}</strong></div>
        </div>

        <div className="dlg-cols">
          <div className="dlg-col">
            <p className="dlg-prose">{work.summary}</p>
            <p className="dlg-prose dlg-prose--soft">{work.detail}</p>
            <h3 className="dlg-h">Deliverables</h3>
            <ul className="dlg-list">
              {work.deliverables.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </div>
          <div className="dlg-col">
            <h3 className="dlg-h">Plan specs</h3>
            <dl className="spec-list">
              {work.specs.map(([k, v]) => (
                <div key={k} className="spec-row">
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <h3 className="dlg-h">Structure</h3>
            <p className="dlg-prose dlg-prose--soft">{work.structure}</p>
          </div>
        </div>

        <footer className="dlg-foot">
          <button type="button" className="dlg-step dlg-step--prev" data-work-prev onClick={() => step(-1)}>
            <ChevronLeft size={17} strokeWidth={2} aria-hidden="true" />
            <span>
              <em>Previous</em>
              {prev.title}
            </span>
          </button>
          <span className="dlg-count">Sheet {index + 1} of {total}</span>
          <button type="button" className="dlg-step dlg-step--next" data-work-next onClick={() => step(1)}>
            <span>
              <em>Next</em>
              {next.title}
            </span>
            <ChevronRight size={17} strokeWidth={2} aria-hidden="true" />
          </button>
        </footer>
      </div>
    </dialog>
  );
}
