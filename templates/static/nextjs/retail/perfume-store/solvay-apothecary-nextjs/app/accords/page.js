import AccordExplorer from '../components/AccordExplorer.jsx';
import { PHOTOS, px } from '../lib/data.js';

export const metadata = {
  title: { absolute: 'Accords — Twelve Botanical Families | Solvay & Bloom' },
  description:
    'Twelve 3D-flip botanical accord cards from the Solvay & Bloom library — floral, citrus, aromatic, woody, amber, resinous and chypre — filter by family, search by note, turn a card for its formula.',
};

export default function AccordsPage() {
  const head = PHOTOS.accordHead;
  return (
    <>
      <section className="page-head" aria-labelledby="accords-title">
        <div className="page-head__bg" aria-hidden="true">
          <img src={px(head.id, 1400)} alt="" width="1600" height="2400" fetchPriority="high" decoding="async" />
        </div>
        <div className="wrap page-head__inner">
          <p className="kicker">02 — La Bibliothèque</p>
          <h1 id="accords-title">Twelve botanical accords, <em>one crowded shelf.</em></h1>
          <p className="page-head__lede">
            The library is small on purpose: seven families, twelve accords, each one composed around a single
            plant. Filter by family, search by note or mood, then turn any card to read its top, heart and base.
          </p>
          <div className="page-head__chips mono">
            <span>7 families</span>
            <span>12 accords</span>
            <span>3D flip formulas</span>
            <span>€190–€280 / 50 ml</span>
          </div>
        </div>
      </section>

      <section className="acc-section" aria-label="Accord library">
        <div className="wrap">
          <AccordExplorer />
        </div>
      </section>

      <section className="constants light-band" aria-labelledby="constants-title">
        <div className="wrap">
          <header className="section-head">
            <p className="kicker">Three constants</p>
            <h2 id="constants-title">What every accord on the shelf shares. <em>Without exception.</em></h2>
          </header>
          <div className="constants__grid">
            <article className="constant">
              <span className="constant__n mono">01</span>
              <h3>Traced to lot</h3>
              <p>
                Each accord lists the grower, the harvest window and the lot for its lead material. If a season
                runs short, the accord rests until the next one — we do not substitute silently.
              </p>
            </article>
            <article className="constant">
              <span className="constant__n mono">02</span>
              <h3>Composed in Paris</h3>
              <p>
                Everything is weighed and blended at the organ on the first floor of 26 Rue de l’Iris, then rested
                in the same chalk cellar where Éloise Solvay kept her pommade trays in 1926.
              </p>
            </article>
            <article className="constant">
              <span className="constant__n mono">03</span>
              <h3>Kept small</h3>
              <p>
                No accord leaves the shelf in a batch larger than 200 flacons. When one sells out, it returns with
                the next harvest — same formula, new lot, a new line in the ledger.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-band__inner">
          <div>
            <p className="kicker">Next step</p>
            <h2>Take an accord into the Lab. <em>Dilute it, rest it, wear it.</em></h2>
          </div>
          <div className="cta-band__actions">
            <a href="/accord-lab/" className="btn btn--amber">Open the Accord Lab <span aria-hidden="true">→</span></a>
            <a href="/appointments/" className="btn btn--ghost">Book a scent fitting</a>
          </div>
        </div>
      </section>
    </>
  );
}
