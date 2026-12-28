import { PLATES } from '../data/site.js';
import { ArrowUpRight } from './Icons.jsx';

export default function PlatesSection({ onInspect }) {
  return (
    <section className="plates" id="plates" aria-label="Selected structural plates" data-testid="plates-section">
      <div className="plates__head">
        <div>
          <p className="kicker">SELECTED WORK · 2021—2026</p>
          <h2 className="plates__title">Six plates from the drawing board.</h2>
        </div>
        <p className="plates__note">Click any plate to open the file.</p>
      </div>

      <div className="plates__grid">
        {PLATES.map((p, i) => (
          <button
            key={p.id}
            type="button"
            className="plate"
            onClick={(e) => onInspect(i, e.currentTarget)}
            aria-label={`Inspect plate ${p.no} — ${p.title}`}
            data-testid={`plate-${i}`}
          >
            <img
              className="plate__img"
              src={p.img}
              alt={p.alt}
              width={p.w}
              height={p.h}
              style={{ objectPosition: p.pos }}
              loading="lazy"
              draggable="false"
              data-testid={`plate-img-${i}`}
            />
            <span className="plate__veil" aria-hidden="true" />
            <span className="plate__arrow" aria-hidden="true" data-testid={`plate-arrow-${i}`}>
              <ArrowUpRight size={18} />
            </span>
            <span className="plate__meta">
              <span className="plate__kick">
                {p.no} · {p.kicker}
              </span>
              <span className="plate__title">{p.title}</span>
              <span className="plate__place">
                {p.place} · {p.year}
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
