'use client';

import { useEffect, useRef, useState } from 'react';
import { TOKEN_PACKS } from '../lib/data';

export default function TokenLatencySwitch() {
  const [selected, setSelected] = useState('emerald');
  const [applied, setApplied] = useState('emerald');
  const [batched, setBatched] = useState(false);
  const [pending, setPending] = useState(false);
  const [lastMs, setLastMs] = useState(null);

  const timerRef = useRef(null);
  const batchedRef = useRef(batched);
  batchedRef.current = batched;

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const applyPack = (nextId) => {
    const delay = batchedRef.current ? 240 : 16;
    const started = performance.now();
    setSelected(nextId);
    setPending(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setApplied(nextId);
      setPending(false);
      setLastMs(Math.max(1, Math.round(performance.now() - started)));
    }, delay);
  };

  const selectedPack = TOKEN_PACKS.find((item) => item.id === selected) ?? TOKEN_PACKS[0];
  const appliedPack = TOKEN_PACKS.find((item) => item.id === applied) ?? TOKEN_PACKS[0];

  return (
    <div
      className="tok-demo"
      style={{ '--tok-accent': appliedPack.color }}
      data-pending={pending}
      data-pack={applied}
    >
      <div className="tok-preview" aria-hidden="true">
        <div className="tok-line">
          <span className="tok-mark" />
          <span className="tok-copy">
            <strong>Payout to Northbridge</strong>
            <span>$4,820.00, fee $2.40</span>
          </span>
          <span className="tok-badge">Ready</span>
        </div>
        <div className="tok-track">
          <span />
        </div>
      </div>

      <div className="tok-controls">
        <div className="tok-group" role="group" aria-label="Token pack">
          {TOKEN_PACKS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="tok-swatch"
              aria-pressed={selected === item.id}
              onClick={() => applyPack(item.id)}
            >
              <span className="tok-chip" style={{ background: item.color }} aria-hidden="true" />
              <span>{item.name}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={batched}
          className="tok-switch"
          onClick={() => setBatched((value) => !value)}
        >
          <span className="tok-switch-track" aria-hidden="true">
            <span className="tok-switch-thumb" />
          </span>
          <span className="tok-switch-label">Batch token updates</span>
          <span className="tok-switch-hint mono">{batched ? '240 ms' : 'Next frame'}</span>
        </button>
      </div>

      <p className="tok-readout mono" role="status" aria-live="polite">
        {pending
          ? `Applying ${selectedPack.name.toLowerCase()} tokens...`
          : lastMs
            ? `Token pack applied in ${lastMs} ms`
            : 'Token pack ready. Pick another to time the update.'}
      </p>
    </div>
  );
}
