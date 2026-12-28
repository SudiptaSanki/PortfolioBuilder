import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/content.js';

export default function ServicesSection() {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="wrap">
        <header className="sec-head reveal">
          <p className="eyebrow">03 — Services</p>
          <h2 className="sec-title" id="services-title">
            Three ways to work together.
          </h2>
          <p className="sec-lede">Each engagement is run by one director from first treatment to final master.</p>
        </header>

        <ol className="service-list">
          {SERVICES.map((s) => (
            <li key={s.index} className="service-row reveal">
              <div className="service-head">
                <span className="service-index">{s.index}</span>
                <h3 className="service-name">{s.name}</h3>
              </div>
              <div className="service-detail">
                <p className="service-body">{s.body}</p>
                <ul className="service-includes" aria-label={`${s.name} includes`}>
                  {s.includes.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
              <div className="service-side">
                <span className="service-run">{s.run}</span>
                <a className="service-link" href="#book" data-service-book={s.index}>
                  Start a brief <ArrowUpRight size={14} strokeWidth={2.2} />
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
