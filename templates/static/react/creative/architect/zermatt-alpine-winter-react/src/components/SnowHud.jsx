import { useEffect, useRef, useState } from 'react';

/* --------------------------------------------------------------------------
   L2 — Snowfall & contour HUD canvas (Z −90px).
   Draws slow topographic contour lines and drifting snow over the hero plate.
   Pauses when scrolled off-screen or the tab is hidden; under
   prefers-reduced-motion it renders one static frame (no rAF loop).
   -------------------------------------------------------------------------- */

function makeFlakes(w, h, n) {
  let seed = 47;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const flakes = [];
  for (let i = 0; i < n; i += 1) {
    flakes.push({
      x: rnd() * w,
      y: rnd() * h,
      r: 0.7 + rnd() * 1.9,
      vy: 14 + rnd() * 30,
      sway: 8 + rnd() * 22,
      phase: rnd() * Math.PI * 2,
      alpha: 0.22 + rnd() * 0.55
    });
  }
  return flakes;
}

function drawFrame(ctx, w, h, flakes, t, drift) {
  ctx.clearRect(0, 0, w, h);

  /* Contour lines — slow topographic isolines */
  ctx.lineWidth = 1;
  for (let k = 0; k < 8; k += 1) {
    ctx.beginPath();
    const base = h * (0.08 + k * 0.12);
    const amp = 16 + k * 2.4;
    for (let x = -20; x <= w + 20; x += 22) {
      const y =
        base +
        amp * Math.sin(x * 0.0034 + k * 0.85 + drift + t * 0.05) +
        amp * 0.45 * Math.sin(x * 0.0081 - k * 1.6 + drift * 0.6);
      if (x === -20) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = k === 2 || k === 5 ? 'rgba(56,189,248,0.20)' : 'rgba(241,245,249,0.11)';
    ctx.stroke();
  }

  /* Snowfall */
  for (let i = 0; i < flakes.length; i += 1) {
    const f = flakes[i];
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(241,245,249,${f.alpha.toFixed(3)})`;
    ctx.fill();
  }
}

export default function SnowHud({ reduced }) {
  const canvasRef = useRef(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let flakes = [];
    let raf = 0;
    let last = 0;
    let t = 0;
    let visible = true;
    let inView = true;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(130, Math.max(48, (w * h) / 14000)));
      flakes = makeFlakes(w, h, count);
      drawFrame(ctx, w, h, flakes, t, 0);
    };

    const step = (now) => {
      if (!last) last = now;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      if (!reduced) {
        for (let i = 0; i < flakes.length; i += 1) {
          const f = flakes[i];
          f.y += f.vy * dt;
          f.x += Math.sin(t * 0.6 + f.phase) * f.sway * dt + 7 * dt;
          if (f.y > h + 6) {
            f.y = -6;
            f.x = Math.random() * w;
          }
          if (f.x > w + 6) f.x = -6;
        }
      }
      drawFrame(ctx, w, h, flakes, t, t);
      if (!reduced) {
        raf = requestAnimationFrame(step);
      } else {
        raf = 0;
      }
    };

    const start = () => {
      if (reduced) {
        canvas.dataset.running = '0';
        canvas.dataset.reduced = '1';
        drawFrame(ctx, w, h, flakes, 0, 0);
        return;
      }
      if (raf) return;
      last = 0;
      canvas.dataset.running = '1';
      canvas.dataset.reduced = '0';
      raf = requestAnimationFrame(step);
      setRunning(true);
    };

    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      canvas.dataset.running = '0';
      setRunning(false);
    };

    resize();
    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0] ? entries[0].isIntersecting : true;
        if (inView && visible) start();
        else stop();
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);
    const onVis = () => {
      visible = document.visibilityState !== 'hidden';
      if (visible && inView) start();
      else stop();
    };
    document.addEventListener('visibilitychange', onVis);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      className="snow-hud"
      aria-hidden="true"
      data-testid="snow-hud"
      data-running={running ? '1' : '0'}
      data-reduced={reduced ? '1' : '0'}
    />
  );
}
