import { useEffect, useMemo, useRef, useState } from 'react';
import { COURSES, COURSE_CATS, PHOTOS, photo } from '../data/content.js';
import { useAudio } from '../hooks/useAudio.jsx';
import { ArrowRight, FlipIcon, CloseIcon, ArrowUpRight } from './Icons.jsx';

function CourseCard({ c, open, onOpen, onClose }) {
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

  /* Escape closes this card and hands focus back to its front button */
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') closeAndReturn();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <li className={`course${open ? ' is-open' : ''}`} data-cat={c.cat.toLowerCase()} data-course={c.code}>
      <div className="course-flip">
        <div className="course-face course-face--front" aria-hidden={open ? 'true' : undefined}>
          <div className="course-top">
            <span className="course-code">{c.code}</span>
            <span className={`course-cat course-cat--${c.cat.toLowerCase()}`}>{c.cat}</span>
          </div>
          <h3 className="course-title">{c.title}</h3>
          <p className="course-blurb">{c.blurb}</p>
          <dl className="course-meta">
            <div><dt>Level</dt><dd>{c.level}</dd></div>
            <div><dt>ECTS</dt><dd>{c.ects}</dd></div>
            <div><dt>Term</dt><dd>{c.term}</dd></div>
          </dl>
          <div className="course-foot">
            <span className="course-teacher">Prof. H. Solberg</span>
            <button
              ref={frontBtn}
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
          className="course-face course-face--back"
          id={`syllabus-${c.id}`}
          aria-hidden={open ? undefined : 'true'}
        >
          <div className="course-top">
            <span className="course-code">{c.code} · syllabus</span>
            <span className="course-cat">{c.ects} ECTS</span>
          </div>
          <h3 className="course-title course-title--back">{c.title}</h3>
          <ol className="syllabus">
            {c.units.map((u, i) => (
              <li key={i}><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{u}</li>
            ))}
          </ol>
          <div className="course-back-meta">
            <p><b>Assessment</b>{c.assessment}</p>
            <p><b>Prerequisite</b>{c.prereq}</p>
            <p><b>Reading</b>{c.reading}</p>
          </div>
          <div className="course-foot course-foot--back">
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

export default function CoursesView() {
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(null);
  const { play } = useAudio();
  const searchRef = useRef(null);

  const counts = useMemo(() => {
    const m = { All: COURSES.length };
    for (const c of COURSE_CATS) if (c !== 'All') m[c] = COURSES.filter((x) => x.cat === c).length;
    return m;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((c) => {
      if (cat !== 'All' && c.cat !== cat) return false;
      if (!q) return true;
      const hay = `${c.code} ${c.title} ${c.cat} ${c.level} ${c.term} ${c.blurb} ${c.units.join(' ')} ${c.reading}`.toLowerCase();
      return hay.includes(q);
    });
  }, [cat, query]);

  const pickCat = (c) => { setCat(c); play('ping'); };
  const reset = () => { setCat('All'); setQuery(''); setOpenId(null); play('clack'); if (searchRef.current) searchRef.current.focus(); };

  return (
    <div className="view view--courses">
      <section className="view-hero view-hero--courses" aria-labelledby="courses-title">
        <img className="view-hero__bg" src={photo('codeClose', 1600)} alt="" aria-hidden="true" />
        <div className="view-hero__veil" aria-hidden="true" />
        <div className="wrap view-hero__in">
          <p className="kicker kicker--dark">02 / Courses · Catalogue 2026–27</p>
          <h1 className="view-title" id="courses-title">Twelve modules.<br /><em>One long argument.</em></h1>
          <p className="view-lede">Systems, AI and algorithms — every module chaired by Prof. Solberg. Filter by track, search by code or a half-remembered phrase, then flip any card for its five-unit syllabus.</p>
          <div className="view-hero__stats">
            <span><b>12</b> modules</span>
            <span><b>4</b> Systems</span>
            <span><b>4</b> AI</span>
            <span><b>4</b> Algorithms</span>
            <span><b>5–7.5</b> ECTS</span>
          </div>
        </div>
      </section>

      <section className="courses-body" aria-label="Module catalogue">
        <div className="wrap">
          <div className="filter-bar">
            <div className="filter-chips" role="group" aria-label="Filter modules by track">
              {COURSE_CATS.map((c) => (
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
              <label htmlFor="course-search" className="sr-only">Search modules by code, title or keyword</label>
              <svg className="filter-search__icon" width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="5.2" stroke="currentColor" strokeWidth="1.6" />
                <path d="M12 12l3.6 3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <input
                ref={searchRef}
                id="course-search"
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
              Showing <b>{filtered.length}</b> of {COURSES.length} modules
              {query.trim() ? <> for “{query.trim()}”</> : null}
              {cat !== 'All' ? <> in <b>{cat}</b></> : null}
            </span>
            {(cat !== 'All' || query) && (
              <button type="button" className="link-arrow link-arrow--plain" onClick={reset}>Reset filters</button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state" id="courses-empty">
              <p className="empty-state__code">404 · NO MODULE</p>
              <h2>Nothing matches “{query.trim() || cat}”.</h2>
              <p>Try a code like <b>CS-411</b>, a track like <b>systems</b> or <b>AI</b>, or clear the filters and flip through all twelve.</p>
              <button type="button" className="btn btn--primary" onClick={reset}>Clear filters</button>
            </div>
          ) : (
            <ul className="course-grid" id="course-grid">
              {filtered.map((c) => (
                <CourseCard
                  key={c.id}
                  c={c}
                  open={openId === c.id}
                  onOpen={(id) => { setOpenId(id); play('ping'); }}
                  onClose={() => { setOpenId(null); play('ping'); }}
                />
              ))}
            </ul>
          )}

          <div className="courses-note">
            <figure className="courses-note__fig">
              <img src={photo('codeClose', 1000)} alt={PHOTOS.codeClose.alt} width="1400" height="934" loading="lazy" decoding="async" />
              <figcaption>CS-411 lab notebook · a Raft implementation at week 03.</figcaption>
            </figure>
            <div className="courses-note__copy">
              <p className="kicker kicker--light">How to read this catalogue</p>
              <h2>Flip first. Enrol second.</h2>
              <ol className="courses-note__list">
                <li><b>Every card flips.</b> The front sells the module; the back lists its five units, assessment weight and the one book that earns its shelf space.</li>
                <li><b>Terms alternate.</b> Autumn modules run September–November; Spring modules run January–April. CS-411 is the prerequisite spine for the MSc Systems track.</li>
                <li><b>Ask before you enrol.</b> Office hours are open to non-enrolled students too — bring the card you are unsure about.</li>
              </ol>
              <div className="courses-note__btns">
                <a href="#/office-hours" className="btn btn--primary">Ask about a module <ArrowRight size={14} /></a>
                <a href="#/lab" className="btn btn--ghost btn--ghost-dark">Try the Raft lab <ArrowUpRight size={14} /></a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
