import { useMemo, useState } from 'react';
import { LAB_DEFAULTS, LAB_PRESETS, EXPOSURE } from '../data/content.js';
import { computeLab, describeBalance } from '../lib/labModel.js';
import LabDiagram from './LabDiagram.jsx';
import { ResetIcon, SnowIcon, WindIcon, MountainIcon, CheckIcon } from './Icons.jsx';

const SLIDERS = [
  { key: 'elevation', label: 'Site elevation', fmt: (v) => `${Number(v).toLocaleString('en-US')} m`, min: 1600, max: 4480, step: 10, lo: '1,600 m', hi: '4,480 m' },
  { key: 'pitch', label: 'Roof pitch α', fmt: (v) => `${v}°`, min: 15, max: 60, step: 1, lo: '15°', hi: '60°' },
  { key: 'depth', label: 'Design snow depth', fmt: (v) => `${Number(v).toFixed(2)} m`, min: 0.5, max: 4.0, step: 0.05, lo: '0.5 m', hi: '4.0 m' },
  { key: 'temp', label: 'Mean winter temperature', fmt: (v) => `${v > 0 ? '+' : ''}${Number(v).toFixed(1)} °C`, min: -20, max: 4, step: 0.5, lo: '−20 °C', hi: '+4 °C' },
  { key: 'u', label: 'Envelope U-value', fmt: (v) => `${Number(v).toFixed(2)} W/m²K`, min: 0.1, max: 0.4, step: 0.01, lo: '0.10', hi: '0.40' }
];

function fmtSigned(n) {
  return `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n).toLocaleString('en-US')}`;
}

