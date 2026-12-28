import { useEffect, useRef } from 'react';
import { Printer, X } from 'lucide-react';
import { PERSON, RESUME } from '../data/portfolio.js';

// Printable one-page résumé opened from the folder card, the phone screen or the keyboard.
export default function ResumeDialog({ open, onClose }) {
  const dlg = useRef(null);

  useEffect(() => {
    const el = dlg.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const backdrop = (e) => {
    if (e.target === dlg.current) dlg.current.close();
  };

  return (
    <dialog
      ref={dlg}
      className="sheet-dialog resume-dialog"
      aria-labelledby="resume-title"
      data-dialog="resume"
      onClose={() => { if (open) onClose(); }}
      onClick={backdrop}
    >
      <div className="sheet-scroll resume-sheet">
        <button type="button" className="dlg-close dlg-close--no-print" aria-label="Close résumé" onClick={() => dlg.current.close()}>
          <X size={18} strokeWidth={2} aria-hidden="true" />
        </button>

        <header className="rs-head">
          <div>
            <p className="rs-kicker">Résumé · updated December 2026</p>
            <h2 id="resume-title" className="rs-name">Mina Park</h2>
            <p className="rs-role">{PERSON.role} · 3rd year · expected Jun 2027</p>
          </div>
          <address className="rs-contact">
            <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
            <span>minapark.dev</span>
            <span>github.com/minapark-dev</span>
            <span>Working hours 10:00–19:00 (UTC+9)</span>
          </address>
        </header>

        <p className="rs-summary">{RESUME.summary}</p>

        <section className="rs-sec">
          <h3>Experience</h3>
          {RESUME.experience.map((e) => (
            <article key={e.title} className="rs-item">
              <div className="rs-item-head">
                <strong>{e.title} <span>— {e.org}</span></strong>
                <em>{e.when}</em>
              </div>
              <ul>
                {e.lines.map((l) => <li key={l}>{l}</li>)}
              </ul>
            </article>
          ))}
        </section>

        <section className="rs-sec">
          <h3>Shipped projects</h3>
          <ul className="rs-projects">
            {RESUME.projects.map((p) => (
              <li key={p.name}>
                <strong>{p.name}</strong> ({p.year}) — {p.tagline} <em>{p.stack.slice(0, 4).join(', ')}</em>
              </li>
            ))}
          </ul>
        </section>

        <div className="rs-two">
          <section className="rs-sec">
            <h3>Education</h3>
            {RESUME.education.map((e) => (
              <article key={e.title} className="rs-item">
                <div className="rs-item-head">
                  <strong>{e.title}</strong>
                  <em>{e.when}</em>
                </div>
                <p className="rs-note">{e.org} · {e.detail}</p>
              </article>
            ))}
          </section>
          <section className="rs-sec">
            <h3>Certificates</h3>
            <ul className="rs-plain">
              {RESUME.certificates.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </section>
        </div>

        <section className="rs-sec">
          <h3>Skills</h3>
          <dl className="rs-skills">
            {RESUME.skills.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="rs-sec">
          <h3>Community</h3>
          <ul className="rs-plain">
            {RESUME.community.map((c) => <li key={c.title}><strong>{c.title}</strong> — {c.org} ({c.when})</li>)}
          </ul>
        </section>

        <footer className="rs-foot dlg-close--no-print">
          <button type="button" className="ghost-btn ghost-btn--solid" data-resume-print onClick={() => window.print()}>
            <Printer size={16} strokeWidth={1.9} aria-hidden="true" />
            Print / Save as PDF
          </button>
          <a className="ghost-btn" href={`mailto:${PERSON.email}?subject=${encodeURIComponent('Hello from minapark.dev')}`}>
            Email Mina
          </a>
        </footer>
      </div>
    </dialog>
  );
}
