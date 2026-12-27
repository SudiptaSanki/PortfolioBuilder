'use client';

import { useState } from 'react';
import { HOURS } from '../lib/data.js';
import { useAudio } from './AudioProvider.jsx';

/* Clinic hours & triage ledger — accessible single-open accordion.
   Row 1 open by default; aria-expanded / aria-controls / hidden panels. */

export default function HoursLedger() {
  const [open, setOpen] = useState(0);
  const { play } = useAudio();

  return (
    <div className="ledger">
      <div className="ledger__head" aria-hidden="true">
        <span>Day</span>
        <span>Clinic hours</span>
        <span>Triage cover</span>
        <span>Status</span>
        <span />
      </div>
      <ul className="ledger__list">
        {HOURS.map((row, i) => {
          const isOpen = open === i;
          const panelId = `hours-panel-${i}`;
          return (
            <li key={row.day} className={`ledger__row${isOpen ? ' is-open' : ''}`}>
              <button
                type="button"
                className="ledger__btn"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => { setOpen(isOpen ? -1 : i); play('tick'); }}
              >
                <span className="ledger__day">{row.day}</span>
                <span className="ledger__hours mono">{row.hours}</span>
                <span className="ledger__triage mono">{row.triage}</span>
                <span className={`ledger__chip ledger__chip--${row.chipTone}`}>{row.chip}</span>
                <span className="ledger__chev" aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
              <div id={panelId} className="ledger__panel" hidden={!isOpen}>
                <p>{row.detail}</p>
                <div className="ledger__facts">
                  <span><b>On call</b>{row.oncall}</span>
                  <span><b>Window</b>{row.window}</span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="ledger__legend" aria-label="Triage colour key">
        <span><i className="dot dot--red" />Emergency — call now</span>
        <span><i className="dot dot--orange" />Urgent — within 2 h</span>
        <span><i className="dot dot--yellow" />Same-day review</span>
        <span><i className="dot dot--green" />Routine slot</span>
      </div>
    </div>
  );
}
