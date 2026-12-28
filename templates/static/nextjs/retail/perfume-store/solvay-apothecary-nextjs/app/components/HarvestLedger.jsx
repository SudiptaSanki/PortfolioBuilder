'use client';

import { useState } from 'react';
import { HARVESTS } from '../lib/data.js';
import { useAudio } from './AudioProvider.jsx';

/* Apothecary Harvest Ledger — accessible single-open accordion.
   Row 1 open by default; aria-expanded / aria-controls / hidden panels. */

export default function HarvestLedger() {
  const [open, setOpen] = useState(0);
  const { play } = useAudio();

  return (
    <div className="ledger">
      <div className="ledger__head" aria-hidden="true">
        <span>N°</span>
        <span>Material</span>
        <span>Origin</span>
        <span>Window</span>
        <span>Yield</span>
        <span>Status</span>
        <span />
      </div>
      <ul className="ledger__list">
        {HARVESTS.map((row, i) => {
          const isOpen = open === i;
          const panelId = `harvest-panel-${i}`;
          return (
            <li key={row.material} className={`ledger__row${isOpen ? ' is-open' : ''}`}>
              <button
                type="button"
                className="ledger__btn"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => { setOpen(isOpen ? -1 : i); play('tick'); }}
              >
                <span className="ledger__n mono">{row.n}</span>
                <span className="ledger__material">
                  <b>{row.material}</b>
                  <em>{row.botanical}</em>
                </span>
                <span className="ledger__origin">{row.origin}</span>
                <span className="ledger__window mono">{row.harvest}</span>
                <span className="ledger__yield mono">{row.yield}</span>
                <span className={`ledger__chip ledger__chip--${row.chipTone}`}>{row.chip}</span>
                <span className="ledger__chev" aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
              <div id={panelId} className="ledger__panel" hidden={!isOpen}>
                <p>{row.detail}</p>
                <div className="ledger__facts">
                  <span><b>Method</b>{row.method}</span>
                  <span><b>{row.factA.split(':')[0]}</b>{row.factA.split(':').slice(1).join(':').trim()}</span>
                  <span><b>{row.factB.split(':')[0]}</b>{row.factB.split(':').slice(1).join(':').trim()}</span>
                  <span><b>Olfactory note</b>{row.note}</span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="ledger__legend" aria-label="Harvest status key">
        <span><i className="dot dot--iris" />In cellar — macerating</span>
        <span><i className="dot dot--amber" />Aged — ready for the organ</span>
        <span><i className="dot dot--vellum" />Fresh or arriving this season</span>
      </div>
    </div>
  );
}
