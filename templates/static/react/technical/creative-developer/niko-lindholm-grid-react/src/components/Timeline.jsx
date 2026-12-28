import { TIMELINE } from '../data/content.js';

/* 04 — Timeline. Four entries of experience and education, with a CV summary
   button that opens the printable / downloadable CV dialog. */
export default function Timeline({ onOpenCv }) {
  return (
    <section className="section timeline" id="timeline" aria-labelledby="timeline-title">
      <div className="wrap">
        <header className="sec-head reveal">
          <p className="sec-eyebrow">
            <span>04</span> TIMELINE
          </p>
          <div className="sec-head__row">
            <h2 id="timeline-title" className="sec-title">
              Where the work happened
            </h2>
            <p className="sec-side">
              <button type="button" className="pill pill--ghost" onClick={onOpenCv} data-cursor="pill" data-magnetic data-open-cv>
                VIEW CV SUMMARY →
              </button>
            </p>
          </div>
        </header>

        <ol className="tl reveal">
          {TIMELINE.map((item) => (
            <li key={item.period} className="tl__item">
              <span className="tl__node" aria-hidden="true">
                <i />
              </span>
              <span className="tl__period">{item.period}</span>
              <div className="tl__body">
                <h3 className="tl__role">{item.role}</h3>
                <p className="tl__org">{item.org}</p>
                <p className="tl__note">{item.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
