'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { PALETTES, PROMPTS } from '../lib/data';
import { useClub } from './ClubProvider';

const MAX_ANGLE = 0.36; // radians (~20.6°) — keeps the diagonal wipe and crest clear of the words
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export default function PendulumHero() {
  const { palette, setPalette } = useClub();
  const heroRef = useRef(null);
  const armRef = useRef(null);
  const medalRef = useRef(null);
  const cordRef = useRef(null);
  const clipRef = useRef(null);
  const applyRef = useRef(null);

  const [wipe, setWipe] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [promptIdx, setPromptIdx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [reduced, setReduced] = useState(false);

  const stateRef = useRef({
    theta: 0.24,
    omega: -0.24,
    dragging: false,
    reduced: false,
    wipe: true,
    speed: 1,
    lastAng: 0,
    lastT: 0,
    vel: 0,
    prevT: 0,
    cord: 300,
    touched: false,
    w: 1440,
    h: 900,
  });

  /* Reduced-motion preference */
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      const on = mq.matches;
      setReduced(on);
      const s = stateRef.current;
      s.reduced = on;
      if (on) {
        s.theta = s.w < 1000 ? 0.08 : 0.24;
        s.omega = 0;
        s.dragging = false;
        setDragging(false);
      } else {
        s.prevT = 0;
      }
      applyRef.current?.();
    };
    sync();
    if (mq.addEventListener) mq.addEventListener('change', sync);
    else mq.addListener(sync);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', sync);
      else mq.removeListener(sync);
    };
  }, []);

  /* Sync customiser state into the physics ref */
  useEffect(() => {
    stateRef.current.wipe = wipe;
    applyRef.current?.();
  }, [wipe]);

  useEffect(() => {
    stateRef.current.speed = speed;
  }, [speed]);

  /* Physics, resize, and rAF loop */
  useEffect(() => {
    const hero = heroRef.current;
    const clip = clipRef.current;
    const medal = medalRef.current;
    if (!hero) return undefined;
    const s = stateRef.current;
    let raf = 0;
    let mounted = true;

    const apply = () => {
      // CSS clockwise rotation swings a downward vector to the LEFT, so negate theta:
      // positive theta = crest swings right, matching the clip-path boundary below.
      if (armRef.current) armRef.current.style.transform = `rotate(${(-s.theta).toFixed(4)}rad)`;
      if (medal) {
        const sx = Math.sin(s.theta) * 22 - 6;
        const sy = 28 + (1 - Math.cos(s.theta)) * 26;
        const sb = 34 + Math.abs(s.theta) * 22;
        medal.style.setProperty('--sx', `${sx.toFixed(1)}px`);
        medal.style.setProperty('--sy', `${sy.toFixed(1)}px`);
        medal.style.setProperty('--sb', `${sb.toFixed(1)}px`);
      }
      if (clip) {
        if (s.wipe) {
          const pivotX = s.w / 2;
          const tan = Math.tan(s.theta);
          const slack = s.w < 1000 ? 0.35 : 1;
          const cordY = s.cord;
          let poly;
          if (slack < 1 && cordY > 20 && cordY < s.h * 0.6) {
            // The crease sits behind the crest, so the wipe still starts on the cord
            // but sweeps gently below it on narrow stages — both words stay readable.
            const medX = pivotX + tan * cordY;
            const xBottom = medX + tan * slack * (s.h - cordY);
            poly = `polygon(0px 0px, ${pivotX.toFixed(1)}px 0px, ${medX.toFixed(1)}px ${cordY.toFixed(1)}px, ${xBottom.toFixed(1)}px ${s.h.toFixed(1)}px, 0px ${s.h.toFixed(1)}px)`;
          } else {
            const xBottom = pivotX + tan * s.h;
            poly = `polygon(0px 0px, ${pivotX.toFixed(1)}px 0px, ${xBottom.toFixed(1)}px ${s.h.toFixed(1)}px, 0px ${s.h.toFixed(1)}px)`;
          }
          clip.style.clipPath = poly;
          clip.style.webkitClipPath = poly;
          clip.style.opacity = '1';
        } else {
          clip.style.clipPath = 'polygon(0px 0px, 0px 0px, 0px 0px, 0px 0px)';
          clip.style.webkitClipPath = clip.style.clipPath;
          clip.style.opacity = '0';
        }
      }
    };
    applyRef.current = apply;

    const measure = () => {
      const r = hero.getBoundingClientRect();
      s.w = Math.max(1, r.width);
      s.h = Math.max(1, r.height);
      s.cord = cordRef.current ? cordRef.current.offsetHeight : 300;
      apply();
    };
    measure();

    // Narrow stages open with a smaller idle swing so both words stay readable.
    if (!s.reduced && !s.touched && s.w < 1000) {
      const a = s.w < 700 ? 0.09 : 0.16;
      s.theta = a;
      s.omega = -a;
      apply();
    }

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (ro) ro.observe(hero);
    window.addEventListener('resize', measure);

    const step = (t) => {
      if (!mounted) return;
      raf = requestAnimationFrame(step);
      if (s.reduced) return;
      if (s.dragging) {
        s.prevT = t;
        return;
      }
      if (!s.prevT) s.prevT = t;
      const dt = clamp((t - s.prevT) / 1000, 0, 0.033);
      s.prevT = t;
      if (dt <= 0) return;
      const sub = 2;
      const hStep = dt / sub;
      const k = 7.4 * s.speed * s.speed;
      const damp = 0.22;
      for (let i = 0; i < sub; i += 1) {
        const alpha = -k * Math.sin(s.theta) - damp * s.omega;
        s.omega += alpha * hStep;
        s.theta += s.omega * hStep;
      }
      if (s.theta > MAX_ANGLE) {
        s.theta = MAX_ANGLE;
        s.omega *= -0.5;
      } else if (s.theta < -MAX_ANGLE) {
        s.theta = -MAX_ANGLE;
        s.omega *= -0.5;
      }
      apply();
    };
    raf = requestAnimationFrame(step);

    return () => {
      mounted = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', measure);
      if (ro) ro.disconnect();
    };
  }, []);

  /* Cycle the prompt on the wipe layer */
  useEffect(() => {
    if (reduced) return undefined;
    const id = window.setInterval(() => {
      setPromptIdx((i) => (i + 1) % PROMPTS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [reduced]);

  const updateAngle = useCallback((cx, cy, reset) => {
    const hero = heroRef.current;
    if (!hero) return;
    const s = stateRef.current;
    const r = hero.getBoundingClientRect();
    const dx = cx - (r.left + r.width / 2);
    const dy = Math.max(48, cy - r.top);
    let ang = Math.atan2(dx, dy);
    ang = clamp(ang, -MAX_ANGLE, MAX_ANGLE);
    const now = performance.now();
    if (reset) {
      s.lastAng = ang;
      s.vel = 0;
    } else {
      const dt = Math.max(8, now - s.lastT) / 1000;
      const d = ang - s.lastAng;
      s.vel = s.vel * 0.55 + (d / dt) * 0.45;
      s.lastAng = ang;
    }
    s.lastT = now;
    s.theta = ang;
    if (!s.reduced) s.omega = 0;
    applyRef.current?.();
  }, []);

  const onDown = (e) => {
    e.preventDefault();
    const s = stateRef.current;
    s.touched = true;
    s.dragging = true;
    s.prevT = 0;
    setDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (err) {
      /* older Safari */
    }
    updateAngle(e.clientX, e.clientY, true);
  };

  const onMove = (e) => {
    if (!stateRef.current.dragging) return;
    updateAngle(e.clientX, e.clientY, false);
  };

  const endDrag = (e) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    s.dragging = false;
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    } catch (err) {
      /* ignore */
    }
    if (s.reduced) {
      s.omega = 0;
    } else {
      s.omega = clamp(s.vel, -5.2, 5.2);
      s.prevT = performance.now();
    }
    applyRef.current?.();
  };

  const onKeyDown = (e) => {
    const s = stateRef.current;
    s.touched = true;
    if (e.key === 'Home') {
      e.preventDefault();
      s.theta = 0;
      s.omega = 0;
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (s.reduced) s.theta = 0.24;
      else s.omega += 2;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      const dir = e.key === 'ArrowLeft' ? -1 : 1;
      if (s.reduced) s.theta = clamp(s.theta + dir * 0.12, -MAX_ANGLE, MAX_ANGLE);
      else s.omega += dir * 1.2;
    } else {
      return;
    }
    applyRef.current?.();
  };

  const prompt = PROMPTS[reduced ? 0 : promptIdx];

  return (
    <section
      className={`hero${dragging ? ' is-dragging' : ''}${wipe ? '' : ' is-plain'}`}
      ref={heroRef}
      aria-labelledby="hero-title"
      data-testid="hero"
    >
      <div className="hero__layer hero__layer--base" aria-hidden="true">
        <span className="hero__word hero__word--right">
          WE GOT
          <br />
          YOU.
        </span>
      </div>

      <div className="hero__layer hero__layer--wipe" ref={clipRef} aria-hidden="true">
        <span key={prompt.id} className="hero__word hero__word--left">
          {prompt.lines[0]}
          <br />
          {prompt.lines[1]}
        </span>
      </div>

      <div className="hero__grain" aria-hidden="true" />

      <h1 id="hero-title" className="sr-only">
        Iron &amp; Pulse — we got you. Need a plan? Need motivation? Short on time? New to lifting?
      </h1>

      <div className="pendulum">
        <span className="pendulum__clamp" aria-hidden="true" />
        <div className="pendulum__arm" ref={armRef}>
          <span className="pendulum__cord" ref={cordRef} aria-hidden="true" />
          <button
            type="button"
            ref={medalRef}
            className="pendulum__medal"
            aria-label="Iron & Pulse crest — drag to swing, or use arrow keys"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onKeyDown={onKeyDown}
            data-testid="pendulum-medal"
          >
            <span className="pendulum__grommet" aria-hidden="true" />
            <span className="pendulum__gloss" aria-hidden="true" />
            <span className="pendulum__crest" aria-hidden="true">IP</span>
          </button>
        </div>
        <p className="hero__hint" aria-hidden="true">DRAG THE CREST · THROW IT</p>
      </div>

      <div className="hero__dock">
        <div className="hero__intro">
          <p className="hero__kicker">
            <span className="hero__dot" aria-hidden="true" />
            IRON &amp; PULSE · STRENGTH CLUB
          </p>
          <p className="hero__lede">Six programs. Seven days free.</p>
          <div className="hero__ctas">
            <a href="/trial/" className="btn btn--solid" data-testid="hero-cta-trial">
              Start free week
            </a>
            <a href="/programs/" className="btn btn--ghost" data-testid="hero-cta-programs">
              See programs
            </a>
          </div>
        </div>

        <div className="customiser" role="group" aria-label="Hero quick customiser">
          <label className="customiser__toggle">
            <span className="customiser__label">Cord wipe</span>
            <input
              type="checkbox"
              checked={wipe}
              onChange={(e) => setWipe(e.target.checked)}
              data-testid="wipe-toggle"
            />
            <span className="switch" aria-hidden="true" />
          </label>

          <label className="customiser__range">
            <span className="customiser__label">
              Swing <b>{speed.toFixed(1)}×</b>
            </span>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={speed}
              style={{ '--fill': `${((speed - 0.5) / 1.5) * 100}%` }}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              aria-label="Swing speed"
              data-testid="speed-range"
            />
          </label>

          <div className="customiser__palettes" role="group" aria-label="Club palette">
            {PALETTES.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`swatch${palette === p.id ? ' is-on' : ''}`}
                style={{ '--sw': p.dot }}
                onClick={() => setPalette(p.id)}
                aria-pressed={palette === p.id}
                aria-label={`${p.label} palette`}
                title={p.label}
                data-testid={`palette-${p.id}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
