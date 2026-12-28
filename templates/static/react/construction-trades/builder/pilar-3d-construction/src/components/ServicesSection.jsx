import { SERVICES, STATS } from '../data/site.js';

export default function ServicesSection() {
  return (
    <section id="method" class="section section--light method" aria-labelledby="method-title">
      <div class="shell">
        <div class="section-head">
          <div class="section-eyebrow">
            <span>04</span>
            <i aria-hidden="true" />
            <span>METHOD / SPECS</span>
          </div>
          <div class="method-head-grid">
            <h2 id="method-title">
              Four disciplines.
              <br />
              One accountable team.
            </h2>
            <div class="method-intro">
              <p>
                PILAR takes a project from the first excavation to the last facade panel. The
                structural frame, the concrete core and the civil works are engineered together, so
                there is one set of drawings, one tolerance and one team on the hook.
              </p>
              <p class="method-note">
                Indicative figures below are drawn from our 9-storey Meridian Gateway programme.
                Every bid gets a chartered engineer&apos;s check.
              </p>
            </div>
          </div>
        </div>

        <div class="stats-band" aria-label="Studio figures">
          {STATS.map((s) => (
            <div class="stat-cell" key={s.label}>
              <strong>
                {s.value}
                <span>{s.unit}</span>
              </strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <div class="service-ledger">
          {SERVICES.map((svc) => (
            <article class="service-row" key={svc.id}>
              <div class="service-id">{svc.id}</div>
              <div class="service-main">
                <h3>{svc.title}</h3>
                <p class="service-line">{svc.line}</p>
                <p class="service-body">{svc.body}</p>
              </div>
              <ul class="service-specs" aria-label={`${svc.title} specifications`}>
                {svc.specs.map((spec) => (
                  <li key={spec}>
                    <i aria-hidden="true" />
                    {spec}
                  </li>
                ))}
              </ul>
              <span class="service-arrow" aria-hidden="true">
                ↗
              </span>
            </article>
          ))}
        </div>

        <div class="method-process" aria-label="How a PILAR build runs">
          <div class="process-step">
            <span>01</span>
            <b>Model</b>
            <p>Frame, core and facade anchor zone resolved in one federated model.</p>
          </div>
          <div class="process-step">
            <span>02</span>
            <b>Lift</b>
            <p>HEB 220 primary steel erected to ±1.5 mm with every pick sequenced.</p>
          </div>
          <div class="process-step">
            <span>03</span>
            <b>Pour</b>
            <p>Post-tensioned plates and caissons poured, cured and surveyed.</p>
          </div>
          <div class="process-step">
            <span>04</span>
            <b>Hand over</b>
            <p>Facade, airtightness and commissioning closed out on one day log.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
