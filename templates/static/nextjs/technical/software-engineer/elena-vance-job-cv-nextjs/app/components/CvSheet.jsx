import {
  CERTIFICATIONS,
  CV_SKILL_GROUPS,
  EDUCATION,
  EXPERIENCE,
  PATENTS,
  PROFILE,
  TALKS,
} from '../lib/data';
import Emph from './Emph';

/* The printable CV. Rendered twice: inside the CV dialog (screen preview) and inside the
   print-only container that @media print reveals when window.print() runs. */
export default function CvSheet({ id }) {
  return (
    <article className="cv-sheet" id={id} data-testid="cv-sheet">
      <header className="cv-head">
        <div className="cv-head__id">
          <p className="cv-kicker">CURRICULUM VITAE · UPDATED {PROFILE.updated.toUpperCase()}</p>
          <p className="cv-name" data-testid="cv-name">
            {PROFILE.name}
          </p>
          <p className="cv-role">
            {PROFILE.role} — {PROFILE.discipline}
          </p>
        </div>
        <ul className="cv-contact">
          <li>{PROFILE.email}</li>
          <li>{PROFILE.location}</li>
          <li>{PROFILE.phone}</li>
          <li>{PROFILE.status}</li>
        </ul>
      </header>

      <section className="cv-sec">
        <h3 className="cv-h">Profile</h3>
        <p className="cv-summary">{PROFILE.summary}</p>
      </section>

      <section className="cv-sec">
        <h3 className="cv-h">Experience</h3>
        {EXPERIENCE.map((r) => (
          <div className="cv-role" key={r.id}>
            <div className="cv-role__head">
              <h4>
                {r.title} · <span>{r.company}</span>
              </h4>
              <p>
                {r.period} · {r.location}
              </p>
            </div>
            <ul className="cv-bullets">
              {r.bullets.map((b, i) => (
                <li key={i}>
                  <Emph text={b} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="cv-sec">
        <h3 className="cv-h">Technical Skills</h3>
        <dl className="cv-skills">
          {CV_SKILL_GROUPS.map((g) => (
            <div key={g.group}>
              <dt>{g.group}</dt>
              <dd>{g.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="cv-sec cv-sec--cols">
        <div>
          <h3 className="cv-h">Education</h3>
          {EDUCATION.map((e) => (
            <div className="cv-edu" key={e.id}>
              <p>
                <strong>{e.degree}</strong> — {e.school}
              </p>
              <p className="cv-muted">
                {e.period} · {e.detail}
              </p>
            </div>
          ))}
        </div>
        <div>
          <h3 className="cv-h">Certifications</h3>
          <ul className="cv-lines">
            {CERTIFICATIONS.map((c) => (
              <li key={c.id}>
                <span>{c.name}</span>
                <span>
                  {c.issuer} · {c.year}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cv-sec">
        <h3 className="cv-h">Patents &amp; Selected Talks</h3>
        <ul className="cv-lines">
          {PATENTS.map((p) => (
            <li key={p.id}>
              <span>
                {p.title} <em>({p.role})</em>
              </span>
              <span>
                {p.number} · {p.year}
              </span>
            </li>
          ))}
          {TALKS.map((t) => (
            <li key={t.id}>
              <span>{t.title}</span>
              <span>
                {t.venue} · {t.year}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <p className="cv-foot">
        References available on request · {PROFILE.name} · {PROFILE.email} · Last updated {PROFILE.updated}
      </p>
    </article>
  );
}
