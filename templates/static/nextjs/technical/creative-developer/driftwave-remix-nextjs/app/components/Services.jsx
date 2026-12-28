import { SERVICES, LICENSES } from '../data/content.js';

export default function Services() {
  return (
    <section id="services" className="section dw-services reveal" aria-labelledby="services-title">
      <header className="section-head">
        <div>
          <p className="kicker">Services and licensing</p>
          <h2 id="services-title">Clear scope, priced up front.</h2>
        </div>
        <p className="section-lead">
          Three ways to work together. Every quote is fixed before production begins, and every license
          is written in plain words you can forward to a producer or a lawyer.
        </p>
      </header>

      <div className="service-list">
        {SERVICES.map((s) => (
          <article className="service" key={s.title}>
            <div className="service-main">
              <h3>{s.title}</h3>
              <p>{s.detail}</p>
              <ul className="service-includes">
                {s.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="service-price">
              <span className="from">from</span>
              <span className="amount">{s.from}</span>
              <span className="unit">{s.unit}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="license-block" aria-labelledby="license-title">
        <div className="license-head">
          <h3 id="license-title">Licensing, in plain terms</h3>
          <p>
            Buy once and use the work where the license allows. If a project grows, the fee you already
            paid comes off the upgraded license.
          </p>
        </div>
        <div className="license-grid">
          {LICENSES.map((l) => (
            <article className="license" key={l.name}>
              <div className="license-top">
                <h4>{l.name}</h4>
                <span className="license-price">{l.price}</span>
              </div>
              <p className="license-terms">{l.terms}</p>
              <p className="license-covers">{l.covers}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
