import { useMemo, useState } from 'react';
import { GIFTS, GIFT_FILTERS, euro } from '../data/content.js';
import { Star } from './Icons.jsx';

export default function Gifts({ onFlip }) {
  const [filter, setFilter] = useState('All');
  const [flipped, setFlipped] = useState(() => new Set());

  const shown = useMemo(
    () => (filter === 'All' ? GIFTS : GIFTS.filter((g) => g.category === filter)),
    [filter]
  );

  const counts = useMemo(() => {
    const c = { All: GIFTS.length };
    GIFTS.forEach((g) => {
      c[g.category] = (c[g.category] || 0) + 1;
    });
    return c;
  }, []);

  const pickFilter = (f) => {
    setFilter(f);
    setFlipped(new Set());
    if (onFlip) onFlip(3);
  };

  const toggleCard = (g) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(g.id)) next.delete(g.id);
      else next.add(g.id);
      return next;
    });
    if (onFlip) onFlip(g.no);
  };

  return (
    <section id="gifts" className="gifts section-pad" aria-labelledby="gifts-title">
      <div className="container">
        <header className="section-head gifts-head">
          <div>
            <p className="section-kicker">
              <Star /> The winter shelf
            </p>
            <h2 className="section-title" id="gifts-title">
              Twelve things we made <span>this winter.</span>
            </h2>
          </div>
          <p className="section-lede gifts-lede">
            Tap any card to turn it over — each one carries its story, its materials and the hands that made it.
            Every piece is made in small runs; when a run is gone, it is gone until next November.
          </p>
        </header>

        <div className="gift-bar">
          <div className="chip-row" role="group" aria-label="Filter gifts by craft">
            {GIFT_FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={`chip ${filter === f ? 'is-on' : ''}`}
                aria-pressed={filter === f}
                onClick={() => pickFilter(f)}
              >
                {f}
                <span className="chip-count">{counts[f]}</span>
              </button>
            ))}
          </div>
          <p className="gift-count" aria-live="polite">
            Showing {shown.length} of {GIFTS.length}
          </p>
        </div>

        <div className="gift-grid">
          {shown.map((g) => {
            const isFlipped = flipped.has(g.id);
            return (
              <button
                key={g.id}
                type="button"
                className={`gift-card ${isFlipped ? 'is-flipped' : ''}`}
                aria-pressed={isFlipped}
                aria-label={`${g.name}, ${g.spec}, ${euro(g.price)}. ${
                  isFlipped ? 'Showing the story. Tap to see the photograph.' : 'Tap to read the story.'
                }`}
                onClick={() => toggleCard(g)}
              >
                <span className="gift-face gift-front">
                  <img src={g.img} alt={g.alt} loading="lazy" width="900" height="1125" draggable="false" />
                  <span className="gift-shade" aria-hidden="true" />
                  <span className="gift-turn" aria-hidden="true">
                    Flip for the story
                  </span>
                  <span className="gift-front-meta">
                    <span className="gift-cat">{g.category}</span>
                    <span className="gift-name">{g.name}</span>
                    <span className="gift-spec">
                      {euro(g.price)} · {g.spec}
                    </span>
                  </span>
                </span>
                <span className="gift-face gift-back" aria-hidden={!isFlipped}>
                  <span className="gift-back-top">
                    <span className="gift-cat">{g.category}</span>
                    <span className="gift-no">No. {String(g.no).padStart(2, '0')}</span>
                  </span>
                  <span className="gift-back-name">{g.name}</span>
                  <span className="gift-story">{g.story}</span>
                  <span className="gift-bullets">
                    {g.back.map((b) => (
                      <span key={b} className="gift-bullet">
                        {b}
                      </span>
                    ))}
                  </span>
                  <span className="gift-back-foot">
                    <span className="gift-back-price">{euro(g.price)}</span>
                    <span className="gift-back-cta">Turn back</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <p className="gift-foot">
          Parcels leave Sainte-Flocon on Tuesdays and Fridays in hand-stamped boxes. Everything can be gift-wrapped
          in the shop — add a house-wrapped box in the configurator below.
        </p>
      </div>
    </section>
  );
}
