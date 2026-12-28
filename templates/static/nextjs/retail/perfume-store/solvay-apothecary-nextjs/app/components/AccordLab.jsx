'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAudio } from './AudioProvider.jsx';
import {
  TOP_NOTES, HEART_NOTES, BASE_NOTES, LAB_PRESETS, LIGHT_PRESETS,
  PHOTOS, px,
} from '../lib/data.js';

/* Interactive Accord & Dilution Lab.
   Inputs: one top note, one heart note, one base note, concentration % and
   maceration days. Outputs: classification, maturity, 50 ml recipe, pyramid,
   sillage, lift, estimated wear, and a canvas volatility curve.
   Four lighting presets switch both the atelier stage and the canvas palette. */

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

const bandFor = (conc) => {
  if (conc <= 11) return { key: 'ef', label: 'Eau Fraîche', range: '6–11 %', note: 'A fleeting veil — reapply by noon.' };
  if (conc <= 17) return { key: 'edt', label: 'Eau de Toilette', range: '12–17 %', note: 'Light, bright and easy to wear.' };
  if (conc <= 24) return { key: 'edp', label: 'Eau de Parfum', range: '18–24 %', note: 'The house standard — a full day on skin.' };
  return { key: 'ext', label: 'Extrait de Parfum', range: '25–35 %', note: 'Dense, slow and close — a drop is plenty.' };
};

