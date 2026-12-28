import { useEffect, useRef } from 'react';
import { Printer, X } from 'lucide-react';
import { CV, PERSON, SPECIMENS } from '../data/profile.js';

export default function CvDialog({ open, onClose }) {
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

  const print = () => {
    try { window.print(); } catch (e) { /* printing unavailable */ }
  };

  return (
    <dialog ref={ref} className="sheet-dialog cv-dialog" aria-labelledby="cv-dialog-title" data-cv-dialog>
      <div className="dlg-inner cv-inner">
        <header className="dlg-head">
          <div>
            <p className="dlg-kicker">Botanist &amp; illustrator CV — {PERSON.ref}</p>
            <h2 id="cv-dialog-title" className="dlg-title">{PERSON.name}</h2>
            <p className="dlg-sub">{PERSON.role} · {PERSON.studio} · {PERSON.base}</p>
          </div>
          <div className="cv-head-actions">
            <button type="button" className="chip-btn" data-print-cv onClick={print}>
              <Printer size={15} strokeWidth={1.9} aria-hidden="true" />
              Print
            </button>
            <button type="button" className="dlg-close" data-cv-close aria-label="Close studio CV" onClick={onClose}>
              <X size={20} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="cv-body">
          <p className="cv-summary">{CV.summary}</p>

          <section className="cv-sec">
            <h3 className="dlg-h">Experience</h3>
            <ul className="cv-timeline">
              {CV.experience.map((e) => (
                <li key={e.role}>
                  <span className="cv-years">{e.years}</span>
                  <div>
                    <p className="cv-role">{e.role}</p>
                    <p className="cv-place">{e.place}</p>
                    <p className="cv-note">{e.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <div className="cv-cols">
            <section className="cv-sec">
              <h3 className="dlg-h">Education</h3>
              <ul className="cv-timeline cv-timeline--tight">
                {CV.education.map((e) => (
                  <li key={e.name}>
                    <span className="cv-years">{e.years}</span>
                    <div>
                      <p className="cv-role">{e.name}</p>
                      <p className="cv-note">{e.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <h3 className="dlg-h">Certification &amp; teaching</h3>
              <p className="cv-note">{CV.registration}</p>
              <p className="cv-note">{CV.teaching}</p>
            </section>
            <section className="cv-sec">
              <h3 className="dlg-h">Sheets on the desk</h3>
              <ul className="cv-works">
                {SPECIMENS.map((s) => (
                  <li key={s.id}>
                    <span className="cv-years">{s.no.replace('SL-26-', '')}</span>
                    <span><i>{s.latin}</i>, {s.locality} — {s.date}</span>
                  </li>
                ))}
              </ul>
              <h3 className="dlg-h">Grants &amp; awards</h3>
              <ul className="cv-awards">
                {CV.awards.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </section>
          </div>

          <section className="cv-sec">
            <h3 className="dlg-h">Capabilities</h3>
            <dl className="spec-list cv-skills">
              {CV.skills.map(([k, v]) => (
                <div key={k} className="spec-row">
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <p className="cv-foot">{PERSON.email} · {PERSON.base} · References and full catalogue on request.</p>
        </div>
      </div>
    </dialog>
  );
}
