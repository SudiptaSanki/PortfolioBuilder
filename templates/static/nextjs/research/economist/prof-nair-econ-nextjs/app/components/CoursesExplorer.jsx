'use client';

import { useMemo, useState } from 'react';
import { COURSES, img, PHOTOS } from '../lib/data.js';
import { useAudio } from './AudioProvider.jsx';

const TRACKS = ['All', 'Macroeconomics', 'Econometrics', 'Urban Policy'];
const LEVELS = ['All levels', 'Foundation', 'Intermediate', 'Advanced'];

export default function CoursesExplorer() {
  const [track, setTrack] = useState('All');
  const [level, setLevel] = useState('All levels');
  const [query, setQuery] = useState('');
  const [flipped, setFlipped] = useState(() => new Set());
  const { play } = useAudio();

  const counts = useMemo(() => {
    const c = { All: COURSES.length };
    TRACKS.forEach((t) => { if (t !== 'All') c[t] = COURSES.filter((x) => x.track === t).length; });
    return c;
  }, []);

  const q = query.trim().toLowerCase();
  const shown = COURSES.filter((c) => {
    if (track !== 'All' && c.track !== track) return false;
    if (level !== 'All levels' && c.level !== level) return false;
    if (!q) return true;
    const hay = [c.code, c.title, c.track, c.level, c.blurb, c.assessment, c.prereq, c.weeks.join(' ')].join(' ').toLowerCase();
    return q.split(/\s+/).every((w) => hay.includes(w));
  });

  const toggleCard = (code) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next;
    });
    play('register');
  };

  const clearAll = () => {
    setTrack('All');
    setLevel('All levels');
    setQuery('');
    setFlipped(new Set());
    play('click');
  };

  return (
    <div className="explorer">
      <div className="explorer__controls">
        <div className="track-tabs" role="group" aria-label="Filter modules by track">
          {TRACKS.map((t) => (
            <button
              key={t}
              type="button"
              className={`track-tab${track === t ? ' is-on' : ''}`}
              aria-pressed={track === t}
              onClick={() => { setTrack(t); play('click'); }}
            >
              {t} <span className="track-tab__count">{counts[t]}</span>
            </button>
          ))}
        </div>

        <div className="explorer__tools">
          <label className="field field--inline">
            <span className="field__label">Level</span>
            <select
              className="level-select"
              value={level}
              onChange={(e) => { setLevel(e.target.value); play('click'); }}
              aria-label="Filter modules by level"
            >
              {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </label>

          <label className="field field--inline field--search">
            <span className="field__label">Search</span>
            <input
              type="search"
              className="search-input"
              placeholder="tax, VAR, Gini, panel…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search modules by keyword"
            />
          </label>
        </div>
      </div>

      <div className="explorer__readout">
        <p className="results-count" aria-live="polite">
          Showing <strong>{shown.length}</strong> of {COURSES.length} modules
          {track !== 'All' && <> · {track}</>}
          {level !== 'All levels' && <> · {level}</>}
          {q && <> · “{query.trim()}”</>}
        </p>
        <p className="explorer__hint">Tap any card to flip it for the week-by-week syllabus.</p>
      </div>

      {shown.length > 0 ? (
        <div className="course-grid">
          {shown.map((c) => {
            const isFlipped = flipped.has(c.code);
            return (
              <button
                key={c.code}
                type="button"
                className="course-card"
                aria-pressed={isFlipped}
                aria-label={`${c.code} — ${c.title}. ${isFlipped ? 'Showing syllabus. Flip back to overview.' : 'Flip for the syllabus.'}`}
                data-code={c.code}
                onClick={() => toggleCard(c.code)}
              >
                <span className="card-inner">
                  <span className="card-face card-front">
                    <span className="card-front__photo">
                      <img
                        src={img(c.photo, 900)}
                        alt={PHOTOS[c.photo].alt}
                        width={900}
                        height={Math.round(900 * (PHOTOS[c.photo].h / PHOTOS[c.photo].w))}
                        loading="lazy"
                      />
                      <span className="card-front__track">{c.track}</span>
                      <span className="card-front__code">{c.code}</span>
                    </span>
                    <span className="card-front__body">
                      <span className="card-front__title">{c.title}</span>
                      <span className="card-front__blurb">{c.blurb}</span>
                      <span className="card-front__slot">{c.slot} · {c.room}</span>
                      <span className="card-front__meta">
                        <span>{c.level} · {c.credits} credits</span>
                        <span className="flip-hint">Syllabus <i aria-hidden="true">⟳</i></span>
                      </span>
                    </span>
                  </span>

                  <span className="card-face card-back">
                    <span className="card-back__head">
                      <span className="card-back__code">{c.code} · Syllabus</span>
                      <span className="card-back__slot">{c.slot} · {c.room}</span>
                    </span>
                    <span className="card-back__title">{c.title}</span>
                    <ul className="card-back__weeks">
                      {c.weeks.map((w) => <li key={w}>{w}</li>)}
                    </ul>
                    <span className="card-back__foot">
                      <span><b>Assessment</b> {c.assessment}</span>
                      <span><b>Prerequisite</b> {c.prereq}</span>
                      <span className="card-back__seats">{c.seats}</span>
                    </span>
                    <span className="card-back__flip">⟲ Flip back to overview</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="empty">
          <p className="empty__title">No module matches that combination.</p>
          <p className="empty__text">
            {q ? <>Nothing in {track === 'All' ? 'any track' : track} mentions “{query.trim()}” at {level.toLowerCase()}.</> : <>Nothing at {level.toLowerCase()} in {track}.</>}
          </p>
          <button type="button" className="btn btn--amber clear-btn" onClick={clearAll}>Clear all filters</button>
        </div>
      )}
    </div>
  );
}
