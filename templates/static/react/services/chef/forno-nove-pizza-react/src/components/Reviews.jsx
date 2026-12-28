import { useEffect, useState } from 'react';
import { REVIEWS } from '../data/site.js';

export default function Reviews({ reduced }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return undefined;
    const id = window.setInterval(() => setIndex((v) => (v + 1) % REVIEWS.length), 7000);
    return () => window.clearInterval(id);
  }, [reduced, paused]);

  const go = (dir) => setIndex((v) => (v + dir + REVIEWS.length) % REVIEWS.length);

  return (
    <section
      className="section section--light reviews"
      id="reviews"
      aria-labelledby="reviews-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <header className="section-head reviews-head" data-reveal>
          <div>
            <p className="kicker">Guest reviews</p>
            <h2 id="reviews-title" className="section-title">
              From the <em>counter</em>
            </h2>
          </div>
        </header>

        <div className="review-stage" data-reveal data-review-index={index}>
          <div className="review-stars" aria-label="Rated 5 out of 5">
            <span aria-hidden="true">★★★★★</span>
          </div>

          {/* Every quote is stacked in one grid cell, so the section height is reserved
              for the longest quote and switching never shifts the page (Zero-CLS). */}
          <div className="review-stack">
            {REVIEWS.map((r, k) => {
              const active = k === index;
              return (
                <blockquote
                  key={r.name}
                  className={`review-quote${active ? ' is-active' : ''}`}
                  data-review-quote={active ? 'active' : 'inactive'}
                  aria-hidden={!active}
                >
                  “{r.quote}”
                </blockquote>
              );
            })}
          </div>

          <div className="review-people">
            {REVIEWS.map((r, k) => {
              const active = k === index;
              return (
                <div key={r.name} className={`review-person${active ? ' is-active' : ''}`} aria-hidden={!active}>
                  <span className="review-avatar" aria-hidden="true">
                    {r.initials}
                  </span>
                  <div className="review-who">
                    <strong>{r.name}</strong>
                    <span>{r.role}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="review-controls">
            <button type="button" className="review-arrow" data-review-prev aria-label="Previous review" onClick={() => go(-1)}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M19 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="review-dots" role="tablist" aria-label="Choose review">
              {REVIEWS.map((r, k) => (
                <button
                  key={r.name}
                  type="button"
                  role="tab"
                  aria-selected={k === index}
                  aria-label={`Review ${k + 1} — ${r.name}`}
                  className={`review-dot${k === index ? ' is-active' : ''}`}
                  data-review-dot={k}
                  onClick={() => setIndex(k)}
                />
              ))}
            </div>
            <button type="button" className="review-arrow" data-review-next aria-label="Next review" onClick={() => go(1)}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
