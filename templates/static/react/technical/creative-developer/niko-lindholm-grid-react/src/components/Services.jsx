import { PROFILE, SERVICES } from '../data/content.js';

/* 02 — Services. Three transparent engagement tiers plus the day-rate line for
   studios. Every CTA opens the commission dialog with that tier noted. */
export default function Services({ onTalk }) {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <header className="sec-head reveal">
          <p className="sec-eyebrow">
            <span>02</span> SERVICES
          </p>
          <div className="sec-head__row">
            <h2 id="services-title" className="sec-title">
              Three ways to work together
            </h2>
            <p className="sec-side">
              Fixed scope, fixed price, written down before we start.
              <br />
              {PROFILE.availability}.
            </p>
          </div>
        </header>

        <div className="tiers">
          {SERVICES.map((s) => (
            <article key={s.id} className={`tier reveal ${s.flag ? 'tier--flag' : ''}`} data-tier={s.id}>
              <header className="tier__head">
                <span className="tier__no">{s.no}</span>
                {s.flag ? <span className="tier__flag">{s.flag.toUpperCase()}</span> : <span className="tier__term">{s.term}</span>}
              </header>
              <h3 className="tier__name">{s.name}</h3>
              <p className="tier__price">
                {s.price}
                <span>{s.unit}</span>
              </p>
              <p className="tier__best">{s.best}</p>
              <ul className="tier__list">
                {s.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <button
                type="button"
                className={`pill ${s.flag ? 'pill--red' : 'pill--ghost'} tier__cta`}
                onClick={() => onTalk({ service: s })}
                data-cursor="pill"
                data-magnetic
                data-tier-cta={s.id}
              >
                {s.cta.toUpperCase()} →
              </button>
            </article>
          ))}
        </div>

        <div className="rate-line reveal">
          <p className="rate-line__rate">
            <strong>{PROFILE.dayRate}</strong> day rate<span>{PROFILE.dayRateNote}</span>
          </p>
          <p className="rate-line__note">
            Not sure which fits?{' '}
            <button type="button" className="link-btn" onClick={() => onTalk()} data-cursor="pill">
              Describe the problem
            </button>{' '}
            and I will say which tier makes sense, or if neither does.
          </p>
        </div>
      </div>
    </section>
  );
}
