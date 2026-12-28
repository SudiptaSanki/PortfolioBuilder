import { useMemo, useState } from 'react';
import { PROJECTS, CATEGORIES, photo } from '../data/content.js';
import { SearchIcon, FlipIcon, ArrowUpRight, ResetIcon, ArrowLeft, SnowIcon } from './Icons.jsx';

const CAT_LABEL = {
  glacier: 'Glacier & ice',
  lodging: 'Lodging',
  transit: 'Transit',
  summit: 'Summit & science',
  public: 'Public terrain'
};

function ProjectCard({ p, flipped, onFlip, index }) {
  return (
    <article
      className={`pcard${flipped ? ' is-flipped' : ''}`}
      data-testid={`pcard-${p.slug}`}
      data-cat={p.category}
      style={{ '--i': index }}
    >
      <div className="pcard__inner">
        {/* FRONT — photograph + index + title */}
        <div className="pcard__face pcard__front" aria-hidden={flipped}>
          <img
            className="pcard__img"
            src={photo(p.photoKey, 900)}
            alt={`${p.title} — ${p.place}`}
            width="900"
            height="1200"
            loading="lazy"
            style={{ objectPosition: p.photoPos || '50% 50%' }}
          />
          <span className="pcard__veil" aria-hidden="true" />
          <span className="pcard__top">
            <span className="pcard__no">{p.no}</span>
            <span className="pcard__cat">{CAT_LABEL[p.category]}</span>
          </span>
          <span className="pcard__foot">
            <span className="pcard__alt">{p.place}</span>
            <span className="pcard__title">{p.title}</span>
            <span className="pcard__year">{p.year} · {p.snowLoad}</span>
          </span>
          <button
            type="button"
            className="pcard__flipbtn"
            onClick={() => onFlip(p.slug)}
            aria-label={`Flip ${p.title} for specifications`}
            aria-pressed={flipped}
            tabIndex={flipped ? -1 : 0}
            data-testid={`flip-${p.slug}`}
          >
            <span className="pcard__flipchip">
              <FlipIcon size={14} /> Specs
            </span>
          </button>
        </div>

        {/* BACK — specification sheet */}
        <div className="pcard__face pcard__back" aria-hidden={!flipped}>
          <span className="pcard__backtop">
            <span className="pcard__no pcard__no--back">{p.no}</span>
            <span className="pcard__cat pcard__cat--back">{CAT_LABEL[p.category]} · {p.year}</span>
          </span>
          <h3 className="pcard__backtitle">{p.title}</h3>
          <p className="pcard__backplace">{p.place}</p>
          <p className="pcard__summary">{p.summary}</p>
          <dl className="pcard__specs">
            <div><dt>Structure</dt><dd>{p.structure}</dd></div>
            <div><dt>Footprint</dt><dd>{p.footprint}</dd></div>
            <div><dt>Snow load</dt><dd>{p.snowLoad}</dd></div>
            <div><dt>Capacity</dt><dd>{p.capacity}</dd></div>
          </dl>
          <span className="pcard__backactions">
            <button
              type="button"
              className="pcard__backbtn"
              onClick={() => onFlip(p.slug)}
              tabIndex={flipped ? 0 : -1}
              data-testid={`back-${p.slug}`}
            >
              <ArrowLeft size={14} /> Back
            </button>
            <a
              className="btn btn--cyan btn--sm"
              href={`#/bookings?enquire=${p.slug}`}
              tabIndex={flipped ? 0 : -1}
              data-testid={`enquire-${p.slug}`}
            >
              Enquire <ArrowUpRight size={13} />
            </a>
          </span>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsView() {
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const [flipped, setFlipped] = useState({});

  const counts = useMemo(() => {
    const c = { all: PROJECTS.length };
    PROJECTS.forEach((p) => {
      c[p.category] = (c[p.category] || 0) + 1;
    });
    return c;
  }, []);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false;
      if (!needle) return true;
      const hay = [p.title, p.place, p.summary, p.structure, p.capacity, CAT_LABEL[p.category], ...(p.tags || [])]
        .join(' ')
        .toLowerCase();
      return needle.split(/\s+/).every((word) => hay.includes(word));
    });
  }, [cat, q]);

  const pickCat = (id) => {
    setCat(id);
    setFlipped({});
  };
  const onSearch = (v) => {
    setQ(v);
    setFlipped({});
  };
  const onFlip = (slug) => setFlipped((f) => ({ ...f, [slug]: !f[slug] }));
  const clearAll = () => {
    setCat('all');
    setQ('');
    setFlipped({});
  };

  return (
    <div className="projects-view" data-testid="projects-view">
      <header className="page-head page-head--projects" data-testid="projects-head">
        <div className="wrap">
          <p className="kicker"><span>02</span> Built works · 2021 — 2026</p>
          <h1 className="page-title">Twelve sites above<br />the tree line.</h1>
          <p className="page-lede">
            Glacier vaults, lift terminals, summit observatories and timber lodges. Flip any card for the
            specification sheet — structure, footprint, roof snow load and capacity — then send an enquiry
            that arrives pre-filled at the booking sheet.
          </p>
          <dl className="page-stats">
            <div><dt>Sites</dt><dd>{PROJECTS.length}</dd></div>
            <div><dt>Highest</dt><dd>3,880 m</dd></div>
            <div><dt>Lowest</dt><dd>1,620 m</dd></div>
            <div><dt>Peak roof load</dt><dd>5.8 kN/m²</dd></div>
          </dl>
        </div>
      </header>

      <section className="projects-body" aria-label="Project archive">
        <div className="wrap">
          <div className="ptools" data-testid="projects-tools">
            <div className="ptools__search">
              <SearchIcon size={16} />
              <input
                type="search"
                value={q}
                onChange={(e) => onSearch(e.target.value)}
                placeholder="Search sites, places, structure…"
                aria-label="Search projects"
                data-testid="projects-search"
              />
              {q ? (
                <button type="button" className="ptools__x" onClick={() => onSearch('')} aria-label="Clear search" data-testid="projects-clear-q">
                  ×
                </button>
              ) : null}
            </div>
            <div className="pchips" role="group" aria-label="Filter by category">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`chip chip--filter${cat === c.id ? ' is-active' : ''}`}
                  aria-pressed={cat === c.id}
                  onClick={() => pickCat(c.id)}
                  data-testid={`filter-${c.id}`}
                >
                  {c.label} <b>{counts[c.id] || 0}</b>
                </button>
              ))}
            </div>
            <p className="pcount" role="status" data-testid="projects-count">
              Showing <b>{filtered.length}</b> of {PROJECTS.length} sites
              {cat !== 'all' ? ` · ${CAT_LABEL[cat]}` : ''}
              {q.trim() ? ` · “${q.trim()}”` : ''}
            </p>
          </div>

          {filtered.length > 0 ? (
            <div className="pgrid" data-testid="projects-grid">
              {filtered.map((p, i) => (
                <ProjectCard key={p.slug} p={p} index={i} flipped={!!flipped[p.slug]} onFlip={onFlip} />
              ))}
            </div>
          ) : (
            <div className="pempty" role="status" data-testid="projects-empty">
              <SnowIcon size={34} />
              <h3>No site matches “{q.trim()}”.</h3>
              <p>Try “glacier”, “larch”, “gondola” or “observatory” — or clear the filters to see all twelve sites.</p>
              <button type="button" className="btn btn--cyan btn--sm" onClick={clearAll} data-testid="projects-clear">
                <ResetIcon size={14} /> Clear filters
              </button>
            </div>
          )}

          <div className="projects-foot">
            <p>
              Every photograph in this archive is a verified free-licence Pexels image pinned with <code>&amp;fm=jpg</code>.
              Snow loads shown are the design values used in the roof calculations.
            </p>
            <a className="btn btn--ghost btn--sm" href="#/lab">
              Test a roof load in the Snow-Load Lab <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
