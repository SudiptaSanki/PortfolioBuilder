'use client';

import { useEffect, useRef, useState } from 'react';
import { LOADER_PATTERNS } from '../lib/data';
import { useReducedMotion } from './useReducedMotion';

const GRID = 11;
const STAGE = 176; // CSS px, square

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(a, b, v) {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function brightness(pattern, gx, gy, t) {
  const x = gx - 5;
  const y = gy - 5;
  switch (pattern) {
    case 'orbit': {
      const R = 3.35;
      let b = 0.04;
      for (let k = 0; k < 3; k++) {
        const a = t * 1.15 + (k * Math.PI * 2) / 3;
        const sx = R * Math.cos(a);
        const sy = R * Math.sin(a);
        const d2 = (x - sx) * (x - sx) + (y - sy) * (y - sy);
        b = Math.max(b, Math.exp(-d2 / 1.15));
      }
      const r = Math.hypot(x, y);
      b += 0.06 * Math.exp(-((r - R) * (r - R)) / 1.4);
      return clamp01(b);
    }
    case 'wave': {
      const raw = (Math.sin(x * 0.92 + t * 2.6) * Math.cos(y * 0.72 - t * 1.7) + 1) / 2;
      return clamp01(Math.pow(raw, 1.65));
    }
    case 'pulse': {
      const r = Math.hypot(x, y);
      const wave = Math.max(0, Math.sin(r * 1.45 - t * 3.05));
      const decay = Math.exp(-r * 0.17);
      const core = Math.exp(-r * r * 0.32) * (0.55 + 0.45 * Math.sin(t * 2.8));
      return clamp01(wave * decay * 0.95 + core * 0.62);
    }
    case 'cascade':
    default: {
      const d = (gx + gy) / (GRID * 2 - 2);
      const u = (((d - t * 0.3) % 1) + 1) % 1;
      const dist = u * (GRID * 2 - 2);
      return clamp01(Math.exp(-dist * 0.34));
    }
  }
}

function draw(ctx, pattern, t) {
  ctx.clearRect(0, 0, STAGE, STAGE);
  const pitch = STAGE / GRID;
  for (let gy = 0; gy < GRID; gy++) {
    for (let gx = 0; gx < GRID; gx++) {
      const b = brightness(pattern, gx, gy, t);
      const cx = (gx + 0.5) * pitch;
      const cy = (gy + 0.5) * pitch;
      const radius = 1.45 + 3.35 * b;
      const mix = smoothstep(0.52, 0.94, b);
      const r = Math.round(226 + (214 - 226) * mix);
      const g = Math.round(229 + (247 - 229) * mix);
      const bl = Math.round(236 + (90 - 236) * mix);
      const alpha = 0.14 + 0.86 * Math.pow(b, 0.78);
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r},${g},${bl},${alpha.toFixed(3)})`;
      ctx.fill();
    }
  }
}

export default function DotMatrixDemo() {
  const reduced = useReducedMotion();
  const [pattern, setPattern] = useState('orbit');
  const canvasRef = useRef(null);
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(STAGE * dpr);
    canvas.height = Math.round(STAGE * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let raf = 0;
    let visible = true;
    let start = 0;
    const meta = LOADER_PATTERNS.find((p) => p.id === pattern);

    const tick = (now) => {
      if (!start) start = now;
      const t = (now - start) / 1000;
      draw(ctx, pattern, t);
      if (meta) canvas.setAttribute('aria-label', `Dot-matrix ${meta.name} loader animation, 11 by 11 grid`);
      if (!reducedRef.current && visible) raf = requestAnimationFrame(tick);
    };

    if (reducedRef.current) {
      draw(ctx, pattern, 1.12);
      if (meta) canvas.setAttribute('aria-label', `Dot-matrix ${meta.name} loader, static frame`);
      return () => cancelAnimationFrame(raf);
    }

    let io = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          const wasVisible = visible;
          visible = entry.isIntersecting;
          if (visible && !wasVisible) {
            raf = requestAnimationFrame(tick);
          }
        },
        { threshold: 0.05 }
      );
      io.observe(canvas);
    }
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      if (io) io.disconnect();
    };
  }, [pattern, reduced]);

  const active = LOADER_PATTERNS.find((p) => p.id === pattern) || LOADER_PATTERNS[0];

  return (
    <article
      className="bento-card lab"
      id="loader-demo"
      data-testid="loader-demo"
      data-pattern={pattern}
      aria-labelledby="lab-title"
      tabIndex={-1}
      data-reveal
    >
      <header className="card-head">
        <div className="card-head__text">
          <p className="card-label">Kova Lab / Motion</p>
          <h3 className="card-title" id="lab-title">
            Dot-matrix loader lab
          </h3>
        </div>
        <span className="card-head__meta mono" aria-hidden="true">
          121 dots
        </span>
      </header>

      <div className="lab__stage">
        <canvas
          ref={canvasRef}
          className="lab__canvas"
          style={{ width: STAGE, height: STAGE }}
          role="img"
          aria-label={`Dot-matrix ${active.name} loader animation, 11 by 11 grid`}
          data-testid="lab-canvas"
        />
      </div>

      <div className="seg" role="group" aria-label="Loader pattern" data-testid="lab-seg">
        {LOADER_PATTERNS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`seg__btn${pattern === p.id ? ' is-active' : ''}`}
            aria-pressed={pattern === p.id}
            onClick={() => setPattern(p.id)}
            data-testid={`loader-${p.id}`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <p className="lab__caption" data-testid="lab-caption" aria-live="polite">
        {active.caption}
      </p>
    </article>
  );
}
