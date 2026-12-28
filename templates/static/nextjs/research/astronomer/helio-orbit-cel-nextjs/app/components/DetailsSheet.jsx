'use client';

import { useEffect, useRef, useState } from 'react';
import { BIO_SNIPPETS, BOOKS, BRAND, EVENTS, PAPERS, PLANETS, PRESS, SHOWS } from '../lib/data.js';

const SHEETS = {
  worlds: {
    num: '02',
    label: 'Exoplanets',
    title: 'The worlds in this orrery',
    intro: 'Eight bodies, each with one dossier. Pick a world to focus it and open its card — or close this and click a planet directly.',
  },
  shows: {
    num: '03',
    label: 'Planetarium',
    title: 'Shows & dome specs',
    intro: 'Four living programmes at The Meridian Planetarium in Valparaíso. Each one can travel, or be rebuilt for another dome.',
  },
  pubs: {
    num: '04',
    label: 'Publications',
    title: 'Books & papers',
    intro: 'Three books and four selected papers. Every title and DOI is invented for this demo.',
  },
  booking: {
    num: '05',
    label: 'Bookings',
    title: 'Booking, calendar & press kit',
    intro: 'Keynotes, workshops and dome commissions, booked four to six weeks ahead. Everything you need to make an inquiry is here.',
  },
};

const PUB_TABS = [
  { id: 'all', label: 'All' },
  { id: 'books', label: 'Books' },
  { id: 'papers', label: 'Papers' },
];

function Portrait() {
  return (
    <svg viewBox="0 0 96 96" className="portrait" role="img" aria-label={PRESS.portraitAlt}>
      <rect width="96" height="96" fill="#12283E" />
      <circle cx="14" cy="16" r="1.4" fill="#F2E9D8" />
      <circle cx="80" cy="12" r="1.2" fill="#E6B450" />
      <circle cx="72" cy="30" r="1" fill="#F2E9D8" />
      <circle cx="20" cy="42" r="1" fill="#7A9E8F" />
      <path d="M10 96c2-18 15-27 28-29h20c13 2 26 11 28 29z" fill="#D96B43" stroke="#090D14" strokeWidth="2.6" />
      <path d="M40 66h16v11c-4 4-12 4-16 0z" fill="#C98A5C" stroke="#090D14" strokeWidth="2.4" />
      <ellipse cx="48" cy="46" rx="19" ry="22" fill="#E0A472" stroke="#090D14" strokeWidth="2.6" />
      <path d="M48 23c-12 0-20 7-20 17 0 2 1 4 2 5 1-8 5-11 10-12 6-1 12-2 17-5 3 3 6 7 8 12 1-2 2-3 2-5 0-8-7-12-19-12z" fill="#171B26" stroke="#090D14" strokeWidth="2.4" />
      <circle cx="40" cy="46" r="6.6" fill="rgba(242,233,216,.22)" stroke="#090D14" strokeWidth="2.2" />
      <circle cx="57" cy="46" r="6.6" fill="rgba(242,233,216,.22)" stroke="#090D14" strokeWidth="2.2" />
      <path d="M46.6 46h3.8" stroke="#090D14" strokeWidth="2.2" />
      <circle cx="40" cy="46" r="1.8" fill="#090D14" />
      <circle cx="57" cy="46" r="1.8" fill="#090D14" />
      <path d="M43 58c3 2.5 7 2.5 10 0" fill="none" stroke="#090D14" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M29 44c-1 6 0 10 2 13" fill="none" stroke="#090D14" strokeWidth="1.4" opacity="0.35" />
    </svg>
  );
}

/* Click-to-open detail sheets. Keeps the scroll story calm: DOIs, dome specs,
   the calendar and the press kit only appear when asked for. */
