import HeroStage from './components/HeroStage.jsx';
import VoronoiCompare from './components/VoronoiCompare.jsx';
import HarvestLedger from './components/HarvestLedger.jsx';
import { PHOTOS, px, TICKER, STATS, EXTRACTIONS } from './lib/data.js';

export const metadata = {
  title: { absolute: 'Solvay & Bloom — SOLVAY · 26 | Botanical Perfumery & Olfactory Lab' },
  description:
    'A 1920s Art Deco Parisian apothecary and botanical perfumery in Le Marais — twelve botanical accords, three signature extraits, cold enfleurage versus steam distillation, and a seven-row harvest ledger.',
};

export default function HomePage() {
  return (
    <>
      <HeroStage />

      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[0, 1].map((copy) => (
            <div className="ticker__group" key={copy}>
              {TICKER.map((t) => (
                <span key={`${copy}-${t}`}><i>◆</i>{t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 01 — La Maison */}
      <section className="statement light-band" id="maison" aria-labelledby="statement-title">
        <div className="wrap statement__grid">
          <div className="statement__copy">
            <p className="kicker">01 — La Maison</p>
            <h2 className="statement__lede" id="statement-title">
              An apothecary that learned to compose. <em>A perfumery that never forgot the plant.</em>
            </h2>
            <p className="statement__body">
              In 1926 Éloise Solvay, a Grasse-trained perfumer, and Julian Bloom, a Kew botanist, took a first-floor
              room above an apothecary at 26 Rue de l’Iris. They kept the apothecary’s discipline — every material
              weighed, dated and entered in a ledger — and added the perfumer’s patience: cold enfleurage in winter,
              copper alembics in summer, and a cellar where small lots rest for months.
            </p>
            <p className="statement__body">
              A century later the house still composes in the same twelve accords and the same three signature
              extraits. Nothing is made in a quantity larger than a single season’s harvest allows, and every
              flacon can be traced back to the row, the field and the lot that filled it.
            </p>
            <div className="statement__sig">
              <img
                src={px(PHOTOS.mortar.id, 360)}
                alt={PHOTOS.mortar.alt}
                width="420"
                height="520"
                loading="lazy"
                decoding="async"
              />
              <div>
                <strong>Éloise Solvay &amp; Julian Bloom</strong>
                <span>Founders · Maître Parfumeuse &amp; Botaniste · 1926</span>
              </div>
            </div>
          </div>

          <ul className="stats" aria-label="The house at a glance">
            {STATS.map((s) => (
              <li key={s.label}>
                <span className="stats__v">{s.value}<em>{s.unit}</em></span>
                <span className="stats__l">{s.label}</span>
                <span className="stats__n">{s.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 02 — Les Extraits */}
      <section className="extractions" id="extraits" aria-labelledby="extractions-title">
        <div className="wrap">
          <header className="section-head section-head--split">
            <div>
              <p className="kicker">02 — Les Extraits</p>
              <h2 id="extractions-title">Three signatures, <em>composed for the cellar.</em></h2>
            </div>
            <p className="section-head__lede">
              Each extrait is built on one of the twelve accords, diluted at 26–32 % and rested for at least
              fifty days. These are the three flacons that leave the atelier every week.
            </p>
          </header>

          <div className="extract-grid">
            {EXTRACTIONS.map((x) => {
              const ph = PHOTOS[x.photo];
              return (
                <article className="extract" key={x.name}>
                  <div className="extract__photo">
                    <img src={px(ph.id, 720)} alt={ph.alt} width="900" height="1100" loading="lazy" decoding="async" />
                    <span className="extract__scrim" aria-hidden="true" />
                    <span className="extract__n mono">{x.n}</span>
                    <span className="extract__conc mono">{x.concentration}</span>
                  </div>
                  <div className="extract__body">
                    <span className="extract__notes mono">{x.notes}</span>
                    <h3>{x.name}</h3>
                    <p>{x.story}</p>
                    <dl className="extract__pyramid">
                      <div><dt className="mono">Top</dt><dd>{x.top}</dd></div>
                      <div><dt className="mono">Heart</dt><dd>{x.heart}</dd></div>
                      <div><dt className="mono">Base</dt><dd>{x.base}</dd></div>
                    </dl>
                    <div className="extract__foot">
                      <span className="extract__price">{x.price} <em>· {x.hours}</em></span>
                      <a href="/accord-lab/" className="text-link">Compose in the Lab <span aria-hidden="true">→</span></a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03 — La Méthode */}
      <section className="compare-section" id="methode" aria-labelledby="compare-title">
        <div className="wrap">
          <header className="section-head">
            <p className="kicker">03 — La Méthode</p>
            <h2 id="compare-title">Cold enfleurage or steam? <em>Drag the seam.</em></h2>
            <p className="section-head__lede">
              Petals laid on clarified fat for eighteen weeks, or a copper alembic at 212 °F for six hours — two
              honest ways to coax a plant into oil. Drag the Voronoi crack-seam to see what each method keeps and
              what it lets go.
            </p>
          </header>
          <VoronoiCompare />
        </div>
      </section>

      {/* 04 — La Récolte */}
      <section className="harvest light-band" id="recolte" aria-labelledby="harvest-title">
        <div className="wrap">
          <header className="section-head section-head--split">
            <div>
              <p className="kicker">04 — La Récolte</p>
              <h2 id="harvest-title">The Apothecary Harvest Ledger — <em>seven rows, seven windows.</em></h2>
            </div>
            <p className="section-head__lede">
              Every material that enters the cellar is weighed, dated and entered by hand. Open a row to read how
              it was grown, cured and brought to the organ.
            </p>
          </header>

          <figure className="harvest__plate">
            <img
              src={px(PHOTOS.apothecaryLabels.id, 1200)}
              alt={PHOTOS.apothecaryLabels.alt}
              width="1600"
              height="1065"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="mono">
              Shelf N° 2 — Almizcle, Mirra, Ambar &amp; Benjui · labelled in the house hand, 1926
            </figcaption>
          </figure>

          <HarvestLedger />
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="wrap cta-band__inner">
          <div>
            <p className="kicker">Rendez-vous</p>
            <h2>Sit at the organ. <em>Leave with your own triangle.</em></h2>
          </div>
          <div className="cta-band__actions">
            <a href="/appointments/" className="btn btn--amber">Book a scent fitting <span aria-hidden="true">→</span></a>
            <a href="/accords/" className="btn btn--ghost">Walk the twelve accords</a>
          </div>
        </div>
      </section>
    </>
  );
}
