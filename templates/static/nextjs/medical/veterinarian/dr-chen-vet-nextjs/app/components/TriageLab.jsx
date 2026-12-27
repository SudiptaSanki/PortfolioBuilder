'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import useReducedMotion from './useReducedMotion.js';
import { useAudio } from './AudioProvider.jsx';
import { SPECIES, HYDRATION, TRIAGE_BANDS, DRUGS, LIGHT_PRESETS } from '../lib/data.js';

/* Interactive Triage & Dosage Lab.
   Inputs: species, weight (kg), heart rate (bpm), hydration, drug.
   Outputs: triage score 0–100 with band + action, HR status, fluid deficit,
   maintenance fluid, blood volume and a weight-titrated dose (mg + mL).
   Canvas monitor: score gauge + live ECG trace. Four clinic lighting presets
   switch both the panel CSS variables and the canvas palette. */

const PALETTES = {
  forest: {
    bg: '#0A1914', grid: 'rgba(243,247,245,0.06)', gridStrong: 'rgba(243,247,245,0.13)',
    text: '#F3F7F5', dim: 'rgba(243,247,245,0.62)', track: 'rgba(243,247,245,0.13)',
  },
  daylight: {
    bg: '#F3F7F5', grid: 'rgba(9,20,16,0.07)', gridStrong: 'rgba(9,20,16,0.16)',
    text: '#091410', dim: 'rgba(9,20,16,0.62)', track: 'rgba(9,20,16,0.14)',
  },
  lamp: {
    bg: '#1B130B', grid: 'rgba(251,191,36,0.08)', gridStrong: 'rgba(251,191,36,0.19)',
    text: '#FDEBD0', dim: 'rgba(253,235,208,0.66)', track: 'rgba(251,191,36,0.2)',
  },
  theatre: {
    bg: '#03121A', grid: 'rgba(56,189,248,0.08)', gridStrong: 'rgba(56,189,248,0.2)',
    text: '#E6FBFF', dim: 'rgba(230,251,255,0.62)', track: 'rgba(56,189,248,0.2)',
  },
};

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const gauss = (x, c, wd) => Math.exp(-((x - c) * (x - c)) / (2 * wd * wd));
const beatVal = (p) => (
  0.11 * gauss(p, 0.17, 0.032)
  - 0.15 * gauss(p, 0.275, 0.011)
  + 1.0 * gauss(p, 0.305, 0.013)
  - 0.27 * gauss(p, 0.338, 0.015)
  + 0.25 * gauss(p, 0.56, 0.05)
);

