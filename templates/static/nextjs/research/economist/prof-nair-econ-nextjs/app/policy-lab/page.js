import PolicyLab from '../components/PolicyLab.jsx';
import { img, PHOTOS } from '../lib/data.js';

export const metadata = {
  title: 'Policy Lab — Tax Incidence, Carbon Tax & Gini Simulator',
  description:
    'An interactive teaching bench: drag elasticities and a per-unit tax, set a carbon price on a marginal abatement cost curve, or shape a Lorenz curve and transfer. Four lighting presets.',
};

const NOTES = [
  { n: '01', k: 'Closed-form, not calibrated', d: 'Every readout comes from a formula printed under the canvas. Cite the assumptions, not the pixel.' },
  { n: '02', k: 'Incidence before revenue', d: 'Ask who pays before asking what the exchequer collects. The rectangles show why the statute is not the answer.' },
  { n: '03', k: 'Four lights, one bench', d: 'Slate studio, daylight, desk lamp and blackboard restyle the panel and the canvas palette for the projector or the page.' },
];

export default function PolicyLabPage() {
  return (
    <>
      <header className="page-head page-head--lab">
        <div className="page-head__photo" aria-hidden="true">
          <img src={img('cityNight', 2000)} alt="" width={1600} height={900} fetchPriority="high" />
        </div>
        <div className="page-head__wash" aria-hidden="true" />
        <div className="wrap page-head__inner">
          <p className="kicker kicker--emerald">Policy Lab · Studio E-11 · Live bench</p>
          <h1 className="display page-title">Policy Lab</h1>
          <p className="page-head__lede">
            Turn the knobs, watch incidence move. Three closed-form benches — <em>tax incidence</em>, a
            <em> carbon tax</em> on a marginal abatement cost curve, and <em>Gini &amp; transfers</em> — on
            one canvas, with four lighting presets for the room you are in.
          </p>
          <div className="page-head__meta">
            <span className="chip">3 benches</span>
            <span className="chip">4 lighting presets</span>
            <span className="chip">Live canvas</span>
            <span className="chip">Teaching models</span>
          </div>
        </div>
      </header>

      <section className="section lab-section">
        <div className="wrap">
          <PolicyLab />
        </div>
      </section>

      <section className="section bench-notes">
        <div className="wrap bench-notes__grid">
          <div className="bench-notes__text">
            <p className="kicker kicker--amber">How to read the bench</p>
            <h2 className="display h2">The graph is the <em>argument.</em></h2>
            <p className="body-lg">
              Each bench is drawn fresh from the sliders — nothing is a screenshot. Start with the
              incidence bench: make demand perfectly inelastic and the whole tax lands on the shopper;
              make supply rigid instead and the seller writes the cheque.
            </p>
            <ol className="bench-notes__list">
              {NOTES.map((n) => (
                <li key={n.n}>
                  <span className="method__n">{n.n}</span>
                  <div>
                    <h3>{n.k}</h3>
                    <p>{n.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <figure className="bench-notes__figure">
            <img
              src={img('scaleBrass', 1200)}
              alt={PHOTOS.scaleBrass.alt}
              width={1200}
              height={800}
              loading="lazy"
            />
            <figcaption className="mono">A brass balance scale on a wooden shelf — two pans, one question of incidence.</figcaption>
          </figure>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-band__inner">
          <div>
            <p className="kicker kicker--amber">Take it further</p>
            <h2 className="display h2">The benches are <em>homework.</em></h2>
          </div>
          <div className="cta-band__actions">
            <a href="/research/economist/prof-nair-econ-nextjs/courses/" className="btn btn--amber">ECON 335 · Climate economics <span aria-hidden="true">→</span></a>
            <a href="/research/economist/prof-nair-econ-nextjs/office-hours/" className="btn btn--ghost">Bring a question to E-204</a>
          </div>
        </div>
      </section>
    </>
  );
}
