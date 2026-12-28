import { TIERS } from '../data/site.js';

export default function Catering({ onReserveCatering }) {
  return (
    <section className="section catering" id="catering" aria-labelledby="catering-title">
      <div className="container">
        <header className="section-head" data-reveal>
          <div>
            <p className="kicker">Private events &amp; catering</p>
            <h2 id="catering-title" className="section-title">
              We bring the fire <em>to you</em>
            </h2>
          </div>
          <p className="section-lede">
            Courtyard dinners, weddings in the olive grove, launch nights. Three ways to book the oven — every one includes
            the pizzaioli, the wood and the plates.
          </p>
        </header>

        <div className="tier-grid">
          {TIERS.map((tier, i) => (
            <article
              key={tier.id}
              className={`tier${tier.featured ? ' is-featured' : ''}`}
              data-tier={tier.id}
              data-reveal
              style={{ '--d': `${i * 90}ms` }}
            >
              <div className="tier-media">
                <img
                  src={tier.photo}
                  alt={`${tier.name} — ${tier.cap}`}
                  width="640"
                  height="440"
                  loading="lazy"
                  decoding="async"
                />
                {tier.badge && <span className="tier-badge">{tier.badge}</span>}
              </div>
              <div className="tier-body">
                <div className="tier-head">
                  <h3 className="tier-name">{tier.name}</h3>
                  <span className="tier-cap">{tier.cap}</span>
                </div>
                <p className="tier-blurb">{tier.blurb}</p>
                <ul className="tier-list">
                  {tier.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <div className="tier-foot">
                  <div className="tier-price-wrap">
                    <span className="tier-from">from</span>
                    <strong className="tier-price">{tier.price}</strong>
                  </div>
                  <button type="button" className="btn btn-outline" data-tier-cta={tier.id} onClick={() => onReserveCatering(tier)}>
                    Plan this event
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
