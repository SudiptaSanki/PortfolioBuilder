import { useEffect, useRef } from 'react';
import { Printer, X } from 'lucide-react';
import { SCHEDULE, PERSON } from '../data/profile.js';

export default function ScheduleDialog({ open, onClose }) {
  const ref = useRef(null);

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
    const onCancel = (e) => { e.preventDefault(); onClose(); };
    const onClick = (e) => { if (e.target === d) onClose(); };
    d.addEventListener('cancel', onCancel);
    d.addEventListener('click', onClick);
    return () => {
      d.removeEventListener('cancel', onCancel);
      d.removeEventListener('click', onClick);
    };
  }, [onClose]);

  const print = () => {
    try { window.print(); } catch (e) { /* printing unavailable */ }
  };

  return (
    <dialog ref={ref} className="sheet-dialog cv-dialog schedule-dialog" aria-labelledby="sched-dialog-title" data-schedule-dialog>
      <div className="dlg-inner cv-inner">
        <header className="dlg-head">
          <div>
            <p className="dlg-kicker">Cho Kiln Studio — price list 2026 — {PERSON.ref}</p>
            <h2 id="sched-dialog-title" className="dlg-title">{SCHEDULE.title}</h2>
            <p className="dlg-sub">{PERSON.name} · {PERSON.role} · {PERSON.base}</p>
          </div>
          <div className="cv-head-actions">
            <button type="button" className="chip-btn" data-print-schedule onClick={print}>
              <Printer size={15} strokeWidth={1.9} aria-hidden="true" />
              Print
            </button>
            <button type="button" className="dlg-close" data-schedule-close aria-label="Close price and firing schedule" onClick={onClose}>
              <X size={20} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="cv-body">
          <p className="cv-summary">{SCHEDULE.note}</p>

          <section className="cv-sec">
            <h3 className="dlg-h">Vessels &amp; editions</h3>
            <table className="sched-table">
              <thead>
                <tr>
                  <th scope="col">Form</th>
                  <th scope="col">Price</th>
                  <th scope="col">Edition · lead time</th>
                </tr>
              </thead>
              <tbody>
                {SCHEDULE.prices.map((r) => (
                  <tr key={r[0]}>
                    <td className="sched-form">{r[0]}</td>
                    <td className="sched-num">{r[1]}</td>
                    <td className="sched-note">{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <div className="cv-cols">
            <section className="cv-sec">
              <h3 className="dlg-h">Studio &amp; workshops</h3>
              <ul className="sched-list">
                {SCHEDULE.studio.map((r) => (
                  <li key={r[0]}>
                    <span><strong>{r[0]}</strong> — {r[1]}</span>
                    <em>{r[2]}</em>
                  </li>
                ))}
              </ul>
            </section>
            <section className="cv-sec">
              <h3 className="dlg-h">Firing schedule</h3>
              <ul className="sched-list">
                {SCHEDULE.firing.map((r) => (
                  <li key={r[0]}>
                    <span><strong>{r[0]}</strong> — {r[1]}</span>
                    <em>{r[2]}</em>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="cv-sec">
            <h3 className="dlg-h">Terms</h3>
            <ul className="cv-awards">
              {SCHEDULE.terms.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </section>

          <p className="cv-foot">{SCHEDULE.contact} · {PERSON.base} · edition numbers reserve on the next kiln load.</p>
        </div>
      </div>
    </dialog>
  );
}
