import { CERTIFICATIONS, EDUCATION, PATENTS, TALKS } from '../lib/data';
import { CapIcon, DocIcon, PulseIcon } from './Icons';
import SectionHead from './SectionHead';

export default function Credentials() {
  return (
    <section className="section section--cred" id="credentials" aria-labelledby="cred-title">
      <div className="section__inner">
        <SectionHead
          no="04"
          eyebrow="EDUCATION, PATENTS & CERTIFICATIONS"
          id="cred-title"
          title="Paper trail, with the receipts behind it."
          lede="Two degrees, three granted patents and five current certifications — plus two conference talks on the work in the case studies above."
        />

        <div className="cred-grid">
          <article className="cred-col" data-testid="cred-education" data-reveal>
            <header className="cred-col__head">
              <span className="cred-col__icon" aria-hidden="true">
                <CapIcon />
              </span>
              <span className="cred-col__count">02</span>
              <div>
                <p className="cred-col__k">E-01 / EDUCATION</p>
                <h3 className="cred-col__title">Education</h3>
              </div>
            </header>
            <ul className="cred-list">
              {EDUCATION.map((e) => (
                <li className="cred-row" key={e.id}>
                  <div className="cred-row__top">
                    <strong>{e.degree}</strong>
                    <span className="cred-row__year">{e.period}</span>
                  </div>
                  <p className="cred-row__sub">{e.school}</p>
                  <p className="cred-row__detail">{e.detail}</p>
                </li>
              ))}
            </ul>
          </article>

          <article className="cred-col" data-testid="cred-patents" data-reveal style={{ '--d': '70ms' }}>
            <header className="cred-col__head">
              <span className="cred-col__icon" aria-hidden="true">
                <DocIcon />
              </span>
              <span className="cred-col__count">03</span>
              <div>
                <p className="cred-col__k">P-01 / PATENTS</p>
                <h3 className="cred-col__title">Granted patents</h3>
              </div>
            </header>
            <ul className="cred-list">
              {PATENTS.map((p) => (
                <li className="cred-row" key={p.id}>
                  <div className="cred-row__top">
                    <strong>{p.title}</strong>
                    <span className="cred-row__year">{p.year}</span>
                  </div>
                  <p className="cred-row__sub">
                    {p.number} <span aria-hidden="true">·</span> {p.role}
                  </p>
                </li>
              ))}
            </ul>
          </article>

          <article className="cred-col" data-testid="cred-certs" data-reveal style={{ '--d': '140ms' }}>
            <header className="cred-col__head">
              <span className="cred-col__icon" aria-hidden="true">
                <PulseIcon />
              </span>
              <span className="cred-col__count">05</span>
              <div>
                <p className="cred-col__k">C-01 / CERTIFICATIONS + TALKS</p>
                <h3 className="cred-col__title">Certifications &amp; talks</h3>
              </div>
            </header>
            <ul className="cred-list cred-list--compact">
              {CERTIFICATIONS.map((c) => (
                <li className="cred-row cred-row--compact" key={c.id}>
                  <div className="cred-row__top">
                    <strong>{c.name}</strong>
                    <span className="cred-row__year">{c.year}</span>
                  </div>
                  <p className="cred-row__sub">{c.issuer}</p>
                </li>
              ))}
            </ul>
            <div className="cred-talks">
              <p className="cred-col__k">TALKS — 02</p>
              <ul className="cred-list cred-list--compact">
                {TALKS.map((t) => (
                  <li className="cred-row cred-row--compact" key={t.id}>
                    <div className="cred-row__top">
                      <strong>{t.title}</strong>
                      <span className="cred-row__year">{t.year}</span>
                    </div>
                    <p className="cred-row__sub">{t.venue}</p>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
