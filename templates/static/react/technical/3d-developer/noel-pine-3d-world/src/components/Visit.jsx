import { BRAND } from '../data/content.js';
import { Snowflake, Star, ArrowRight } from './Icons.jsx';

export default function Visit({ onCommission }) {
  return (
    <footer id="visit" className="visit" aria-labelledby="visit-title">
      <div className="container">
        <div className="visit-top">
          <div className="visit-copy">
            <p className="section-kicker">
              <Star /> Visit the atelier
            </p>
            <h2 className="section-title" id="visit-title">
              Come in out of the snow.
            </h2>
            <p className="section-lede">
              The shop is one long room behind the workshop: drawers of spare pines, a kettle that is always on and
              the lantern lane lit from four o’clock. Ring the brass bell if the door is bolted — we are probably at
              the lathe.
            </p>
            <button type="button" className="btn btn-cranberry" onClick={onCommission}>
              Commission a piece
              <ArrowRight />
            </button>
          </div>

          <dl className="visit-grid">
            <div>
              <dt>Shop &amp; workshop</dt>
              <dd>
                14 Rue des Lanternes
                <br />
                74210 Sainte-Flocon, France
              </dd>
            </div>
            <div>
              <dt>Winter hours</dt>
              <dd>
                Tuesday – Saturday
                <br />
                10:00 – 18:00 · closed January
              </dd>
            </div>
            <div>
              <dt>Write or call</dt>
              <dd>
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                <br />
                <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`}>{BRAND.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Winter 2026 book</dt>
              <dd>
                Last kiln firing 22 December
                <br />
                Parcels ship Tuesdays &amp; Fridays
              </dd>
            </div>
          </dl>
        </div>

        <div className="visit-foot">
          <a className="visit-brand" href="#hero" aria-label="Noël and Pine — back to the top">
            <Snowflake />
            <span>
              Noël <i>&amp;</i> Pine
            </span>
          </a>
          <p>
            Founded 1987 by Mireille Noël and Anders Pine · Made slowly in the French Alps · Preview template — no
            real orders are taken and no customer data leaves this page.
          </p>
          <p className="visit-small">
            Photography via Pexels (free licence) · Type: Fraunces, Switzer, Commit Mono (self-hosted, OFL)
          </p>
        </div>
      </div>
    </footer>
  );
}
