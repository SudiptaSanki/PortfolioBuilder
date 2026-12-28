import { useState } from 'react';
import { SYSTEMS, pexels } from '../data/site.js';

export default function SystemsLedger() {
  const [open, setOpen] = useState(0);

  return (
    <section id="systems" className="section systems-section">
      <div className="wrap">
        <header className="section-head systems-head">
          <div>
            <p className="eyebrow mono">03 / SYSTEMS LEDGER</p>
            <h2 className="section-title">
              Seven systems <span className="hl">carry the tower.</span>
            </h2>
          </div>
          <p className="section-lead">
            The build sequence from the time-lapse, opened up. Each ledger row pairs one system
            with its site photograph, design values and the projects where it was used. Tap a row
            to open the detail sheet.
          </p>
        </header>

        <div className="ledger" data-ledger>
          {SYSTEMS.map((row, i) => {
            const isOpen = open === i;
            const panelId = `ledger-panel-${row.id}`;
            return (
              <div
                className={`ledger-row ${isOpen ? 'is-open' : ''}`}
                key={row.id}
                data-ledger-row={i}
              >
                <h3 className="ledger-heading">
                  <button
                    type="button"
                    className="ledger-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    data-ledger-trigger={i}
                  >
                    <span className="ledger-index mono">{row.index}</span>
                    <span className="ledger-family mono">{row.family}</span>
                    <span className="ledger-title">{row.title}</span>
                    <span className="ledger-spec mono">{row.spec}</span>
                    <span className="ledger-plus" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div className="ledger-panel" id={panelId} role="region" aria-label={row.title}>
                    <figure className="ledger-figure">
                      <img
                        src={pexels(row.photo.id, 900)}
                        alt={row.photo.alt}
                        loading="lazy"
                        draggable="false"
                        width="900"
                        height="600"
                      />
                      <figcaption className="mono">{row.photo.credit}</figcaption>
                    </figure>
                    <div className="ledger-detail">
                      <p className="ledger-body">{row.body}</p>
                      <dl className="ledger-specs mono">
                        {row.specs.map((s) => (
                          <div key={s.k}>
                            <dt>{s.k}</dt>
                            <dd>{s.v}</dd>
                          </div>
                        ))}
                      </dl>
                      <p className="ledger-used mono">USED ON — {row.used}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