export default function AccordLab() {
  const [topId, setTopId] = useState('violet-leaf');
  const [heartId, setHeartId] = useState('iris');
  const [baseId, setBaseId] = useState('musk');
  const [conc, setConc] = useState(28);
  const [days, setDays] = useState(52);
  const [light, setLight] = useState('boudoir');
  const [presetKey, setPresetKey] = useState('iris-velvet');

  const { play } = useAudio();
  const canvasRef = useRef(null);
  const geoRef = useRef({ w: 0, h: 0, dpr: 1 });
  const lastPing = useRef(0);

  const top = TOP_NOTES.find((n) => n.id === topId) || TOP_NOTES[0];
  const heart = HEART_NOTES.find((n) => n.id === heartId) || HEART_NOTES[0];
  const base = BASE_NOTES.find((n) => n.id === baseId) || BASE_NOTES[0];
  const lp = LIGHT_PRESETS.find((l) => l.key === light) || LIGHT_PRESETS[0];

  /* ---------------- derived maths ---------------- */
  const band = bandFor(conc);
  const optimalDays = Math.round(18 + (conc - 8) * 1.9);
  const maturity = clamp(days / optimalDays, 0, 1);
  const maturePct = Math.round(maturity * 100);
  const maturityLabel = days >= optimalDays
    ? 'Matured — settled & round'
    : `Marrying — ${optimalDays - days} d to peak`;

  const flaconMl = 50;
  const concentrateMl = (flaconMl * conc) / 100;
  const alcoholMl = flaconMl - concentrateMl;
  const weightG = concentrateMl * 0.94;
  const drops = Math.round(concentrateMl * 20);

  const avgLift = top.lift * 0.5 + heart.lift * 0.3 + base.lift * 0.2;
  const liftScore = clamp(avgLift * (0.6 + (conc / 100) * 1.15), 0, 10);
  const sillage = clamp(liftScore * 0.88 + (conc - 8) * 0.025, 1, 10);
  const wear = clamp(4.2 + conc * 0.17 + (1 - base.volatility) * 2.3 + maturity * 1.4, 2, 14);

  const pyramid = useMemo(() => {
    const raw = [0.5 * top.volatility, 0.7 * heart.volatility, 1.5 * (1 - base.volatility)];
    const sum = raw[0] + raw[1] + raw[2] || 1;
    const topPct = Math.round((raw[0] / sum) * 100);
    const basePct = Math.round((raw[2] / sum) * 100);
    const heartPct = Math.max(0, 100 - topPct - basePct);
    return { topPct, heartPct, basePct };
  }, [top, heart, base]);

  const character = maturity < 0.55
    ? 'Still marrying — keep it in the cellar'
    : sillage >= 7.6
      ? 'Diffusive & unmistakable'
      : wear >= 9.2
        ? 'Deep, tenacious trail'
        : 'Balanced & settled';

  const code = `SB·${String(conc).padStart(2, '0')}·${String(days).padStart(2, '0')}·${(
    top.id[0] + heart.id[0] + base.id[0]
  ).toUpperCase()}`;

  /* ---------------- canvas volatility curve ---------------- */
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { w, h, dpr } = geoRef.current;
    if (!w || !h) return;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const pal = lp.pal;
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    const narrow = w < 640;
    const padL = narrow ? 38 : 54;
    const padR = narrow ? 14 : 24;
    const padT = narrow ? 44 : 52;
    const padB = narrow ? 48 : 62;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const mono = (size, wt = 500) => `${wt} ${size}px "IBM Plex Mono", ui-monospace, monospace`;
    const deco = (size) => `700 ${size}px "Cinzel", Georgia, serif`;

    /* grid */
    const ticks = [[0, '0'], [0.25, '15m'], [1, '1h'], [2, '2h'], [4, '4h'], [8, '8h']];
    const xOf = (t) => padL + Math.sqrt(t / 8) * plotW;
    const yOf = (v) => padT + plotH - clamp(v, 0, 1.12) / 1.12 * plotH;

    ctx.textBaseline = 'alphabetic';
    for (let i = 0; i <= 4; i += 1) {
      const y = padT + (plotH / 4) * i;
      ctx.strokeStyle = i === 4 ? pal.gridStrong : pal.grid;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(padL, Math.round(y) + 0.5); ctx.lineTo(w - padR, Math.round(y) + 0.5); ctx.stroke();
      ctx.fillStyle = pal.dim;
      ctx.font = mono(narrow ? 7.5 : 9, 500);
      ctx.textAlign = 'right';
      ctx.fillText(`${100 - i * 25}`, padL - 6, y + 3);
    }
    ticks.forEach(([t, label]) => {
      const x = xOf(t);
      ctx.strokeStyle = t === 0 ? pal.gridStrong : pal.grid;
      ctx.beginPath(); ctx.moveTo(Math.round(x) + 0.5, padT); ctx.lineTo(Math.round(x) + 0.5, padT + plotH); ctx.stroke();
      ctx.fillStyle = pal.dim;
      ctx.font = mono(narrow ? 7.5 : 9, 500);
      ctx.textAlign = 'left';
      ctx.fillText(label, x + 4, h - (narrow ? 31 : 37));
    });

    /* curves */
    const concFactor = 0.62 + (conc / 100) * 0.95;
    const curves = [
      {
        color: pal.top,
        name: 'TOP',
        fn: (t) => top.volatility * (0.78 + 0.05 * top.lift) * concFactor * (1 - Math.exp(-t / 0.025)) * Math.exp(-t / 0.19),
      },
      {
        color: pal.heart,
        name: 'HEART',
        fn: (t) => (0.42 + heart.volatility * 0.66) * concFactor * (0.55 + 0.45 * maturity) * (1 - Math.exp(-t / 0.34)) * Math.exp(-t / 1.7),
      },
      {
        color: pal.base,
        name: 'BASE',
        fn: (t) => (0.5 + (1 - base.volatility) * 0.66) * concFactor * (0.48 + 0.52 * maturity) * (1 - Math.exp(-t / 0.8)) * Math.exp(-t / 4.6),
      },
    ];

    curves.forEach((c) => {
      ctx.beginPath();
      const steps = 150;
      for (let i = 0; i <= steps; i += 1) {
        const t = 8 * (i / steps) * (i / steps);
        const x = padL + (i / steps) * plotW;
        const y = yOf(c.fn(t));
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      const strokePath = () => ctx.stroke();
      /* soft fill beneath */
      ctx.save();
      ctx.lineTo(w - padR, padT + plotH);
      ctx.lineTo(padL, padT + plotH);
      ctx.closePath();
      ctx.globalAlpha = 0.1;
      ctx.fillStyle = c.color;
      ctx.fill();
      ctx.restore();
      /* redraw line on top */
      ctx.beginPath();
      for (let i = 0; i <= steps; i += 1) {
        const t = 8 * (i / steps) * (i / steps);
        const x = padL + (i / steps) * plotW;
        const y = yOf(c.fn(t));
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = c.color;
      ctx.lineWidth = 2.3;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      strokePath();
    });

    /* header */
    ctx.textAlign = 'left';
    ctx.fillStyle = pal.text;
    ctx.font = mono(narrow ? 8 : 10, 600);
    ctx.fillText('VOLATILITY CURVE · 50 ML FLACON', padL, narrow ? 22 : 28);
    ctx.fillStyle = pal.dim;
    ctx.font = mono(narrow ? 7 : 8.5, 500);
    ctx.fillText(`EXTRACTION ${band.label.toUpperCase()} · ${conc}% CONCENTRATE`, padL, narrow ? 34 : 41);

    ctx.textAlign = 'right';
    ctx.fillStyle = pal.dim;
    ctx.font = mono(narrow ? 7 : 8.5, 500);
    ctx.fillText(code, w - padR, narrow ? 22 : 28);
    ctx.fillText('0 → 8 H · SQRT TIME', w - padR, narrow ? 34 : 41);

    /* legend */
    let lx = padL;
    const ly = h - (narrow ? 12 : 15);
    curves.forEach((c) => {
      ctx.fillStyle = c.color;
      ctx.fillRect(lx, ly - 7, 14, 2.4);
      ctx.fillStyle = pal.dim;
      ctx.font = mono(narrow ? 7 : 8.5, 500);
      ctx.textAlign = 'left';
      ctx.fillText(c.name, lx + 19, ly - 3);
      lx += narrow ? 64 : 82;
    });

    /* border frame */
    ctx.strokeStyle = pal.gridStrong;
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, w - 1, h - 1);
  }, [top, heart, base, conc, maturity, band, code, lp]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      geoRef.current = { w: Math.max(1, Math.round(r.width)), h: Math.max(1, Math.round(r.height)), dpr };
      canvas.width = Math.round(geoRef.current.w * dpr);
      canvas.height = Math.round(geoRef.current.h * dpr);
      draw();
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
  }, [draw]);

  useEffect(() => { draw(); }, [draw]);

  /* ---------------- handlers ---------------- */
  const ping = () => {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - lastPing.current > 130) { lastPing.current = now; play('ping'); }
  };

  const applyPreset = (p) => {
    setTopId(p.top);
    setHeartId(p.heart);
    setBaseId(p.base);
    setConc(p.conc);
    setDays(p.days);
    setPresetKey(p.key);
    play('tick');
  };

  const chooseNote = (setter, id) => {
    setter(id);
    setPresetKey('');
    play('tick');
  };

  const resetAll = () => {
    const p = LAB_PRESETS[0];
    setTopId(p.top); setHeartId(p.heart); setBaseId(p.base);
    setConc(p.conc); setDays(p.days); setLight('boudoir'); setPresetKey(p.key);
    play('tick');
  };

  const lightStage = {
    '--stage-bg': lp.stageBg,
    '--stage-glow': lp.stageGlow,
    '--stage-glow2': lp.stageGlow2,
    '--flacon-filter': lp.filter,
  };

  return (
    <div className="lab" data-light={light}>
      <div className="lab__grid">
        {/* ------------------------- controls ------------------------- */}
        <div className="lab__panel">
          <div className="lab__presets">
            <span className="lab__label mono">House presets</span>
            <div className="lab__preset-row">
              {LAB_PRESETS.map((p) => (
                <button
                  key={p.key}
                  type="button"
                  className={`preset-btn${presetKey === p.key ? ' is-active' : ''}`}
                  aria-pressed={presetKey === p.key}
                  onClick={() => applyPreset(p)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <fieldset className="note-set">
            <legend>
              <span className="mono">01</span>
              <b>Top note</b>
              <em>Volatile · 0–15 min</em>
            </legend>
            <div className="note-chips">
              {TOP_NOTES.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  className={`note-chip${topId === n.id ? ' is-active' : ''}`}
                  aria-pressed={topId === n.id}
                  onClick={() => chooseNote(setTopId, n.id)}
                >
                  <b>{n.name}</b>
                  <span className="mono">{n.family} · V{n.volatility.toFixed(2)}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="note-set">
            <legend>
              <span className="mono">02</span>
              <b>Heart note</b>
              <em>Body · 15 min–2 h</em>
            </legend>
            <div className="note-chips">
              {HEART_NOTES.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  className={`note-chip${heartId === n.id ? ' is-active' : ''}`}
                  aria-pressed={heartId === n.id}
                  onClick={() => chooseNote(setHeartId, n.id)}
                >
                  <b>{n.name}</b>
                  <span className="mono">{n.family} · V{n.volatility.toFixed(2)}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="note-set">
            <legend>
              <span className="mono">03</span>
              <b>Base note</b>
              <em>Fixative · 2–8 h</em>
            </legend>
            <div className="note-chips">
              {BASE_NOTES.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  className={`note-chip${baseId === n.id ? ' is-active' : ''}`}
                  aria-pressed={baseId === n.id}
                  onClick={() => chooseNote(setBaseId, n.id)}
                >
                  <b>{n.name}</b>
                  <span className="mono">{n.family} · V{n.volatility.toFixed(2)}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="lab__sliders">
            <div className="lab-slider">
              <div className="lab-slider__head">
                <label htmlFor="lab-conc">Concentration</label>
                <output className="lab-slider__val mono" htmlFor="lab-conc">{conc} %</output>
              </div>
              <input
                id="lab-conc"
                type="range"
                min="8"
                max="35"
                step="1"
                value={conc}
                aria-valuetext={`${conc} percent concentrate — ${band.label}`}
                onChange={(e) => { setConc(Number(e.target.value)); setPresetKey(''); ping(); }}
              />
              <div className="lab-slider__scale mono"><span>8% Eau Fraîche</span><span>24%</span><span>35% Extrait</span></div>
            </div>

            <div className="lab-slider">
              <div className="lab-slider__head">
                <label htmlFor="lab-days">Maceration</label>
                <output className="lab-slider__val mono" htmlFor="lab-days">{days} days</output>
              </div>
              <input
                id="lab-days"
                type="range"
                min="0"
                max="90"
                step="1"
                value={days}
                aria-valuetext={`${days} days of maceration — ${maturityLabel}`}
                onChange={(e) => { setDays(Number(e.target.value)); setPresetKey(''); ping(); }}
              />
              <div className="lab-slider__scale mono"><span>0 d</span><span>peak at {optimalDays} d</span><span>90 d</span></div>
            </div>
          </div>

          <div className="lab__panel-foot">
            <p className="lab__hint mono">Adjust anything — the formula, curve and flacon update live.</p>
            <button type="button" className="btn btn--ghost lab__reset" onClick={resetAll}>Reset lab</button>
          </div>
        </div>

        {/* ------------------------- stage ------------------------- */}
        <div className="lab__stage-col">
          <div className="lab-stage" data-light={light} style={lightStage}>
            <div className="lab-stage__bg" aria-hidden="true">
              <img src={px(PHOTOS.stillWide.id, 1000)} alt="" width="1200" height="800" loading="lazy" decoding="async" />
            </div>
            <div className="lab-stage__glow" aria-hidden="true" />
            <div className="lab-stage__top mono">
              <span>FLACON · 50 ML</span>
              <span className="lab-stage__code" data-code>{code}</span>
            </div>
            <img
              className="lab-stage__flacon"
              src="/solvay-flacon-cut.webp"
              alt="Cut-crystal perfume flacon on a silver plinth under the selected atelier lighting"
              width="704"
              height="626"
              loading="lazy"
              decoding="async"
            />
            <div className="lab-stage__caption">
              <span className="lab-stage__band">{band.label}</span>
              <span className="lab-stage__bandrange mono">{band.range} concentrate · {band.note}</span>
            </div>
            <div className="lab-stage__light-note mono">
              <i aria-hidden="true" />{lp.label} · {lp.note}
            </div>
          </div>

          <div className="lab-lights" role="group" aria-label="Atelier lighting presets">
            {LIGHT_PRESETS.map((l) => (
              <button
                key={l.key}
                type="button"
                className={`light-btn light-btn--${l.key}${light === l.key ? ' is-active' : ''}`}
                aria-pressed={light === l.key}
                onClick={() => { setLight(l.key); play('tick'); }}
              >
                <span className="light-btn__swatch" aria-hidden="true" />
                <span className="light-btn__text">
                  <b>{l.label}</b>
                  <em className="mono">{l.note}</em>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ------------------------- outputs ------------------------- */}
      <div className="lab-out">
        <div className="lab-out__stats">
          <div className="lab-stat">
            <span className="lab-stat__k mono">Classification</span>
            <b className="lab-stat__v" data-band>{band.label}</b>
            <span className="lab-stat__n">{conc} % concentrate · {band.range}</span>
          </div>
          <div className="lab-stat">
            <span className="lab-stat__k mono">Maceration</span>
            <b className="lab-stat__v" data-maturity>{maturePct} %</b>
            <span className="lab-stat__n">{maturityLabel}</span>
          </div>
          <div className="lab-stat">
            <span className="lab-stat__k mono">Estimated wear</span>
            <b className="lab-stat__v">{wear.toFixed(1)} h</b>
            <span className="lab-stat__n">Lift {liftScore.toFixed(1)} / 10 · on warm skin</span>
          </div>
          <div className="lab-stat">
            <span className="lab-stat__k mono">Sillage</span>
            <b className="lab-stat__v">{sillage.toFixed(1)} / 10</b>
            <span className="lab-stat__n">{character}</span>
          </div>
        </div>

        <div className="lab-out__grid">
          <div className="lab-card">
            <span className="lab-card__k mono">The triangle</span>
            <h3>{top.name} · {heart.name} · {base.name}</h3>
            <div className="pyramid" aria-hidden="true">
              <div className="pyramid__row">
                <span className="pyramid__label mono">Top</span>
                <span className="pyramid__bar pyramid__bar--top"><i style={{ width: `${pyramid.topPct}%` }} /></span>
                <span className="pyramid__val mono">{pyramid.topPct}%</span>
              </div>
              <div className="pyramid__row">
                <span className="pyramid__label mono">Heart</span>
                <span className="pyramid__bar pyramid__bar--heart"><i style={{ width: `${pyramid.heartPct}%` }} /></span>
                <span className="pyramid__val mono">{pyramid.heartPct}%</span>
              </div>
              <div className="pyramid__row">
                <span className="pyramid__label mono">Base</span>
                <span className="pyramid__bar pyramid__bar--base"><i style={{ width: `${pyramid.basePct}%` }} /></span>
                <span className="pyramid__val mono">{pyramid.basePct}%</span>
              </div>
            </div>
            <ul className="lab-card__notes">
              <li><b className="mono">Top</b>{top.name} — {top.family}</li>
              <li><b className="mono">Heart</b>{heart.name} — {heart.family}</li>
              <li><b className="mono">Base</b>{base.name} — {base.family}</li>
            </ul>
          </div>

          <div className="lab-card">
            <span className="lab-card__k mono">Dilution recipe · 50 ml flacon</span>
            <h3>{concentrateMl.toFixed(1)} ml concentrate + {alcoholMl.toFixed(1)} ml alcohol</h3>
            <dl className="recipe">
              <div><dt>Concentrate</dt><dd className="mono">{concentrateMl.toFixed(1)} ml · {weightG.toFixed(1)} g</dd></div>
              <div><dt>Perfumer’s alcohol 96°</dt><dd className="mono">{alcoholMl.toFixed(1)} ml</dd></div>
              <div><dt>Approx. drops</dt><dd className="mono">{drops} drops</dd></div>
              <div><dt>Resting</dt><dd className="mono">{days} days at 18 °C, dark</dd></div>
              <div><dt>Filter</dt><dd className="mono">Cold, 4 °C · twice</dd></div>
            </dl>
            <p className="lab-card__foot">
              Weigh the concentrate into a clean 50 ml flacon, top with alcohol, seal with wax film and rest in the cellar.
              Filter cold twice after maceration; the triangle will round out as it meets the air.
            </p>
          </div>

          <div className="lab-card lab-card--canvas">
            <canvas
              ref={canvasRef}
              className="lab-canvas"
              role="img"
              aria-label={`Volatility curve for ${top.name}, ${heart.name} and ${base.name} at ${conc} percent concentration and ${days} days maceration`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
