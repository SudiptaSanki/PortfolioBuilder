import { useMemo, useState } from 'react';
import { COURSES, CRAFTS, SEASONS, PHOTOS, photo } from '../data/content.js';
import { SearchIcon, ResetIcon, FlipIcon, ArrowRight, ChevronIcon } from './Icons.jsx';

export default function CoursesView() {
  const [query, setQuery] = useState('');
  const [season, setSeason] = useState('All Seasons');
  const [craft, setCraft] = useState('All Crafts');
  const [flipped, setFlipped] = useState(() => new Set());

  const q = query.trim().toLowerCase();
  const active = q !== '' || season !== 'All Seasons' || craft !== 'All Crafts';

  const filtered = useMemo(() => {
    return COURSES.filter((c) => {
      if (season !== 'All Seasons' && c.season !== season) return false;
      if (craft !== 'All Crafts' && c.craft !== craft) return false;
      if (!q) return true;
      const hay = `${c.no} ${c.name} ${c.en} ${c.season} ${c.craft} ${c.technique} ${c.hours} ${c.price} ${c.detail}`.toLowerCase();
      return q.split(/\s+/).every((tok) => hay.includes(tok));
    });
  }, [q, season, craft]);

  const toggleFlip = (id) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const resetAll = () => {
    setQuery('');
    setSeason('All Seasons');
    setCraft('All Crafts');
  };

  const reserve = (course) => {
    try { window.sessionStorage.setItem('ek_course_id', course.id); } catch (e) { /* storage blocked */ }
    window.location.hash = '#/bookings';
  };

  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="page-crumb mono">
            <a href="#/">Hearth</a> <span aria-hidden="true">/</span> Twelve courses
          </p>
          <div className="page-head__grid">
            <div>
              <p className="kicker reveal"><span>02</span> Seasonal modules — 2026–27</p>
              <h1 className="page-title reveal">
                Twelve courses, <em>written by the season.</em>
              </h1>
            </div>
            <p className="page-lede reveal">
              Small-counter classes in the Ember &amp; Kaiseki kitchen — three to eight seats, taught by Chef
              Kenji Takahashi and the studio’s senior chefs. Flip any card for the syllabus, session length and
              fee; filter by season or craft; then carry the course into your booking.
            </p>
          </div>
          <dl className="page-stats reveal" aria-label="Course catalogue summary">
            <div><dt>Modules</dt><dd>12</dd></div>
            <div><dt>Seasons</dt><dd>04</dd></div>
            <div><dt>Crafts</dt><dd>04</dd></div>
            <div><dt>Class size</dt><dd>6–8</dd></div>
            <div><dt>Studio</dt><dd>Kyoto</dd></div>
          </dl>
        </div>
      </header>

      <section className="courses-body" aria-label="Course catalogue">
        <div className="container">
          <div className="courses-tools reveal">
            <div className="courses-search">
              <span className="courses-search__icon" aria-hidden="true"><SearchIcon size={18} /></span>
              <input
                type="search"
                id="course-search"
                className="courses-search__input"
                placeholder="Search courses, seasons, techniques…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search courses"
                autoComplete="off"
                data-testid="course-search"
              />
              {query && (
                <button
                  type="button"
                  className="courses-search__clear"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  data-testid="course-search-clear"
                >
                  ×
                </button>
              )}
            </div>

            <div className="filter-group" role="group" aria-label="Filter by season">
              <span className="filter-group__label mono">Season</span>
              <div className="filter-chips">
                {SEASONS.map((s) => {
                  const isOn = season === s;
                  const slug = s === 'All Seasons' ? 'all' : s.toLowerCase();
                  return (
                    <button
                      key={s}
                      type="button"
                      className={`chip${isOn ? ' is-active' : ''}`}
                      aria-pressed={isOn}
                      onClick={() => setSeason(s)}
                      data-testid={`season-${slug}`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="filter-group" role="group" aria-label="Filter by craft">
              <span className="filter-group__label mono">Craft</span>
              <div className="filter-chips">
                {CRAFTS.map((c) => {
                  const isOn = craft === c;
                  const slug = c === 'All Crafts' ? 'all' : c.toLowerCase();
                  return (
                    <button
                      key={c}
                      type="button"
                      className={`chip${isOn ? ' is-active' : ''}`}
                      aria-pressed={isOn}
                      onClick={() => setCraft(c)}
                      data-testid={`craft-${slug}`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="courses-result">
              <p className="mono" aria-live="polite" data-testid="result-count">
                Showing <b>{filtered.length}</b> of {COURSES.length} modules
                {season !== 'All Seasons' ? ` · ${season}` : ''}
                {craft !== 'All Crafts' ? ` · ${craft}` : ''}
                {q ? ` · “${query.trim()}”` : ''}
              </p>
              {active && (
                <button
                  type="button"
                  className="btn btn--sm btn--line-ink"
                  onClick={resetAll}
                  data-testid="reset-filters"
                >
                  <ResetIcon size={13} /> Reset filters
                </button>
              )}
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="courses-grid" data-testid="courses-grid">
              {filtered.map((c) => {
                const isFlipped = flipped.has(c.id);
                const p = PHOTOS[c.image];
                return (
                  <article
                    key={c.id}
                    className={`course-card reveal is-in${isFlipped ? ' is-flipped' : ''}`}
                    data-testid={`course-card-${c.no}`}
                    data-course={c.id}
                  >
                    <div className="course-card__inner">
                      {/* FRONT */}
                      <div className="course-card__face course-card__front" aria-hidden={isFlipped ? 'true' : undefined}>
                        <div className="course-card__media">
                          <img
                            src={photo(c.image, 900)}
                            alt={p.alt}
                            width={p.w}
                            height={p.h}
                            loading="lazy"
                          />
                          <span className="course-card__no" aria-hidden="true">{c.no}</span>
                          <span className="course-card__season">{c.season}</span>
                        </div>
                        <div className="course-card__body">
                          <p className="course-card__romaji">{c.en}</p>
                          <h2 className="course-card__title">{c.name}</h2>
                          <p className="course-card__craft">{c.technique} · {c.hours}</p>
                          <button
                            type="button"
                            className="course-card__flip"
                            onClick={() => toggleFlip(c.id)}
                            aria-pressed={isFlipped}
                            aria-label={`Show details for ${c.name}`}
                            tabIndex={isFlipped ? -1 : 0}
                            data-testid={`course-flip-${c.no}`}
                          >
                            <span>Course details</span>
                            <span className="course-card__flip-ico" aria-hidden="true"><FlipIcon size={15} /></span>
                          </button>
                        </div>
                      </div>

                      {/* BACK */}
                      <div className="course-card__face course-card__back" aria-hidden={isFlipped ? undefined : 'true'}>
                        <div className="course-card__back-head">
                          <p className="course-card__back-meta mono">{c.no} / {c.season.toUpperCase()} / {c.craft.toUpperCase()}</p>
                          <h2 className="course-card__back-title">{c.name}</h2>
                          <p className="course-card__romaji">{c.en}</p>
                        </div>
                        <p className="course-card__detail">{c.detail}</p>
                        <dl className="course-card__facts">
                          <div><dt>Session</dt><dd>{c.hours}</dd></div>
                          <div><dt>Counter</dt><dd>{c.seats}</dd></div>
                          <div><dt>Fee</dt><dd>{c.price}</dd></div>
                        </dl>
                        <div className="course-card__back-actions">
                          <button
                            type="button"
                            className="btn btn--ember btn--sm"
                            onClick={() => reserve(c)}
                            tabIndex={isFlipped ? 0 : -1}
                            data-testid={`course-reserve-${c.no}`}
                          >
                            Reserve this course <ArrowRight size={14} />
                          </button>
                          <button
                            type="button"
                            className="course-card__flip course-card__flip--back"
                            onClick={() => toggleFlip(c.id)}
                            aria-label={`Hide details for ${c.name}`}
                            tabIndex={isFlipped ? 0 : -1}
                            data-testid={`course-unflip-${c.no}`}
                          >
                            <span aria-hidden="true">↺</span> Back
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="courses-empty" data-testid="courses-empty" role="status">
              <p className="courses-empty__zero" aria-hidden="true">0</p>
              <h2>No course at this counter matches.</h2>
              <p>
                Nothing in the 2026–27 catalogue fits <b>“{query.trim() || 'these filters'}”</b>
                {season !== 'All Seasons' ? ` in ${season}` : ''}
                {craft !== 'All Crafts' ? ` under ${craft}` : ''}. Try a season, a craft, or the full twelve.
              </p>
              <button
                type="button"
                className="btn btn--ember"
                onClick={resetAll}
                data-testid="empty-reset"
              >
                <ResetIcon size={15} /> Reset all filters
              </button>
            </div>
          )}

          <div className="courses-foot reveal">
            <p>
              Every course includes a house apron, a sharpening stone, tea in the studio and a printed recipe
              card. Courses are taught at the counter in Nakagyō-ku, Kyoto; private group sessions for six to
              eight are arranged through the bookings desk.
            </p>
            <a className="btn btn--dark" href="#/bookings" data-testid="courses-cta-book">
              Reserve the counter <ArrowRight />
            </a>
          </div>

          <p className="courses-hint mono">
            <ChevronIcon size={13} /> Tip — flip a card with its “Course details” button, then reserve to carry
            the course into the booking form.
          </p>
        </div>
      </section>
    </>
  );
}
