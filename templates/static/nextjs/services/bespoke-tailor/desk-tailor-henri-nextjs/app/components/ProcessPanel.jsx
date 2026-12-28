'use client';
import { X } from 'lucide-react';
import { PROCESS, SWATCHES } from '../data/content.js';

// Construction, fittings & process — anchored over the manila pattern card.
export default function ProcessPanel({ panelRef, onClose }) {
  return (
    <section className="overlay-panel" data-overlay="process" aria-label="Construction, fittings and process" ref={panelRef}>
      <div className="sheet-card">
        <div className="ov-scroll">
          <button type="button" className="ov-close" aria-label="Close process sheet" data-overlay-close onClick={onClose}>
            <X size={18} strokeWidth={2} aria-hidden="true" />
          </button>
          <header className="ov-head">
            <p className="ov-kicker">{PROCESS.kicker}</p>
            <h2 className="ov-title">{PROCESS.title}</h2>
            <p className="ov-lede">{PROCESS.lede}</p>
          </header>

          <div className="proc-grid">
            <ol className="proc-list" data-proc-list>
              {PROCESS.steps.map((st, i) => (
                <li className="proc-step" key={st.t} data-step={i + 1}>
                  <span className="proc-n" aria-hidden="true">{i + 1}</span>
                  <div className="proc-main">
                    <div className="proc-top">
                      <h3>{st.t}</h3>
                      <span className="proc-time">{st.time}</span>
                    </div>
                    <p>{st.d}</p>
                  </div>
                </li>
              ))}
            </ol>

            <aside className="proc-side">
              <section className="proc-box" aria-label="The three fittings">
                <h3 className="side-h">The three fittings</h3>
                <ul className="fit-list">
                  {PROCESS.fittings.map((f) => (
                    <li key={f.t}>
                      <div className="fit-top">
                        <strong>{f.t}</strong>
                        <span>{f.when}</span>
                      </div>
                      <p>{f.d}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="proc-box" aria-label="House rules">
                <h3 className="side-h">House rules</h3>
                <ul className="rule-list">
                  {PROCESS.rules.map((r) => (
                    <li key={r.slice(0, 20)}>{r}</li>
                  ))}
                </ul>
              </section>

              <section className="proc-box" aria-label="Cloths and mills">
                <h3 className="side-h">Cloths &amp; mills</h3>
                <ul className="mill-list">
                  {SWATCHES.map((s) => (
                    <li key={s.id}>
                      <span className="mill-name">{s.cloth}</span>
                      <span className="mill-where">{s.mill}, {s.millPlace}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <p className="proc-note">{PROCESS.note}</p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
