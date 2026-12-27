import ServicesExplorer from '../components/ServicesExplorer.jsx';
import { PHOTOS, px } from '../lib/data.js';

export const metadata = {
  title: 'Services',
  description:
    'Twelve care modules for dogs, cats, rabbits, birds, reptiles and diagnostics — filterable by species family, setting and keyword, with a five-step protocol behind every card.',
};

export default function ServicesPage() {
  const head = PHOTOS.servicesHead;
  return (
    <>
      <section className="page-head page-head--services">
        <div className="page-head__bg" aria-hidden="true">
          <img src={px(head.id, 1600)} alt={head.alt} width="2000" height="1334" fetchPriority="high" decoding="async" />
        </div>
        <div className="wrap page-head__inner">
          <p className="kicker kicker--emerald">02 — Care modules</p>
          <h1>Twelve protocols, <em>one standard of care.</em></h1>
          <p className="page-head__lede">
            Filter by species family, setting or keyword — then flip any card to read the five-step protocol we follow
            behind the exam-room door.
          </p>
          <div className="page-head__chips mono">
            <span>Canine 3</span>
            <span>Feline 3</span>
            <span>Exotics 3</span>
            <span>Diagnostics 3</span>
          </div>
        </div>
      </section>

      <section className="services-section light-band" aria-label="Care modules">
        <div className="wrap">
          <ServicesExplorer />
        </div>
      </section>

      <section className="promises" aria-labelledby="promises-title">
        <div className="wrap">
          <header className="section-head">
            <p className="kicker kicker--emerald">Every protocol, three constants</p>
            <h2 id="promises-title">What never changes, <em>whatever the species.</em></h2>
          </header>
          <div className="promises__grid">
            <div className="promise">
              <span className="promise__n mono">01</span>
              <h3>Fear-free handling first</h3>
              <p>Pheromone towels, treat scatter and a pause when a patient says stop. A calm pet is a safer patient and a truer exam.</p>
            </div>
            <div className="promise">
              <span className="promise__n mono">02</span>
              <h3>A written estimate before work</h3>
              <p>Every procedure gets a line-item estimate before it starts. If the plan changes, we call with the difference and wait for your yes.</p>
            </div>
            <div className="promise">
              <span className="promise__n mono">03</span>
              <h3>A call the next morning</h3>
              <p>Every surgical and day-procedure patient gets a next-morning check-in from the nurse who looked after them.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-band__inner">
          <div>
            <p className="kicker kicker--emerald">Ready when you are</p>
            <h2>Pick a protocol, <em>we’ll find the slot.</em></h2>
          </div>
          <div className="cta-band__actions">
            <a href="/medical/veterinarian/dr-chen-vet-nextjs/visit/" className="btn btn--amber">Book a visit <span aria-hidden="true">→</span></a>
            <a href="/medical/veterinarian/dr-chen-vet-nextjs/triage-lab/" className="btn btn--ghost">Open Triage Lab</a>
          </div>
        </div>
      </section>
    </>
  );
}
