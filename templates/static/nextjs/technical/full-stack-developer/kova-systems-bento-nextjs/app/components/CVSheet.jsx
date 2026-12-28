'use client';

import { Printer, X } from 'lucide-react';
import { CV, EMAIL } from '../lib/data';
import MailLink from './MailLink';
import { useModalDialog } from './useModalDialog';

export default function CVSheet({ open, onClose }) {
  const ref = useModalDialog(open, onClose);

  const print = () => {
    try {
      window.print();
    } catch (_) {}
  };

  return (
    <dialog ref={ref} className="drawer cv-sheet" aria-labelledby="cv-title" data-testid="cv-sheet">
      {open && (
        <div className="drawer__panel cv-doc">
          <header className="drawer__head cv-head">
            <div className="drawer__head-text">
              <p className="card-label">Curriculum vitae</p>
              <h2 className="drawer__title" id="cv-title">
                {CV.name}
              </h2>
              <p className="cv-role">{CV.role}</p>
            </div>
            <div className="cv-head__actions">
              <button type="button" className="btn btn--ghost btn--sm btn--icon-left cv-print" onClick={print} data-testid="cv-print">
                <Printer size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>Print / PDF</span>
              </button>
              <button type="button" className="icon-btn" onClick={onClose} aria-label="Close CV" data-testid="cv-close">
                <X size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </header>

          <div className="drawer__body cv-body">
            <section className="cv-sec">
              <h3 className="cv-sec__title">Profile</h3>
              <p className="cv-profile">{CV.profile}</p>
            </section>

            <section className="cv-sec">
              <h3 className="cv-sec__title">Experience</h3>
              <ol className="cv-timeline">
                {CV.experience.map((job) => (
                  <li key={job.company} className="cv-job">
                    <div className="cv-job__head">
                      <div>
                        <p className="cv-job__company">{job.company}</p>
                        <p className="cv-job__role">{job.role}</p>
                      </div>
                      <div className="cv-job__when mono">
                        <span>{job.dates}</span>
                        <span>{job.place}</span>
                      </div>
                    </div>
                    <ul className="cv-job__points">
                      {job.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>

            <section className="cv-sec">
              <h3 className="cv-sec__title">Selected work</h3>
              <ul className="cv-selected">
                {CV.selected.map((s) => (
                  <li key={s.name}>
                    <strong>{s.name}</strong>
                    <span>{s.note}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="cv-sec">
              <h3 className="cv-sec__title">Capabilities</h3>
              <dl className="cv-caps">
                {CV.capabilities.map((c) => (
                  <div key={c.k} className="cv-caps__row">
                    <dt>{c.k}</dt>
                    <dd>{c.v}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="cv-sec">
              <h3 className="cv-sec__title">Education &amp; notes</h3>
              <dl className="cv-edu">
                {CV.education.map((e) => (
                  <div key={e.k} className="cv-edu__row">
                    <dt>{e.k}</dt>
                    <dd>{e.v}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="cv-sec cv-sec--contact">
              <h3 className="cv-sec__title">Contact</h3>
              <p className="cv-contact">
                <MailLink email={EMAIL} testid="cv-email" />
                <span className="mono">kova.systems</span>
                <span>Lisbon, working remote-first</span>
              </p>
            </section>
          </div>

          <footer className="drawer__foot cv-foot">
            <button type="button" className="btn btn--solid btn--icon" onClick={print}>
              <span>Print or save as PDF</span>
              <Printer size={16} strokeWidth={2} aria-hidden="true" />
            </button>
            <span className="mono cv-foot__note">A4, single column, no images</span>
          </footer>
        </div>
      )}
    </dialog>
  );
}
