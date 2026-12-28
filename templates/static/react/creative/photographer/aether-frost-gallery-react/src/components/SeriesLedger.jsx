import { useRef, useState } from 'react';
import { PLATES, SERIES } from '../data/site.js';
import { PHOTOS } from '../data/photos.js';

export default function SeriesLedger({ onOpenPlate }) {
  const [activeId, setActiveId] = useState(null);
  const previewRef = useRef(null);

  const movePreview = (e) => {
    const el = previewRef.current;
    if (!el) return;
    const w = el.offsetWidth || 260;
    const h = el.offsetHeight || 180;
    let x = e.clientX + 36;
    let y = e.clientY - h / 2;
    if (x + w > window.innerWidth - 16) x = e.clientX - w - 36;
    x = Math.max(12, x);
    y = Math.min(window.innerHeight - h - 16, Math.max(16, y));
    el.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
  };

  const activePlate = activeId ? PLATES.find((p) => p.id === activeId) : null;

  return (
    <section id="series" className="section series" aria-labelledby="series-title">
      <div className="container">
        <header className="section-head section-head--split" data-reveal>
          <div>
            <p className="eyebrow">{SERIES.eyebrow}</p>
            <h2 id="series-title" className="section-title">
              {SERIES.title}
            </h2>
          </div>
          <p className="section-lede">{SERIES.lede}</p>
        </header>

        <div
          className="series-ledger"
          onMouseLeave={() => setActiveId(null)}
          data-series-ledger
        >
          {PLATES.map((plate) => (
            <button
              key={plate.id}
              type="button"
              className="series-row"
              data-series-row={plate.id}
              aria-haspopup="dialog"
              onClick={() => onOpenPlate(plate.id)}
              onMouseEnter={(e) => {
                setActiveId(plate.id);
                movePreview(e);
              }}
              onMouseMove={movePreview}
              onBlur={() => setActiveId(null)}
            >
              <span className="series-row__no">{plate.no}</span>
              <span className="series-row__title">{plate.title}</span>
              <span className="series-row__place">{plate.location}</span>
              <span className="series-row__year">{plate.year}</span>
            </button>
          ))}
        </div>
      </div>

      <div
        ref={previewRef}
        className={`series-preview${activePlate ? ' is-on' : ''}`}
        data-series-preview
        aria-hidden="true"
      >
        {activePlate && <img src={PHOTOS[activePlate.photo].src} alt="" draggable="false" />}
      </div>
    </section>
  );
}