export default function LabView() {
  const [vals, setVals] = useState(LAB_DEFAULTS);
  const [preset, setPreset] = useState(null);
  const out = useMemo(() => computeLab(vals), [vals]);
  const bal = describeBalance(out.massBalance);
  const exp = EXPOSURE.find((e) => e.id === vals.exposure) || EXPOSURE[1];

  const set = (key, value) => {
    setVals((v) => ({ ...v, [key]: value }));
    setPreset(null);
  };
  const applyPreset = (p) => {
    setVals({ ...p.values });
    setPreset(p.id);
  };
  const reset = () => {
    setVals({ ...LAB_DEFAULTS });
    setPreset(null);
  };

  /* balance meter: −1400 … +400 mm w.e./yr */
  const bMin = -1400;
  const bMax = 400;
  const zeroPct = ((0 - bMin) / (bMax - bMin)) * 100;
  const valPct = ((Math.max(bMin, Math.min(bMax, out.massBalance)) - bMin) / (bMax - bMin)) * 100;
  const balLeft = Math.min(zeroPct, valPct);
  const balWidth = Math.max(0.8, Math.abs(valPct - zeroPct));

  const demandPct = Math.min(100, (out.demand / 120) * 100);

  const tiles = [
    { id: 'sk', k: 'Ground snow load sk', v: `${out.skGround.toFixed(2)} kN/m²`, s: `Altitude curve at ${vals.elevation.toLocaleString('en-US')} m` },
    { id: 'mu', k: 'Roof shape coefficient μ₁', v: out.mu.toFixed(2), s: `EN 1991-1-3 Table 5.2 · α ${vals.pitch}°` },
    { id: 'snowline', k: '0 °C snowline', v: `${out.snowline.toLocaleString('en-US')} m`, s: 'Elevation + T × 150 m/K' },
    { id: 'balance', k: 'Glacier mass balance', v: `${fmtSigned(out.massBalance)} mm w.e./yr`, s: bal.label },
    { id: 'demand', k: 'Thermal demand', v: `${out.demand.toFixed(1)} kWh/m²·yr`, s: `Grade ${out.grade} · U ${vals.u.toFixed(2)}` },
    { id: 'span', k: 'Glulam clear span', v: `${out.span.toFixed(1)} m`, s: 'Indicative, at roof load s' },
    { id: 'frost', k: 'Frost depth', v: `${out.frostDepth.toFixed(2)} m`, s: 'SIA 267 guide values' },
    { id: 'permafrost', k: 'Permafrost likelihood', v: out.permafrost, s: `Index ${out.permafrostScore.toFixed(2)} at ${vals.temp.toFixed(1)} °C` },
    { id: 'drift', k: 'Drift surcharge', v: `${out.drift.toFixed(2)} kN/m²`, s: vals.exposure === 'ridge' ? 'Lee drift of exposed ridge' : 'None at this exposure' },
    { id: 'roofdepth', k: 'Snow depth on roof', v: `${out.roofDepth.toFixed(2)} m`, s: 'Fresh snow at 320 kg/m³' }
  ];

  return (
    <div className="lab-view" data-testid="lab-view">
      <header className="page-head page-head--lab">
        <div className="wrap">
          <p className="kicker"><span>03</span> Instruments · Glacial Elevation &amp; Snow-Load Lab</p>
          <h1 className="page-title">Model the snow before<br />you sketch a wall.</h1>
          <p className="page-lede">
            Six inputs, one live section. Move the elevation, roof pitch, snow depth, exposure, winter
            temperature and envelope — roof snow load, snowline, glacier balance and thermal demand
            recalculate against the alpine standards as you go.
          </p>
        </div>
      </header>

      <section className="lab-body" aria-label="Snow-load lab">
        <div className="wrap lab">
          <form className="lab__panel" aria-label="Lab inputs" onSubmit={(e) => e.preventDefault()} data-testid="lab-controls">
            <div className="lab__panelhead">
              <p className="lab__paneltitle"><SnowIcon size={16} /> Site inputs</p>
              <button type="button" className="chip chip--ghost" onClick={reset} data-testid="lab-reset">
                <ResetIcon size={13} /> Reset
              </button>
            </div>

            <div className="lab__presets" role="group" aria-label="Season presets">
              {LAB_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`preset${preset === p.id ? ' is-active' : ''}`}
                  onClick={() => applyPreset(p)}
                  aria-pressed={preset === p.id}
                  data-testid={`lab-preset-${p.id}`}
                >
                  <b>{p.label}</b>
                  <span>{p.hint}</span>
                </button>
              ))}
            </div>

            <div className="lab__sliders">
              {SLIDERS.map((s) => (
                <div className="slider" key={s.key}>
                  <div className="slider__top">
                    <label htmlFor={`lab-${s.key}`}>{s.label}</label>
                    <output htmlFor={`lab-${s.key}`} data-testid={`lab-val-${s.key}`}>{s.fmt(vals[s.key])}</output>
                  </div>
                  <input
                    id={`lab-${s.key}`}
                    data-testid={`lab-${s.key}`}
                    type="range"
                    min={s.min}
                    max={s.max}
                    step={s.step}
                    value={vals[s.key]}
                    onChange={(e) => set(s.key, Number(e.target.value))}
                    aria-valuetext={s.fmt(vals[s.key])}
                  />
                  <div className="slider__scale"><span>{s.lo}</span><span>{s.hi}</span></div>
                </div>
              ))}
            </div>

            <fieldset className="lab__exp">
              <legend>Wind exposure <span>roof exposure coefficient Ce</span></legend>
              <div className="seg" role="group" aria-label="Wind exposure">
                {EXPOSURE.map((ex) => (
                  <button
                    key={ex.id}
                    type="button"
                    className={`seg__btn${vals.exposure === ex.id ? ' is-active' : ''}`}
                    aria-pressed={vals.exposure === ex.id}
                    onClick={() => set('exposure', ex.id)}
                    data-testid={`lab-exp-${ex.id}`}
                  >
                    {ex.label}
                    <small>Ce {ex.ce.toFixed(2)}</small>
                  </button>
                ))}
              </div>
              <p className="lab__exphint">{exp.note} · drift factor {exp.drift.toFixed(2)}</p>
            </fieldset>
          </form>

          <div className="lab__stage">
            <div className="lab__diagramcard">
              <div className="lab__diagramhead">
                <p className="lab__diagramtitle">LIVE SECTION — SITE {vals.elevation.toLocaleString('en-US')} M</p>
                <p className="lab__diagramtag">SIA 261 · EN 1991-1-3</p>
              </div>
              <LabDiagram elevation={vals.elevation} pitch={vals.pitch} exposure={vals.exposure} out={out} />
            </div>

            <div className="lab__hero" data-testid="lab-hero-out">
              <div className="lab__heroleft">
                <p className="lab__herok">Roof snow load <span>s = sk × Ce × μ₁</span></p>
                <p className="lab__heronum">
                  <b data-testid="lab-out-load">{out.roofSnow.toFixed(2)}</b> <span>kN/m²</span>
                </p>
                <p className="lab__heroformula">
                  sk {out.skGround.toFixed(2)} × Ce {out.ce.toFixed(2)} × μ {out.mu.toFixed(2)}
                </p>
              </div>
              <div className="lab__gauge">
                <div className="lab__gaugebar" aria-hidden="true">
                  <i style={{ width: `${Math.min(100, (out.roofSnow / 6) * 100)}%` }} />
                </div>
                <div className="lab__gaugescale" aria-hidden="true">
                  <span>0</span><span>1.5</span><span>3.0</span><span>4.5</span><span>6.0 kN/m²</span>
                </div>
                <p className="lab__gaugestate" data-tone={out.roofSnow >= 3.2 ? 'high' : out.roofSnow >= 1.8 ? 'mid' : 'low'}>
                  {out.roofSnow >= 3.2 ? 'Heavy alpine roof load' : out.roofSnow >= 1.8 ? 'Design winter load' : 'Light snow load'}
                </p>
              </div>
            </div>

            <div className="lab__meters">
              <div className="meter" data-testid="lab-meter-balance">
                <div className="meter__top">
                  <p className="meter__k"><MountainIcon size={14} /> Glacier mass balance</p>
                  <p className="meter__v"><b data-testid="lab-meter-balance-val">{fmtSigned(out.massBalance)}</b> mm w.e./yr</p>
                </div>
                <div className="meter__bar meter__bar--div" aria-hidden="true">
                  <i className="meter__zero" style={{ left: `${zeroPct}%` }} />
                  <i
                    className={`meter__fill meter__fill--${out.massBalance < 0 ? 'crimson' : 'cyan'}`}
                    style={{ left: `${balLeft}%`, width: `${balWidth}%` }}
                  />
                  <i className="meter__marker" style={{ left: `${valPct}%` }} />
                </div>
                <div className="meter__scale" aria-hidden="true"><span>−1,400</span><span>0</span><span>+400</span></div>
                <p className="meter__note" data-tone={bal.tone}>{bal.label} · ablation vs accumulation over {vals.depth.toFixed(2)} m snowpack at {vals.temp.toFixed(1)} °C</p>
              </div>

              <div className="meter" data-testid="lab-meter-demand">
                <div className="meter__top">
                  <p className="meter__k"><WindIcon size={14} /> Thermal demand</p>
                  <p className="meter__v"><b data-testid="lab-meter-demand-val">{out.demand.toFixed(1)}</b> kWh/m²·yr</p>
                </div>
                <div className="meter__bar" aria-hidden="true">
                  <i className="meter__fill meter__fill--cyan" style={{ left: '0%', width: `${demandPct}%` }} />
                  <i className="meter__marker" style={{ left: `${demandPct}%` }} />
                </div>
                <div className="meter__scale" aria-hidden="true"><span>0</span><span>40</span><span>80</span><span>120</span></div>
                <p className="meter__note">
                  Grade <b data-testid="lab-out-grade">{out.grade}</b> · U {vals.u.toFixed(2)} W/m²K · ΔT {(20 - vals.temp).toFixed(1)} K
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="wrap">
          <h2 className="lab__outh">Outputs — live</h2>
          <div className="lab__outputs" data-testid="lab-outputs">
            {tiles.map((t) => (
              <div className="outtile" key={t.id} data-testid={`lab-out-${t.id}`}>
                <p className="outtile__k">{t.k}</p>
                <p className="outtile__v">{t.v}</p>
                <p className="outtile__s">{t.s}</p>
              </div>
            ))}
          </div>

          <details className="lab__method" data-testid="lab-method">
            <summary>The method — formulas &amp; standards behind every number</summary>
            <div className="lab__methodbody">
              <pre>{`sk(z)  = 0.55 + max(0, z − 1200) × 0.00215          kN/m²   SIA 261 / EN 1991-1-3 Annex A — ground snow load
μ₁(α)  = 0.8 (α ≤ 30°) · 0.8 × (60 − α)/30 (30–60°) · 0 (α ≥ 60°)    EN 1991-1-3 Table 5.2
s      = sk × Ce × μ₁                                 kN/m²   roof snow load
snowline = z + T × 150                                m       0 °C isotherm estimate
B      = −1600 − 95 T + 140 d                         mm w.e./yr   glacier mass balance
q      = U × (20 − T) × 5.8 + 10 + 12 (Ce − 1)        kWh/m²·yr   thermal demand
span   ≈ 6.4 × (2.0 / s)^0.42 × (1 + 0.012 (α − 30))  m       indicative glulam clear span
frost  = 0.9 + 0.05 × max(0, −T)                      m       SIA 267 guide value`}</pre>
              <ul>
                <li><CheckIcon size={14} /> Exposure coefficient Ce: sheltered valley 0.85, open slope 1.00, exposed ridge 1.30 (EN 1991-1-3 §5.2, topography).</li>
                <li><CheckIcon size={14} /> Drift surcharge = sk × (Ce − 0.85) × 0.9 kN/m² on the lee side of a ridge site.</li>
                <li><CheckIcon size={14} /> Snow density for roof depth 320 kg/m³ (fresh to settled alpine snow, SLF range 200–400).</li>
                <li><CheckIcon size={14} /> Permafrost index = (z − 2600) / 150 + (−T) / 4 → Unlikely &lt; 1 · Possible &lt; 3 · Probable &lt; 6 · Continuous ≥ 6.</li>
                <li><CheckIcon size={14} /> This is an indicative design instrument for a portfolio template, not a substitute for a site-specific engineer’s report.</li>
              </ul>
            </div>
          </details>
        </div>
      </section>
    </div>
  );
}
