import { CASES } from '../data/site.js';
import { ArrowUpRight } from './Icons.jsx';

export default function CaseStudies({ onOpenCase }) {
  return (
    <section className="work" id="work" aria-labelledby="work-title" data-testid="work-section">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <p className="kicker">
            <span className="kicker__bar" aria-hidden="true" />
            Selected work · 2024—2026
          </p>
          <div className="sec-head__row">
            <h2 className="sec-head__title" id="work-title">
              Six engagements,
              <br />
              measured in outcomes.
            </h2>
            <p className="sec-head__lede">
              B2B products and brands we have taken from a hard problem to a number the board can
              read. Open any case for the challenge, the work and the result.
            </p>
          </div>
        </div>

        <div className="work__grid" role="list">
          {CASES.map((c, i) => (
            <article key={c.id} className="case" role="listitem" data-testid={`case-${i}`}>
              <div className="case__media">
                <img
                  src={c.img}
                  alt={c.alt}
                  width={c.w}
                  height={c.h}
                  style={{ objectPosition: c.pos }}
                  loading="lazy"
                  draggable="false"
                />
                <span className="case__shade" aria-hidden="true" />
                <span className="case__metric">
                  <strong>{c.metric}</strong>
                  <span>{c.metricLabel}</span>
                </span>
                <span className="case__no" aria-hidden="true">
                  {c.no}
                </span>
              </div>
              <div className="case__body">
                <p className="case__sector">
                  {c.sector} · {c.year}
                </p>
                <h3 className="case__client">{c.client}</h3>
                <p className="case__line">{c.cardLine}</p>
                <p className="case__more">
                  <span>Read case study</span>
                  <ArrowUpRight size={14} />
                </p>
              </div>
              <button
                type="button"
                className="case__open"
                aria-label={`Read the ${c.client} case study`}
                onClick={(e) => onOpenCase(i, e.currentTarget)}
                data-testid={`case-open-${i}`}
              />
            </article>
          ))}
        </div>

        <p className="work__foot" data-reveal>
          <span className="work__foot-k">Every number</span> is a client-reported or post-launch
          measured result from the first 90 days live.
        </p>
      </div>
    </section>
  );
}