export default function TriageLab() {
  const [speciesKey, setSpeciesKey] = useState('dog');
  const sp = SPECIES.find((s) => s.key === speciesKey) || SPECIES[0];
  const [weight, setWeight] = useState(SPECIES[0].weightDefault);
  const [hr, setHr] = useState(SPECIES[0].hrDefault);
  const [hydKey, setHydKey] = useState('normal');
  const [drugKey, setDrugKey] = useState('meloxicam');
  const [light, setLight] = useState('forest');

  const reduced = useReducedMotion();
  const { play } = useAudio();
  const canvasRef = useRef(null);
  const geoRef = useRef({ w: 0, h: 0, dpr: 1 });
  const drawRef = useRef(() => {});

  const hyd = HYDRATION.find((h) => h.key === hydKey) || HYDRATION[0];
  const drug = DRUGS.find((d) => d.key === drugKey) || DRUGS[0];

  const hrMin = Math.round(sp.hrLow * 0.5);
  const hrMax = Math.round(sp.hrHigh * 1.4);
  const hrDev = hr < sp.hrLow ? sp.hrLow - hr : hr > sp.hrHigh ? hr - sp.hrHigh : 0;
  const hrRel = hrDev / (sp.hrHigh - sp.hrLow);
  const hrPart = Math.min(52, hrRel * 72);
  const hydPart = hyd.score;
  const weightAnomaly = Math.min(8, Math.max(0, Math.abs(Math.log(weight / sp.typical)) - 0.7) * 10);
  const score = clamp(Math.round(hrPart + hydPart + weightAnomaly), 0, 100);
  const band = TRIAGE_BANDS.find((b) => score <= b.max) || TRIAGE_BANDS[TRIAGE_BANDS.length - 1];

  const hrStatus = hr < sp.hrLow
    ? `Bradycardic — ${sp.hrLow - hr} bpm below range`
    : hr > sp.hrHigh
      ? `Tachycardic — ${hr - sp.hrHigh} bpm above range`
      : 'Within species range';
  const hrShort = hr < sp.hrLow ? `low −${sp.hrLow - hr}` : hr > sp.hrHigh ? `high +${hr - sp.hrHigh}` : 'in range';

  const weightStr = Number(weight).toFixed(sp.step < 0.1 ? 2 : 1);
  const deficit = Math.round(weight * (hyd.pct / 100) * 1000);
  const maint = Math.round(sp.maintenanceMlKg * weight);
  const blood = Math.round(sp.bloodMlKg * weight);
  const safeDraw = Math.round(blood * 0.1);

  const doseMg = drug.mgkg * weight;
  const doseMl = doseMg / drug.conc;
  const doseMgStr = `${doseMg < 10 ? doseMg.toFixed(2) : doseMg.toFixed(1)} mg`;
  const doseMlStr = `${doseMl.toFixed(2)} mL`;
  const caution = drug.caution?.[speciesKey] || '';

  const resetAll = () => {
    setSpeciesKey('dog');
    setWeight(SPECIES[0].weightDefault);
    setHr(SPECIES[0].hrDefault);
    setHydKey('normal');
    setDrugKey('meloxicam');
    play('tick');
  };

  const onSpecies = (key) => {
    const next = SPECIES.find((s) => s.key === key) || SPECIES[0];
    setSpeciesKey(next.key);
    setWeight(next.weightDefault);
    setHr(next.hrDefault);
    play('tick');
  };

  /* ---------------- canvas monitor ---------------- */
  const draw = useCallback((t) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { w, h, dpr } = geoRef.current;
    if (!w || !h) return;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const pal = PALETTES[light] || PALETTES.forest;
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    /* monitor grid */
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 24) {
      ctx.strokeStyle = (x % 120 === 0) ? pal.gridStrong : pal.grid;
      ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += 24) {
      ctx.strokeStyle = (y % 120 === 0) ? pal.gridStrong : pal.grid;
      ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(w, y + 0.5); ctx.stroke();
    }

    const narrow = w < 720;
    const mono = (px, wt = 500) => `${wt} ${px}px "IBM Plex Mono", ui-monospace, monospace`;
    const serif = (px) => `700 ${px}px "Newsreader", Georgia, serif`;

    /* header row */
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = pal.dim;
    ctx.font = mono(narrow ? 9 : 11);
    ctx.fillText('CHEN TRIAGE MONITOR · LIVE', narrow ? 14 : 22, narrow ? 20 : 24);
    ctx.textAlign = 'right';
    ctx.fillStyle = pal.text;
    ctx.font = mono(narrow ? 10 : 12, 600);
    ctx.fillText(`${sp.label.toUpperCase()} · ${hr} BPM · ${weightStr} KG`, w - (narrow ? 14 : 22), narrow ? 20 : 24);
    ctx.textAlign = 'left';

    /* ---- gauge ---- */
    const R = narrow ? 68 : Math.min(112, h * 0.36);
    const gx = narrow ? w * 0.5 : Math.max(R + 46, w * 0.22);
    const gy = narrow ? 34 + R + 20 : h * 0.52;
    const a0 = Math.PI * 0.75;
    const a1 = Math.PI * 2.25;
    const span = a1 - a0;
    const scoreAngle = a0 + (score / 100) * span;

    /* track arc */
    ctx.lineCap = 'round';
    ctx.strokeStyle = pal.track;
    ctx.lineWidth = narrow ? 10 : 13;
    ctx.beginPath(); ctx.arc(gx, gy, R, a0, a1); ctx.stroke();

    /* coloured band segments */
    let prev = 0;
    TRIAGE_BANDS.forEach((b) => {
      const s = a0 + (prev / 100) * span;
      const e = a0 + (b.max / 100) * span;
      ctx.strokeStyle = b.color;
      ctx.globalAlpha = b.key === band.key ? 1 : 0.32;
      ctx.lineWidth = narrow ? 10 : 13;
      ctx.lineCap = 'butt';
      ctx.beginPath(); ctx.arc(gx, gy, R, s + 0.015, Math.max(s + 0.02, e - 0.015)); ctx.stroke();
      prev = b.max;
    });
    ctx.globalAlpha = 1;

    /* ticks */
    ctx.strokeStyle = pal.dim;
    ctx.lineWidth = 1;
    for (let v = 0; v <= 100; v += 10) {
      const a = a0 + (v / 100) * span;
      const r1 = R + (narrow ? 12 : 15);
      const r2 = R + (narrow ? 18 : 22);
      ctx.beginPath();
      ctx.moveTo(gx + Math.cos(a) * r1, gy + Math.sin(a) * r1);
      ctx.lineTo(gx + Math.cos(a) * r2, gy + Math.sin(a) * r2);
      ctx.stroke();
    }

    /* needle */
    ctx.strokeStyle = pal.text;
    ctx.lineWidth = narrow ? 2.4 : 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(gx + Math.cos(scoreAngle) * R * 0.28, gy + Math.sin(scoreAngle) * R * 0.28);
    ctx.lineTo(gx + Math.cos(scoreAngle) * R * 0.86, gy + Math.sin(scoreAngle) * R * 0.86);
    ctx.stroke();
    ctx.fillStyle = band.color;
    ctx.beginPath(); ctx.arc(gx, gy, narrow ? 6 : 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = pal.bg;
    ctx.beginPath(); ctx.arc(gx, gy, narrow ? 2.4 : 3, 0, Math.PI * 2); ctx.fill();

    /* score text under the gauge */
    ctx.textAlign = 'center';
    ctx.fillStyle = pal.text;
    ctx.font = serif(narrow ? 34 : 48);
    ctx.fillText(String(score), gx, gy + R * 0.56 + (narrow ? 6 : 10));
    ctx.fillStyle = band.color;
    ctx.font = mono(narrow ? 9 : 11, 700);
    ctx.fillText(`${band.label.toUpperCase()} · SCORE / 100`, gx, gy + R * 0.56 + (narrow ? 22 : 28));
    ctx.textAlign = 'left';

    /* ---- ECG trace ---- */
    const ex0 = narrow ? 14 : gx + R + 46;
    const ex1 = w - (narrow ? 14 : 26);
    const baseY = narrow ? h - 46 : h * 0.52;
    const amp = narrow ? 20 : Math.min(46, h * 0.15);
    const beatW = narrow ? 112 : 176;
    const speed = clamp(hr / sp.hrDefault, 0.35, 2.4);
    const drift = ((t || 0) * 0.085 * speed) % beatW;

    ctx.strokeStyle = pal.dim;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(ex0, baseY + 0.5); ctx.lineTo(ex1, baseY + 0.5); ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.save();
    ctx.beginPath();
    for (let x = ex0; x <= ex1; x += 2) {
      const p = ((((x - ex0 - drift) / beatW) % 1) + 1) % 1;
      const y = baseY - beatVal(p) * amp;
      if (x === ex0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = band.color;
    ctx.lineWidth = narrow ? 2 : 2.4;
    ctx.shadowColor = band.color;
    ctx.shadowBlur = 10;
    ctx.stroke();
    ctx.restore();

    /* ECG caption */
    ctx.fillStyle = pal.dim;
    ctx.font = mono(narrow ? 8.5 : 10);
    ctx.fillText(narrow ? `ECG · ${hr} BPM · NORMAL ${sp.hrLow}–${sp.hrHigh}` : `LEAD II · ${hr} BPM · NORMAL ${sp.hrLow}–${sp.hrHigh} BPM · ${hrShort.toUpperCase()}`, ex0, narrow ? baseY - 34 : baseY - 40);

    /* footer strip inside canvas */
    if (!narrow) {
      ctx.fillStyle = pal.dim;
      ctx.font = mono(10);
      ctx.fillText(`HYDRATION ${hyd.pct}% · FLUID DEFICIT ${deficit} ML · DOSE ${doseMgStr} / ${doseMlStr}`, 22, h - 18);
    }
  }, [light, score, band, hr, sp, hyd, weightStr, hrShort, deficit, doseMgStr, doseMlStr]);

  useEffect(() => { drawRef.current = draw; draw(0); }, [draw]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      geoRef.current = { w: Math.max(1, Math.round(r.width)), h: Math.max(1, Math.round(r.height)), dpr };
      canvas.width = Math.round(geoRef.current.w * dpr);
      canvas.height = Math.round(geoRef.current.h * dpr);
      drawRef.current(0);
    };
    resize();
    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize);
      ro.observe(canvas);
    }
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (ro) ro.disconnect();
    };
  }, []);

  useEffect(() => {
    if (reduced) { drawRef.current(0); return undefined; }
    let raf = 0;
    let start = 0;
    const loop = (now) => {
      if (!start) start = now;
      drawRef.current(now - start);
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(raf);
  }, [reduced]);

  const scaleMarks = useMemo(() => ({ lo: sp.min, hi: sp.max, typ: sp.typical }), [sp]);

  return (
    <section className="lab" data-light={light} aria-label="Triage and dosage calculator">
      <div className="wrap lab__grid">
        <div className="lab__screen">
          <div className="lab__screen-top">
            <span className="mono">Triage monitor · live</span>
            <span className={`lab__band lab__band--${band.key}`}><i aria-hidden="true" />{band.label} · {score}/100</span>
          </div>
          <canvas
            ref={canvasRef}
            className="lab__canvas"
            role="img"
            aria-label={`Triage monitor: score ${score} of 100, ${band.label}, heart rate ${hr} beats per minute, ${sp.label}`}
          />
          <p className="lab__action" role="status" aria-live="polite">
            <b>{band.label}</b> — {band.action}
          </p>
          <dl className="lab__stats">
            <div>
              <dt className="mono">HR status</dt>
              <dd>{hrStatus}</dd>
              <dd className="lab__sub">{sp.label} normal {sp.hrLow}–{sp.hrHigh} bpm</dd>
            </div>
            <div>
              <dt className="mono">Hydration deficit</dt>
              <dd>{deficit} mL</dd>
              <dd className="lab__sub">{hyd.pct ? `Rehydrate over 12–24 h · ${hyd.hint}` : `No deficit · ${hyd.hint}`}</dd>
            </div>
            <div>
              <dt className="mono">Maintenance fluid</dt>
              <dd>{maint} mL/day</dd>
              <dd className="lab__sub">{sp.maintenanceMlKg} mL/kg/day × {weightStr} kg</dd>
            </div>
            <div>
              <dt className="mono">Blood volume</dt>
              <dd>{blood} mL</dd>
              <dd className="lab__sub">Safe single draw ≈ {safeDraw} mL (10%)</dd>
            </div>
          </dl>
          <p className="lab__formula mono">
            score = min(52, 72 × HR deviation ÷ species range) + hydration (0 / 16 / 26 / 36) + weight anomaly (≤ 8)
          </p>
        </div>

        <div className="lab__panel">
          <div className="lab__group">
            <label htmlFor="tl-species" className="mono">Species</label>
            <select id="tl-species" value={speciesKey} onChange={(e) => onSpecies(e.target.value)}>
              {SPECIES.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
            </select>
            <p className="lab__hint">{sp.note}</p>
          </div>

          <div className="lab__group">
            <label htmlFor="tl-weight" className="mono">
              Weight <output htmlFor="tl-weight">{weightStr} kg</output>
            </label>
            <input
              id="tl-weight"
              type="range"
              min={sp.min}
              max={sp.max}
              step={sp.step}
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
            />
            <div className="lab__scale mono">
              <span>{scaleMarks.lo} kg</span>
              <span>typical {scaleMarks.typ} kg</span>
              <span>{scaleMarks.hi} kg</span>
            </div>
          </div>

          <div className="lab__group">
            <label htmlFor="tl-hr" className="mono">
              Heart rate <output htmlFor="tl-hr">{hr} bpm</output>
            </label>
            <input
              id="tl-hr"
              type="range"
              min={hrMin}
              max={hrMax}
              step="1"
              value={hr}
              onChange={(e) => setHr(Number(e.target.value))}
            />
            <div className="lab__scale mono">
              <span>normal {sp.hrLow}–{sp.hrHigh} bpm</span>
              <span>{hrShort}</span>
            </div>
          </div>

          <fieldset className="lab__group lab__hyd">
            <legend className="mono">Hydration</legend>
            <div className="lab__hydgrid" role="radiogroup" aria-label="Hydration status">
              {HYDRATION.map((h) => (
                <button
                  key={h.key}
                  type="button"
                  role="radio"
                  aria-checked={hydKey === h.key}
                  className={`lab__hydbtn${hydKey === h.key ? ' is-on' : ''}`}
                  data-hyd={h.key}
                  onClick={() => { setHydKey(h.key); play('tick'); }}
                >
                  <b>{h.label}</b>
                  <span>{h.hint}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="lab__group">
            <label htmlFor="tl-drug" className="mono">Dosage calculator</label>
            <select id="tl-drug" value={drugKey} onChange={(e) => { setDrugKey(e.target.value); play('tick'); }}>
              {DRUGS.map((d) => <option key={d.key} value={d.key}>{d.name} — {d.mgkg} mg/kg</option>)}
            </select>
            <div className="lab__dose">
              <div>
                <span className="mono">{drug.mgkg} mg/kg × {weightStr} kg</span>
                <strong>{doseMgStr}</strong>
              </div>
              <div>
                <span className="mono">÷ {drug.conc} {drug.unit}</span>
                <strong>{doseMlStr}</strong>
              </div>
            </div>
            <p className="lab__hint">{drug.cls} · {drug.note}</p>
            {caution ? <p className="lab__caution" role="note"><b className="mono">Species caution</b>{caution}</p> : null}
          </div>

          <div className="lab__actions">
            <button type="button" className="btn btn--amber lab__reset" onClick={resetAll}>Reset defaults</button>
            <div className="lab__lights" role="group" aria-label="Clinic lighting preset">
              {LIGHT_PRESETS.map((p) => (
                <button
                  key={p.key}
                  type="button"
                  className={`lab__light${light === p.key ? ' is-on' : ''}`}
                  aria-pressed={light === p.key}
                  data-light-key={p.key}
                  onClick={() => { setLight(p.key); play('tick'); }}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
