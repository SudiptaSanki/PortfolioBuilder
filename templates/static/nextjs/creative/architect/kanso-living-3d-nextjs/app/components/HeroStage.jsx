'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { PLAN_ROOMS, SUN_PRESETS } from '../lib/data.js';
import { sunState, formatClock, phaseLabel, skyCss } from '../lib/sunPath.js';

const DEG = Math.PI / 180;
const ARC = { x0: 16, x1: 236, yBase: 54, yCtrl: -34 };

function arcPoint(u) {
  const k = Math.max(0, Math.min(1, u));
  const x = ARC.x0 + (ARC.x1 - ARC.x0) * k;
  const y = (1 - k) * (1 - k) * ARC.yBase + 2 * (1 - k) * k * ARC.yCtrl + k * k * ARC.yBase;
  return [x, y];
}

export default function HeroStage({ reduced, onInquire }) {
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const telemetryRef = useRef(null);
  const labelRefs = useRef({});
  const timeRef = useRef(18.5);
  const cutRef = useRef(false);
  const reducedRef = useRef(reduced);

  const [time, setTime] = useState(18.5);
  const [cutaway, setCutaway] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  reducedRef.current = reduced;
  timeRef.current = time;
  cutRef.current = cutaway;

  // Create the Three.js stage once.
  useEffect(() => {
    let cancelled = false;
    let stage = null;
    (async () => {
      try {
        const mod = await import('../lib/pavilionStage.js');
        if (cancelled || !canvasRef.current) return;
        const labels = {};
        Object.keys(labelRefs.current).forEach((k) => {
          if (labelRefs.current[k]) labels[k] = labelRefs.current[k];
        });
        stage = mod.createPavilionStage({
          canvas: canvasRef.current,
          labels,
          telemetryEl: telemetryRef.current,
          reducedMotion: reducedRef.current,
          initialTime: timeRef.current,
          initialCutaway: cutRef.current,
          onReady: () => setReady(true),
        });
        stageRef.current = stage;
      } catch (err) {
        // WebGL unavailable — the page stays fully usable without the 3D hero.
        console.warn('Kanso pavilion stage unavailable:', err?.message || err);
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
      try { stage?.dispose(); } catch { /* noop */ }
      stageRef.current = null;
    };
  }, []);

  useEffect(() => {
    stageRef.current?.setTime(time);
  }, [time]);

  useEffect(() => {
    stageRef.current?.setCutaway(cutaway);
  }, [cutaway]);

  useEffect(() => {
    stageRef.current?.setReducedMotion(reduced);
  }, [reduced]);

  const st = useMemo(() => sunState(time), [time]);
  const isNight = !st.day;
  const elevShown = isNight ? st.moonElev : st.elevDeg;
  const azShown = isNight ? st.moonAz : st.azDeg;
  const shadow = !isNight && st.elevDeg > 0.8 ? `${(3 / Math.tan(st.elevDeg * DEG)).toFixed(1)} m` : '—';
  const arcU = st.day ? (time - 6) / 13 : null;
  const [sunX, sunY] = arcU !== null ? arcPoint(arcU) : [0, 0];
  const moonU = isNight ? Math.min(1, (time - 19) / 3) : 0;
  const moonX = 214 - moonU * 96;
  const moonY = 30 - Math.sin(moonU * Math.PI * 0.85) * 14;
  const nightUsesMoon = time > 19;

  return (
    <section
      className={`hero${ready ? ' is-ready' : ''}${cutaway ? ' is-cutaway' : ''}${failed ? ' is-fallback' : ''}`}
      id="pavilion"
      aria-label="Interactive 3D pavilion and sun-path study"
      data-testid="hero"
    >
      <div className="hero__stage">
        <canvas
          ref={canvasRef}
          className="hero__canvas"
          tabIndex={0}
          aria-label="3D model of the Komaba glass-and-timber pavilion. Drag to orbit, scroll to zoom, or use the arrow keys to turn."
          data-testid="pavilion-canvas"
        />
        <div className="hero__vignette" aria-hidden="true" />
        <div className="hero__grain" aria-hidden="true" />
        <div ref={telemetryRef} className="sr-only" id="hero-telemetry" data-testid="hero-telemetry" data-ready="0" />
      </div>

      {failed && (
        <p className="hero__fallback" role="status">
          WebGL is unavailable in this browser — the pavilion study is shown as a static elevation. All other sections remain interactive.
        </p>
      )}

      <div className="hero__top">
        <p className="hero__eyebrow"><span>K-00</span> Glass &amp; timber pavilion — Komaba, Tokyo</p>
        <h1 className="hero__title">
          <span className="hero__title-line">Form,</span>
          <span className="hero__title-line"><em>light</em> &amp;</span>
          <span className="hero__title-line">quiet.</span>
        </h1>
        <p className="hero__lede">A glass-and-timber residence you can turn toward the sun.</p>
        <div className="hero__actions">
          <button type="button" className="btn btn--amber" onClick={onInquire} data-testid="hero-cta" data-hover data-cursor="VIEW">
            Private viewing <span aria-hidden="true">↗</span>
          </button>
          <span className="hero__hint"><i aria-hidden="true" />Drag to orbit · scroll to zoom</span>
        </div>
      </div>

      <div className={`hero__plan-labels${cutaway ? ' is-on' : ''}`} aria-hidden={!cutaway}>
        {PLAN_ROOMS.map((r) => (
          <div
            key={r.key}
            className="plan-label"
            data-room={r.key}
            data-testid={`plan-label-${r.key}`}
            ref={(el) => { labelRefs.current[r.key] = el; }}
          >
            <i aria-hidden="true" />
            <b>{r.label}</b>
            <span>{r.area}</span>
          </div>
        ))}
      </div>

      <aside className="hero__panel" aria-label="Sun path and view controls" data-testid="sun-panel">
        <div className="panel__head">
          <div>
            <p className="panel__kicker">Solar study · 21 December</p>
            <p className="panel__clock">
              <span data-testid="sun-clock">{formatClock(time)}</span>
              <small data-testid="sun-phase">{phaseLabel(time)}</small>
            </p>
          </div>
          <div className="panel__sky" style={{ background: skyCss(time) }} aria-hidden="true"><i /></div>
        </div>

        <svg className="panel__arc" viewBox="0 0 252 66" aria-hidden="true">
          <line className="arc__horizon" x1="10" y1="54" x2="242" y2="54" />
          <path className="arc__path" d="M 16 54 Q 126 -34 236 54" />
          <path className="arc__night" d="M 236 54 Q 126 30 16 54" />
          {[0, 0.538, 0.9615].map((u, i) => {
            const [tx] = arcPoint(u);
            return <line key={i} className="arc__tick" x1={tx} y1="54" x2={tx} y2="59" />;
          })}
          <text className="arc__label" x="14" y="65">06</text>
          <text className="arc__label" x="126" y="65" textAnchor="middle">13</text>
          <text className="arc__label" x="238" y="65" textAnchor="end">18:30</text>
          {!nightUsesMoon ? (
            <g className="arc__sun" style={{ transform: `translate(${sunX}px, ${sunY}px)` }} data-testid="arc-sun">
              <circle r="7.5" className="arc__sun-halo" />
              <circle r="3.4" className="arc__sun-dot" />
            </g>
          ) : (
            <g className="arc__moon" style={{ transform: `translate(${moonX}px, ${moonY}px)` }} data-testid="arc-moon">
              <circle r="6.5" className="arc__sun-halo" />
              <circle r="3" className="arc__moon-dot" />
            </g>
          )}
        </svg>

        <div className="panel__readout">
          <span>Elev <b data-testid="sun-elev">{elevShown.toFixed(1)}°</b></span>
          <span>Azim <b data-testid="sun-azim">{Math.abs(azShown).toFixed(0)}° {azShown >= 0 ? 'E' : 'W'}</b></span>
          <span>Shadow <b data-testid="sun-shadow">{shadow}</b></span>
        </div>

        <div className="panel__slider">
          <label htmlFor="sun-slider" className="panel__slider-label">
            <span>Sun path</span>
            <span>06:00 → 22:00</span>
          </label>
          <input
            id="sun-slider"
            type="range"
            min="6"
            max="22"
            step="0.05"
            value={time}
            onChange={(e) => setTime(parseFloat(e.target.value))}
            className="panel__range"
            style={{ '--p': `${((time - 6) / 16) * 100}%` }}
            aria-valuetext={`${formatClock(time)} — ${phaseLabel(time)}`}
            data-testid="sun-slider"
            data-hover
            data-cursor="SUN"
          />
        </div>

        <div className="panel__presets" role="group" aria-label="Time presets">
          {SUN_PRESETS.map((p) => {
            const on = Math.abs(time - p.time) < 0.09;
            return (
              <button
                key={p.label}
                type="button"
                className={`chip${on ? ' is-active' : ''}`}
                onClick={() => setTime(p.time)}
                aria-pressed={on}
                data-testid={`preset-${p.label.toLowerCase()}`}
                data-hover
                data-cursor={p.label.toUpperCase()}
              >
                {p.label}<small>{p.note}</small>
              </button>
            );
          })}
        </div>

        <div className="panel__view" role="group" aria-label="View mode">
          <button
            type="button"
            className={`toggle${!cutaway ? ' is-active' : ''}`}
            onClick={() => setCutaway(false)}
            aria-pressed={!cutaway}
            data-testid="view-exterior"
            data-hover
            data-cursor="EXT"
          >
            Exterior
          </button>
          <button
            type="button"
            className={`toggle${cutaway ? ' is-active' : ''}`}
            onClick={() => setCutaway(true)}
            aria-pressed={cutaway}
            data-testid="view-cutaway"
            data-hover
            data-cursor="PLAN"
          >
            Cutaway plan
          </button>
        </div>
      </aside>

      <div className="hero__corner hero__corner--bl" aria-hidden="true">
        <span>FIG. 01</span>
        <span>{cutaway ? 'SECTION A–A · 1:100' : 'SOUTH ELEVATION · 1:100'}</span>
      </div>
    </section>
  );
}
