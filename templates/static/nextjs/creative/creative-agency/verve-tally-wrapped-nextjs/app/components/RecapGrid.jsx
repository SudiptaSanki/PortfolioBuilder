'use client';

import { useMemo, useRef, useState } from 'react';
import { RECAPS, CATEGORIES, px } from '../lib/data.js';
import { useAudio } from './AudioProvider.jsx';

const CAT_LABEL = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]));

export default function RecapGrid() {
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [flipped, setFlipped] = useState({});
  const [flipCount, setFlipCount] = useState(0);
  const segRef = useRef(null);
  const { play } = useAudio();

  const counts = useMemo(() => {
    const c = { all: RECAPS.length };
    RECAPS.forEach((r) => { c[r.category] = (c[r.category] || 0) + 1; });
    return c;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RECAPS.filter((r) => {
      if (cat !== 'all' && r.category !== cat) return false;
      if (!q) return true;
      const hay = [r.client, r.hook, r.summary, r.format, r.category, r.year, ...r.deliverables, ...r.stats.map((s) => s[1])].join(' ').toLowerCase();
      return q.split(/\s+/).every((word) => hay.includes(word));
    });
  }, [cat, query]);

  const selectCat = (id) => {
    setCat(id);
    play('tick');
  };

  const onSegKey = (e, id) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const idx = CATEGORIES.findIndex((c) => c.id === id);
    const next = CATEGORIES[(idx + (e.key === 'ArrowRight' ? 1 : -1) + CATEGORIES.length) % CATEGORIES.length];
    selectCat(next.id);
    const el = segRef.current?.querySelector(`[data-cat="${next.id}"]`);
    if (el) el.focus();
  };

  const toggleFlip = (r) => {
    setFlipped((prev) => {
      const next = { ...prev, [r.id]: !prev[r.id] };
      setFlipCount((n) => n + 1);
      return next;
    });
    play('flip');
  };

  const clear = () => {
    setCat('all');
    setQuery('');
    play('tick');
  };

  return (
    <div className="recaps" data-testid="recap-grid-root">
      <div className="recaps__bar">
        <div className="seg seg--cat" role="radiogroup" aria-label="Filter wraps by category" ref={segRef}>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              role="radio"
              aria-checked={cat === c.id}
              tabIndex={cat === c.id ? 0 : -1}
              className={`seg__btn${cat === c.id ? ' is-active' : ''}`}
              data-cat={c.id}
              data-testid={`seg-${c.id}`}
              onClick={() => selectCat(c.id)}
              onKeyDown={(e) => onSegKey(e, c.id)}
            >
              {c.label}
              <span className="seg__count">{counts[c.id] || 0}</span>
            </button>
          ))}
        </div>

        <div className="recaps__search">
          <label className="search" htmlFor="recap-search">
            <span className="search__icon" aria-hidden="true">
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
                <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.6" />
                <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </span>
            <input
              id="recap-search"
              type="search"
              className="search__input"
              placeholder="Search wraps, formats, years…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              data-testid="recap-search"
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                className="search__clear"
                onClick={() => { setQuery(''); play('tick'); }}
                aria-label="Clear search"
                data-testid="recap-search-clear"
              >
                ×
              </button>
            )}
          </label>
          <p className="recaps__count" aria-live="polite" data-testid="recap-count">
            Showing <strong>{filtered.length}</strong> of {RECAPS.length} wraps
          </p>
        </div>
      </div>

      <p className="recaps__hint">
        <span className="recaps__hint-icon" aria-hidden="true">↻</span>
        Tap or press Enter on any card to flip it — numbers, deliverables and the client’s line are on the back.
        <span className="recaps__hint-meta" data-testid="recap-flips">flips logged: {flipCount}</span>
      </p>

      {filtered.length === 0 ? (
        <div className="recap-empty" data-testid="recap-empty">
          <div className="recap-empty__mark" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="44" height="44" fill="none">
              <path d="M8 8v32M16 8v32M24 8v32M32 8v32" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" opacity=".5" />
              <path d="M4 37 40 11" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </div>
          <p className="recap-empty__title">No wraps match {query.trim() ? `“${query.trim()}”` : 'these filters'}.</p>
          <p className="recap-empty__sub">Try a shorter word — or clear the filters and browse all {RECAPS.length}.</p>
          <button type="button" className="btn btn--emerald" onClick={clear} data-testid="clear-filters">
            Clear filters
          </button>
        </div>
      ) : (
        <ul className="recaps__grid" data-testid="recaps-grid">
          {filtered.map((r) => {
            const isFlipped = !!flipped[r.id];
            return (
              <li key={r.id} className="recaps__cell">
                <button
                  type="button"
                  className={`recap-card${isFlipped ? ' is-flipped' : ''}`}
                  onClick={() => toggleFlip(r)}
                  aria-pressed={isFlipped}
                  aria-label={`${r.client}, ${r.year}: ${r.hook}. ${isFlipped ? 'Showing the case-study back.' : 'Activate to flip for the case study.'}`}
                  data-testid={`recap-card-${r.id}`}
                  data-flipped={isFlipped ? '1' : '0'}
                >
                  <span className="recap-card__inner">
                    <span className="recap-card__face recap-card__front">
                      <span className="recap-card__photo">
                        <img
                          src={px(r.photoId, 800)}
                          alt={r.alt}
                          width="800"
                          height="533"
                          loading="lazy"
                          decoding="async"
                        />
                      </span>
                      <span className="recap-card__shade" aria-hidden="true" />
                      <span className="recap-card__top">
                        <span className="chip chip--glass">{CAT_LABEL[r.category]}</span>
                        <span className="chip chip--glass">{r.year} · {r.format}</span>
                      </span>
                      <span className="recap-card__front-body">
                        <span className="recap-card__client">{r.client}</span>
                        <span className="recap-card__hook">{r.hook}</span>
                        <span className="recap-card__big"><b>{r.big}</b> {r.bigLabel}</span>
                      </span>
                      <span className="recap-card__flip-hint" aria-hidden="true">
                        Flip for the numbers <i>↻</i>
                      </span>
                    </span>

                    <span className="recap-card__face recap-card__back">
                      <span className="recap-card__back-top">
                        <span className="recap-card__back-client">{r.client}</span>
                        <span className="recap-card__back-format">{r.format} · {r.year}</span>
                      </span>
                      <span className="recap-card__summary">{r.summary}</span>
                      <span className="recap-card__stats">
                        {r.stats.map(([v, l]) => (
                          <span className="recap-card__stat" key={l}>
                            <b>{v}</b>
                            <i>{l}</i>
                          </span>
                        ))}
                      </span>
                      <span className="recap-card__deliv">
                        {r.deliverables.map((d) => <span className="recap-card__chip" key={d}>{d}</span>)}
                      </span>
                      <span className="recap-card__quote">“{r.quote}”</span>
                      <span className="recap-card__back-foot">
                        <span className="recap-card__dots" aria-hidden="true">
                          {r.palette.map((c) => <i key={c} style={{ background: c }} />)}
                        </span>
                        <span className="recap-card__flip-back" aria-hidden="true">Back to cover ↺</span>
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
