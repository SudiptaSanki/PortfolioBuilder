'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Rotate3d } from 'lucide-react';
import { TOKEN_ROWS } from '../lib/data';
import { useReducedMotion } from './useReducedMotion';

const STAGE = 168; // CSS px, square
const N_POINTS = 84;
const EDGE_COS = 0.9; // connect near neighbours into a geodesic mesh

function buildSphere() {
  const pts = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N_POINTS; i++) {
    const y = 1 - (i / (N_POINTS - 1)) * 2;
    const rad = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = i * golden;
    pts.push([Math.cos(theta) * rad, y, Math.sin(theta) * rad]);
  }
  const edges = [];
  for (let i = 0; i < N_POINTS; i++) {
    for (let j = i + 1; j < N_POINTS; j++) {
      const d = pts[i][0] * pts[j][0] + pts[i][1] * pts[j][1] + pts[i][2] * pts[j][2];
      if (d > EDGE_COS) edges.push([i, j]);
    }
  }
  return { pts, edges };
}

const SPHERE = buildSphere();

function renderSphere(ctx, yaw, pitch) {
  ctx.clearRect(0, 0, STAGE, STAGE);
  const cx = STAGE / 2;
  const cy = STAGE / 2;
  const R = 62;
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);

  const proj = new Array(N_POINTS);
  for (let i = 0; i < N_POINTS; i++) {
    const [x, y, z] = SPHERE.pts[i];
    const x1 = x * cosY + z * sinY;
    const z1 = -x * sinY + z * cosY;
    const y2 = y * cosP - z1 * sinP;
    const z2 = y * sinP + z1 * cosP;
    const persp = 2.6 / (2.6 - z2);
    proj[i] = [cx + x1 * R * persp, cy + y2 * R * persp, z2];
  }

  // geodesic edges, alpha by depth
  ctx.lineWidth = 0.7;
  for (let e = 0; e < SPHERE.edges.length; e++) {
    const [a, b] = SPHERE.edges[e];
    const pa = proj[a];
    const pb = proj[b];
    const depth = (pa[2] + pb[2] + 2) / 4;
    const alpha = 0.035 + 0.3 * depth * depth;
    ctx.beginPath();
    ctx.moveTo(pa[0], pa[1]);
    ctx.lineTo(pb[0], pb[1]);
    ctx.strokeStyle = `rgba(226,229,236,${alpha.toFixed(3)})`;
    ctx.stroke();
  }

  // nodes: dim back points, crisp front points, one citron pole node
  for (let i = 0; i < N_POINTS; i++) {
    const p = proj[i];
    const depth = (p[2] + 1) / 2;
    if (i === 0) {
      ctx.beginPath();
      ctx.arc(p[0], p[1], 3.3, 0, Math.PI * 2);
      ctx.fillStyle = '#D6F75A';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p[0], p[1], 7.5, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(214,247,90,0.35)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    } else {
      const alpha = 0.12 + 0.72 * depth;
      ctx.beginPath();
      ctx.arc(p[0], p[1], 0.9 + 0.9 * depth, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(236,238,243,${alpha.toFixed(3)})`;
      ctx.fill();
    }
  }
}

export default function TokenSphereDemo() {
  const reduced = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const [announce, setAnnounce] = useState('');
  const canvasRef = useRef(null);
  const tokenRef = useRef(null);
  const stateRef = useRef({
    yaw: 0.62,
    pitch: -0.32,
    vYaw: 0.0045,
    vPitch: 0,
    dragging: false,
    pointerId: null,
    lastX: 0,
    lastY: 0,
    startX: 0,
    startY: 0,
    moved: false,
    suppressClick: false,
  });
  const reducedRef = useRef(reduced);
  const flippedRef = useRef(flipped);
  const drawRef = useRef(() => {});
  reducedRef.current = reduced;
  flippedRef.current = flipped;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(STAGE * dpr);
    canvas.height = Math.round(STAGE * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const draw = () => {
      const s = stateRef.current;
      renderSphere(ctx, s.yaw, s.pitch);
    };
    drawRef.current = draw;
    draw();

    if (reducedRef.current) return undefined;

    let raf = 0;
    let visible = true;
    const tick = () => {
      const s = stateRef.current;
      if (!s.dragging) {
        s.yaw += s.vYaw;
        s.pitch = Math.max(-1.2, Math.min(1.2, s.pitch + s.vPitch));
        s.vYaw *= 0.955;
        s.vPitch *= 0.94;
        if (Math.abs(s.vYaw) < 0.0022 && !flippedRef.current) s.vYaw += (0.0042 - s.vYaw) * 0.02;
        if (Math.abs(s.vYaw) < 0.0004) s.vYaw = 0.0042;
      }
      draw();
      if (visible) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    let io = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          const was = visible;
          visible = entry.isIntersecting;
          if (visible && !was) raf = requestAnimationFrame(tick);
        },
        { threshold: 0.05 }
      );
      io.observe(canvas);
    }
    return () => {
      cancelAnimationFrame(raf);
      if (io) io.disconnect();
    };
  }, [reduced]);

  const onPointerDown = (e) => {
    if (flippedRef.current) return;
    if (e.button != null && e.button !== 0) return;
    const s = stateRef.current;
    s.dragging = true;
    s.pointerId = e.pointerId;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    s.startX = e.clientX;
    s.startY = e.clientY;
    s.moved = false;
    s.vYaw = 0;
    s.vPitch = 0;
    try {
      tokenRef.current?.setPointerCapture(e.pointerId);
    } catch (_) {}
  };

  const onPointerMove = (e) => {
    const s = stateRef.current;
    if (!s.dragging || e.pointerId !== s.pointerId) return;
    const dx = e.clientX - s.lastX;
    const dy = e.clientY - s.lastY;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    if (Math.hypot(e.clientX - s.startX, e.clientY - s.startY) > 5) s.moved = true;
    s.yaw += dx * 0.0092;
    s.pitch = Math.max(-1.2, Math.min(1.2, s.pitch + dy * 0.0068));
    s.vYaw = Math.max(-0.09, Math.min(0.09, dx * 0.0055));
    s.vPitch = Math.max(-0.05, Math.min(0.05, dy * 0.0035));
    if (reducedRef.current) drawRef.current();
  };

  const endDrag = (e) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    if (e && e.pointerId != null && e.pointerId !== s.pointerId) return;
    s.dragging = false;
    try {
      if (e && s.pointerId != null) tokenRef.current?.releasePointerCapture(s.pointerId);
    } catch (_) {}
    s.pointerId = null;
    if (s.moved) {
      s.suppressClick = true;
      setTimeout(() => {
        s.suppressClick = false;
      }, 60);
    }
  };

  const onClick = useCallback(() => {
    const s = stateRef.current;
    if (s.suppressClick) {
      s.suppressClick = false;
      return;
    }
    setFlipped((prev) => {
      const next = !prev;
      setAnnounce(
        next
          ? 'Atlas design-system metrics revealed: 1,284 tokens, 214 components, 32 motion curves.'
          : 'Token sphere facing forward. Drag to spin.'
      );
      return next;
    });
  }, []);

  return (
    <article
      className="bento-card token-card"
      id="token-demo"
      data-testid="token-demo"
      data-flipped={flipped ? 'true' : 'false'}
      aria-labelledby="token-title"
      tabIndex={-1}
      data-reveal
    >
      <header className="card-head">
        <div className="card-head__text">
          <p className="card-label">Atlas / Design tokens</p>
          <h3 className="card-title" id="token-title">
            Spin to reveal
          </h3>
        </div>
        <Rotate3d size={17} strokeWidth={1.75} className="card-head__icon" aria-hidden="true" />
      </header>

      <button
        type="button"
        ref={tokenRef}
        className={`token${flipped ? ' is-flipped' : ''}`}
        onClick={onClick}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        aria-pressed={flipped}
        aria-label={
          flipped
            ? 'Atlas design-token sphere. Showing design-system metrics. Activate to flip back.'
            : 'Atlas design-token sphere. Drag to spin, activate to reveal design-system metrics.'
        }
        data-testid="token-btn"
      >
        <span className="token__halo" aria-hidden="true" />
        <span className="token__inner">
          <span className="token__face token__front">
            <canvas
              ref={canvasRef}
              className="token__canvas"
              style={{ width: STAGE, height: STAGE }}
              role="img"
              aria-label="Geodesic wireframe sphere of Atlas design tokens"
              data-testid="token-canvas"
            />
            <span className="token__hint">
              <Rotate3d size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Drag to spin, click to flip</span>
            </span>
          </span>

          <span className="token__face token__back" data-testid="token-metrics" aria-hidden={!flipped}>
            <span className="token__back-head">
              <span className="mono token__back-eyebrow">Atlas, v4.2</span>
              <span className="token__back-title">Design-system metrics</span>
            </span>
            <span className="token__rows">
              {TOKEN_ROWS.map((r) => (
                <span className="token__row" key={r.k}>
                  <span className="token__row-k">{r.k}</span>
                  <span className="token__row-v mono">{r.v}</span>
                </span>
              ))}
            </span>
            <span className="token__hint">
              <Rotate3d size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Click to flip back</span>
            </span>
          </span>
        </span>
      </button>

      <p className="sr-only" role="status" aria-live="polite">
        {announce}
      </p>
    </article>
  );
}
