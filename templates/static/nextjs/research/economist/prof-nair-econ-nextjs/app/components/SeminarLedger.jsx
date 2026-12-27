'use client';

import { useState } from 'react';
import { SEMINARS } from '../lib/data.js';
import { useAudio } from './AudioProvider.jsx';

export default function SeminarLedger() {
  const [openIdx, setOpenIdx] = useState(0);
  const { play } = useAudio();

  return (
    <div className="ledger" aria-label="Seminar ledger — Autumn 2026 and Winter 2027">
      <div className="ledger__head" aria-hidden="true">
        <span>Date</span>
        <span>Time</span>
        <span>Speaker &amp; paper</span>
        <span>Venue</span>
        <span>Status</span>
      </div>
      {SEMINARS.map((s, i) => {
        const open = openIdx === i;
        const bodyId = `seminar-body-${i}`;
        return (
          <div className={`ledger-row${open ? ' is-open' : ''}`} key={s.iso}>
            <button
              type="button"
              className="ledger-btn"
              aria-expanded={open}
              aria-controls={bodyId}
              onClick={() => { setOpenIdx(open ? -1 : i); play('click'); }}
            >
              <span className="ledger__date">{s.date}</span>
              <span className="ledger__time">{s.time}</span>
              <span className="ledger__paper">
                <strong>{s.title}</strong>
                <em>{s.speaker} · {s.affil}</em>
              </span>
              <span className="ledger__venue">{s.venue}</span>
              <span className={`ledger__status ledger__status--${s.status.toLowerCase()}`}>{s.status}</span>
              <span className="ledger__plus" aria-hidden="true">{open ? '−' : '+'}</span>
            </button>
            <div className="ledger-body" id={bodyId} hidden={!open}>
              <div className="ledger-body__inner">
                <p className="ledger-body__abstract">{s.abstract}</p>
                <div className="ledger-body__readings">
                  <span className="kicker">Reading before you come</span>
                  <ul>
                    {s.readings.map((r) => <li key={r}>{r}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
