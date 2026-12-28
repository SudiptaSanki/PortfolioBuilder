import { useEffect, useRef } from 'react';
import { telemetry } from '../lib/telemetry.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

/* Live Coordinate Void — a fixed full-viewport canvas behind the page.
   Hairline 8-column grid with tiny numbered node ticks, baked once to an
   offscreen plate. Each frame blits the plate and adds three quiet live marks:
   a hairline crosshair that follows the pointer (or drifts slowly when idle),
   short ruler ticks along both crosshair lines, and one small vermilion ring on
   the nearest grid intersection. No text is drawn on the canvas; the X / Y
   readout lives in a single muted mono line at the bottom-left edge of the
   chrome. Under prefers-reduced-motion it paints one static frame and stops. */

const COLS = 8;

export default function GridCanvas() {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const plate = document.createElement('canvas');
    const pctx = plate.getContext('2d');

    let w = 0;
    let h = 0;
    let dpr = 1;
    let colW = 0;
    let rowH = 0;
    let rows = 0;
    let raf = 0;
    let running = true;
    let resizeT = 0;

    const pointer = {
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      vel: 0,
      lastMove: -1e9,
      lastT: 0,
      moved: false
    };

    function paintPlate() {
      pctx.clearRect(0, 0, w, h);
      pctx.lineWidth = 1;
      pctx.strokeStyle = 'rgba(30, 34, 43, 0.92)';
      pctx.beginPath();
      for (let i = 1; i < COLS; i += 1) {
        const x = Math.round(i * colW) + 0.5;
        pctx.moveTo(x, 0);
        pctx.lineTo(x, h);
      }
      for (let j = 1; j <= rows; j += 1) {
        const y = Math.round(j * rowH) + 0.5;
        pctx.moveTo(0, y);
        pctx.lineTo(w, y);
      }
      pctx.stroke();

      /* tiny dots on every intersection, sparse muted numbers on alternate rows */
      pctx.font = '500 8px "JetBrains Mono", ui-monospace, monospace';
      for (let i = 0; i <= COLS; i += 1) {
        for (let j = 0; j <= rows; j += 1) {
          const x = Math.round(i * colW);
          const y = Math.round(j * rowH);
          if (y > h + 2) continue;
          pctx.fillStyle = 'rgba(255, 59, 31, 0.28)';
          pctx.beginPath();
          pctx.arc(x, y, 1.1, 0, Math.PI * 2);
          pctx.fill();

          if (i % 2 === 0 && j % 2 === 0 && y > 10 && y < h - 8) {
            const label = String(Math.min(799, 36 + j * 67 + i * 3)).padStart(3, '0');
            pctx.fillStyle = 'rgba(255, 59, 31, 0.27)';
            pctx.textAlign = i === COLS ? 'right' : 'left';
            pctx.fillText(label, i === COLS ? x - 7 : x + 7, y - 6);
          }
        }
      }
    }

    function layout() {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      plate.width = canvas.width;
      plate.height = canvas.height;
      pctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      colW = w / COLS;
      rowH = Math.max(74, Math.min(94, Math.round(h / 10)));
      rows = Math.ceil(h / rowH) + 1;

      if (!pointer.moved) {
        pointer.x = w * 0.5;
        pointer.y = h * 0.46;
        pointer.tx = pointer.x;
        pointer.ty = pointer.y;
      }
      paintPlate();
      if (reduce) drawFrame(performance.now(), true);
    }

    function drawFrame(now, still) {
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(plate, 0, 0, w, h);

      const t = now * 0.001;
      if (!still && (!pointer.moved || now - pointer.lastMove > 2200)) {
        pointer.tx = w * (0.5 + 0.34 * Math.sin(now * 0.00021));
        pointer.ty = h * (0.47 + 0.26 * Math.cos(now * 0.00017));
      }
      const k = still ? 1 : 0.11;
      pointer.x += (pointer.tx - pointer.x) * k;
      pointer.y += (pointer.ty - pointer.y) * k;
      if (!still) pointer.vel *= 0.93;

      const px = pointer.x;
      const py = pointer.y;

      telemetry.x = Math.round(px);
      telemetry.y = Math.round(py);
      telemetry.vel = Math.round(pointer.vel * 10) / 10;

      /* hairline crosshair */
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(255, 59, 31, 0.16)';
      ctx.beginPath();
      ctx.moveTo(Math.round(px) + 0.5, 0);
      ctx.lineTo(Math.round(px) + 0.5, h);
      ctx.moveTo(0, Math.round(py) + 0.5);
      ctx.lineTo(w, Math.round(py) + 0.5);
      ctx.stroke();

      /* whisper-quiet ruler ticks along both lines */
      ctx.strokeStyle = 'rgba(255, 59, 31, 0.17)';
      ctx.beginPath();
      for (let y = 12, n = 0; y < h; y += 24, n += 1) {
        const len = n % 5 === 0 ? 4.5 : 2;
        ctx.moveTo(px - len, Math.round(y) + 0.5);
        ctx.lineTo(px + len, Math.round(y) + 0.5);
      }
      for (let x = 12, n = 0; x < w; x += 24, n += 1) {
        const len = n % 5 === 0 ? 4.5 : 2;
        ctx.moveTo(Math.round(x) + 0.5, py - len);
        ctx.lineTo(Math.round(x) + 0.5, py + len);
      }
      ctx.stroke();

      /* nearest intersection node: small ring + dot, faint glow only */
      const ni = Math.max(0, Math.min(COLS, Math.round(px / colW)));
      const nj = Math.max(0, Math.min(rows - 1, Math.round(py / rowH)));
      const nx = ni * colW;
      const ny = nj * rowH;
      const pulse = 0.5 + 0.5 * Math.sin(t * 3.6);

      for (let di = -1; di <= 1; di += 1) {
        for (let dj = -1; dj <= 1; dj += 1) {
          if (di === 0 && dj === 0) continue;
          const ai = ni + di;
          const aj = nj + dj;
          if (ai < 0 || ai > COLS || aj < 0 || aj >= rows) continue;
          const gx = ai * colW;
          const gy = aj * rowH;
          const d = Math.hypot(gx - px, gy - py);
          const near = Math.max(0, 1 - d / 150);
          if (near <= 0.03) continue;
          ctx.fillStyle = `rgba(255, 59, 31, ${(0.18 + near * 0.34).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(gx, gy, 1.4 + near * 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const glowR = 26 + pulse * 4;
      const grad = ctx.createRadialGradient(nx, ny, 0, nx, ny, glowR);
      grad.addColorStop(0, 'rgba(255, 59, 31, 0.2)');
      grad.addColorStop(1, 'rgba(255, 59, 31, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(nx, ny, glowR, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 59, 31, 0.6)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(nx, ny, 8 + pulse * 1.6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#FF6A4D';
      ctx.beginPath();
      ctx.arc(nx, ny, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }

    const tick = (now) => {
      if (!running) return;
      /* the case / commission / CV sheets cover the viewport; skip painting behind them */
      if (!document.hidden && !document.body.classList.contains('modal-open')) drawFrame(now, false);
      raf = window.requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      const now = performance.now();
      if (pointer.moved) {
        const dx = e.clientX - pointer.tx;
        const dy = e.clientY - pointer.ty;
        const dist = Math.hypot(dx, dy);
        const dt = Math.max(4, now - (pointer.lastT || now - 16));
        const inst = Math.min(64, (dist / dt) * 16);
        pointer.vel = pointer.vel * 0.5 + inst * 0.5;
      }
      pointer.lastT = now;
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      pointer.lastMove = now;
      pointer.moved = true;
    };

    const onResize = () => {
      window.clearTimeout(resizeT);
      resizeT = window.setTimeout(layout, 110);
    };

    layout();
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', onResize);
    if (!reduce) raf = window.requestAnimationFrame(tick);

    return () => {
      running = false;
      window.cancelAnimationFrame(raf);
      window.clearTimeout(resizeT);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
    };
  }, [reduce]);

  return <canvas ref={ref} className="grid-canvas" aria-hidden="true" data-grid-canvas />;
}
