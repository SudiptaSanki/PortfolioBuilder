'use client';
import { X } from 'lucide-react';
import { ATELIER, PERSON } from '../data/content.js';

// Atelier history & press — anchored over the brass spool tray and silk lining.
export default function AtelierPanel({ panelRef, onClose }) {
  return (
    <section className="overlay-panel" data-overlay="atelier" aria-label="Atelier history and press" ref={panelRef}>
      <div className="sheet-card">
        <div className="ov-scroll">
          <button type="button" className="ov-close" aria-label="Close atelier sheet" data-overlay-close onClick={onClose}>
            <X size={18} strokeWidth={2} aria-hidden="true" />
          </button>
          <header className="ov-head">
            <p className="ov-kicker">{ATELIER.kicker}</p>
            <h2 className="ov-title">{ATELIER.title}</h2>
            <p className="ov-lede">{ATELIER.lede}</p>
          </header>

          <div className="atl-grid">
            <div className="atl-story">
              {ATELIER.story.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <p className="atl-sign">{ATELIER.sign}</p>
            </div>

            <aside className="atl-side">
              <section className="proc-box" aria-label="Timeline">
                <h3 className="side-h">The house, year by year</h3>
                <ol className="tl-list">
                  {ATELIER.timeline.map((t) => (
                    <li key={t.y}>
                      <span className="tl-y">{t.y}</span>
                      <div>
                        <strong>{t.t}</strong>
                        <p>{t.d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="proc-box" aria-label="In the press">
                <h3 className="side-h">In the press</h3>
                {ATELIER.press.map((p) => (
                  <blockquote className="press-q" key={p.source}>
                    <p>“{p.quote}”</p>
                    <cite>
                      {p.source} <span>· {p.year}</span>
                    </cite>
                  </blockquote>
                ))}
              </section>

              <section className="proc-box" aria-label="Visit the atelier">
                <h3 className="side-h">Visiting</h3>
                <p className="visit-line">{ATELIER.visit.address}</p>
                <p className="visit-line">{ATELIER.visit.hours}</p>
                <p className="visit-note">{ATELIER.visit.note}</p>
                <p className="res-mail">{PERSON.email}</p>
              </section>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
