import HeroStage from './components/HeroStage.jsx';
import VoronoiCompare from './components/VoronoiCompare.jsx';
import HoursLedger from './components/HoursLedger.jsx';
import { PHOTOS, px, TICKER, STATS, PILLARS, STEPS } from './lib/data.js';

export const metadata = {
  title: { absolute: 'Dr. Mira Chen — CHEN · VET | Veterinary & Companion Animal Hospital' },
  description:
    'A calm, evidence-led hospital for dogs, cats and exotic companions — led by Dr. Mira Chen, DVM. Wellness, surgery, dentistry, exotics and in-house diagnostics in Portland.',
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
                <span key={`${copy}-${t}`}><i>✚</i>{t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="statement light-band" aria-labelledby="statement-title">
        <div className="wrap statement__grid">
          <div className="statement__copy">
            <p className="kicker">01 — The practice</p>
            <h2 className="statement__lede" id="statement-title">
              A heartbeat is a sentence. <em>We are trained to hear the whole paragraph.</em>
            </h2>
            <p className="statement__body">
              Chen Veterinary &amp; Companion Animal Hospital began in 2014 as a two-room clinic on Alderbrook Lane with
              one stethoscope and a promise: examine first, test second when the exam asks for it, and explain the plan
              in words an owner can repeat at home. Twelve years later the hospital has four diagnostic suites, a quiet
              feline ward and a Tuesday afternoon clinic for rabbits, birds and reptiles — and the same promise.
            </p>
            <div className="statement__sig">
              <img src={px(PHOTOS.chenPortrait.id, 360)} alt={PHOTOS.chenPortrait.alt} width="420" height="560" loading="lazy" decoding="async" />
              <div>
                <strong>Dr. Mira Chen</strong>
                <span>DVM, DACVIM (Internal Medicine) · Chief Veterinarian &amp; Founder</span>
              </div>
            </div>
          </div>

          <ul className="stats" aria-label="Practice at a glance">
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

      <section className="pillars" aria-labelledby="pillars-title">
        <div className="wrap">
          <header className="section-head">
            <p className="kicker kicker--emerald">02 — Who we care for</p>
            <h2 id="pillars-title">Three rooms, <em>one hospital.</em></h2>
            <p className="section-head__lede">
              Dogs, cats and exotic companions each get their own pace, their own room and their own protocol — all under
              one roof on Alderbrook Lane.
            </p>
          </header>
          <div className="pillar-grid">
            {PILLARS.map((p) => {
              const ph = PHOTOS[p.photo];
              return (
                <article className="pillar" key={p.key}>
                  <div className="pillar__photo">
                    <img src={px(ph.id, 900)} alt={ph.alt} width="1100" height="733" loading="lazy" decoding="async" />
                    <span className="pillar__tag mono">{p.tag}</span>
                  </div>
                  <div className="pillar__body">
                    <span className="pillar__meta mono">{p.read}</span>
                    <h3>{p.title}</h3>
                    <p>{p.standfirst}</p>
                    <a href={p.href} className="text-link">Explore care modules <span aria-hidden="true">→</span></a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="compare-section" aria-labelledby="compare-title">
        <div className="wrap">
          <header className="section-head">
            <p className="kicker kicker--emerald">03 — Routine vs diagnostic</p>
            <h2 id="compare-title">Routine sees a snapshot. <em>Diagnostics see the story.</em></h2>
            <p className="section-head__lede">
              A wellness exam is one honest look at one moment. Drag the crack-seam to see what a same-day diagnostic
              workup adds — imaging, laboratory and ECG under one roof.
            </p>
          </header>
          <VoronoiCompare />
        </div>
      </section>

      <section className="method light-band" aria-labelledby="method-title">
        <div className="wrap method__grid">
          <div className="method__copy">
            <p className="kicker">04 — A visit, step by step</p>
            <h2 id="method-title">Listen. Examine. Image. <em>Plan together.</em></h2>
            <ol className="steps">
              {STEPS.map((s) => (
                <li key={s.n}>
                  <span className="mono">{s.n}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="method__plates" aria-hidden="true">
            <figure className="plate plate--a">
              <img src={px(PHOTOS.seniorDog.id, 800)} alt={PHOTOS.seniorDog.alt} loading="lazy" decoding="async" />
            </figure>
            <figure className="plate plate--b">
              <img src={px(PHOTOS.dental.id, 800)} alt={PHOTOS.dental.alt} loading="lazy" decoding="async" />
            </figure>
            <figure className="plate plate--c">
              <img src={px(PHOTOS.imaging.id, 800)} alt={PHOTOS.imaging.alt} loading="lazy" decoding="async" />
            </figure>
            <span className="method__stamp mono">CHEN · VET · EST 2014</span>
          </div>
        </div>
      </section>

      <section className="hours-section" aria-labelledby="hours-title">
        <div className="wrap">
          <header className="section-head section-head--split">
            <div>
              <p className="kicker kicker--emerald">05 — Clinic hours &amp; triage ledger</p>
              <h2 id="hours-title">Seven days, <em>one triage line.</em></h2>
            </div>
            <p className="section-head__lede">
              Routine visits run Monday to Saturday. Sundays belong to urgent cases, and the triage line is answered
              around the clock.
            </p>
          </header>
          <HoursLedger />
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-band__inner">
          <div>
            <p className="kicker kicker--emerald">Start here</p>
            <h2>Routine today. <em>Clear answers by tonight.</em></h2>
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
