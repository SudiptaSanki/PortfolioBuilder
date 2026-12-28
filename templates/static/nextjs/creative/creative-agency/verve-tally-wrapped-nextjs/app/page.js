import HeroBento from './components/HeroBento.jsx';
import VelocityLedger from './components/VelocityLedger.jsx';
import ProcessStepper from './components/ProcessStepper.jsx';
import { CtaBand } from './components/CtaBand.jsx';
import { RECAPS, px, SALON_PHOTO } from './lib/data.js';

export const metadata = {
  title: 'Verve & Tally — Year-End Creative Studio & Wrapped Recap Agency',
  description:
    'Your year, tallied with verve. Verve & Tally builds year-end Wrapped recaps — stories, data films, microsites and live decks — from a studio in Lisbon in nine working days.',
};

const CAT_LABEL = { brand: 'Brand', creator: 'Creator', team: 'Team', venue: 'Venue' };

export default function HomePage() {
  const featured = [RECAPS[2], RECAPS[1], RECAPS[0]]; // Palma Records · North Loop Run Club · Meridian Coffee
  return (
    <>
      <HeroBento />
      <VelocityLedger />

      <section className="featured" aria-labelledby="featured-title" data-testid="featured">
        <div className="featured__inner">
          <header className="featured__head">
            <div>
              <p className="featured__kicker">Recent wraps</p>
              <h2 id="featured-title" className="featured__h2">Twelve months, twelve ways to say “look what we did”.</h2>
            </div>
            <a href="/recaps/" className="featured__all" data-testid="featured-all">
              Browse all 12 wraps <span aria-hidden="true">→</span>
            </a>
          </header>

          <ul className="featured__grid">
            {featured.map((r, i) => (
              <li key={r.id} className={`featured__card featured__card--${i + 1}`}>
                <a href="/recaps/" className="featured__link" aria-label={`${r.client} wrap — see in the archive`}>
                  <img
                    src={px(r.photoId, 900)}
                    alt={r.alt}
                    width="900"
                    height="600"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="featured__shade" aria-hidden="true" />
                  <span className="featured__tag">{CAT_LABEL[r.category]} · {r.year} · {r.format}</span>
                  <span className="featured__body">
                    <span className="featured__client">{r.client}</span>
                    <span className="featured__hook">{r.hook}</span>
                    <span className="featured__big">{r.big} <i>{r.bigLabel}</i></span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessStepper />

      <section className="labteaser" aria-labelledby="labteaser-title" data-testid="labteaser">
        <div className="labteaser__inner">
          <div className="labteaser__copy">
            <p className="labteaser__kicker">Play before you brief</p>
            <h2 id="labteaser-title">What would your year look like as a wrap?</h2>
            <p>
              Set your audience, engagement, chapters and months of data. Reach, peak share velocity and an impact
              index move in real time — and the brief writes itself.
            </p>
            <a href="/recap-lab/" className="btn btn--emerald" data-testid="labteaser-link">
              Open the Impact &amp; Velocity Lab <span aria-hidden="true">→</span>
            </a>
          </div>
          <figure className="labteaser__photo">
            <img
              src={px(SALON_PHOTO.id, 800)}
              alt={SALON_PHOTO.alt}
              width="800"
              height="533"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Week 2 in the studio: chapters on the wall, before a single frame is built.</figcaption>
          </figure>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
