'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { NOTES } from '../lib/content.js';

function NoteFigure({ fig }) {
  if (fig.kind === 'bayer') {
    return (
      <figure className="note-figure" aria-hidden="true">
        <div className="fig-bayer">
          {fig.rows.flat().map((v, i) => (
            <span
              key={i}
              style={{
                background: `rgba(60, 255, 143, ${(0.05 + (v / 15) * 0.38).toFixed(3)})`,
                color: v > 10 ? '#0B1A11' : '#ECEFF3',
              }}
            >
              {String(v).padStart(2, '0')}
            </span>
          ))}
        </div>
        <figcaption>{fig.caption}</figcaption>
      </figure>
    );
  }
  if (fig.kind === 'ramp') {
    const cells = fig.ramp.split('');
    return (
      <figure className="note-figure" aria-hidden="true">
        <div className="fig-ramp">
          {cells.map((ch, i) => (
            <span
              key={i}
              style={{
                background: `rgba(236, 239, 243, ${(0.03 + (i / (cells.length - 1)) * 0.22).toFixed(3)})`,
                color: i === cells.length - 1 ? '#3CFF8F' : '#ECEFF3',
              }}
            >
              {ch === ' ' ? '\u00a0' : ch}
            </span>
          ))}
        </div>
        <figcaption>{fig.caption}</figcaption>
      </figure>
    );
  }
  return (
    <figure className="note-figure" aria-hidden="true">
      <div className="fig-grid">
        {Array.from({ length: fig.cols }).map((_, i) => (
          <span key={i} />
        ))}
      </div>
      <figcaption>{fig.caption}</figcaption>
    </figure>
  );
}

export default function FieldNotes() {
  const [openId, setOpenId] = useState(NOTES[0].id);

  return (
    <section className="section" id="notes" aria-labelledby="notes-title">
      <div className="wrap">
        <header className="sec-head">
          <div className="sec-heading">
            <h2 id="notes-title" className="sec-title">
              Field Notes
            </h2>
            <p className="sec-lede">Three short working notes on how the gate is built and why it looks the way it does.</p>
          </div>
        </header>

        <div className="notes-list">
          {NOTES.map((n) => {
            const open = openId === n.id;
            return (
              <article className={`note${open ? ' is-open' : ''}`} key={n.id} data-testid={`note-${n.id}`}>
                <h3 className="note-h">
                  <button
                    type="button"
                    className="note-btn"
                    id={`note-btn-${n.id}`}
                    aria-expanded={open}
                    aria-controls={`note-panel-${n.id}`}
                    data-testid={`note-btn-${n.id}`}
                    onClick={() => setOpenId(open ? null : n.id)}
                  >
                    <span className="note-name">{n.title}</span>
                    <span className="note-read">{n.read}</span>
                    <span className="note-icon" aria-hidden="true">
                      <Plus size={18} strokeWidth={2.2} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`note-panel-${n.id}`}
                  className="note-panel"
                  role="region"
                  aria-labelledby={`note-btn-${n.id}`}
                  data-testid={`note-panel-${n.id}`}
                >
                  <div className="note-panel-in">
                    <div className="note-content">
                      <p className="note-lede">{n.lede}</p>
                      {n.body.map((p, i) => (
                        <p className="note-p" key={i}>
                          {p}
                        </p>
                      ))}
                      <NoteFigure fig={n.figure} />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
