'use client';

import { useMemo, useState } from 'react';
import { CATEGORIES, PROGRAMS } from '../lib/data';

export default function ProgramsShowcase() {
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');
  const [flipped, setFlipped] = useState({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROGRAMS.filter((p) => {
      const inCat = cat === 'All' || p.cat === cat;
      const inQ =
        !q ||
        `${p.title} ${p.cat} ${p.line} ${p.focus}`.toLowerCase().includes(q);
      return inCat && inQ;
    });
  }, [cat, query]);

  const changeCat = (next) => {
    setCat(next);
    setFlipped({});
  };

  const changeQuery = (next) => {
    setQuery(next);
    setFlipped({});
  };

  const clearAll = () => {
    setCat('All');
    setQuery('');
    setFlipped({});
  };

  const toggle = (id) => setFlipped((f) => ({ ...f, [id]: !f[id] }));

  const onCardKey = (e, id) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      toggle(id);
    }
  };

  return (
    <section className="programs" aria-label="Programs">
      <div className="programs__toolbar">
        <div className="seg" role="group" aria-label="Filter by category" data-testid="category-seg">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={`seg__btn${cat === c ? ' is-on' : ''}`}
              aria-pressed={cat === c}
              onClick={() => changeCat(c)}
              data-testid={`cat-${c.toLowerCase()}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="programs__searchwrap">
          <label className="search">
            <span className="sr-only">Search programs</span>
            <svg className="search__icon" viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M13 13l4.2 4.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => changeQuery(e.target.value)}
              placeholder="Search…"
              autoComplete="off"
              data-testid="program-search"
            />
          </label>
          <p className="programs__count" aria-live="polite" data-testid="program-count">
            {filtered.length} of {PROGRAMS.length}
          </p>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="programs__grid" data-testid="program-grid">
          {filtered.map((p) => {
            const isFlipped = !!flipped[p.id];
            return (
              <article
                key={p.id}
                className={`prog${isFlipped ? ' is-flipped' : ''}`}
                role="button"
                tabIndex={0}
                aria-pressed={isFlipped}
                aria-label={`${p.title} — ${p.cat}. ${isFlipped ? 'Showing specs.' : 'Flip for specs.'}`}
                onClick={() => toggle(p.id)}
                onKeyDown={(e) => onCardKey(e, p.id)}
                data-testid={`prog-${p.id}`}
              >
                <div className="prog__inner">
                  <div className="prog__face prog__face--front" aria-hidden={isFlipped}>
                    <div className="prog__top">
                      <span className="prog__no">{p.n}</span>
                      <span className="prog__cat">{p.cat}</span>
                    </div>
                    <h2 className="prog__title">{p.title}</h2>
                    <p className="prog__line">{p.line}</p>
                    <span className="prog__hint">
                      Flip <i aria-hidden="true">↻</i>
                    </span>
                  </div>

                  <div className="prog__face prog__face--back" aria-hidden={!isFlipped}>
                    <div className="prog__top">
                      <span className="prog__no">{p.n}</span>
                      <span className="prog__cat">{p.cat}</span>
                    </div>
                    <h2 className="prog__title prog__title--back">{p.title}</h2>
                    <dl className="prog__specs">
                      <div>
                        <dt>Days</dt>
                        <dd>{p.days} / wk</dd>
                      </div>
                      <div>
                        <dt>Session</dt>
                        <dd>{p.mins} min</dd>
                      </div>
                      <div>
                        <dt>Focus</dt>
                        <dd>{p.focus}</dd>
                      </div>
                    </dl>
                    <a href="/trial/"
                      className="prog__cta"
                      tabIndex={isFlipped ? 0 : -1}
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => e.stopPropagation()}
                      data-testid={`prog-cta-${p.id}`}
                    >
                      Book free week →
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="programs__empty" data-testid="program-empty" role="status">
          <p className="programs__empty-title">No matches.</p>
          <p className="programs__empty-sub">Try “strength”, “kettlebell” or clear the filters.</p>
          <button type="button" className="btn btn--solid" onClick={clearAll} data-testid="clear-filters">
            Clear filters
          </button>
        </div>
      )}

      <div className="programs__foot">
        <p>Not sure yet? Try everything for seven days.</p>
        <a href="/trial/" className="btn btn--solid">Start free week</a>
      </div>
    </section>
  );
}