export default function DetailsSheet({ sheet, onClose, onSelectPlanet, onBook }) {
  const closeRef = useRef(null);
  const meta = SHEETS[sheet] || SHEETS.worlds;
  const [filter, setFilter] = useState('all');
  const [copied, setCopied] = useState(null);
  const timer = useRef(0);

  useEffect(() => {
    setFilter('all');
    setCopied(null);
    const t = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 60);
    return () => window.clearTimeout(t);
  }, [sheet]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyBio = async (id, text) => {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(text);
      else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
    } catch { /* clipboard can be blocked; the button still confirms */ }
    setCopied(id);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(null), 2200);
  };

  const onTabKey = (e, idx) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = PUB_TABS[(idx + (e.key === 'ArrowRight' ? 1 : PUB_TABS.length - 1)) % PUB_TABS.length];
    setFilter(next.id);
    document.querySelector(`[data-testid="pub-tab-${next.id}"]`)?.focus();
  };

  const showBooks = filter === 'all' || filter === 'books';
  const showPapers = filter === 'all' || filter === 'papers';
  const countFor = (id) => (id === 'all' ? BOOKS.length + PAPERS.length : id === 'books' ? BOOKS.length : PAPERS.length);
  const factSheetHref = `data:text/plain;charset=utf-8,${encodeURIComponent(PRESS.factSheet)}`;

  return (
    <aside
      className={`sheet sheet--${sheet}`}
      role="dialog"
      aria-modal="false"
      aria-labelledby="sheet-title"
      data-testid="sheet"
      data-sheet={sheet}
    >
      <header className="sheet__head">
        <div>
          <p className="kicker"><span>{meta.num}</span> {meta.label}</p>
          <h2 className="sheet__title" id="sheet-title" data-testid="sheet-title">{meta.title}</h2>
        </div>
        <button ref={closeRef} type="button" className="sheet__close" data-testid="sheet-close" onClick={onClose} aria-label="Close panel">
          ✕
        </button>
      </header>

      <div className="sheet__body">
        <p className="sheet__intro">{meta.intro}</p>

        {sheet === 'worlds' && (
          <div className="sheet__section">
            <p className="world-index__label">World index · open a dossier</p>
            <div className="world-index__grid">
              {PLANETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="chip"
                  data-testid={`planet-chip-${p.id}`}
                  onClick={() => onSelectPlanet(p.id)}
                  data-cursor="OPEN"
                >
                  <span className="chip__dot" style={{ background: p.color }} aria-hidden="true" />
                  <span className="chip__text">
                    <strong>{p.name}</strong>
                    <small>{p.kindLabel}</small>
                  </span>
                  <span className="chip__arrow" aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {sheet === 'shows' && (
          <div className="sheet__section">
            <ul className="spec-strip" aria-label="Dome technical specifications" data-testid="dome-specs">
              <li>8K fulldome</li>
              <li>30 fps</li>
              <li>5.1 surround</li>
              <li>Captions EN · ES</li>
              <li>204 seats</li>
            </ul>
            <ul className="shows" data-testid="show-list">
              {SHOWS.map((s, i) => (
                <li className="show-card" key={s.id} data-testid={`show-card-${i}`}>
                  <div className="show-card__top">
                    <span className="show-card__run">{s.runtime}</span>
                    <span className="show-card__format">{s.format}</span>
                    <span className="show-card__age">{s.age}</span>
                  </div>
                  <h3 className="show-card__title">{s.title}</h3>
                  <p className="show-card__blurb">{s.blurb}</p>
                  <div className="show-card__foot">
                    <span className="show-card__season">{s.season}</span>
                    <span className="show-card__links">
                      <button type="button" className="textlink" data-testid={`show-dossier-${i}`} onClick={() => onSelectPlanet(s.planet)}>
                        Open dossier ↗
                      </button>
                      <button type="button" className="textlink" data-testid={`show-book-${i}`} onClick={() => onBook('Planetarium show', s.title)}>
                        Book this show
                      </button>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {sheet === 'pubs' && (
          <div className="sheet__section">
            <div className="pub-tabs" role="tablist" aria-label="Filter publications by type" data-testid="pub-tabs">
              {PUB_TABS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  id={`pub-tab-${t.id}`}
                  aria-selected={filter === t.id}
                  aria-controls="pub-panel"
                  tabIndex={filter === t.id ? 0 : -1}
                  className={`pub-tab${filter === t.id ? ' is-on' : ''}`}
                  data-testid={`pub-tab-${t.id}`}
                  onClick={() => setFilter(t.id)}
                  onKeyDown={(e) => onTabKey(e, i)}
                >
                  {t.label} <span>{countFor(t.id)}</span>
                </button>
              ))}
            </div>

            <div
              id="pub-panel"
              role="tabpanel"
              aria-labelledby={`pub-tab-${filter}`}
              className="pub-panel"
              data-testid="pub-panel"
              data-filter={filter}
            >
              {showBooks && (
                <ul className="books" data-testid="book-list">
                  {BOOKS.map((b, i) => (
                    <li className="book" key={b.id} data-testid={`book-${i}`}>
                      <span className="book-cover" style={{ background: b.cover.bg, color: b.cover.ink }} aria-hidden="true">
                        <i style={{ background: b.cover.accent }} />
                        <b>{b.title.split(' ').slice(0, 2).join(' ')}</b>
                        <small>{b.year}</small>
                      </span>
                      <div className="book__text">
                        <h3 className="book__title">{b.title}</h3>
                        <p className="book__sub">{b.subtitle} · {b.year} · {b.publisher}</p>
                        <p className="book__blurb">{b.blurb}</p>
                        <p className="book__tag">{b.note}</p>
                        <button
                          type="button"
                          className="textlink"
                          data-testid={`book-excerpt-${i}`}
                          onClick={() => onSelectPlanet(b.planet)}
                        >
                          Read excerpt in the orrery ↗
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {showPapers && (
                <ol className="papers" data-testid="paper-list">
                  {PAPERS.map((p) => (
                    <li className="paper" key={p.id} data-testid={`paper-${p.id}`}>
                      <p className="paper__citation">
                        <span className="paper__authors">{p.authors}</span> ({p.year}).{' '}
                        <span className="paper__title">{p.title}</span>.{' '}
                        <em>{p.journal}</em>, {p.volume}.
                      </p>
                      <p className="paper__doi">
                        <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer">
                          {p.doiLabel}
                        </a>
                        <span className="paper__tag">placeholder</span>
                      </p>
                    </li>
                  ))}
                </ol>
              )}
            </div>
            <p className="sheet__fine">
              Every study, DOI and book on this page is invented for the demo. In a live site the DOI
              strings would resolve to real publisher pages.
            </p>
          </div>
        )}

        {sheet === 'booking' && (
          <>
            <div className="sheet__section">
              <div className="bookings__cta">
                <button type="button" className="btn btn--primary" data-testid="book-primary" onClick={() => onBook('Keynote')} data-cursor="BOOK">
                  Start a booking inquiry <span aria-hidden="true">↗</span>
                </button>
                <button type="button" className="btn btn--ink" data-testid="book-school" onClick={() => onBook('School visit')} data-cursor="BOOK">
                  Ask about a school visit
                </button>
              </div>

              <div className="calendar">
                <p className="block-label">Speaking &amp; workshop calendar · 2027</p>
                <ul className="events" data-testid="event-list">
                  {EVENTS.map((ev) => (
                    <li className="event" key={ev.id} data-testid={`event-${ev.id}`}>
                      <span className="event__date" aria-hidden="true">
                        <b>{ev.day}</b>
                        <small>{ev.month} {ev.year}</small>
                      </span>
                      <span className="event__body">
                        <span className="event__type">{ev.type}</span>
                        <strong className="event__title">{ev.title}</strong>
                        <span className="event__venue">{ev.venue}</span>
                        <span className="event__detail">{ev.detail}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="sheet__section press-kit" data-testid="press-kit">
              <div className="press-kit__head">
                <Portrait />
                <div>
                  <p className="block-label">Press kit &amp; bio</p>
                  <p className="press-kit__lead">
                    {BRAND.person} — {BRAND.role}, {BRAND.dome}, {BRAND.city}.
                  </p>
                </div>
              </div>

              <dl className="press-kit__facts">
                {PRESS.facts.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="press-kit__bios">
                {BIO_SNIPPETS.map((b, i) => (
                  <div className="bio" key={b.id} data-testid={`bio-${b.id}`}>
                    <p className="bio__label">{b.label}</p>
                    <p className="bio__text">{b.text}</p>
                    <button
                      type="button"
                      className={`mini-btn${copied === b.id ? ' is-done' : ''}`}
                      data-testid={`copy-bio-${i}`}
                      onClick={() => copyBio(b.id, b.text)}
                    >
                      {copied === b.id ? 'Copied ✓' : 'Copy bio'}
                    </button>
                  </div>
                ))}
              </div>

              <div className="press-kit__links">
                <a className="textlink" href={factSheetHref} download="helio-orbit-fact-sheet.txt" data-testid="press-kit-download">
                  Download fact sheet (.txt) ↓
                </a>
                <a className="textlink" href={`mailto:${BRAND.press}`}>Press: {BRAND.press} ↗</a>
              </div>
            </div>

            <p className="sheet__fine">
              Inquiries from the form are kept in this browser only for the demo. Nothing is sent and
              no personal details leave the page.
            </p>
          </>
        )}
      </div>
    </aside>
  );
}
