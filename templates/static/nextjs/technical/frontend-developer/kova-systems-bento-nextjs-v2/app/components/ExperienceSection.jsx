'use client';

import { ArrowDown, Printer } from 'lucide-react';
import { CV } from '../lib/data';

export default function ExperienceSection({ onOpenCV, onNext }) {
  return (
    <section className="experience" id="experience" aria-labelledby="experience-title" tabIndex={-1}>
      <div className="sec-head" data-reveal>
        <div className="sec-head__row">
          <h2 className="sec-head__title" id="experience-title">
            Experience
          </h2>
          <p className="sec-head__meta">Nine years, three roles</p>
        </div>
        <p className="sec-head__lede">{CV.profile}</p>
      </div>

      <div className="exp-grid">
        <ol className="cv-timeline exp-timeline" data-reveal data-testid="experience-roles">
          {CV.experience.map((job) => (
            <li key={job.company} className="cv-job">
              <div className="cv-job__head">
                <div>
                  <h3 className="cv-job__company">{job.company}</h3>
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

        <aside className="exp-side" aria-label="Capabilities and education">
          <div className="exp-block" data-reveal>
            <h3 className="exp-block__title">Capabilities</h3>
            <dl className="exp-list">
              {CV.capabilities.map((c) => (
                <div key={c.k} className="exp-list__row">
                  <dt>{c.k}</dt>
                  <dd>{c.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="exp-block" data-reveal>
            <h3 className="exp-block__title">Education and notes</h3>
            <dl className="exp-list exp-list--short">
              {CV.education.map((e) => (
                <div key={e.k} className="exp-list__row">
                  <dt>{e.k}</dt>
                  <dd>{e.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="exp-print" data-reveal>
            <button
              type="button"
              className="btn btn--solid btn--icon-left"
              onClick={onOpenCV}
              aria-haspopup="dialog"
              data-testid="experience-print"
            >
              <Printer size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Print or save A4 CV</span>
            </button>
            <p className="exp-print__note">Opens a print-ready page. Save it as PDF or on paper.</p>
          </div>
        </aside>
      </div>

      <p className="sec-next" data-reveal>
        <a
          href="#contact"
          className="next-link"
          data-testid="next-contact"
          onClick={(e) => {
            e.preventDefault();
            onNext();
          }}
        >
          <span>Next: Contact</span>
          <ArrowDown size={15} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </p>
    </section>
  );
}
