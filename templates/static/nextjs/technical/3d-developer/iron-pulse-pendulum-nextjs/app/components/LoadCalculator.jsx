'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

const FOCUS = {
  strength: { label: 'Strength', mult: 1.25, sets: 5, reps: 5, block: 'STRENGTH' },
  power: { label: 'Power', mult: 0.85, sets: 5, reps: 3, block: 'POWER' },
  endurance: { label: 'Endurance', mult: 0.6, sets: 3, reps: 15, block: 'ENDURANCE' },
};
const WEEKS = [0.85, 0.91, 0.97, 1, 1.04, 1.08];
const LB = 2.20462;

const fmtInt = (n) => Math.round(n).toLocaleString('en-US');
const fmtLoad = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(1));
const fmtShort = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(Math.round(n)));

function smoothPath(points) {
  if (!points.length) return '';
  let d = `M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

export default function LoadCalculator() {
  const [unit, setUnit] = useState('kg');
  const [bw, setBw] = useState(78);
  const [sessions, setSessions] = useState(4);
  const [focus, setFocus] = useState('strength');
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const switchUnit = (next) => {
    if (next === unit) return;
    const kg = unit === 'kg' ? bw : bw / LB;
    setUnit(next);
    setBw(next === 'kg' ? Math.round(kg) : Math.round(kg * LB));
  };

  const calc = useMemo(() => {
    const conf = FOCUS[focus];
    const bwKg = unit === 'kg' ? bw : bw / LB;
    const rawKg = bwKg * conf.mult * (1 + (sessions - 3) * 0.015);
    const loadKg = Math.max(2.5, Math.round(rawKg / 2.5) * 2.5);
    const load = unit === 'kg' ? loadKg : Math.round((loadKg * LB) / 5) * 5;
    const weeklyBase = load * conf.sets * conf.reps * sessions;
    const volumes = WEEKS.map((m) => Math.round(weeklyBase * m));
    return { conf, load, volumes, peak: volumes[volumes.length - 1] };
  }, [unit, bw, sessions, focus]);

  const { conf, load, volumes, peak } = calc;

  const brief = [
    `IRON & PULSE · 4-WEEK ${conf.block} BLOCK`,
    `${sessions} sessions/week · ${conf.sets}×${conf.reps} · ${fmtLoad(load)} ${unit}`,
    `Weekly volume ${fmtInt(volumes[0])} → ${fmtInt(peak)} ${unit} (W1–W6)`,
  ].join('\n');

  const copy = async () => {
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(brief);
        ok = true;
      }
    } catch (e) {
      ok = false;
    }
    if (!ok) {
      const ta = document.createElement('textarea');
      ta.value = brief;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch (e) {
        /* ignore */
      }
      ta.remove();
    }
    setCopied(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  /* SVG chart geometry */
  const W = 560;
  const H = 220;
  const PL = 20;
  const PR = 20;
  const PT = 26;
  const PB = 34;
  const lo = Math.min(...volumes) * 0.86;
  const hi = Math.max(...volumes) * 1.06 + 1;
  const baseY = H - PB;
  const points = volumes.map((v, i) => [
    PL + (i * (W - PL - PR)) / (volumes.length - 1),
    PT + (1 - (v - lo) / (hi - lo)) * (H - PT - PB),
  ]);
  const line = smoothPath(points);
  const area = `${line} L ${points[points.length - 1][0].toFixed(1)} ${baseY} L ${points[0][0].toFixed(1)} ${baseY} Z`;
  const peakPt = points[points.length - 1];
  const firstPt = points[0];

  const bwMin = unit === 'kg' ? 45 : 100;
  const bwMax = unit === 'kg' ? 140 : 310;

  return (
    <section className="lab" aria-label="Strength and conditioning load calculator">
      <div className="lab__controls">
        <div className="lab__rowhead">
          <p className="kicker">YOUR NUMBERS</p>
          <div className="seg seg--sm" role="group" aria-label="Units">
            {['kg', 'lb'].map((u) => (
              <button
                key={u}
                type="button"
                className={`seg__btn${unit === u ? ' is-on' : ''}`}
                aria-pressed={unit === u}
                onClick={() => switchUnit(u)}
                data-testid={`unit-${u}`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <div className="field__top">
            <label htmlFor="bw-range">Bodyweight</label>
            <output htmlFor="bw-range" className="field__val" data-testid="bw-val">
              {bw} {unit}
            </output>
          </div>
          <input
            id="bw-range"
            type="range"
            min={bwMin}
            max={bwMax}
            step="1"
            value={bw}
            style={{ '--fill': `${((bw - bwMin) / (bwMax - bwMin)) * 100}%` }}
            onChange={(e) => setBw(parseInt(e.target.value, 10))}
            data-testid="bw-range"
          />
        </div>

        <div className="field">
          <div className="field__top">
            <label htmlFor="sessions-range">Sessions / week</label>
            <output htmlFor="sessions-range" className="field__val" data-testid="sessions-val">
              {sessions}
            </output>
          </div>
          <input
            id="sessions-range"
            type="range"
            min="2"
            max="6"
            step="1"
            value={sessions}
            style={{ '--fill': `${((sessions - 2) / 4) * 100}%` }}
            onChange={(e) => setSessions(parseInt(e.target.value, 10))}
            data-testid="sessions-range"
          />
        </div>

        <div className="field">
          <span className="field__label" id="focus-label">Focus</span>
          <div className="seg seg--full" role="group" aria-labelledby="focus-label">
            {Object.entries(FOCUS).map(([key, f]) => (
              <button
                key={key}
                type="button"
                className={`seg__btn${focus === key ? ' is-on' : ''}`}
                aria-pressed={focus === key}
                onClick={() => setFocus(key)}
                data-testid={`focus-${key}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="lab__readout">
        <div className="lab__top">
          <div className="lab__toptext">
            <p className="kicker">YOUR WEEK</p>
            <div className="lab__nums">
              <div className="lab__big">
                <span className="lab__bigval" data-testid="lab-load">{fmtLoad(load)}</span>
                <span className="lab__unit">{unit}</span>
                <span className="lab__bigsub">{conf.sets} × {conf.reps}</span>
              </div>
              <div className="lab__side">
                <div>
                  <span>Week 1</span>
                  <b data-testid="lab-w1">{fmtInt(volumes[0])}</b>
                </div>
                <div>
                  <span>Peak W6</span>
                  <b data-testid="lab-peak">{fmtInt(peak)}</b>
                </div>
              </div>
            </div>
          </div>
          <img
            className="lab__cut"
            src="/ironpulse-dumbbell-cut.webp"
            alt=""
            width="1000"
            height="419"
            aria-hidden="true"
            draggable="false"
          />
        </div>

        <div className="lab__chart">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Six week volume curve, ${fmtInt(volumes[0])} to ${fmtInt(peak)} ${unit}`}
            data-testid="lab-chart"
          >
            <defs>
              <linearGradient id="ipVol" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--acc)" stopOpacity="0.34" />
                <stop offset="100%" stopColor="var(--acc)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0.25, 0.5, 0.75].map((f) => (
              <line
                key={f}
                x1={PL}
                x2={W - PR}
                y1={PT + f * (H - PT - PB)}
                y2={PT + f * (H - PT - PB)}
                className="lab__grid"
              />
            ))}
            <line x1={PL} x2={W - PR} y1={baseY} y2={baseY} className="lab__axis" />
            <path d={area} fill="url(#ipVol)" />
            <path d={line} className="lab__line" />
            {points.map((pt, i) => (
              <circle
                key={i}
                cx={pt[0]}
                cy={pt[1]}
                r={i === points.length - 1 ? 5.5 : 3.6}
                className={`lab__dot${i === points.length - 1 ? ' lab__dot--peak' : ''}`}
              />
            ))}
            <text x={firstPt[0]} y={firstPt[1] - 12} className="lab__val" textAnchor="start">
              {fmtShort(volumes[0])}
            </text>
            <text x={peakPt[0]} y={peakPt[1] - 13} className="lab__val lab__val--peak" textAnchor="end">
              {fmtShort(peak)}
            </text>
            {points.map((pt, i) => (
              <text key={`w${i}`} x={pt[0]} y={H - 10} className="lab__wk" textAnchor="middle">
                W{i + 1}
              </text>
            ))}
          </svg>
        </div>

        <div className="lab__briefrow">
          <pre className="lab__brief" data-testid="lab-brief">{brief}</pre>
          <button
            type="button"
            className={`btn btn--solid lab__copy${copied ? ' is-copied' : ''}`}
            onClick={copy}
            data-testid="copy-brief"
          >
            {copied ? 'Copied ✓' : 'Copy brief'}
          </button>
        </div>
        <span className="sr-only" role="status" aria-live="polite">
          {copied ? 'Training brief copied to clipboard.' : ''}
        </span>
      </div>
    </section>
  );
}
