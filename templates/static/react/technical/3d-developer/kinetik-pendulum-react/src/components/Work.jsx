import { useMemo, useState } from 'react';
import { PROJECTS, WORK_PHOTOS, CATEGORIES, CATEGORY_TO_NEED } from '../data/content.js';

export default function Work({ onStart }) {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [flipped, setFlipped] = useState(() => new Set());

  const counts = useMemo(() => {
    const c = { All: PROJECTS.length };
    PROJECTS.forEach((p) => { c[p.cat] = (c[p.cat] || 0) + 1; });
    return c;
  }, []);

  const q = query.trim().toLowerCase();
  const visible = PROJECTS.filter((p) => {
    if (filter !== 'All' && p.cat !== filter) return false;
    if (!q) return true;
    return `${p.title} ${p.cat} ${p.scope} ${p.metric} ${p.alt}`.toLowerCase().includes(q);
  });

  const toggle = (id) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const clear = () => {
    setQuery('');
    setFilter('All');
  };

  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="work-inner">
        <div className="work-head">
          <div>
            <span className="eyebrow">01 — Selected work</span>
            <h2 id="work-title">Built to move<span className="lime">.</span></h2>
          </div>
          <div className="work-tools">
            <div className="filters" role="group" aria-label="Filter work by category">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`filter-btn${filter === c ? ' is-active' : ''}`}
                  aria-pressed={filter === c}
                  onClick={() => setFilter(c)}
                >
                  {c}
                  <span className="filter-count">{String(counts[c] || 0).padStart(2, '0')}</span>
                </button>
              ))}
            </div>
            <label className="search">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                <circle cx="7" cy="7" r="4.6" />
                <path d="M10.6 10.6L14 14" />
              </svg>
              <input
                type="search"
                placeholder="Search work"
                aria-label="Search work"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>
        </div>

        {visible.length > 0 ? (
          <div className="work-grid" data-count={visible.length}>
            {visible.map((p) => {
              const isFlipped = flipped.has(p.id);
              return (
                <article className={`card${isFlipped ? ' is-flipped' : ''}`} key={p.id} data-id={p.id} data-cat={p.cat}>
                  <div className="card-inner">
                    {/* FRONT */}
                    <div
                      className="card-face card-front"
                      role="button"
                      tabIndex={isFlipped ? -1 : 0}
                      aria-pressed={isFlipped}
                      aria-hidden={isFlipped}
                      aria-label={`${p.title} — ${p.cat}. Flip for details`}
                      onClick={() => toggle(p.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          toggle(p.id);
                        }
                      }}
                    >
                      <img src={WORK_PHOTOS[p.id]} alt={p.alt} loading="lazy" width="900" height="1125" draggable="false" />
                      <span className="card-shade" aria-hidden="true" />
                      <span className="card-top">
                        <span className="card-n">{p.n}</span>
                        <span className="card-cat">{p.cat}</span>
                      </span>
                      <span className="card-bottom">
                        <span className="card-year">{p.year}</span>
                        <span className="card-title">{p.title}</span>
                        <span className="card-flip-hint" aria-hidden="true">
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M13 8a5 5 0 1 1-1.5-3.5" />
                            <path d="M13 3v3h-3" />
                          </svg>
                        </span>
                      </span>
                    </div>

                    {/* BACK */}
                    <div className="card-face card-back" aria-hidden={!isFlipped}>
                      <span className="card-back-top">
                        <span className="card-n">{p.n}</span>
                        <span className="card-cat card-cat-dark">{p.cat}</span>
                      </span>
                      <div className="card-back-mid">
                        <h3>{p.title}</h3>
                        <p className="card-scope">{p.scope}</p>
                        <p className="card-metric">{p.metric}</p>
                      </div>
                      <div className="card-back-actions">
                        <button
                          type="button"
                          className="btn-card-cta"
                          tabIndex={isFlipped ? 0 : -1}
                          onClick={() => onStart(CATEGORY_TO_NEED[p.cat] || 'Brand')}
                        >
                          Start a project <span aria-hidden="true">→</span>
                        </button>
                        <button
                          type="button"
                          className="btn-card-back"
                          tabIndex={isFlipped ? 0 : -1}
                          onClick={() => toggle(p.id)}
                        >
                          Back
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="work-empty" role="status">
            <p>Nothing matches &ldquo;<span>{query || filter}</span>&rdquo;.</p>
            <button type="button" className="btn-ghost" onClick={clear}>Clear search</button>
          </div>
        )}

        <div className="work-foot">
          <span className="work-foot-note">More on request.</span>
          <button type="button" className="link-btn" onClick={() => onStart('Brand')}>
            Start a project <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
