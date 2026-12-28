import { PROCESS, TIERS } from '../data/commissions';

export default function Commissions({ onOpenFitting }) {
  return (
    <section id="commissions" className="commissions section" data-commissions>
      <div className="section-inner">
        <header className="section-head">
          <div>
            <span className="mono-label">03 — BESPOKE COMMISSIONS</span>
            <h2 className="section-title">
              Three ways to make something <em>that moves with you.</em>
            </h2>
          </div>
          <p className="section-lede">
            Every commission begins with a conversation and ends with a signed edition card. Prices are
            starting points — cloth, hand-finishing and fitting travel are quoted after the first call.
          </p>
        </header>

        <div className="tier-grid">
          {TIERS.map((tier) => (
            <article
              key={tier.id}
              className={`tier-card${tier.featured ? ' is-featured' : ''}`}
              data-tier={tier.id}
            >
              <div className="tier-top">
                <span className="tier-no">{tier.no}</span>
                {tier.badge && <span className="tier-badge">{tier.badge}</span>}
              </div>
              <h3 className="tier-name">{tier.name}</h3>
              <p className="tier-tagline">{tier.tagline}</p>
              <div className="tier-price">
                <b>{tier.price}</b>
                <span>{tier.priceNote}</span>
              </div>
              <ul className="tier-list">
                {tier.includes.map((line) => (
                  <li key={line}>
                    <i aria-hidden="true">✦</i>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <div className="tier-meta">
                <span>
                  <b>Lead</b> {tier.lead}
                </span>
                <span>
                  <b>{tier.fittings}</b>
                </span>
                <span>
                  <b>Edition</b> {tier.edition}
                </span>
              </div>
              <button
                type="button"
                className={`btn ${tier.featured ? 'btn-copper' : 'btn-ghost'} tier-btn`}
                onClick={() =>
                  onOpenFitting({
                    interest: tier.name,
                    regarding: `${tier.name} — ${tier.price}`,
                    brief: `I would like to discuss a ${tier.name} commission (${tier.priceNote}).`
                  })
                }
                data-commission-tier={tier.id}
                data-magnetic
                data-cursor-label="BOOK"
              >
                Commission {tier.name} <span aria-hidden="true">↗</span>
              </button>
            </article>
          ))}
        </div>

        <ol className="process-rail" aria-label="Commission process">
          {PROCESS.map((step, i) => (
            <li className="process-step" key={step.no} data-process-step={step.no}>
              <div className="process-dot">
                <span>{step.no}</span>
              </div>
              <h4>{step.title}</h4>
              <p>{step.text}</p>
              {i < PROCESS.length - 1 && <span className="process-stitch" aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
