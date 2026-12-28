import { useState } from 'react';
import { LEDGER } from '../data/content.js';
import { PlusIcon } from './Icons.jsx';

/* 7-row Service & Sourcing Ledger accordion — single-open, first row open. */
export default function Ledger() {
  const [open, setOpen] = useState(0);

  return (
    <div className="ledger" data-testid="ledger">
      <div className="ledger__head" aria-hidden="true">
        <span>No.</span>
        <span>Entry</span>
        <span>Ledger note</span>
        <span>Ref.</span>
      </div>
      {LEDGER.map((row, i) => {
        const isOpen = open === i;
        return (
          <div className={`ledger-row${isOpen ? ' is-open' : ''}`} key={row.no} data-testid={`ledger-row-${i}`}>
            <h3 className="ledger-row__h">
              <button
                type="button"
                className="ledger-row__btn"
                id={`ledger-btn-${i}`}
                aria-expanded={isOpen}
                aria-controls={`ledger-panel-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                data-testid={`ledger-toggle-${i}`}
              >
                <span className="ledger-row__no">{row.no}</span>
                <span className="ledger-row__title">{row.title}</span>
                <span className="ledger-row__meta">{row.meta}</span>
                <span className="ledger-row__icon" aria-hidden="true"><PlusIcon size={16} /></span>
              </button>
            </h3>
            <div
              className="ledger-row__panel"
              id={`ledger-panel-${i}`}
              role="region"
              aria-labelledby={`ledger-btn-${i}`}
              hidden={!isOpen}
              data-testid={`ledger-panel-${i}`}
            >
              <div className="ledger-row__in">
                <div className="ledger-row__copy">
                  <p className="ledger-row__summary">{row.summary}</p>
                  <p className="ledger-row__body">{row.body}</p>
                </div>
                <dl className="ledger-row__stats">
                  {row.stats.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
