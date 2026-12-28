import { TIERS } from '../data/site.js';
import { ArrowUpRight, Check } from './Icons.jsx';

export default function Services({ onOpenScope }) {
  return (
    <section className="services" id="services" aria-labelledby="services-title" data-testid="services-section">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <p className="kicker">
            <span className="kicker__bar" aria-hidden="true" />
            Capabilities &amp; service tiers
          </p>
          <div className="sec-head__row">
            <h2 className="sec-head__title" id="services-title">
              Three ways to put
              <br />
              a senior team on it.
            </h2>
            <p className="sec-head__lede">
              Clear timelines, named team shapes and transparent starting scope. Every engagement
              ends with assets and documentation your team owns outright.
            </p>
          </div>
        </div>

        <div className="tiers" role="list">
          {TIERS.map((t, i) => (
            <article
              key={t.id}
              className={`tier${t.featured ? ' is-featured' : ''}`}
              role="listitem"
              data-testid={`tier-${i}`}
              data-featured={t.featured ? 'true' : 'false'}
            >
              <div className="tier__top">
                <span className="tier__no">{t.no}</span>
                <span className="tier__tag">{t.tag}</span>
              </div>
              <h3 className="tier__name">{t.name}</h3>
              <p className="tier__summary">{t.summary}</p>

              <p className="tier__price">
                <strong>{t.price}</strong>
                <span>{t.priceNote}</span>
              </p>

              <dl className="tier__specs">
                <div>
                  <dt>Timeline</dt>
                  <dd>{t.timeline}</dd>
                </div>
                <div>
                  <dt>Team</dt>
                  <dd>{t.team}</dd>
                </div>
              </dl>

              <ul className="tier__list">
                {t.items.map((item) => (
                  <li key={item}>
                    <Check />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`btn ${t.featured ? 'btn--primary' : 'btn--line'} btn--block tier__cta`}
                onClick={() => onOpenScope({ budget: t.budget, window: t.window, tier: t.name })}
                data-testid={`tier-cta-${i}`}
              >
                Scope this engagement <ArrowUpRight />
              </button>
            </article>
          ))}
        </div>

        <p className="services__note" data-reveal>
          All engagements are fixed-scope or capped monthly. Prefer to talk first?{' '}
          <button type="button" className="linklike" onClick={() => onOpenScope(null)} data-testid="services-scope-link">
            Send a project brief
          </button>{' '}
          and we will reply within two working days.
        </p>
      </div>
    </section>
  );
}
