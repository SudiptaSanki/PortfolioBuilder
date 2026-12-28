import { CLIENTS, TESTIMONIALS } from '../data/site.js';
import ClientLogo from './ClientMarks.jsx';

export default function Clients() {
  return (
    <section className="clients" id="clients" aria-labelledby="clients-title" data-testid="clients-section">
      <div className="wrap">
        <div className="sec-head sec-head--center" data-reveal>
          <p className="kicker kicker--center">
            <span className="kicker__bar" aria-hidden="true" />
            Clients &amp; testimonials
          </p>
          <h2 className="sec-head__title sec-head__title--center" id="clients-title">
            Trusted by B2B teams
            <br />
            to ship what sells.
          </h2>
        </div>

        <ul className="logos" aria-label="Selected clients" data-testid="logos">
          {CLIENTS.map((c) => (
            <li className="logos__item" key={c.id} data-testid={`logo-${c.id}`}>
              <ClientLogo id={c.id} />
            </li>
          ))}
        </ul>

        <div className="quotes" role="list">
          {TESTIMONIALS.map((t, i) => (
            <figure className="quote" key={t.name} role="listitem" data-testid={`testimonial-${i}`}>
              <span className="quote__mark" aria-hidden="true">
                “
              </span>
              <blockquote>
                <p>{t.text}</p>
              </blockquote>
              <figcaption>
                <strong>{t.name}</strong>
                <span>
                  {t.role}, {t.company}
                </span>
              </figcaption>
              <span className="quote__metric">{t.metric}</span>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
