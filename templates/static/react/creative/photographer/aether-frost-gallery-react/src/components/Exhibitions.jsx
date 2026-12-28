import { EXHIBITIONS, PRINTS } from '../data/site.js';

export default function Exhibitions({ onOpenInquiry }) {
  return (
    <section id="exhibitions" className="section exhibitions" aria-labelledby="exhibitions-title">
      <div className="container section-grid">
        <header className="section-head section-head--left" data-reveal>
          <p className="eyebrow">2024 / 2026</p>
          <h2 id="exhibitions-title" className="section-title">
            Exhibitions &amp; Prints
          </h2>
        </header>

        <div className="exhibitions__body">
          <ol className="ex-list">
            {EXHIBITIONS.map((ex) => (
              <li key={`${ex.year}-${ex.title}`} className="ex-row" data-reveal>
                <span className="ex-row__year">{ex.year}</span>
                <div className="ex-row__main">
                  <h3 className="ex-row__title">{ex.title}</h3>
                  <p className="ex-row__meta">
                    {ex.venue} · {ex.kind}
                  </p>
                </div>
                <span className="ex-row__dates">{ex.dates}</span>
              </li>
            ))}
          </ol>

          <div className="prints-note" data-reveal>
            <p className="eyebrow">{PRINTS.eyebrow}</p>
            <p className="prints-note__text">{PRINTS.note}</p>
            <button type="button" className="text-link" data-open-inquiry onClick={onOpenInquiry}>
              {PRINTS.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
