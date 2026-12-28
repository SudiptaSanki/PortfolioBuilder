import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Header from './Header.jsx';
import { splitLines } from '../lib/lines.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/*
  Kinetik Lab hero.
  - A glossy rounded-square tile hangs on a taut cord from the top edge.
  - Real pendulum physics: pointer drag sets the cord angle, release carries angular
    velocity into gravity + damping, and a resonant drive keeps the cord swinging.
  - The cord's live angle cuts the whole stage with a clip-path polygon, splitting
    the question world (bright) from the answer world (contrast).
*/
export default function PendulumHero({ config, palette, reduced, audio, qi, setQi, customiseOpen, onOpenCustomise, onPreset, activePreset, onTalk, onScrollWork }) {
  const stageRef = useRef(null);
  const worldARef = useRef(null);
  const tileRef = useRef(null);
  const shadowRef = useRef(null);
  const lineRef = useRef(null);
  const pinRef = useRef(null);
  const [hint, setHint] = useState(true);

  const configRef = useRef(config);
  configRef.current = config;
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;
  const audioRef = useRef(audio);
  audioRef.current = audio;

  const geo = useRef({ W: 0, H: 0, px: 0, py: -4, L: 0, gromDist: 0, tileSize: 148 });
  const sim = useRef({
    theta: 0.28, omega: 0, drag: false, pointerId: null, lastTheta: 0.28, lastT: 0,
    dragVel: 0, phase: -Math.PI / 2, prevTheta: 0.28, lastCycle: 0, moved: false, nudgeDir: 1
  });

  const questions = config.questions && config.questions.length ? config.questions : ['Need branding?'];
  const safeQi = ((qi % questions.length) + questions.length) % questions.length;
  const question = questions[safeQi];
  const qLines = useMemo(() => splitLines(question), [question]);
  const aLines = useMemo(() => splitLines(config.answer || 'We got you.'), [config.answer]);
  const markLetter = (config.brand || 'K').trim().charAt(0).toUpperCase() || 'K';

  const bumpQi = useCallback(() => {
    const s = sim.current;
    s.lastCycle = performance.now();
    setQi((q) => {
      const qs = configRef.current.questions;
      const len = qs && qs.length ? qs.length : 1;
      return (q + 1) % len;
    });
  }, [setQi]);

  /* ---------- geometry ---------- */
  const measure = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const W = Math.max(1, r.width);
    const H = Math.max(1, r.height);
    const tileBase = clamp(Math.min(W * 0.22, H * 0.165), 64, 152);
    const tileSize = Math.round(tileBase * (configRef.current.tileScale || 1));
    let L = H * (H < 560 ? 0.60 : 0.66);
    L = Math.min(L, H - tileSize * 0.5 - (H < 560 ? 58 : 96));
    L = Math.max(L, tileSize + 44);
    geo.current = { W, H, px: W / 2, py: -4, L, gromDist: L - tileSize * 0.46, tileSize };
    el.style.setProperty('--tile-size', `${tileSize}px`);
    el.dataset.tile = String(tileSize);
  }, []);

  /* ---------- paint one frame (direct DOM writes, no React re-render) ---------- */
  const paint = useCallback(() => {
    const g = geo.current;
    const st = sim.current;
    const el = stageRef.current;
    if (!g.W || !el) return;
    const { W, H, px, py, L, gromDist, tileSize } = g;
    const th = st.theta;
    const sn = Math.sin(th);
    const cs = Math.cos(th);
    const tn = Math.tan(th);

    const tileX = px + sn * L;
    const tileY = py + cs * L;
    const gx = px + sn * gromDist;
    const gy = py + cs * gromDist;

    const tile = tileRef.current;
    if (tile) {
      tile.style.transform = `translate3d(${tileX.toFixed(2)}px, ${tileY.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${th.toFixed(4)}rad)`;
    }
    const line = lineRef.current;
    if (line) {
      line.setAttribute('x1', px.toFixed(1));
      line.setAttribute('y1', py.toFixed(1));
      line.setAttribute('x2', gx.toFixed(1));
      line.setAttribute('y2', gy.toFixed(1));
    }
    const pin = pinRef.current;
    if (pin) {
      pin.setAttribute('cx', px.toFixed(1));
      pin.setAttribute('cy', '0');
    }
    const shadow = shadowRef.current;
    if (shadow) {
      const sx = tileX + sn * L * 0.08;
      const sy = py + L + tileSize * 0.56;
      shadow.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%) scaleX(${(1 - Math.abs(sn) * 0.22).toFixed(3)})`;
      shadow.style.opacity = (0.52 * (0.72 + 0.28 * Math.max(0, cs))).toFixed(3);
    }

    // Diagonal clip: answer world = everything left of the cord line.
    const xTop = px + (0 - py) * tn;
    const bottomX = px + (H - py) * tn;
    let clip;
    if (bottomX >= W) {
      const t = (W - px) / (sn || 0.0001);
      const yEdge = py + t * cs;
      clip = `polygon(0px 0px, ${xTop.toFixed(1)}px 0px, ${W}px ${clamp(yEdge, 0, H).toFixed(1)}px, ${W}px ${H}px, 0px ${H}px)`;
    } else if (bottomX <= 0) {
      const t = (0 - px) / (sn || -0.0001);
      const yEdge = py + t * cs;
      clip = `polygon(0px 0px, ${xTop.toFixed(1)}px 0px, 0px ${clamp(yEdge, 0, H).toFixed(1)}px)`;
    } else {
      clip = `polygon(0px 0px, ${xTop.toFixed(1)}px 0px, ${bottomX.toFixed(1)}px ${H}px, 0px ${H}px)`;
    }
    const wa = worldARef.current;
    if (wa) wa.style.clipPath = clip;

    el.dataset.theta = th.toFixed(3);
  }, []);

  /* ---------- physics loop ---------- */
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const step = (now) => {
      const dtReal = Math.min(0.04, Math.max(0.001, (now - last) / 1000));
      last = now;
      const s = sim.current;
      const cfg = configRef.current;
      if (!s.drag && !reducedRef.current) {
        const speed = clamp(cfg.speed || 1, 0.4, 2);
        const k = 5.2 * speed * speed;
        const w0 = Math.sqrt(k);
        const c = 0.42;
        const F = 0.40 * speed * speed;
        const sub = 2;
        const h = dtReal / sub;
        for (let i = 0; i < sub; i += 1) {
          s.phase += w0 * h;
          const alpha = -k * Math.sin(s.theta) - c * s.omega + F * Math.sin(s.phase);
          s.omega += alpha * h;
          s.theta += s.omega * h;
          if (s.theta > 1.05) { s.theta = 1.05; s.omega *= -0.4; }
          if (s.theta < -1.05) { s.theta = -1.05; s.omega *= -0.4; }
        }
        // centre crossing → next question + wooden tick
        if (s.prevTheta * s.theta < 0) {
          const w = Math.abs(s.omega);
          if (w > 0.3) {
            if (now - s.lastCycle > Math.max(720, 1050 / speed)) bumpQi();
            if (audioRef.current) audioRef.current.tick(w / 1.55);
          }
        }
        s.prevTheta = s.theta;
      }
      paint();
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [bumpQi, paint]);

  /* ---------- size ---------- */
  useEffect(() => {
    const el = stageRef.current;
    measure();
    paint();
    if (el) el.dataset.ready = '1';
    const ro = new ResizeObserver(() => { measure(); paint(); });
    ro.observe(el);
    const onResize = () => { measure(); paint(); };
    window.addEventListener('resize', onResize);
    return () => { ro.disconnect(); window.removeEventListener('resize', onResize); };
  }, [measure, paint]);

  useEffect(() => {
    measure();
    paint();
  }, [config.tileScale, measure, paint]);

  // freeze into a calm cut pose when reduced motion is requested
  useEffect(() => {
    if (reduced) {
      const s = sim.current;
      s.drag = false;
      s.omega = 0;
      s.theta = 0.28;
      s.prevTheta = 0.28;
      paint();
    }
  }, [reduced, paint]);

  // if the question list is swapped (preset), restart at the first one
  const qKey = questions.join('|');
  useEffect(() => {
    setQi(0);
    const s = sim.current;
    s.lastCycle = performance.now();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qKey]);

  /* ---------- pointer drag ---------- */
  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const g = geo.current;
    if (!g.W) return;
    const s = sim.current;
    s.drag = true;
    s.moved = false;
    s.pointerId = e.pointerId;
    s.lastTheta = s.theta;
    s.lastT = performance.now();
    s.dragVel = 0;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
    if (hint) setHint(false);
  };

  const onPointerMove = (e) => {
    const s = sim.current;
    if (!s.drag || e.pointerId !== s.pointerId) return;
    const el = stageRef.current;
    const g = geo.current;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - rect.left - g.px;
    const dy = Math.max(28, e.clientY - rect.top - g.py);
    const th = clamp(Math.atan2(dx, dy), -0.85, 0.85);
    const now = performance.now();
    const dt = Math.max(0.008, (now - s.lastT) / 1000);
    const inst = (th - s.lastTheta) / dt;
    s.dragVel = s.dragVel * 0.5 + inst * 0.5;
    if (Math.abs(th - s.lastTheta) > 0.004) s.moved = true;
    s.lastTheta = th;
    s.lastT = now;
    s.theta = th;
    s.prevTheta = th;
    if (reducedRef.current) paint();
  };

  const endDrag = (e) => {
    const s = sim.current;
    if (!s.drag || (e && e.pointerId !== s.pointerId)) return;
    s.drag = false;
    s.pointerId = null;
    if (reducedRef.current) {
      s.omega = 0;
      if (!s.moved) bumpQi();
      return;
    }
    const idle = performance.now() - s.lastT > 90;
    if (!s.moved && !idle) {
      // a click: nudge the pendulum further and re-phase the drive so it keeps going
      s.omega = (s.theta >= 0 ? 1 : -1) * 1.9;
      s.phase = s.omega >= 0 ? Math.PI / 2 : -Math.PI / 2;
      s.prevTheta = s.theta;
    } else {
      const v = idle ? 0 : clamp(s.dragVel, -4.6, 4.6);
      s.omega = Math.abs(v) > 0.15 ? v : (s.theta >= 0 ? 1 : -1) * 0.5;
      s.phase = s.omega >= 0 ? Math.PI / 2 : -Math.PI / 2;
      s.prevTheta = s.theta;
    }
    s.lastCycle = performance.now();
    if (audioRef.current) audioRef.current.chime();
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      if (hint) setHint(false);
      const s = sim.current;
      if (reducedRef.current) {
        if (!s.moved) { s.moved = true; bumpQi(); }
        return;
      }
      s.omega += (e.key === 'ArrowRight' ? 1 : -1) * 1.7;
      s.phase = s.omega >= 0 ? Math.PI / 2 : -Math.PI / 2;
      s.prevTheta = s.theta;
      if (audioRef.current) audioRef.current.chime();
    }
  };

  const onClick = (e) => {
    // keyboard activation (Enter / Space) fires a click with detail 0
    if (e.detail !== 0) return;
    const s = sim.current;
    if (reducedRef.current) { bumpQi(); return; }
    s.omega += (s.theta >= 0 ? 1 : -1) * 1.7;
    s.phase = s.omega >= 0 ? Math.PI / 2 : -Math.PI / 2;
    s.prevTheta = s.theta;
    if (audioRef.current) audioRef.current.chime();
  };

  const cssVars = {
    '--bg-a': palette.bgA,
    '--fg-a': palette.fgA,
    '--bg-b': palette.bgB,
    '--fg-b': palette.fgB,
    '--tile': palette.tile,
    '--tile-hi': palette.tileHi,
    '--mark': palette.mark
  };

  return (
    <section
      className={`hero${config.wipe ? '' : ' wipe-off'}${reduced ? ' is-reduced' : ''}`}
      id="top"
      ref={stageRef}
      style={cssVars}
      data-qi={safeQi}
      data-palette={palette.id}
      aria-label={`${config.brand} — swinging pendulum hero`}
    >
      {/* QUESTION WORLD — bright side, full bleed */}
      <div className="hero-world world-q" aria-hidden="true">
        <div className="hero-copy">
          <div className="hero-lines q-lines" key={`q-${safeQi}-${question}`}>
            {qLines.map((ln, i) => (
              <span className="hero-line" key={i} style={{ '--d': `${i * 55}ms` }}>{ln}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ANSWER WORLD — contrast side, clipped to the left of the cord line */}
      <div className="hero-world world-a" ref={worldARef} aria-hidden="true">
        <div className="hero-copy">
          <div className="hero-lines a-lines" key={`a-${config.answer}`}>
            {aLines.map((ln, i) => (
              <span className="hero-line" key={i} style={{ '--d': `${i * 55}ms` }}>{ln}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-shadow" ref={shadowRef} aria-hidden="true" />

      <svg className="hero-cord" aria-hidden="true" focusable="false">
        <line ref={lineRef} x1="720" y1="-4" x2="720" y2="500" />
        <circle ref={pinRef} cx="720" cy="0" r="3.6" />
      </svg>

      <button
        type="button"
        ref={tileRef}
        className="hero-tile"
        aria-label="Pendulum tile — drag to swing it, click to nudge, or use the left and right arrow keys"
        aria-roledescription="draggable pendulum"
        title="Drag or click the tile"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onKeyDown={onKeyDown}
        onClick={onClick}
      >
        <span className="tile-face" aria-hidden="true">
          <span className="tile-letter">{markLetter}</span>
        </span>
        <span className="tile-grommet" aria-hidden="true" />
        <span className={`tile-hint${hint ? '' : ' is-gone'}`} aria-hidden="true">drag</span>
      </button>

      <h1 className="sr-only">
        {config.brand} — Brand &amp; Motion Studio. {question} {config.answer}
      </h1>

      <div className="hero-ui">
        <Header
          brand={config.brand}
          activePreset={activePreset}
          onPreset={onPreset}
          audioOn={audio.enabled}
          onToggleAudio={audio.toggle}
          onTalk={onTalk}
        />

        <div className="hero-foot">
          <span className="hero-tag">{config.tagline}</span>
          <a
            className="hero-site"
            href="#work"
            onClick={(e) => { e.preventDefault(); onScrollWork(); }}
          >
            {config.site} <span aria-hidden="true">↓</span>
          </a>
        </div>

        <button
          type="button"
          className="hero-customise"
          aria-expanded={customiseOpen}
          aria-controls="customise-drawer"
          onClick={onOpenCustomise}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M2 5h7M12 5h2M2 11h2M7 11h7" />
            <circle cx="10.5" cy="5" r="1.8" />
            <circle cx="5.5" cy="11" r="1.8" />
          </svg>
          <span>Customise</span>
        </button>
      </div>
    </section>
  );
}
