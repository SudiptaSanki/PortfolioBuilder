import { useEffect, useRef, useState } from 'react';
import WorldCardArt from './WorldCardArt.jsx';
import { WORLDS } from '../data/content.js';

const TABS = [
  { id: 'devlog', label: 'Devlog', short: 'DEVLOG' },
  { id: 'engine', label: 'Engine Breakdown', short: 'ENGINE' },
  { id: 'stats', label: 'Ship Stats', short: 'STATS' }
];

export default function WorldDialog({ index, onClose, onSelect }) {
  const dialogRef = useRef(null);
  const [tab, setTab] = useState('devlog');
  const world = index !== null && index !== undefined ? WORLDS[index] : null;

  // Reset to the Devlog tab whenever a new world is opened
  useEffect(() => {
    if (world) setTab('devlog');
  }, [index, world]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return undefined;
    if (world) {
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
    return () => {
      document.documentElement.classList.remove('dialog-open');
    };
  }, [world]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return undefined;
    const onBackdrop = (e) => {
      if (e.target === dlg) dlg.close();
    };
    const onNativeClose = () => {
      document.documentElement.classList.remove('dialog-open');
      if (onClose) onClose();
    };
    dlg.addEventListener('click', onBackdrop);
    dlg.addEventListener('close', onNativeClose);
    return () => {
      dlg.removeEventListener('click', onBackdrop);
      dlg.removeEventListener('close', onNativeClose);
    };
  }, [onClose]);

  if (!world) {
    return <dialog ref={dialogRef} className="world-dialog" aria-labelledby="world-dialog-title" />;
  }

  const nextIndex = (index + 1) % WORLDS.length;

  return (
    <dialog
      ref={dialogRef}
      className="world-dialog"
      data-world-dialog={world.id}
      aria-labelledby="world-dialog-title"
    >
      <div className="dialog-shell">
        <header className="world-dlg-head">
          <div className="world-dlg-title-wrap">
            <span className="dialog-kicker">
              WORLD 0{index + 1} / 04 · {world.genre.toUpperCase()} · {world.year}
            </span>
            <h3 className="world-dlg-title" id="world-dialog-title">
              {world.title}
            </h3>
            <p className="world-dlg-tagline">{world.tagline}</p>
          </div>
          <button
            type="button"
            className="dialog-close"
            aria-label="Close world breakdown"
            onClick={() => dialogRef.current && dialogRef.current.close()}
            data-dialog-close
          >
            <span>CLOSE</span>
            <i aria-hidden="true">×</i>
          </button>
        </header>

        <div className="world-dlg-art">
          <WorldCardArt art={world.art} title={world.title} compact />
        </div>

        <div className="dialog-tabs" role="tablist" aria-label={`${world.title} details`}>
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`wt-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`wp-${t.id}`}
              className={`dialog-tab${tab === t.id ? ' is-active' : ''}`}
              data-world-tab={t.id}
              onClick={() => setTab(t.id)}
            >
              <span className="tab-full">{t.label}</span>
              <span className="tab-short">{t.short}</span>
            </button>
          ))}
        </div>

        <div className="dialog-body">
          {tab === 'devlog' && (
            <div className="dlg-panel devlog-panel" role="tabpanel" id="wp-devlog" aria-labelledby="wt-devlog">
              {world.devlog.map((entry, i) => (
                <article key={entry.date} className="devlog-entry">
                  <div className="devlog-rail" aria-hidden="true">
                    <span className="devlog-dot" />
                    {i < world.devlog.length - 1 && <span className="devlog-line" />}
                  </div>
                  <div className="devlog-copy">
                    <span className="devlog-date">{entry.date}</span>
                    <h4>{entry.title}</h4>
                    <p>{entry.body}</p>
                  </div>
                </article>
              ))}
            </div>
          )}

          {tab === 'engine' && (
            <div className="dlg-panel engine-panel" role="tabpanel" id="wp-engine" aria-labelledby="wt-engine">
              <p className="engine-summary">{world.engine.summary}</p>
              <div className="engine-modules">
                {world.engine.modules.map((m) => (
                  <div key={m.name} className="engine-module">
                    <span className="engine-mod-name">{m.name}</span>
                    <p>{m.desc}</p>
                  </div>
                ))}
              </div>
              <div className="engine-budget">
                {world.engine.budget.map(([k, v]) => (
                  <div key={k}>
                    <span>{k}</span>
                    <b>{v}</b>
                  </div>
                ))}
              </div>
              <div className="engine-stack-row">
                <span className="mini-label">STACK</span>
                {world.stack.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {tab === 'stats' && (
            <div className="dlg-panel stats-panel" role="tabpanel" id="wp-stats" aria-labelledby="wt-stats">
              <div className="stats-metrics">
                {world.metrics.map((m) => (
                  <div key={m.v} className="stats-metric">
                    <strong>{m.k}</strong>
                    <span>{m.v}</span>
                  </div>
                ))}
              </div>
              <div className="stats-grid">
                <div>
                  <span className="mini-label">STATUS</span>
                  <p>{world.status} · {world.year}</p>
                </div>
                <div>
                  <span className="mini-label">PLATFORMS</span>
                  <p>{world.platforms.join(' · ')}</p>
                </div>
                <div>
                  <span className="mini-label">GENRE</span>
                  <p>{world.genre}</p>
                </div>
                <div>
                  <span className="mini-label">ENGINE BUDGET</span>
                  <p>{world.engine.budget[0][1]}</p>
                </div>
              </div>
              <ul className="stats-highlights">
                {world.highlights.map((h) => (
                  <li key={h}>▸ {h}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <footer className="world-dlg-foot">
          <span className="world-dlg-foot-note">
            {world.tagline}
          </span>
          <div className="world-dlg-actions">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              data-world-next
              onClick={() => onSelect(nextIndex)}
            >
              Next World: {WORLDS[nextIndex].title} <span aria-hidden="true">→</span>
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => dialogRef.current && dialogRef.current.close()}
            >
              Back to Stack
            </button>
          </div>
        </footer>
      </div>
    </dialog>
  );
}
