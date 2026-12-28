'use client';

import { useMemo, useState } from 'react';
import { ACCORDS, FAMILIES, PHOTOS, px } from '../lib/data.js';
import { useAudio } from './AudioProvider.jsx';

/* Twelve 3D-flip botanical accord cards with family filter, search and empty state. */

export default function AccordExplorer() {
  const [family, setFamily] = useState('all');
  const [query, setQuery] = useState('');
  const [flipped, setFlipped] = useState([]);
  const { play } = useAudio();

  const counts = useMemo(() => {
    const c = { all: ACCORDS.length };
    ACCORDS.forEach((a) => { c[a.family] = (c[a.family] || 0) + 1; });
    return c;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ACCORDS.filter((a) => {
      if (family !== 'all' && a.family !== family) return false;
      if (!q) return true;
      const hay = [a.name, a.familyLabel, a.story, a.top, a.heart, a.base, ...a.character].join(' ').toLowerCase();
      return q.split(/\s+/).every((word) => hay.includes(word));
    });
  }, [family, query]);

  const toggleFlip = (id) => {
    setFlipped((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    play('tick');
  };

  const pickFamily = (key) => {
    setFamily(key);
    play('tick');
  };

  const resetFilters = () => {
    setFamily('all');
    setQuery('');
    play('tick');
  };

  return (
    <div className="acc-explorer">
      <div className="acc-toolbar">
        <div className="acc-tabs" role="group" aria-label="Filter by botanical family">
          {FAMILIES.map((f) => (
            <button
              key={f.key}
              type="button"
              className={`acc-tab${family === f.key ? ' is-active' : ''}`}
              aria-pressed={family === f.key}
              onClick={() => pickFamily(f.key)}
            >
              {f.label}
              <span className="acc-tab__count mono">{counts[f.key] || 0}</span>
            </button>
          ))}
        </div>
        <div className="acc-search">
          <label htmlFor="acc-search-input" className="mono">Search the library</label>
          <div className="acc-search__box">
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
              <circle cx="8.6" cy="8.6" r="5.2" stroke="currentColor" strokeWidth="1.6" />
              <path d="m12.6 12.6 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <input
              id="acc-search-input"
              type="search"
              placeholder="IRIS, woody, honeyed, smoke…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
            {query ? (
              <button type="button" className="acc-search__clear" aria-label="Clear search" onClick={() => { setQuery(''); play('tick'); }}>×</button>
            ) : null}
          </div>
        </div>
      </div>

      <div className="acc-status">
        <p className="acc-count mono" aria-live="polite">
          Showing {filtered.length} of {ACCORDS.length} accords
          {family !== 'all' ? ` · ${FAMILIES.find((f) => f.key === family)?.label}` : ''}
          {query.trim() ? ` · “${query.trim()}”` : ''}
        </p>
        <span className="acc-status__hint mono">Hover or press a card to turn it ◆</span>
      </div>

      {filtered.length > 0 ? (
        <div className="acc-grid" id="acc-grid">
          {filtered.map((a) => {
            const ph = PHOTOS[a.photo];
            const isFlipped = flipped.includes(a.id);
            return (
              <article
                key={a.id}
                className={`accord-card${isFlipped ? ' is-flipped' : ''}`}
                data-family={a.family}
                data-accord={a.id}
              >
                <button
                  type="button"
                  className="accord-card__toggle"
                  aria-pressed={isFlipped}
                  aria-label={`${a.name}, ${a.familyLabel} — ${isFlipped ? 'show front' : 'show formula'}`}
                  onClick={() => toggleFlip(a.id)}
                >
                  <span className="accord-card__inner">
                    <span className="accord-card__face accord-card__face--front">
                      <span className="accord-card__media">
                        <img src={px(ph.id, 640)} alt={ph.alt} width="900" height="1100" loading="lazy" decoding="async" />
                        <span className="accord-card__scrim" aria-hidden="true" />
                        <span className="accord-card__tag mono">{a.n} · {a.familyLabel}</span>
                      </span>
                      <span className="accord-card__front-body">
                        <span className="accord-card__name">{a.name}</span>
                        <span className="accord-card__note">{a.top.split(',')[0]} · {a.base.split(',')[0]}</span>
                        <span className="accord-card__front-meta mono">{a.familyLabel} · Intensity {a.intensity}/10 · {a.price}</span>
                        <span className="accord-card__turnfront mono">Turn for the formula <i aria-hidden="true">◆</i></span>
                      </span>
                    </span>

                    <span className="accord-card__face accord-card__face--back">
                      <span className="accord-card__back-head mono">
                        <span>{a.n} — {a.familyLabel}</span>
                        <span>{a.price}</span>
                      </span>
                      <span className="accord-card__back-name">{a.name}</span>
                      <span className="accord-card__story">{a.story}</span>
                      <span className="accord-card__pyramid">
                        <span><b className="mono">Top</b>{a.top}</span>
                        <span><b className="mono">Heart</b>{a.heart}</span>
                        <span><b className="mono">Base</b>{a.base}</span>
                      </span>
                      <span className="accord-card__meters">
                        {[['Intensity', a.intensity], ['Sillage', a.sillage], ['Longevity', a.longevity]].map(([k, v]) => (
                          <span className="meter" key={k}>
                            <span className="meter__k mono">{k}</span>
                            <span className="meter__bar"><i style={{ width: `${v * 10}%` }} /></span>
                            <span className="meter__v mono">{v}</span>
                          </span>
                        ))}
                      </span>
                      <span className="accord-card__tags">
                        {a.character.map((c) => <em key={c}>{c}</em>)}
                      </span>
                      <span className="accord-card__backfoot mono">
                        <span>← Turn back</span>
                        <span>Compose it in the Accord Lab ↗</span>
                      </span>
                    </span>
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="acc-empty" role="status" id="acc-empty">
          <span className="acc-empty__mark" aria-hidden="true">◆</span>
          <h2>No accord in the library answers to <em>“{query.trim() || family}”</em>.</h2>
          <p>
            The cellar holds twelve accords across seven families. Try a broader word — iris, smoke, honey, moss —
            or clear the filters and walk the whole shelf.
          </p>
          <button type="button" className="btn btn--amber" onClick={resetFilters}>Reset filters</button>
        </div>
      )}
    </div>
  );
}
