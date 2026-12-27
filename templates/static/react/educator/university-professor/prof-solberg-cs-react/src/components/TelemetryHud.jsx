import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

/* L2 of the hero stage — canvas packet-flow telemetry HUD.
   Draws lane ticks, drifting packet dashes on six channels, an orbital
   reticle around the cut-out and a single anamorphic light streak. */

export default function TelemetryHud() {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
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

    const lanes = [0.14, 0.27, 0.41, 0.57, 0.7, 0.86];
    const pkts = [];
    for (let i = 0; i < 26; i += 1) {
      pkts.push({
        lane: i % lanes.length,
        x: (i * 0.137) % 1.2 - 0.1,
        speed: 0.016 + ((i * 37) % 10) / 10 * 0.032,
        len: 6 + ((i * 53) % 24),
        rose: i % 7 === 3
      });
    }

    let last = performance.now();
    const draw = (now) => {
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      ctx.clearRect(0, 0, w, h);

      /* ruler ticks along the top and bottom edge */
      ctx.strokeStyle = 'rgba(241,245,249,0.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      const cols = 24;
      for (let i = 0; i <= cols; i += 1) {
        const x = Math.round((i / cols) * w) + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, i % 4 === 0 ? 20 : 8);
        ctx.moveTo(x, h);
        ctx.lineTo(x, h - (i % 4 === 0 ? 20 : 8));
      }
      ctx.stroke();

      /* dashed lanes */
      ctx.strokeStyle = 'rgba(56,189,248,0.13)';
      ctx.setLineDash([2, 10]);
      ctx.beginPath();
      lanes.forEach((fy) => {
        const y = Math.round(fy * h) + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      });
      ctx.stroke();
      ctx.setLineDash([]);

      /* packets */
      for (let i = 0; i < pkts.length; i += 1) {
        const p = pkts[i];
        p.x += p.speed * dt;
        if (p.x > 1.1) {
          p.x = -0.12;
          p.rose = (i + Math.round(now / 3400)) % 7 === 3;
        }
        const y = Math.round(lanes[p.lane] * h) + 0.5;
        const x = p.x * w;
        const col = p.rose ? '244,63,94' : '56,189,248';
        ctx.fillStyle = `rgba(${col},0.14)`;
        ctx.fillRect(x - p.len - 8, y - 3, p.len + 16, 6);
        ctx.fillStyle = `rgba(${col},0.74)`;
        ctx.fillRect(x - p.len, y - 1.5, p.len, 3);
        ctx.fillStyle = 'rgba(241,245,249,0.86)';
        ctx.fillRect(x - 2, y - 2.5, 4, 5);
      }

      /* orbital reticle centred on the cut-out zone */
      const cx = w * 0.75;
      const cy = h * 0.45;
      const R = Math.min(w, h) * 0.29;
      ctx.save();
      ctx.strokeStyle = 'rgba(241,245,249,0.13)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(56,189,248,0.4)';
      ctx.lineWidth = 1.5;
      const a = (now / 1000) * 0.5;
      ctx.beginPath();
      ctx.arc(cx, cy, R, a, a + 0.85);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(244,63,94,0.34)';
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.6, -a * 1.5, -a * 1.5 + 0.55);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(241,245,249,0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 48; i += 1) {
        const ang = (i / 48) * Math.PI * 2;
        const r1 = R * 1.04;
        const r2 = R * (i % 4 === 0 ? 1.095 : 1.065);
        ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
        ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
      }
      ctx.stroke();
      ctx.restore();

      /* single anamorphic streak */
      const g = ctx.createLinearGradient(0, h * 0.5, w, h * 0.5);
      g.addColorStop(0, 'rgba(56,189,248,0)');
      g.addColorStop(0.3, 'rgba(56,189,248,0.24)');
      g.addColorStop(0.55, 'rgba(241,245,249,0.4)');
      g.addColorStop(0.8, 'rgba(244,63,94,0.2)');
      g.addColorStop(1, 'rgba(244,63,94,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, Math.round(h * 0.5), w, 1.5);

      if (alive && !reduced) raf = requestAnimationFrame(draw);
    };

    if (reduced) draw(performance.now());
    else raf = requestAnimationFrame(draw);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', resize);
    };
  }, [reduced]);

  return <canvas ref={ref} className="hud-canvas" aria-hidden="true" />;
}
