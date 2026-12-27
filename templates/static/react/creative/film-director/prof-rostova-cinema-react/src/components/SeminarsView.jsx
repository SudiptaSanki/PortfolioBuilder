import { useEffect, useMemo, useRef, useState } from 'react';
import { SEMINARS, SEMINAR_CATS, PHOTOS, photo } from '../data/content.js';
import { useAudio } from '../hooks/useAudio.jsx';
import { ArrowRight, FlipIcon, CloseIcon, ArrowUpRight } from './Icons.jsx';

function SeminarCard({ c, open, onOpen, onClose }) {
  const frontBtn = useRef(null);
  const closeBtn = useRef(null);

  /* move focus onto the face that is now showing */
  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => { if (closeBtn.current) closeBtn.current.focus(); }, 80);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [open]);

  const closeAndReturn = () => {
    onClose(c.id);
    window.setTimeout(() => { if (frontBtn.current) frontBtn.current.focus(); }, 60);
  };

  return (
    <li className={`seminar${open ? ' is-open' : ''}`} data-cat={c.cat.toLowerCase()} data-seminar={c.code}>
      <div className="seminar-flip">
        <div className="seminar-face seminar-face--front" aria-hidden={open ? 'true' : undefined}>
          <div className="seminar-top">
            <span className="seminar-code">{c.code}</span>
            <span className={`seminar-cat seminar-cat--${c.cat.toLowerCase()}`}>{c.cat}</span>
          </div>
          <h3 className="seminar-title">{c.title}</h3>
          <p className="seminar-blurb">{c.blurb}</p>
          <dl className="seminar-meta">
            <div><dt>Level</dt><dd>{c.level}</dd></div>
            <div><dt>ECTS</dt><dd>{c.ects}</dd></div>
            <div><dt>Term</dt><dd>{c.term}</dd></div>
          </dl>
          <div className="seminar-foot">
            <span className="seminar-teacher">Prof. E. Rostova</span>
            <button
              ref={frontBtn}
              id={`open-${c.id}`}
              type="button"
              className="btn btn--flip"
              onClick={() => onOpen(c.id)}
              aria-expanded={open}
              aria-controls={`syllabus-${c.id}`}
              tabIndex={open ? -1 : 0}
            >
              <FlipIcon size={14} /> Open syllabus
            </button>
          </div>
        </div>

        <div
          className="seminar-face seminar-face--back"
          id={`syllabus-${c.id}`}
          aria-hidden={open ? undefined : 'true'}
        >
          <div className="seminar-top">
            <span className="seminar-code">{c.code} · syllabus</span>
            <span className="seminar-cat">{c.ects} ECTS</span>
          </div>
          <h3 className="seminar-title seminar-title--back">{c.title}</h3>
          <ol className="syllabus">
            {c.units.map((u, i) => (
              <li key={i}><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{u}</li>
            ))}
          </ol>
          <div className="seminar-back-meta">
            <p><b>Assessment</b>{c.assessment}</p>
            <p><b>Prerequisite</b>{c.prereq}</p>
            <p><b>Reading</b>{c.reading}</p>
          </div>
          <div className="seminar-foot seminar-foot--back">
            <button
              ref={closeBtn}
              type="button"
              className="btn btn--flip btn--flip-close"
              onClick={closeAndReturn}
              tabIndex={open ? 0 : -1}
            >
              <CloseIcon size={13} /> Close card
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function SeminarsView() {
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(null);
  const { play } = useAudio();
  const searchRef = useRef(null);

  const counts = useMemo(() => {
    const m = { All: SEMINARS.length };
    for (const c of SEMINAR_CATS) if (c !== 'All') m[c] = SEMINARS.filter((x) => x.cat === c).length;
    return m;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SEMINARS.filter((c) => {
      if (cat !== 'All' && c.cat !== cat) return false;
      if (!q) return true;
      const hay = `${c.code} ${c.title} ${c.cat} ${c.level} ${c.term} ${c.blurb} ${c.units.join(' ')} ${c.reading}`.toLowerCase();
      return hay.includes(q);
    });
  }, [cat, query]);

  /* Escape closes whichever card is open */
  useEffect(() => {
    if (!openId) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        const id = openId;
        setOpenId(null);
        play('ping');
        window.setTimeout(() => {
          const btn = document.getElementById(`open-${id}`);
          if (btn) btn.focus();
        }, 40);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openId, play]);

  const pickCat = (c) => { setCat(c); play('ping'); };
  const reset = () => { setCat('All'); setQuery(''); setOpenId(null); play('clack'); if (searchRef.current) searchRef.current.focus(); };

  return (
    <div className="view view--seminars">
      <section className="view-hero view-hero--seminars" aria-labelledby="seminars-title">
        <img className="view-hero__bg" src={photo('filmSet', 1600)} alt="" aria-hidden="true" />
        <div className="view-hero__veil" aria-hidden="true" />
        <div className="wrap view-hero__in">
          <p className="kicker kicker--dark">02 / Seminars · Catalogue 2026–27</p>
          <h1 className="view-title" id="seminars-title">Twelve seminars.<br /><em>One frame at a time.</em></h1>
          <p className="view-lede">Cinematography, lighting, editing and documentary — every seminar chaired by Prof. Rostova. Filter by craft, search by code or a half-remembered phrase, then flip any card for its five-unit syllabus.</p>
          <div className="view-hero__stats">
            <span><b>12</b> seminars</span>
            <span><b>3</b> Cinematography</span>
            <span><b>3</b> Lighting</span>
            <span><b>3</b> Editing</span>
            <span><b>3</b> Documentary</span>
            <span><b>5–7.5</b> ECTS</span>
          </div>
        </div>
      </section>

      <section className="seminars-body" aria-label="Seminar catalogue">
        <div className="wrap">
          <div className="filter-bar">
            <div className="filter-chips" role="group" aria-label="Filter seminars by craft">
              {SEMINAR_CATS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`fchip${cat === c ? ' is-on' : ''}`}
                  aria-pressed={cat === c}
                  onClick={() => pickCat(c)}
                  data-cat-chip={c}
                >
                  {c} <span>{counts[c]}</span>
                </button>
              ))}
            </div>
            <div className="filter-search">
              <label htmlFor="seminar-search" className="sr-only">Search seminars by code, title or keyword</label>
              <svg className="filter-search__icon" width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="5.2" stroke="currentColor" strokeWidth="1.6" />
                <path d="M12 12l3.6 3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <input
                ref={searchRef}
                id="seminar-search"
                type="search"
                placeholder="Search code, title or keyword…"
                value={query}
                onChange={(e) => { setQuery(e.target.value); if (openId) setOpenId(null); }}
                autoComplete="off"
              />
              {query && (
                <button type="button" className="search-clear" aria-label="Clear search" onClick={() => { setQuery(''); play('clack'); }}>
                  <CloseIcon size={13} />
                </button>
              )}
            </div>
          </div>

          <div className="filter-status" aria-live="polite">
            <span>
              Showing <b>{filtered.length}</b> of {SEMINARS.length} seminars
              {query.trim() ? <> for “{query.trim()}”</> : null}
              {cat !== 'All' ? <> in <b>{cat}</b></> : null}
            </span>
            {(cat !== 'All' || query) && (
              <button type="button" className="link-arrow link-arrow--plain" onClick={reset}>Reset filters</button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state" id="seminars-empty">
              <p className="empty-state__code">404 · NO SEMINAR</p>
              <h2>Nothing matches “{query.trim() || cat}”.</h2>
              <p>Try a code like <b>CN-201</b>, a craft like <b>lighting</b> or <b>documentary</b>, or clear the filters and flip through all twelve.</p>
              <button type="button" className="btn btn--primary" onClick={reset}>Clear filters</button>
            </div>
          ) : (
            <ul className="seminar-grid" id="seminar-grid">
              {filtered.map((c) => (
                <SeminarCard
                  key={c.id}
                  c={c}
                  open={openId === c.id}
                  onOpen={(id) => { setOpenId(id); play('ping'); }}
                  onClose={() => { setOpenId(null); play('ping'); }}
                />
              ))}
            </ul>
          )}

          <div className="seminars-note">
            <figure className="seminars-note__fig filmstrip">
              <img src={photo('lectureStudents', 1200)} alt={PHOTOS.lectureStudents.alt} width="1600" height="1067" loading="lazy" decoding="async" data-photo="lectureStudents" />
              <figcaption>CN-201 studio critique · a lighting plan on the table at week 03.</figcaption>
            </figure>
            <div className="seminars-note__copy">
              <p className="kicker kicker--light">How to read this catalogue</p>
              <h2>Flip first. Enrol second.</h2>
              <ol className="seminars-note__list">
                <li><b>Every card flips.</b> The front sells the seminar; the back lists its five units, assessment weight and the one book that earns its shelf space.</li>
                <li><b>Terms alternate.</b> Autumn seminars run September–November; Spring seminars run January–April. CN-201 is the spine for the Cinematography strand and LT-210 opens the Lighting strand.</li>
                <li><b>Ask before you enrol.</b> Critique hours are open to non-enrolled students too — bring the card you are unsure about.</li>
              </ol>
              <div className="seminars-note__btns">
                <a href="#/screenings" className="btn btn--primary">Ask about a seminar <ArrowRight size={14} /></a>
                <a href="#/grade-lab" className="btn btn--ghost btn--ghost-dark">Try the Grade Lab <ArrowUpRight size={14} /></a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
