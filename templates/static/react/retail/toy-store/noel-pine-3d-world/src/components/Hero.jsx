import { BRAND, flakesFor, DEFAULT_CONFIG } from '../data/content.js';
import { ArrowRight, ArrowDown, ShakeIcon } from './Icons.jsx';

export default function Hero({ season, onShake }) {
  return (
    <section id="hero" className="hero" aria-label="Noël and Pine — a small world carved by hand">
      <div className="hero-notes" aria-hidden="true">
        <span>{BRAND.place}</span>
        <span>{BRAND.edition}</span>
      </div>

      <div className="hero-bar">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span>{BRAND.line}</span>
          </p>
          <h1>
            A small world,
            <br />
            <span>carved by hand.</span>
          </h1>
        </div>

        <div className="hero-side">
          <p className="hero-lede">
            Since 1987, two makers in an Alpine hamlet have been turning snowglobes, felting ornaments and
            painting toy soldiers — one winter at a time, never in a hurry.
          </p>
          <div className="hero-actions">
            <a className="btn btn-cranberry" href="#lab">
              Build your snowglobe
              <ArrowRight />
            </a>
            <a className="btn btn-ghost" href="#fly">
              Step inside
              <ArrowDown />
            </a>
            <button type="button" className="btn btn-text" onClick={onShake}>
              <ShakeIcon />
              Shake the globe
            </button>
          </div>
          <dl className="hero-telemetry">
            <div>
              <dt>Classic globe</dt>
              <dd>Ø 18 cm</dd>
            </div>
            <div>
              <dt>Snowfall</dt>
              <dd>{flakesFor(DEFAULT_CONFIG.snow).toLocaleString('en-US')} merino flakes</dd>
            </div>
            <div>
              <dt>Season</dt>
              <dd>{season === 'night' ? 'Lantern Eve' : 'Daylight Alpine'}</dd>
            </div>
            <div>
              <dt>Pines</dt>
              <dd>34, flocked by hand</dd>
            </div>
          </dl>
        </div>
      </div>

    </section>
  );
}
