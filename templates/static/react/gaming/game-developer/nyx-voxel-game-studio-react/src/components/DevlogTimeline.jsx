import { useEffect, useMemo, useRef, useState } from 'react';
import { STUDIO, TIMELINE } from '../data/content.js';

const FILTERS = [
  { id: 'all', label: 'All entries' },
  { id: 'release', label: 'Releases' },
  { id: 'devlog', label: 'Devlogs' },
  { id: 'milestone', label: 'Milestones' }
];

const PRESS_FACTS =
  'Nyx & Voxel — Indie Game & Interactive Worlds Studio. Founded 2019. Kyoto & Lisbon. 9 craftspeople. 4 worlds: Paper Moon (2023, 2.3M players), Tidewalker (2024, 1.4M players), Hollow Circuit (2025, 1.1M demo players), Moss & Meteor (in development, 62k wishlists). Contact: hello@nyxvoxel.studio';

export default function DevlogTimeline() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef(null);
  const copyTimer = useRef(0);

  const counts = useMemo(() => {
    const c = { all: TIMELINE.length, release: 0, devlog: 0, milestone: 0 };
    TIMELINE.forEach((t) => {
      c[t.type] = (c[t.type] || 0) + 1;
    });
    return c;
  }, []);

  const items = useMemo(
    () => (filter === 'all' ? TIMELINE : TIMELINE.filter((t) => t.type === filter)),
    [filter]
  );

  // Entry detail dialog
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return undefined;
    if (selected) {
      if (!dlg.open) {
        try {
          dlg.showModal();
        } catch (err) {
          dlg.setAttribute('open', '');
        }
      }
      document.documentElement.classList.add('dialog-open');
    } else if (dlg.open) {
      dlg.close();
    }
    return () => document.documentElement.classList.remove('dialog-open');
  }, [selected]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return undefined;
    const onBackdrop = (e) => {
      if (e.target === dlg) dlg.close();
    };
    const onNativeClose = () => {
      document.documentElement.classList.remove('dialog-open');
      setSelected(null);
    };
    dlg.addEventListener('click', onBackdrop);
    dlg.addEventListener('close', onNativeClose);
    return () => {
      dlg.removeEventListener('click', onBackdrop);
      dlg.removeEventListener('close', onNativeClose);
    };
  }, []);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const copyPress = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PRESS_FACTS);
      }
    } catch (err) {
      /* clipboard blocked — still show confirmation for the local facts */
    }
    setCopied(true);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 1800);
  };

  const selIdx = selected ? items.findIndex((t) => t.id === selected.id) : -1;
  const nextEntry = selIdx >= 0 ? items[(selIdx + 1) % items.length] : null;

  return (
    <section id="devlog" className="section devlog" aria-labelledby="devlog-title">
      <div className="section-head" data-reveal>
        <div className="section-head-left">
          <p className="eyebrow">
            <span className="eyebrow-num">04</span> RELEASES &amp; DEVLOG TIMELINE
          </p>
          <h2 className="section-title" id="devlog-title">
            Receipts from
            <br />
            the <em>workshop.</em>
          </h2>
        </div>
        <div className="section-head-right">
          <p className="section-lead">
            Launches, demo milestones and the technical notes behind them. Filter the log, then open any
            entry for the full field note.
          </p>
        </div>
      </div>

      <div className="tl-toolbar" data-reveal>
        <div className="tl-filters" role="group" aria-label="Filter timeline entries">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`tl-filter${filter === f.id ? ' is-active' : ''}`}
              data-tl-filter={f.id}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
              <span className="tl-count">{counts[f.id]}</span>
            </button>
          ))}
        </div>
        <button type="button" className="tl-copy-press" onClick={copyPress} data-copy-press>
          <span className="press-dot" aria-hidden="true" />
          {copied ? 'PRESS FACTS COPIED ✓' : 'COPY PRESS FACTS'}
        </button>
      </div>

      <ol className="tl-list" data-tl-list data-tl-active={filter}>
        {items.map((item) => (
          <li key={item.id} className={`tl-item tl-type-${item.type}`} data-tl-item={item.id} data-tl-type={item.type}>
            <div className="tl-date-col">
              <span className="tl-year">{item.year}</span>
              <span className="tl-date">{item.date.slice(5).replace('-', '.')}</span>
            </div>
            <div className="tl-node" aria-hidden="true">
              <span className="tl-dot" />
              <span className="tl-line" />
            </div>
            <article className="tl-card">
              <div className="tl-card-head">
                <span className={`tl-tag tl-tag-${item.type}`}>{item.tag.toUpperCase()}</span>
                <span className="tl-date-mini">{item.date}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <button
                type="button"
                className="tl-read-btn"
                data-tl-open={item.id}
                onClick={() => setSelected(item)}
              >
                <span>Read entry</span>
                <span aria-hidden="true">↗</span>
              </button>
            </article>
          </li>
        ))}
      </ol>

      <dialog
        ref={dialogRef}
        className="devlog-dialog"
        data-devlog-dialog={selected ? selected.id : ''}
        aria-labelledby="devlog-dialog-title"
      >
        {selected && (
          <div className="dialog-shell devlog-dlg-shell">
            <header className="world-dlg-head">
              <div className="world-dlg-title-wrap">
                <span className="dialog-kicker">
                  {selected.tag.toUpperCase()} · {selected.date}
                </span>
                <h3 className="world-dlg-title devlog-dlg-title" id="devlog-dialog-title">
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                className="dialog-close"
                aria-label="Close devlog entry"
                onClick={() => dialogRef.current && dialogRef.current.close()}
                data-dialog-close
              >
                <span>CLOSE</span>
                <i aria-hidden="true">×</i>
              </button>
            </header>
            <div className="dialog-body devlog-dlg-body">
              <p className="devlog-dlg-summary">{selected.summary}</p>
              <ul className="devlog-dlg-bullets">
                {selected.bullets.map((b) => (
                  <li key={b}>
                    <span aria-hidden="true">▸</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <footer className="world-dlg-foot">
              <span className="world-dlg-foot-note">{STUDIO.tagline}</span>
              <div className="world-dlg-actions">
                {nextEntry && nextEntry.id !== selected.id && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    data-devlog-next
                    onClick={() => setSelected(nextEntry)}
                  >
                    Next: {nextEntry.title.slice(0, 28)}
                    {nextEntry.title.length > 28 ? '…' : ''} <span aria-hidden="true">→</span>
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => dialogRef.current && dialogRef.current.close()}
                >
                  Back to Timeline
                </button>
              </div>
            </footer>
          </div>
        )}
      </dialog>
    </section>
  );
}
