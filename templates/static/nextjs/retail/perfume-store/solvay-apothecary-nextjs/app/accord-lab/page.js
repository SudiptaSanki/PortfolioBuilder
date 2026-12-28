import AccordLab from '../components/AccordLab.jsx';
import { PHOTOS, px } from '../lib/data.js';

export const metadata = {
  title: { absolute: 'Accord & Dilution Lab — Compose, Dilute, Rest | Solvay & Bloom' },
  description:
    'The Solvay & Bloom Accord & Dilution Lab — choose top, heart and base notes, set concentration and maceration days, switch four atelier lighting presets, and watch a live volatility curve, 50 ml recipe and scent pyramid respond.',
};

export default function AccordLabPage() {
  const head = PHOTOS.labHead;
  return (
    <>
      <section className="page-head" aria-labelledby="lab-title">
        <div className="page-head__bg" aria-hidden="true">
          <img src={px(head.id, 1400)} alt="" width="1600" height="1067" fetchPriority="high" decoding="async" />
        </div>
        <div className="wrap page-head__inner">
          <p className="kicker">03 — L’Atelier</p>
          <h1 id="lab-title">The Accord &amp; Dilution Lab. <em>Compose, dilute, rest.</em></h1>
          <p className="page-head__lede">
            Build a triangle from one top, one heart and one base note, choose how far to dilute it and how long to
            let it marry. The flacon, the 50 ml recipe, the wear estimate and the volatility curve all answer live —
            in four different lights.
          </p>
          <div className="page-head__chips mono">
            <span>6 × 6 × 6 notes</span>
            <span>50 ml flacon</span>
            <span>4 lighting presets</span>
            <span>Live volatility curve</span>
          </div>
        </div>
      </section>

      <section className="lab-section" aria-label="Accord and dilution lab">
        <div className="wrap">
          <AccordLab />
        </div>
      </section>

      <section className="bench light-band" aria-labelledby="bench-title">
        <div className="wrap bench__grid">
          <div className="bench__copy">
            <p className="kicker">Bench notes</p>
            <h2 id="bench-title">What the lab is actually calculating. <em>Three honest paragraphs.</em></h2>
            <div className="bench__items">
              <article>
                <span className="mono">01 — The triangle</span>
                <h3>Top, heart, base are a rate of evaporation, not a hierarchy.</h3>
                <p>
                  Each note is assigned a volatility between 0 and 1. The lab weights your three choices by that
                  number, then draws how strongly each should read from the first minute out to eight hours. A
                  heavy top note at 28 % will still shout; a whispery base at 10 % will vanish.
                </p>
              </article>
              <article>
                <span className="mono">02 — Maceration</span>
                <h3>Peak rest scales with concentration.</h3>
                <p>
                  A richer concentrate has more resin and more to marry, so the lab asks for more days: the peak is
                  modelled as 18 days plus 1.9 days per percentage point above 8 %. Under-rested, the curve shows a
                  sharper, harsher opening; matured, the heart and base round out.
                </p>
              </article>
              <article>
                <span className="mono">03 — Dilution</span>
                <h3>Concentration sets the class, not the quality.</h3>
                <p>
                  Below 12 % the house calls it an Eau Fraîche, 12–17 % an Eau de Toilette, 18–24 % an Eau de Parfum
                  and 25–35 % an Extrait. The 50 ml recipe is simply percentage × volume for concentrate, the
                  remainder perfumer’s alcohol at 96°, then cold filtration twice after resting.
                </p>
              </article>
            </div>
          </div>
          <figure className="bench__plate">
            <img
              src={px(PHOTOS.workshop.id, 1000)}
              alt={PHOTOS.workshop.alt}
              width="1200"
              height="800"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="mono">The organ at 26 Rue de l’Iris — hands, pipettes, and the morning’s trial vials</figcaption>
          </figure>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-band__inner">
          <div>
            <p className="kicker">From formula to flacon</p>
            <h2>Bring your triangle to the salon. <em>We will fit it to your skin.</em></h2>
          </div>
          <div className="cta-band__actions">
            <a href="/appointments/" className="btn btn--amber">Book a scent fitting <span aria-hidden="true">→</span></a>
            <a href="/accords/" className="btn btn--ghost">See the twelve accords</a>
          </div>
        </div>
      </section>
    </>
  );
}
