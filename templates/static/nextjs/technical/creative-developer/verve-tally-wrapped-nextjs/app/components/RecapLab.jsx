'use client';

import { useMemo, useState } from 'react';
import {
  FORMATS, WINDOWS, PRESETS, AUD_SIZES, SPRINT_STEPS,
} from '../lib/data.js';
import { useAudio } from './AudioProvider.jsx';
import { useToast } from './ToastProvider.jsx';
import { useBooking } from './BookingProvider.jsx';

const fmtNum = (n) => {
  if (n >= 1e6) return `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 2)}M`;
  if (n >= 1e4) return `${Math.round(n / 1e3)}k`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}k`;
  return String(Math.round(n));
};
const fmtAud = (n) => (n >= 1e6 ? '1M' : n >= 1e3 ? `${Math.round(n / 1e3)}k` : String(n));

export default function RecapLab() {
  const [format, setFormat] = useState('story');
  const [aud, setAud] = useState(8); // index into AUD_SIZES → 100k
  const [eng, setEng] = useState(8);
  const [chapters, setChapters] = useState(8);
  const [depth, setDepth] = useState(12);
  const [winId, setWinId] = useState('30');
  const [preset, setPreset] = useState('obsidian');
  const [step, setStep] = useState(0);

  const { play } = useAudio();
  const { toast } = useToast();
  const { openBooking } = useBooking();

  const fm = FORMATS.find((f) => f.id === format);
  const win = WINDOWS.find((w) => w.id === winId);
  const audience = AUD_SIZES[aud];
  const sprint = SPRINT_STEPS[step];

  const model = useMemo(() => {
    const reach = audience
      * (1 + (eng / 100) * 2.4)
      * fm.mult
      * (0.72 + chapters * 0.035)
      * (0.82 + (Math.min(depth, 24) / 24) * 0.22);
    const peak = (reach * 0.142 / win.k) * (0.8 + chapters * 0.03);
    const impact = Math.min(98, Math.max(12, Math.round(
      18 + eng * 2.1 + fm.mult * 14 + chapters * 2 + Math.log10(audience) * 3.8,
    )));
    const weeks = fm.weeks + (chapters > 9 ? 1 : 0);
    const totalShares = reach * 0.36;
    const engaged = audience * (eng / 100);

    // velocity curve: gamma-like pulse + cumulative S-curve, 48 samples
    const N = 48;
    const a = 1.55 + chapters * 0.05;
    const b = (winId === '7' ? 3.9 : winId === '30' ? 2.8 : 2.05) - (format === 'film' ? 0.15 : 0);
    const vel = [];
    for (let i = 0; i < N; i += 1) {
      const t = i / (N - 1);
      vel.push(Math.pow(t + 0.02, a) * Math.exp(-b * t));
    }
    const maxV = Math.max(...vel);
    let acc = 0;
    const cum = vel.map((v) => { acc += v; return acc; });
    const maxC = acc;
    const peakIdx = vel.indexOf(maxV);

    const W = 640; const H = 250; const L = 26; const R = 18; const T = 22; const B = 34;
    const px0 = (i) => L + (i / (N - 1)) * (W - L - R);
    const py0 = (v) => H - B - (v / maxC) * (H - T - B) * 0.94;
    const pts = cum.map((v, i) => [px0(i), py0(v)]);
    const lineD = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
    const areaD = `${lineD} L${px0(N - 1).toFixed(1)} ${H - B} L${px0(0).toFixed(1)} ${H - B} Z`;
    const pk = { x: px0(peakIdx), y: py0(cum[peakIdx]) };

    return {
      reach: Math.round(reach), peak: Math.round(peak), impact, weeks,
      totalShares: Math.round(totalShares), engaged: Math.round(engaged),
      lineD, areaD, pk, W, H, L, R, T, B, peakIdx, N,
    };
  }, [audience, eng, fm, chapters, depth, win, winId, format]);

  const brief = `Wrap brief — ${fm.label} (${fm.note}) · ${fmtAud(audience)} audience · ${eng}% engagement · ${chapters} chapters · ${depth} months of data · ${win.label} launch window → est. reach ${fmtNum(model.reach)}, peak ${fmtNum(model.peak)} shares/day, impact ${model.impact}/100, ${model.weeks}-week sprint.`;

  const pct = (val, min, max) => `${((val - min) / (max - min)) * 100}%`;

  const applyPreset = (p) => {
    setPreset(p.id);
    play('chime');
    toast(`Palette — ${p.label} applied to the lab`, { tone: p.id === 'ice' ? 'amber' : 'emerald' });
  };

  const copyBrief = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(brief);
        play('ping');
        toast('Brief copied to clipboard');
        return;
      }
      throw new Error('clipboard unavailable');
    } catch (e) {
      try {
        const ta = document.createElement('textarea');
        ta.value = brief;
        ta.setAttribute('readonly', 'readonly');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        play('ping');
        toast(ok ? 'Brief copied to clipboard' : 'Copy blocked — brief is shown below', { tone: ok ? 'emerald' : 'amber' });
      } catch (err) {
        toast('Copy blocked — brief is shown below', { tone: 'amber' });
      }
    }
  };

  const sendBrief = () => {
    play('tick');
    toast('Brief attached to your kickoff form');
    openBooking({ format, note: brief });
  };

  const moveStep = (dir) => {
    setStep((s) => (s + dir + SPRINT_STEPS.length) % SPRINT_STEPS.length);
    play('ping');
  };

  const xLabels = [1, Math.max(2, Math.round(win.days / 2)), win.days];
  const xPos = (i, total) => 26 + (i / total) * (640 - 26 - 18);

  return (
    <section className="lab" data-testid="lab">
      <div className="lab__head">
        <p className="lab__kicker">Live model · updates as you move</p>
        <h2 className="lab__h2">Run the numbers before you brief us.</h2>
        <p className="lab__sub">
          Move the dials on a year you already have. The curve shows how shares usually build for that format and
          window — the brief at the bottom is ready to send straight to a kickoff.
        </p>
      </div>

      <div className="lab__stage" data-preset={preset} data-testid="lab-stage">
        <div className="lab__controls">
          <fieldset className="lab__group">
            <legend className="lab__legend">Wrap format</legend>
            <div className="seg segmented--wrap" role="radiogroup" aria-label="Wrap format">
              {FORMATS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="radio"
                  aria-checked={format === f.id}
                  className={`seg__btn${format === f.id ? ' is-active' : ''}`}
                  onClick={() => { setFormat(f.id); play('tick'); }}
                  data-testid={`lab-format-${f.id}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <p className="lab__note">{fm.note} · base {fm.weeks}-week sprint</p>
          </fieldset>

          <div className="lab__sliders">
            <label className="slider" htmlFor="lab-aud">
              <span className="slider__top">
                <span className="slider__label">Audience you can reach</span>
                <output className="slider__out" data-testid="out-aud">{fmtAud(audience)}</output>
              </span>
              <input
                id="lab-aud"
                type="range"
                min="0"
                max={AUD_SIZES.length - 1}
                step="1"
                value={aud}
                style={{ '--p': pct(aud, 0, AUD_SIZES.length - 1) }}
                onChange={(e) => { setAud(Number(e.target.value)); play('ping'); }}
                aria-valuetext={`${fmtAud(audience)} people`}
                data-testid="lab-aud"
              />
              <span className="slider__ends"><i>1k</i><i>1M</i></span>
            </label>

            <label className="slider" htmlFor="lab-eng">
              <span className="slider__top">
                <span className="slider__label">Engagement rate</span>
                <output className="slider__out" data-testid="out-eng">{eng}%</output>
              </span>
              <input
                id="lab-eng"
                type="range"
                min="1"
                max="25"
                step="1"
                value={eng}
                style={{ '--p': pct(eng, 1, 25) }}
                onChange={(e) => { setEng(Number(e.target.value)); play('ping'); }}
                aria-valuetext={`${eng} percent`}
                data-testid="lab-eng"
              />
              <span className="slider__ends"><i>1%</i><i>25%</i></span>
            </label>

            <label className="slider" htmlFor="lab-chapters">
              <span className="slider__top">
                <span className="slider__label">Story chapters</span>
                <output className="slider__out" data-testid="out-chapters">{chapters}</output>
              </span>
              <input
                id="lab-chapters"
                type="range"
                min="3"
                max="12"
                step="1"
                value={chapters}
                style={{ '--p': pct(chapters, 3, 12) }}
                onChange={(e) => { setChapters(Number(e.target.value)); play('ping'); }}
                aria-valuetext={`${chapters} chapters`}
                data-testid="lab-chapters"
              />
              <span className="slider__ends"><i>3</i><i>12</i></span>
            </label>

            <label className="slider" htmlFor="lab-depth">
              <span className="slider__top">
                <span className="slider__label">Months of data to mine</span>
                <output className="slider__out" data-testid="out-depth">{depth} mo</output>
              </span>
              <input
                id="lab-depth"
                type="range"
                min="1"
                max="36"
                step="1"
                value={depth}
                style={{ '--p': pct(depth, 1, 36) }}
                onChange={(e) => { setDepth(Number(e.target.value)); play('ping'); }}
                aria-valuetext={`${depth} months`}
                data-testid="lab-depth"
              />
              <span className="slider__ends"><i>1 mo</i><i>36 mo</i></span>
            </label>
          </div>

          <fieldset className="lab__group">
            <legend className="lab__legend">Launch window</legend>
            <div className="seg segmented--wrap" role="radiogroup" aria-label="Launch window">
              {WINDOWS.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  role="radio"
                  aria-checked={winId === w.id}
                  className={`seg__btn${winId === w.id ? ' is-active' : ''}`}
                  onClick={() => { setWinId(w.id); play('tick'); }}
                  data-testid={`lab-window-${w.id}`}
                >
                  {w.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="lab__group">
            <legend className="lab__legend">Stage lighting</legend>
            <div className="presets" role="radiogroup" aria-label="Stage lighting preset">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  role="radio"
                  aria-checked={preset === p.id}
                  className={`preset${preset === p.id ? ' is-active' : ''}`}
                  onClick={() => applyPreset(p)}
                  data-testid={`lab-preset-${p.id}`}
                >
                  <span className="preset__swatch" style={{ background: p.swatch }} aria-hidden="true" />
                  {p.label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="lab__output">
          <div className="lab__out-grid">
            <div className="lab__out-card lab__out-card--reach">
              <span className="lab__out-l">Estimated reach</span>
              <span className="lab__out-v" data-testid="out-reach">{fmtNum(model.reach)}</span>
              <span className="lab__out-s">{fmtNum(model.totalShares)} shares · {fmtNum(model.engaged)} already engaged</span>
            </div>
            <div className="lab__out-card">
              <span className="lab__out-l">Peak shares / day</span>
              <span className="lab__out-v" data-testid="out-peak">{fmtNum(model.peak)}</span>
              <span className="lab__out-s">day {(model.peakIdx + 1)} of {win.days} · {win.label} window</span>
            </div>
            <div className="lab__out-card lab__out-card--impact">
              <span className="lab__out-l">Impact index</span>
              <span className="lab__out-v" data-testid="out-impact">{model.impact}<i>/100</i></span>
              <span className="lab__meter" aria-hidden="true"><i style={{ width: `${model.impact}%` }} /></span>
            </div>
            <div className="lab__out-card">
              <span className="lab__out-l">Sprint length</span>
              <span className="lab__out-v" data-testid="out-weeks">{model.weeks}<i> wks</i></span>
              <span className="lab__out-s">{fm.label} · {chapters} chapters · {depth} mo data</span>
            </div>
          </div>

          <div className="lab__chart-wrap">
            <div className="lab__chart-head">
              <span className="lab__chart-title">Share velocity — cumulative shares over {win.days} days</span>
              <span className="lab__chart-legend"><i className="lg lg--line" /> cum. shares <i className="lg lg--dot" /> peak day</span>
            </div>
            <svg
              className="lab__chart"
              viewBox={`0 0 ${model.W} ${model.H}`}
              role="img"
              aria-label={`Projected share curve: reach ${fmtNum(model.reach)}, peak ${fmtNum(model.peak)} shares per day, impact ${model.impact} of 100`}
              data-testid="lab-chart"
              data-reach={model.reach}
              data-peak={model.peak}
              data-impact={model.impact}
              data-line={model.lineD.slice(0, 80)}
            >
              <defs>
                <linearGradient id="labArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--lab-accent)" stopOpacity="0.36" />
                  <stop offset="100%" stopColor="var(--lab-accent)" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {[0, 0.25, 0.5, 0.75, 1].map((g) => {
                const y = model.T + g * (model.H - model.T - model.B);
                return (
                  <g key={g}>
                    <line x1={model.L} x2={model.W - model.R} y1={y} y2={y} className="lab__grid" />
                  </g>
                );
              })}
              <path d={model.areaD} fill="url(#labArea)" />
              <path d={model.lineD} className="lab__curve" fill="none" />
              <line x1={model.pk.x} x2={model.pk.x} y1={model.pk.y} y2={model.H - model.B} className="lab__peak-line" />
              <circle cx={model.pk.x} cy={model.pk.y} r="5.5" className="lab__peak-dot" />
              {xLabels.map((d, i) => (
                <text
                  key={d}
                  x={xPos(i, 2)}
                  y={model.H - 10}
                  textAnchor={i === 0 ? 'start' : i === 2 ? 'end' : 'middle'}
                  className="lab__axis"
                >
                  Day {d}
                </text>
              ))}
            </svg>
          </div>

          <div className="lab__sprint" data-testid="lab-sprint">
            <div className="lab__sprint-top">
              <span className="lab__legend">Wrap sprint</span>
              <div className="lab__sprint-pills" role="tablist" aria-label="Wrap sprint weeks">
                {SPRINT_STEPS.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={step === i}
                    className={`lab__pill${step === i ? ' is-active' : ''}`}
                    onClick={() => { setStep(i); play('ping'); }}
                    data-testid={`lab-step-${i}`}
                  >
                    <span>{i + 1}</span>
                    {s.label.split(' — ')[0].replace('Week ', 'W')}
                  </button>
                ))}
              </div>
            </div>
            <div className="lab__sprint-body" role="tabpanel" data-testid="lab-step-panel" data-step={sprint.id}>
              <div>
                <h3 className="lab__sprint-title">{sprint.label}</h3>
                <p className="lab__sprint-text">{sprint.body}</p>
              </div>
              <ul className="lab__sprint-gives">
                {sprint.gives.map((g) => <li key={g}>{g}</li>)}
              </ul>
            </div>
            <div className="lab__sprint-foot">
              <button type="button" className="icon-pill" onClick={() => moveStep(-1)} aria-label="Previous sprint week" data-testid="lab-step-prev">←</button>
              <button type="button" className="icon-pill" onClick={() => moveStep(1)} aria-label="Next sprint week" data-testid="lab-step-next">→</button>
            </div>
          </div>

          <div className="lab__brief-card">
            <p className="lab__brief" data-testid="lab-brief">{brief}</p>
            <div className="lab__actions">
              <button type="button" className="btn btn--emerald" onClick={sendBrief} data-testid="lab-send">
                Send this brief to the studio <span aria-hidden="true">→</span>
              </button>
              <button type="button" className="btn btn--ghost-on-dark" onClick={copyBrief} data-testid="lab-copy">
                Copy brief
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
