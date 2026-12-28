import { useMemo, useState } from 'react';
import { DEFLECTION_RATIO, GRADES, TRIBUTARY_M, designBeam } from '../lib/beam.js';

const PRESETS = [
  { key: 'daylight', label: 'Daylight' },
  { key: 'overcast', label: 'Overcast' },
  { key: 'bluehour', label: 'Blue Hour' },
  { key: 'amber', label: 'Site Amber' }
];

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function NumberField({ id, label, unit, value, min, max, step, onChange, dataId }) {
  const handleNum = (e) => {
    const raw = e.target.value;
    if (raw === '') return;
    const n = Number(raw);
    if (!Number.isFinite(n)) return;
    onChange(clamp(n, min, max));
  };
  return (
    <div className="lab-field">
      <div className="lab-field-top">
        <label htmlFor={id} className="lab-label mono">
          {label} <span className="lab-unit">({unit})</span>
        </label>
        <input
          type="number"
          className="lab-num mono"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleNum}
          aria-label={`${label} in ${unit} (exact value)`}
          {...{ [`${dataId}-num`]: '' }}
        />
      </div>
      <input
        id={id}
        type="range"
        className="lab-range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        {...{ [dataId]: '' }}
      />
      <div className="lab-scale mono" aria-hidden="true">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

export default function LoadLab() {
  const [span, setSpan] = useState(5.5);
  const [floorLoad, setFloorLoad] = useState(4);
  const [storeys, setStoreys] = useState(8);
  const [grade, setGrade] = useState('S355');
  const [preset, setPreset] = useState('daylight');

  const res = useMemo(
    () => designBeam({ span, floorLoad, storeys, gradeKey: grade }),
    [span, floorLoad, storeys, grade]
  );

  const presetLabel = PRESETS.find((p) => p.key === preset)?.label || 'Daylight';

  const deflPx = clamp((res.active.deflection / res.deltaLimit) * 12, 3, 26);
  const x0 = 86;
  const x1 = 554;
  const y = 172;
  const mid = (x0 + x1) / 2;
  const arrows = Array.from({ length: 13 }, (_, i) => x0 + (i * (x1 - x0)) / 12);

  // I-section silhouette scaled to the recommended HEB depth
  const hp = 34 + (res.active.h / 600) * 104;
  const bp = 26 + (res.active.b / 300) * 24;
  const tf = Math.max(4, hp * 0.085);
  const tw = Math.max(3, bp * 0.12);
  const sectTop = 150 - hp;

  const utilPct = Math.round(res.active.util * 100);

  return (
    <section id="lab" className="section lab-section">
      <div className="wrap">
        <header className="section-head lab-head">
          <div>
            <p className="eyebrow mono">05 / BEAM &amp; CRANE LOAD LAB</p>
            <h2 className="section-title">
              Size the beam. <span className="hl">Feel the lift.</span>
            </h2>
          </div>
          <p className="section-lead">
            Move the four inputs and the typical floor beam is re-sized live against bending and
            the L/{DEFLECTION_RATIO} deflection limit, with the crane pick worked out from the same
            section. Indicative concept sizing only — every bid gets a chartered engineer&apos;s
            check.
          </p>
        </header>

        <div className="lab" data-preset={preset} data-lab>
          <div className="lab-controls panel">
            <p className="panel-label mono">INPUTS — TYPICAL FLOOR BEAM · TRIBUTARY {TRIBUTARY_M.toFixed(1)} m</p>

            <NumberField
              id="lab-span"
              label="SPAN"
              unit="m"
              value={span}
              min={4}
              max={24}
              step={0.5}
              onChange={setSpan}
              dataId="data-lab-span"
            />
            <NumberField
              id="lab-load"
              label="FLOOR LOAD"
              unit="kN/m²"
              value={floorLoad}
              min={2}
              max={12}
              step={0.5}
              onChange={setFloorLoad}
              dataId="data-lab-load"
            />
            <NumberField
              id="lab-storeys"
              label="STOREY COUNT"
              unit="storeys"
              value={storeys}
              min={1}
              max={20}
              step={1}
              onChange={setStoreys}
              dataId="data-lab-storeys"
            />

            <div className="lab-field">
              <label htmlFor="lab-grade" className="lab-label mono">
                STEEL GRADE
              </label>
              <select
                id="lab-grade"
                className="lab-select mono"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                data-lab-grade
              >
                {Object.keys(GRADES).map((g) => (
                  <option key={g} value={g}>
                    {g} · fy {GRADES[g].fy} N/mm²
                  </option>
                ))}
              </select>
            </div>

            <div className="lab-field">
              <span className="lab-label mono" id="lab-preset-label">
                LIGHTING PRESET
              </span>
              <div className="lab-presets" role="group" aria-labelledby="lab-preset-label">
                {PRESETS.map((p) => (
                  <button
                    key={p.key}
                    type="button"
                    className={`preset-btn mono ${preset === p.key ? 'is-active' : ''}`}
                    aria-pressed={preset === p.key}
                    onClick={() => setPreset(p.key)}
                    data-preset-btn={p.key}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lab-visual panel">
            <div className="lab-visual-top mono">
              <span>LOAD DIAGRAM — SIMPLY SUPPORTED</span>
              <span data-preset-label>{presetLabel.toUpperCase()}</span>
            </div>
            <svg
              className="beam-svg"
              viewBox="0 0 640 300"
              role="img"
              aria-label={`Simply supported beam, span ${span} metres, line load ${res.q.toFixed(
                1
              )} kilonewtons per metre, mid-span deflection ${res.active.deflection.toFixed(
                1
              )} millimetres`}
            >
              {/* distributed load */}
              <g className="svg-load">
                <line x1={x0} y1="88" x2={x1} y2="88" />
                {arrows.map((x, i) => (
                  <g key={i}>
                    <line x1={x} y1="88" x2={x} y2="158" />
                    <path d={`M ${x - 5} 152 L ${x} 162 L ${x + 5} 152`} fill="none" />
                  </g>
                ))}
                <text x={x0} y="76" className="svg-text">
                  q = {res.q.toFixed(1)} kN/m · <tspan className="svg-text-soft">floor load {floorLoad.toFixed(1)} kN/m² × {TRIBUTARY_M.toFixed(1)} m</tspan>
                </text>
              </g>

              {/* beam + deflection curve */}
              <line x1={x0} y1={y} x2={x1} y2={y} className="svg-beam-datum" />
              <path
                d={`M ${x0} ${y} Q ${mid} ${y + deflPx * 2} ${x1} ${y}`}
                className={`svg-beam ${res.pass ? '' : 'is-fail'}`}
                fill="none"
                data-beam-curve
              />

              {/* supports */}
              <g className="svg-support">
                <path d={`M ${x0} ${y + 4} L ${x0 - 13} ${y + 34} L ${x0 + 13} ${y + 34} Z`} />
                <line x1={x0 - 24} y1={y + 34} x2={x0 + 24} y2={y + 34} />
                <path d={`M ${x1} ${y + 4} L ${x1 - 13} ${y + 34} L ${x1 + 13} ${y + 34} Z`} />
                <line x1={x1 - 24} y1={y + 34} x2={x1 + 24} y2={y + 34} />
                <circle cx={x0} cy={y + 6} r="4" />
                <circle cx={x1} cy={y + 6} r="4" />
              </g>

              {/* span dimension */}
              <g className="svg-dim">
                <line x1={x0} y1="246" x2={x1} y2="246" />
                <line x1={x0} y1="236" x2={x0} y2="256" />
                <line x1={x1} y1="236" x2={x1} y2="256" />
                <text x={mid} y="238" textAnchor="middle" className="svg-text">
                  L = {span.toFixed(1)} m
                </text>
              </g>

              {/* mid-span deflection callout */}
              <g className="svg-callout">
                <line x1={mid} y1={y + deflPx} x2={mid} y2="112" strokeDasharray="4 4" />
                <text x={mid + 10} y="118" className="svg-text">
                  δ = {res.active.deflection.toFixed(1)} mm <tspan className="svg-text-soft">(limit {res.deltaLimit.toFixed(0)} mm)</tspan>
                </text>
              </g>
            </svg>

            <div className="lab-verdict">
              <span className={`verdict-badge ${res.pass ? 'is-pass' : 'is-fail'}`} data-result-status>
                {res.pass ? 'PASS' : 'REDESIGN'}
              </span>
              <span className="verdict-heb mono" data-result-heb>
                {res.pass ? res.active.name : '> HEB 600'}
              </span>
              <span className="verdict-note mono">
                {res.pass
                  ? `${res.grade.label} · ${utilPct}% utilised · L/${DEFLECTION_RATIO} serviceability`
                  : 'Largest HEB fails — shorten the span, drop a grade load or add a column'}
              </span>
            </div>
          </div>

          <div className="lab-results">
            <div className="lab-result panel">
              <span className="res-k mono">BENDING MOMENT</span>
              <span className="res-v" data-result-moment>
                {Math.round(res.moment)} <small>kN·m</small>
              </span>
              <span className="res-sub mono">qL²/8 at {res.q.toFixed(1)} kN/m</span>
            </div>
            <div className="lab-result panel">
              <span className="res-k mono">DEFLECTION</span>
              <span className="res-v" data-result-deflection>
                {res.active.deflection.toFixed(1)} <small>mm</small>
              </span>
              <span className="res-sub mono">limit {res.deltaLimit.toFixed(0)} mm · 5qL⁴/384EI</span>
            </div>
            <div className="lab-result panel">
              <span className="res-k mono">UTILISATION</span>
              <span className="res-v" data-result-util>
                {utilPct}
                <small>%</small>
              </span>
              <span className="util-bar" aria-hidden="true">
                <span
                  className={`util-fill ${res.pass ? '' : 'is-fail'}`}
                  style={{ width: `${clamp(utilPct, 0, 100)}%` }}
                />
              </span>
              <span className="res-sub mono" data-result-bend>
                bending {Math.round(res.active.bendingUtil * 100)}% · deflection{' '}
                {Math.round(res.active.deflectionUtil * 100)}%
              </span>
            </div>
            <div className="lab-result panel lab-result-section">
              <span className="res-k mono">RECOMMENDED SECTION</span>
              <div className="section-row">
                <svg viewBox="0 0 90 170" className="section-svg" aria-hidden="true">
                  <rect x={45 - bp / 2} y={sectTop} width={bp} height={tf} />
                  <rect x={45 - tw / 2} y={sectTop + tf} width={tw} height={Math.max(4, hp - tf * 2)} />
                  <rect x={45 - bp / 2} y={150 - tf} width={bp} height={tf} />
                </svg>
                <div>
                  <span className="section-name mono">{res.pass ? res.active.name : '—'}</span>
                  <span className="res-sub mono block">h {res.active.h} · b {res.active.b} mm</span>
                </div>
              </div>
            </div>
            <div className="lab-result panel">
              <span className="res-k mono">CRANE PICK WEIGHT</span>
              <span className="res-v" data-result-pick>
                {res.pickWeight.toFixed(2)} <small>t</small>
              </span>
              <span className="res-sub mono">
                paired beams + rigging · {res.active.mass} kg/m
              </span>
            </div>
            <div className="lab-result panel">
              <span className="res-k mono">LIFT HEIGHT · SWL</span>
              <span className="res-v" data-result-height>
                {res.liftHeight.toFixed(1)} <small>m</small>
              </span>
              <span className="res-sub mono">
                crane SWL <span data-result-swt>{res.swl.toFixed(1)} t</span> · {storeys} storeys × 3.6 m
              </span>
            </div>
            <div className="lab-result panel">
              <span className="res-k mono">TOTAL STEEL TO LIFT</span>
              <span className="res-v" data-result-tonnage>
                {Math.round(res.totalTonnage)} <small>t</small>
              </span>
              <span className="res-sub mono">
                {res.totalLifts} lifts · {res.pickWeight.toFixed(2)} t × {storeys} floors × 24 bays
              </span>
            </div>
            <div className="lab-result panel">
              <span className="res-k mono">PICK CHECK</span>
              <span className={`res-v pick-check ${res.pickWeight <= res.swl ? 'is-pass' : 'is-fail'}`}>
                {res.pickWeight <= res.swl ? 'WITHIN CHART' : 'OVER SWL'}
              </span>
              <span className="res-sub mono">
                {res.pickWeight.toFixed(2)} t pick vs {res.swl.toFixed(1)} t SWL @ {res.liftHeight.toFixed(1)} m
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
