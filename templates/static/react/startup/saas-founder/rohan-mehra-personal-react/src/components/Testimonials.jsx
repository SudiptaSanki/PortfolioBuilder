import SplitReveal from './SplitReveal.jsx';
import { TESTIMONIALS } from '../data/content.js';

export default function Testimonials() {
  return (
    <section className="section section--words" aria-labelledby="words-title">
      <div className="container">
        <div className="section-head section-head--split reveal">
          <div>
            <p className="section-index">
              <span className="section-num">05</span>
              <span className="section-rule" aria-hidden="true" />
              <span>Endorsements</span>
            </p>
            <SplitReveal
              as="h2"
              id="words-title"
              className="section-title"
              step={15}
              segments={[{ text: 'What collaborators ' }, { text: 'say.', accent: true }]}
            />
          </div>
          <p className="section-side-copy">
            Two notes from people who saw the work up close — briefs, late reviews and all.
          </p>
        </div>

        <div className="quote-grid">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              className="quote-card reveal"
              style={{ '--d': `${i * 90}ms` }}
            >
              <span className="quote-mark" aria-hidden="true">
                “
              </span>
              <blockquote>
                <p>{t.quote}</p>
              </blockquote>
              <figcaption>
                <img
                  src={t.photo}
                  alt={t.alt}
                  width="320"
                  height="320"
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                  <small>{t.context}</small>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
