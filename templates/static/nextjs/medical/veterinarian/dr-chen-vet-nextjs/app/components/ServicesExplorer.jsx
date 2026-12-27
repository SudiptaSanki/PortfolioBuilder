'use client';

import { useMemo, useState } from 'react';
import { SERVICES, SPECIES_TABS, SETTING_OPTIONS, PHOTOS, px } from '../lib/data.js';
import { useAudio } from './AudioProvider.jsx';

/* 12 care modules: species tabs + setting select + keyword search, live count,
   empty state, and 3D flip protocol cards (single <button> per card). */

export default function ServicesExplorer() {
  const [species, setSpecies] = useState('All');
  const [setting, setSetting] = useState('All settings');
  const [query, setQuery] = useState('');
  const [flipped, setFlipped] = useState(() => new Set());
  const { play } = useAudio();

  const counts = useMemo(() => {
    const c = { All: SERVICES.length };
    SPECIES_TABS.forEach((t) => { c[t] = SERVICES.filter((s) => s.species === t).length; });
    return c;
  }, []);

  const filtered = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return SERVICES.filter((s) => {
      if (species !== 'All' && s.species !== species) return false;
      if (setting !== 'All settings' && s.setting !== setting) return false;
      if (!terms.length) return true;
      const hay = [s.code, s.title, s.species, s.setting, s.duration, s.blurb, s.hook, s.monitoring, s.followUp, s.price, s.nextSlot, ...s.steps]
        .join(' ').toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [species, setting, query]);

  const clearAll = () => {
    setSpecies('All');
    setSetting('All settings');
    setQuery('');
    setFlipped(new Set());
    play('tick');
  };

  const toggleFlip = (code) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(code)) next.delete(code); else next.add(code);
      return next;
    });
    play('tick');
  };

  const describe = [
    species !== 'All' ? species : null,
    setting !== 'All settings' ? setting : null,
    query.trim() ? `“${query.trim()}”` : null,
  ].filter(Boolean).join(' · ');

  return (
    <div className="explorer">
      <div className="explorer__controls">
        <div className="explorer__tabs" role="group" aria-label="Filter by species family">
          {['All', ...SPECIES_TABS].map((tab) => (
            <button
              key={tab}
              type="button"
              className={`explorer__tab${species === tab ? ' is-active' : ''}`}
              aria-pressed={species === tab}
              data-filter={tab}
              onClick={() => { setSpecies(tab); play('tick'); }}
            >
              {tab} <span>{counts[tab]}</span>
            </button>
          ))}
        </div>

        <div className="explorer__fields">
          <label className="explorer__field">
            <span className="mono">Setting</span>
            <select id="svc-setting" value={setting} onChange={(e) => { setSetting(e.target.value); play('tick'); }}>
              {SETTING_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          </label>
          <label className="explorer__field explorer__field--search">
            <span className="mono">Search</span>
            <input
              id="svc-search"
              type="search"
              placeholder="Try “dental”, “cat”, “imaging”…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
          </label>
        </div>
      </div>

      <div className="explorer__status">
        <p className="explorer__count mono" aria-live="polite">
          Showing {filtered.length} of {SERVICES.length} modules{describe ? ` · ${describe}` : ''}
        </p>
        <span className="explorer__hint mono">Tap a card to flip its protocol</span>
      </div>

      {filtered.length === 0 ? (
        <div className="svc-empty" role="status">
          <span className="svc-empty__mark" aria-hidden="true">◎</span>
          <p className="svc-empty__title">No care modules match {describe || 'those filters'}.</p>
          <p className="svc-empty__text">Try a broader term like “dental”, “cat”, “lab” or clear the filters to see all 12 protocols.</p>
          <button type="button" className="btn btn--amber" onClick={clearAll}>Clear all filters</button>
        </div>
      ) : (
        <div className="svc-grid">
          {filtered.map((s) => {
            const photo = PHOTOS[s.photo];
            const isFlipped = flipped.has(s.code);
            return (
              <button
                key={s.code}
                type="button"
                className={`svc-card${isFlipped ? ' is-flipped' : ''}`}
                aria-pressed={isFlipped}
                aria-label={`${s.code} ${s.title} — ${isFlipped ? 'hide' : 'show'} protocol`}
                data-code={s.code}
                data-species={s.species}
                onClick={() => toggleFlip(s.code)}
              >
                <span className="svc-card__inner">
                  <span className="svc-card__face svc-card__front">
                    <span className="svc-card__photo">
                      <img src={px(photo.id, 800)} alt={photo.alt} width="900" height="600" loading="lazy" decoding="async" />
                    </span>
                    <span className="svc-card__top">
                      <span className="svc-card__code mono">{s.code}</span>
                      <span className={`svc-card__pill svc-card__pill--${s.species.toLowerCase()}`}>{s.species}</span>
                    </span>
                    <span className="svc-card__title">{s.title}</span>
                    <span className="svc-card__blurb">{s.blurb}</span>
                    <span className="svc-card__hook">{s.hook}</span>
                    <span className="svc-card__meta">
                      <span className="mono">{s.duration} · {s.setting}</span>
                      <span className="svc-card__flip">Protocol →</span>
                    </span>
                  </span>

                  <span className="svc-card__face svc-card__back">
                    <span className="svc-card__backtop">
                      <span className="mono">{s.code} · {s.duration}</span>
                      <span className="svc-card__price">{s.price}</span>
                    </span>
                    <span className="svc-card__btitle">{s.title}</span>
                    <span className="svc-card__steps">
                      {s.steps.map((st, i) => (
                        <span className="svc-card__step" key={i}>
                          <b className="mono">{String(i + 1).padStart(2, '0')}</b>
                          <span>{st}</span>
                        </span>
                      ))}
                    </span>
                    <span className="svc-card__note"><b className="mono">Monitor</b>{s.monitoring}</span>
                    <span className="svc-card__note"><b className="mono">Follow-up</b>{s.followUp}</span>
                    <span className="svc-card__backfoot">
                      <span className="mono">{s.nextSlot}</span>
                      <span className="svc-card__flip">Tap to return ←</span>
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
