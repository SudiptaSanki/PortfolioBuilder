import { Plus } from 'lucide-react';
import { GARMENTS } from '../data/site.js';
import KnitSwatch from './KnitSwatch.jsx';

// The Winter Line — four garments, each card a tactile knit-stitch swatch in its
// lead colourway. The whole card is one button that opens the garment sheet.
export default function WinterLine({ onOpen }) {
  return (
    <section id="line" className="section line" aria-labelledby="line-title">
      <div className="container">
        <header className="section__head" data-reveal>
          <h2 id="line-title" className="section__title">
            Four pieces for the cold half of the year.
          </h2>
          <p className="section__lede">
            Knitted from the same 2/28 merino, the winter line changes gauge and stitch rather than
            palette. Every card shows the stitch up close; open one for fibre, weight, sizing and
            care.
          </p>
        </header>

        <ul className="line__grid">
          {GARMENTS.map((g) => {
            const lead = g.colours[0];
            return (
              <li key={g.id} className="line__item" data-reveal>
                <button type="button" className="garment" onClick={() => onOpen(g.id)}>
                  <span className="garment__swatch">
                    <KnitSwatch stitch={g.stitch} base={lead.base} hi={lead.hi} lo={lead.lo} />
                    <span className="garment__open" aria-hidden="true">
                      <Plus size={17} strokeWidth={1.6} />
                    </span>
                  </span>
                  <span className="garment__meta">
                    <span className="garment__name">{g.name}</span>
                    <span className="garment__stitch">{g.stitchNote}</span>
                    <span className="garment__row">
                      <span className="garment__dots" aria-hidden="true">
                        {g.colours.map((c) => (
                          <i key={c.name} style={{ background: c.chip }} />
                        ))}
                      </span>
                      <span className="garment__price">{g.priceText}</span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
