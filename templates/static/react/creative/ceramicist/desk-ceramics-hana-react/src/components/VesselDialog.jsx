import { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { VESSELS } from '../data/profile.js';

export default function VesselDialog({ index, open, onClose, onSelect }) {
  const ref = useRef(null);
  const v = VESSELS[index] || VESSELS[0];
  const total = VESSELS.length;
  const prev = VESSELS[(index - 1 + total) % total];
  const next = VESSELS[(index + 1) % total];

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
    <dialog ref={ref} className="sheet-dialog work-dialog" aria-labelledby="vessel-dialog-title" data-vessel-dialog>
      <div className="dlg-inner">
        <header className="dlg-head">
          <div>
            <p className="dlg-kicker">{v.form} — {v.korean} — {v.no}</p>
            <h2 id="vessel-dialog-title" className="dlg-title">{v.name}</h2>
            <p className="dlg-sub">{v.glaze} · {v.clay} · {v.date}</p>
          </div>
          <button type="button" className="dlg-close" data-vessel-close aria-label="Close vessel dossier" onClick={onClose}>
            <X size={20} strokeWidth={2} aria-hidden="true" />
          </button>
        </header>

        <div className="dlg-metrics" data-vessel-metrics>
          <div><span>Form</span><strong>{v.form}</strong></div>
          <div><span>Firing</span><strong>{v.cone.replace(' · ', ' ')}</strong></div>
          <div><span>Dimensions</span><strong>{v.dimensions.split(' · ')[0]}</strong></div>
          <div><span>Edition</span><strong>{v.edition.split(' — ')[0]}</strong></div>
        </div>

        <div className="dlg-cols">
          <div className="dlg-col">
            <p className="dlg-prose">{v.summary}</p>
            <p className="dlg-prose dlg-prose--soft">{v.detail}</p>
            <h3 className="dlg-h">Glaze formula notes</h3>
            <ul className="dlg-list">
              {v.notes.map((n) => <li key={n}>{n}</li>)}
            </ul>
          </div>
          <div className="dlg-col">
            <h3 className="dlg-h">Vessel record</h3>
            <dl className="spec-list">
              {v.specs.map(([k, val]) => (
                <div key={k} className="spec-row">
                  <dt>{k}</dt>
                  <dd>{val}</dd>
                </div>
              ))}
            </dl>
            <h3 className="dlg-h">Form notes</h3>
            <ul className="dlg-list dlg-list--plain">
              {v.characters.map((c) => <li key={c}>{c}</li>)}
            </ul>
            <p className="dlg-prose dlg-prose--soft dlg-edition">{v.edition} · {v.dimensions.split(' · ')[1] ? v.dimensions.split(' · ')[1] : ''}</p>
          </div>
        </div>

        <footer className="dlg-foot">
          <button type="button" className="dlg-step dlg-step--prev" data-vessel-prev onClick={() => step(-1)}>
            <ChevronLeft size={17} strokeWidth={2} aria-hidden="true" />
            <span>
              <em>Previous</em>
              <i>{prev.name}</i>
            </span>
          </button>
          <span className="dlg-count">Vessel {index + 1} of {total}</span>
          <button type="button" className="dlg-step dlg-step--next" data-vessel-next onClick={() => step(1)}>
            <span>
              <em>Next</em>
              <i>{next.name}</i>
            </span>
            <ChevronRight size={17} strokeWidth={2} aria-hidden="true" />
          </button>
        </footer>
      </div>
    </dialog>
  );
}
