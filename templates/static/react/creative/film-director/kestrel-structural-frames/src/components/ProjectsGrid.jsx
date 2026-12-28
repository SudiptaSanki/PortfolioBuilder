import { useMemo, useState } from 'react';
import { PROJECT_FAMILIES, PROJECTS, pexels } from '../data/site.js';

export default function ProjectsGrid() {
  const [family, setFamily] = useState('All');
  const [query, setQuery] = useState('');
  const [flipped, setFlipped] = useState({});

  const counts = useMemo(() => {
    const map = { All: PROJECTS.length };
    PROJECT_FAMILIES.slice(1).forEach((f) => {
      map[f] = PROJECTS.filter((p) => p.family === f).length;
    });
    return map;
  }, []);

  const q = query.trim().toLowerCase();
  const visible = PROJECTS.filter((p) => {
    const inFamily = family === 'All' || p.family === family;
    const haystack = [p.code, p.title, p.family, p.location, p.year, ...p.tags].join(' ').toLowerCase();
    const inQuery = !q || haystack.includes(q);
    return inFamily && inQuery;
  });

  const toggleFlip = (id) => setFlipped((f) => ({ ...f, [id]: !f[id] }));

  const reset = () => {
    setFamily('All');
    setQuery('');
    setFlipped({});
  };

  return (
    <section id="projects" className="section projects-section">
      <div className="wrap">
        <header className="section-head projects-head">
          <div>
            <p className="eyebrow mono">04 / PROJECT INDEX</p>
            <h2 className="section-title">
              Twelve builds. <span className="hl">One frame logic.</span>
            </h2>
          </div>
          <p className="section-lead">
            Every card is a real project from the Kestrel ledger. Flip it — hover, focus or press
            Specs — to read the numbers on the back. Filter by family or search a code, city or
            system.
          </p>
        </header>

        <div className="projects-toolbar">
          <div className="filter-tabs" role="group" aria-label="Filter projects by system family">
            {PROJECT_FAMILIES.map((f) => (
              <button
                key={f}
                type="button"
                className={`filter-tab ${family === f ? 'is-active' : ''}`}
                aria-pressed={family === f}
                onClick={() => setFamily(f)}
                data-filter={f}
              >
                {f}
                <span className="tab-count mono">{counts[f]}</span>
              </button>
            ))}
          </div>
          <div className="projects-search">
            <label className="sr-only" htmlFor="project-search">
              Search projects
            </label>
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, codes, systems…"
              className="search-input mono"
              data-search
              autoComplete="off"
            />
            <span className="result-count mono" aria-live="polite" data-result-count>
              SHOWING {String(visible.length).padStart(2, '0')} / {PROJECTS.length}
            </span>
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="projects-empty" data-empty>
            <p className="empty-code mono">NO MATCH</p>
            <p className="empty-title">
              {q ? <>Nothing in the ledger matches “{query.trim()}”.</> : <>No builds in this family yet.</>}
            </p>
            <p className="empty-body">
              Try a code (K1, C2, V1, F3), a city, or a system such as “curtain”, “caisson” or
              “HEB 220”.
            </p>
            <button type="button" className="btn btn-amber" onClick={reset} data-reset>
              Reset filters
            </button>
          </div>
        ) : (
          <div className="project-grid" data-project-grid>
            {visible.map((p) => {
              const isFlipped = Boolean(flipped[p.id]);
              return (
                <article
                  key={p.id}
                  className={`flip-card ${isFlipped ? 'is-flipped' : ''}`}
                  data-project-card={p.id}
                  data-family={p.family}
                >
                  <div className="flip-inner">
                    <div className="flip-face flip-front" aria-hidden={isFlipped}>
                      <div className="card-photo">
                        <img
                          src={pexels(p.photo.id, 800)}
                          alt={p.photo.alt}
                          loading="lazy"
                          draggable="false"
                          width="800"
                          height="600"
                        />
                        <span className="card-code mono">{p.code}</span>
                        <span className="card-family mono">{p.family}</span>
                      </div>
                      <div className="card-meta">
                        <h3 className="card-title">{p.title}</h3>
                        <p className="card-loc mono">
                          {p.location} · {p.year}
                        </p>
                        <button
                          type="button"
                          className="flip-toggle mono"
                          onClick={() => toggleFlip(p.id)}
                          aria-expanded={isFlipped}
                          aria-label={`Flip card for ${p.title}`}
                          tabIndex={isFlipped ? -1 : 0}
                          data-flip={p.id}
                        >
                          SPECS +
                        </button>
                      </div>
                    </div>
                    <div className="flip-face flip-back" aria-hidden={!isFlipped}>
                      <div className="back-top mono">
                        <span>
                          {p.code} / {p.family}
                        </span>
                        <span>{p.year}</span>
                      </div>
                      <h3 className="back-title">{p.title}</h3>
                      <p className="back-blurb">{p.blurb}</p>
                      <dl className="back-stats mono">
                        {p.stats.map((s) => (
                          <div key={s.k}>
                            <dt>{s.k}</dt>
                            <dd>{s.v}</dd>
                          </div>
                        ))}
                      </dl>
                      <div className="back-tags mono">
                        {p.tags.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                      <button
                        type="button"
                        className="flip-toggle flip-toggle-back mono"
                        onClick={() => toggleFlip(p.id)}
                        aria-label={`Close details for ${p.title}`}
                        tabIndex={isFlipped ? 0 : -1}
                        data-flip-back={p.id}
                      >
                        ← BACK TO FRONT
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
