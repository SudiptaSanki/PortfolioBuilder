'use client';

import { useEffect, useRef } from 'react';

/* L2 of the home hero stage — a canvas telemetry HUD that draws a drifting
   Lorenz curve, a twenty-quarter output-gap time series, tick rulers and an
   orbit reticle around the cut-out calculator. Pauses under reduced motion. */

export default function TelemetryHud() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = mq.matches;
    const onChange = () => { reduced = mq.matches; };
    mq.addEventListener?.('change', onChange);

    let w = 1;
    let h = 1;
    let raf = 0;
    let alive = true;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    let ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(resize);
      ro.observe(canvas);
    } else {
      window.addEventListener('resize', resize);
    }

    /* deterministic series: output gap (quarterly, % of potential) + Lorenz points */
    const gap = [0.4, 0.8, 1.3, 1.1, 0.6, 0.2, -0.4, -0.9, -0.5, 0.1, 0.7, 1.0, 0.8, 0.3, -0.1, 0.4, 0.9, 1.2, 0.7, 0.2];
    const lorenz = Array.from({ length: 26 }, (_, i) => {
      const p = i / 25;
      return [p, Math.pow(p, 2.35)];
    });

    let last = performance.now();
    const draw = (now) => {
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      const t = now / 1000;
      ctx.clearRect(0, 0, w, h);

      /* top & bottom ruler ticks */
      ctx.strokeStyle = 'rgba(241,245,249,0.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      const cols = 28;
      for (let i = 0; i <= cols; i += 1) {
        const x = Math.round((i / cols) * w) + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, i % 4 === 0 ? 22 : 9);
        ctx.moveTo(x, h);
        ctx.lineTo(x, h - (i % 4 === 0 ? 22 : 9));
      }
      ctx.stroke();

      /* faint dashed guide lanes */
      ctx.strokeStyle = 'rgba(16,185,129,0.10)';
      ctx.setLineDash([2, 10]);
      ctx.beginPath();
      [0.22, 0.38, 0.56, 0.72, 0.88].forEach((fy) => {
        const y = Math.round(fy * h) + 0.5;
        ctx.moveTo(0, y); ctx.lineTo(w, y);
      });
      ctx.stroke();
      ctx.setLineDash([]);

      /* Lorenz curve (upper right, over the light part of the hall) */
      ctx.save();
      const lx = w * 0.615;
      const ly = h * 0.13;
      const lw = Math.min(w * 0.25, 330);
      const lh = Math.min(h * 0.24, 190);
      ctx.strokeStyle = 'rgba(241,245,249,0.2)';
      ctx.lineWidth = 1;
      ctx.strokeRect(lx, ly, lw, lh);
      ctx.beginPath();
      ctx.moveTo(lx, ly + lh);
      ctx.lineTo(lx + lw, ly);
      ctx.strokeStyle = 'rgba(241,245,249,0.34)';
      ctx.setLineDash([4, 5]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      lorenz.forEach(([p, l], i) => {
        const x = lx + p * lw;
        const y = ly + lh - l * lh;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 2;
      ctx.shadowColor = 'rgba(16,185,129,0.65)';
      ctx.shadowBlur = 9;
      ctx.stroke();
      ctx.shadowBlur = 0;
      /* area between diagonal and curve */
      ctx.beginPath();
      lorenz.forEach(([p, l], i) => {
        const x = lx + p * lw;
        const y = ly + lh - l * lh;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.lineTo(lx + lw, ly + lh);
      ctx.closePath();
      ctx.fillStyle = 'rgba(16,185,129,0.10)';
      ctx.fill();
      ctx.fillStyle = 'rgba(241,245,249,0.78)';
      ctx.font = `500 ${w < 640 ? 8.5 : 10}px "JetBrains Mono", "JetBrains Mono INR", monospace`;
      ctx.textBaseline = 'alphabetic';
      ctx.fillText('LORENZ · G = 0.342', lx, ly - 7);
      ctx.fillStyle = 'rgba(245,158,11,0.9)';
      ctx.fillText('p', lx + lw - 6, ly + lh + 14);
      ctx.restore();

      /* moving pulse along the Lorenz curve */
      {
        const k = reduced ? 0.6 : (t * 0.12) % 1;
        const p = lorenz[Math.min(25, Math.floor(k * 25))][0];
        const l = Math.pow(p, 2.35);
        const x = w * 0.615 + p * Math.min(w * 0.25, 330);
        const y = h * 0.13 + Math.min(h * 0.24, 190) - l * Math.min(h * 0.24, 190);
        ctx.fillStyle = '#FBBF24';
        ctx.beginPath(); ctx.arc(x, y, 3.6, 0, Math.PI * 2); ctx.fill();
      }

      /* output-gap sparkline across the lower-right band */
      ctx.save();
      const sx = w * 0.42;
      const sw = w * 0.36;
      const sy = h * 0.76;
      const sh = Math.min(h * 0.13, 86);
      ctx.strokeStyle = 'rgba(241,245,249,0.07)';
      ctx.beginPath();
      ctx.moveTo(sx, sy + sh / 2 + 0.5); ctx.lineTo(sx + sw, sy + sh / 2 + 0.5);
      ctx.stroke();
      const shift = reduced ? 0 : Math.floor((t * 1.6) % 4);
      ctx.beginPath();
      for (let i = 0; i < gap.length; i += 1) {
        const v = gap[(i + shift) % gap.length];
        const x = sx + (i / (gap.length - 1)) * sw;
        const y = sy + sh / 2 - (v / 1.6) * (sh / 2);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(52,211,153,0.82)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      const barW = sw / gap.length;
      for (let i = 0; i < gap.length; i += 1) {
        const v = gap[i];
        const x = sx + i * barW + barW * 0.22;
        const bh = Math.abs(v) * (sh / 2) / 1.6;
        ctx.fillStyle = v >= 0 ? 'rgba(16,185,129,0.26)' : 'rgba(245,158,11,0.34)';
        if (v >= 0) ctx.fillRect(x, sy + sh / 2 - bh, barW * 0.5, bh);
        else ctx.fillRect(x, sy + sh / 2, barW * 0.5, bh);
      }
      ctx.fillStyle = 'rgba(241,245,249,0.66)';
      ctx.font = `500 ${w < 640 ? 8.5 : 10}px "JetBrains Mono", "JetBrains Mono INR", monospace`;
      ctx.fillText('OUTPUT GAP · 20Q', sx, sy - 8);
      ctx.restore();

      /* orbit reticle around the L4 cut-out zone (right side) */
      const cx = w * 0.8;
      const cy = h * 0.5;
      const R = Math.min(w, h) * 0.27;
      ctx.save();
      ctx.strokeStyle = 'rgba(241,245,249,0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
      const a = (reduced ? 0.4 : t * 0.35);
      ctx.strokeStyle = 'rgba(16,185,129,0.55)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx, cy, R, a, a + 0.8); ctx.stroke();
      ctx.strokeStyle = 'rgba(245,158,11,0.5)';
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.66, -a * 1.4, -a * 1.4 + 0.55); ctx.stroke();
      ctx.strokeStyle = 'rgba(241,245,249,0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 56; i += 1) {
        const ang = (i / 56) * Math.PI * 2;
        const r1 = R * 1.04;
        const r2 = R * (i % 4 === 0 ? 1.095 : 1.065);
        ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
        ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
      }
      ctx.stroke();
      ctx.restore();

      /* anamorphic light streak */
      const g = ctx.createLinearGradient(0, h * 0.52, w, h * 0.52);
      g.addColorStop(0, 'rgba(16,185,129,0)');
      g.addColorStop(0.32, 'rgba(16,185,129,0.22)');
      g.addColorStop(0.56, 'rgba(241,245,249,0.34)');
      g.addColorStop(0.8, 'rgba(245,158,11,0.2)');
      g.addColorStop(1, 'rgba(245,158,11,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, Math.round(h * 0.52), w, 1.5);

      if (alive && !reduced) raf = requestAnimationFrame(draw);
      else if (alive && reduced) raf = 0;
      last = now;
      void dt;
    };

    if (reduced) draw(performance.now());
    else raf = requestAnimationFrame(draw);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      mq.removeEventListener?.('change', onChange);
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} className="hud-canvas" aria-hidden="true" />;
}
