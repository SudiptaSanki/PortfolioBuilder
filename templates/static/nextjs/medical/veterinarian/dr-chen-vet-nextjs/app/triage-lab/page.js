import TriageLab from '../components/TriageLab.jsx';
import { PHOTOS, px } from '../lib/data.js';

export const metadata = {
  title: 'Triage Lab',
  description:
    'Interactive pet triage and dosage calculator: species, weight in kg, heart rate and hydration produce a triage score, fluid deficit and weight-titrated dose — with four clinic lighting presets.',
};

export default function TriageLabPage() {
  const head = PHOTOS.monitorRoom;
  const plate = PHOTOS.snakeScan;
  return (
    <>
      <section className="page-head page-head--lab">
        <div className="page-head__bg" aria-hidden="true">
          <img src={px(head.id, 1400)} alt={head.alt} width="2000" height="3000" fetchPriority="high" decoding="async" />
        </div>
        <div className="wrap page-head__inner">
          <p className="kicker kicker--emerald">03 — Triage &amp; dosage lab</p>
          <h1>Triage Lab: <em>a score, a dose, a next step.</em></h1>
          <p className="page-head__lede">
            Choose a species, set the weight and heart rate, grade hydration and pick a medicine. The monitor turns
            those numbers into a triage band, fluid figures and a weight-titrated dose in milligrams and millilitres.
          </p>
          <div className="page-head__chips mono">
            <span>5 species</span>
            <span>4 hydration grades</span>
            <span>6 medicines</span>
            <span>4 clinic lighting presets</span>
          </div>
        </div>
      </section>

      <TriageLab />

      <section className="bench light-band" aria-labelledby="bench-title">
        <div className="wrap bench__grid">
          <div className="bench__notes">
            <p className="kicker">Reading the monitor</p>
            <h2 id="bench-title">What the lab is <em>actually doing.</em></h2>
            <ol className="bench__list">
              <li>
                <span className="mono">01</span>
                <div>
                  <h3>Heart-rate deviation</h3>
                  <p>Distance outside the species’ normal band, as a share of that band’s width — multiplied by 72 and capped at 52 points.</p>
                </div>
              </li>
              <li>
                <span className="mono">02</span>
                <div>
                  <h3>Hydration grade</h3>
                  <p>Normal 0 · mild ≤5% 16 · moderate 6–8% 26 · severe ≥9% 36 points. Deficit = weight × percent × 1000 mL.</p>
                </div>
              </li>
              <li>
                <span className="mono">03</span>
                <div>
                  <h3>Weight anomaly</h3>
                  <p>A small up-to-8-point nudge when the entered weight sits far from the species’ typical adult weight — it never dominates the score.</p>
                </div>
              </li>
              <li>
                <span className="mono">04</span>
                <div>
                  <h3>Dosage</h3>
                  <p>Total mg = mg/kg × weight; volume mL = total mg ÷ concentration. Check species cautions and round with the label on the bottle.</p>
                </div>
              </li>
            </ol>
            <p className="bench__disclaimer">
              <b>Educational demo — not veterinary advice.</b> Never dose or treat a real animal from a website. Call
              your veterinarian or an emergency hospital.
            </p>
          </div>
          <figure className="bench__plate">
            <img src={px(plate.id, 900)} alt={plate.alt} width="1100" height="1730" loading="lazy" decoding="async" />
            <img className="bench__scope" src="/medical/veterinarian/dr-chen-vet-nextjs/chen-scope-cut.webp" alt="Cut-out of a hand-held ophthalmoscope" width="254" height="1128" loading="lazy" decoding="async" />
            <figcaption className="mono">Exotic triage · microchip scan on a python · CHEN · VET</figcaption>
          </figure>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-band__inner">
          <div>
            <p className="kicker kicker--emerald">Next step</p>
            <h2>Score looks high? <em>Call before you drive.</em></h2>
          </div>
          <div className="cta-band__actions">
            <a href="/medical/veterinarian/dr-chen-vet-nextjs/visit/" className="btn btn--amber">Book a visit <span aria-hidden="true">→</span></a>
            <a href="/medical/veterinarian/dr-chen-vet-nextjs/services/" className="btn btn--ghost">Browse care modules</a>
          </div>
        </div>
      </section>
    </>
  );
}
