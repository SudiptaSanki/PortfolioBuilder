import React, { useState } from 'react';
import { PROJECTS, photo } from '../data/projects.js';

const pad2 = (n) => String(n).padStart(2, '0');

/* deterministic waveform silhouette per track (no randomness at render) */
function waveFor(seed) {
  return Array.from({ length: 28 }, (_, k) => {
    const a = Math.abs(Math.sin((k + 2) * (seed + 1.7) * 0.43));
    const b = Math.abs(Math.sin((k + 5) * (seed + 0.6) * 0.19));
    return Math.round(18 + 78 * Math.min(1, a * 0.72 + b * 0.36));
  });
}
const WAVES = PROJECTS.map((_, i) => waveFor(i));

export default function TracksView({ onOpen }) {
  const [pinned, setPinned] = useState(null);

  return (
    <div className="tracks-view" data-testid="tracks-view">
      <div className="panel-cap mono">
        <span>MULTITRACK INDEX — 08 TRACKS</span>
        <span className="panel-cap-hint">HOVER A ROW TO EXPAND · CLICK TO OPEN</span>
      </div>

      <div className="tracks-list" role="list" aria-label="Project tracks">
        {PROJECTS.map((p, i) => (
          <article
            key={p.slug}
            className={`track-row ${pinned === i ? 'is-pinned' : ''}`}
            role="listitem"
            tabIndex={0}
            data-track-index={i}
            data-testid={`track-${i}`}
            style={{ '--accent': p.accent }}
            onClick={(e) => {
              if (e.target.closest('button')) return;
              setPinned((prev) => (prev === i ? null : i));
            }}
            onKeyDown={(e) => {
              if (e.target.closest('button')) return;
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setPinned((prev) => (prev === i ? null : i));
              }
            }}
          >
            <div className="track-head">
              <span className="track-no mono">T{pad2(i + 1)}</span>
              <span className="track-title">{p.title}</span>
              <span className="track-wave" aria-hidden="true">
                {WAVES[i].map((h, k) => (
                  <i key={k} style={{ height: `${h}%` }} />
                ))}
              </span>
              <span className="track-meta mono">
                {p.discipline} · {p.year}
              </span>
              <span className="track-caret mono" aria-hidden="true">
                +
              </span>
            </div>

            <div className="track-drawer">
              <div className="track-drawer-inner">
                <div className="track-shots">
                  {p.gallery.slice(1, 4).map((g) => (
                    <figure key={g.id}>
                      <img
                        src={photo(g.id, 480)}
                        alt={g.alt}
                        loading="lazy"
                        decoding="async"
                        draggable="false"
                      />
                    </figure>
                  ))}
                </div>
                <div className="track-info">
                  <p className="track-brief">{p.brief}</p>
                  <button
                    type="button"
                    className="track-open mono"
                    data-testid={`track-open-${i}`}
                    onClick={() => onOpen(i)}
                  >
                    OPEN CASE <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
