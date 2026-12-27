'use client';

import { useEffect, useRef } from 'react';
import useReducedMotion from './useReducedMotion.js';

/* L2 — Canvas heart-rate ECG trace + optical clinical reticle HUD.
   The reticle tracks the L4 stethoscope cut-out (chest piece) and pulses at
   92 bpm; the ECG strip runs across the lower band. Static frame under
   prefers-reduced-motion. */

export default function TelemetryHud() {
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let raf = 0;
    let ro = null;
    let start = 0;

    const gauss = (x, c, wd) => Math.exp(-((x - c) * (x - c)) / (2 * wd * wd));
    const beatVal = (p) => (
      0.11 * gauss(p, 0.17, 0.032)
      - 0.15 * gauss(p, 0.275, 0.011)
      + 1.0 * gauss(p, 0.305, 0.013)
      - 0.27 * gauss(p, 0.338, 0.015)
      + 0.25 * gauss(p, 0.56, 0.05)
      + 0.05 * gauss(p, 0.7, 0.07)
    );

    const draw = (t) => {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);
      const mob = w < 760;
      const hero = canvas.closest('.hero');
      const img = hero ? hero.querySelector('.hero__l4 img') : null;

      /* Target the stethoscope chest piece for the reticle */
      let cx = w * 0.73;
      let cy = h * 0.6;
      let rad = Math.min(190, Math.max(70, w * 0.12));
      if (img) {
        const a = img.getBoundingClientRect();
        const b = canvas.getBoundingClientRect();
        if (a.width > 20 && a.height > 20) {
          cx = a.left - b.left + a.width * 0.55;
          cy = a.top - b.top + a.height * 0.84;
          rad = Math.min(196, Math.max(60, a.width * 0.64));
        }
      }
      const breath = 1 + 0.045 * Math.max(0, 1 - ((t % 652) / 652) * 3.2);

      /* faint measurement grid, right half only */
      ctx.save();
      ctx.strokeStyle = 'rgba(243,247,245,0.045)';
      ctx.lineWidth = 1;
      const gx0 = w * 0.5;
      for (let x = gx0; x < w; x += 56) {
        ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 56) {
        ctx.beginPath(); ctx.moveTo(gx0, y + 0.5); ctx.lineTo(w, y + 0.5); ctx.stroke();
      }
      ctx.restore();

      /* corner brackets */
      ctx.save();
      ctx.strokeStyle = 'rgba(52,211,153,0.42)';
      ctx.lineWidth = 1.5;
      const pad = 18;
      const len = 20;
      [[pad, pad, 1, 1], [w - pad, pad, -1, 1], [pad, h - pad, 1, -1], [w - pad, h - pad, -1, -1]].forEach(([x, y, sx, sy]) => {
        ctx.beginPath();
        ctx.moveTo(x + sx * len, y); ctx.lineTo(x, y); ctx.lineTo(x, y + sy * len);
        ctx.stroke();
      });
      ctx.restore();

      /* anamorphic streak through the reticle */
      const streak = ctx.createLinearGradient(cx - rad * 2.6, 0, cx + rad * 2.6, 0);
      streak.addColorStop(0, 'rgba(16,185,129,0)');
      streak.addColorStop(0.5, 'rgba(16,185,129,0.42)');
      streak.addColorStop(1, 'rgba(16,185,129,0)');
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = streak;
      ctx.fillRect(cx - rad * 2.6, cy - 1, rad * 5.2, 2);
      ctx.restore();

      /* optical reticle */
      ctx.save();
      ctx.translate(cx, cy);
      /* rotating dashed outer ring */
      ctx.save();
      ctx.rotate((t * 0.00016) % (Math.PI * 2));
      ctx.strokeStyle = 'rgba(245,158,11,0.62)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 8]);
      ctx.beginPath(); ctx.arc(0, 0, rad * 1.16 * breath, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      /* tick ring */
      ctx.strokeStyle = 'rgba(243,247,245,0.34)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 32; i += 1) {
        const a = (i / 32) * Math.PI * 2;
        const r1 = rad * 0.86;
        const r2 = rad * (i % 4 === 0 ? 0.72 : 0.79);
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
        ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
        ctx.stroke();
      }
      /* inner pulse ring */
      ctx.strokeStyle = 'rgba(52,211,153,0.72)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, rad * 0.6 * breath, 0, Math.PI * 2); ctx.stroke();
      /* amber arc */
      ctx.strokeStyle = 'rgba(245,158,11,0.9)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, rad * 0.96, -Math.PI * 0.62, -Math.PI * 0.38); ctx.stroke();
      /* crosshair */
      ctx.strokeStyle = 'rgba(52,211,153,0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-rad * 1.32, 0); ctx.lineTo(-rad * 0.34, 0);
      ctx.moveTo(rad * 0.34, 0); ctx.lineTo(rad * 1.32, 0);
      ctx.moveTo(0, -rad * 1.32); ctx.lineTo(0, -rad * 0.34);
      ctx.moveTo(0, rad * 0.34); ctx.lineTo(0, rad * 1.32);
      ctx.stroke();
      /* centre dot */
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath(); ctx.arc(0, 0, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      /* ECG strip across the lower band */
      const baseY = mob ? h - 136 : h * 0.8;
      const amp = mob ? 17 : 30;
      const beatW = mob ? 132 : 210;
      const drift = (t * 0.075) % beatW;
      ctx.save();
      ctx.strokeStyle = 'rgba(243,247,245,0.1)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, baseY + 0.5); ctx.lineTo(w, baseY + 0.5); ctx.stroke();
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const p = ((((x + drift) / beatW) % 1) + 1) % 1;
        const y = baseY - beatVal(p) * amp;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(52,211,153,0.9)';
      ctx.lineWidth = mob ? 1.7 : 2;
      ctx.shadowColor = 'rgba(52,211,153,0.85)';
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.restore();

      /* readouts on wide screens */
      if (w >= 900) {
        ctx.save();
        ctx.textAlign = 'left';
        ctx.fillStyle = 'rgba(243,247,245,0.62)';
        ctx.font = '500 11px "IBM Plex Mono", ui-monospace, monospace';
        const rx = 30;
        ctx.fillText('LEAD II · 92 BPM · SINUS', rx, h - 48);
        ctx.fillStyle = 'rgba(52,211,153,0.82)';
        ctx.fillText('SpO₂ 98% · RR 18 · 38.4°C', rx, h - 30);
        ctx.textAlign = 'right';
        ctx.fillStyle = 'rgba(245,158,11,0.85)';
        ctx.fillText('OPTICAL RETICLE · L4 TRACK', cx - rad * 1.3, cy - rad * 0.92);
        ctx.restore();
      } else {
        ctx.save();
        ctx.fillStyle = 'rgba(243,247,245,0.7)';
        ctx.font = '600 10px "IBM Plex Mono", ui-monospace, monospace';
        ctx.fillText('92 BPM · L2', Math.min(w - 110, Math.max(16, cx - 42)), Math.max(58, cy - rad * 1.32));
        ctx.restore();
      }
    };

    const loop = (now) => {
      if (!start) start = now;
      draw(now - start);
      raf = window.requestAnimationFrame(loop);
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(0);
    };

    resize();
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize);
      ro.observe(canvas);
    }
    window.addEventListener('resize', resize);

    if (reduced) {
      draw(0);
    } else {
      raf = window.requestAnimationFrame(loop);
    }
    const settle = window.setTimeout(resize, 420);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(settle);
      window.removeEventListener('resize', resize);
      if (ro) ro.disconnect();
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className="hero__hud" aria-hidden="true" />;
}
