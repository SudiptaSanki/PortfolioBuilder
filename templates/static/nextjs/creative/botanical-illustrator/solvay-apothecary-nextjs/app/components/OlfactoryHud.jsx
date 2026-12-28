'use client';

import { useCallback, useEffect, useRef } from 'react';
import useReducedMotion from './useReducedMotion.js';

/* L2 (Z −90px) — live canvas olfactory volatility + Art Deco geometric reticle HUD.
   · Tracks the L4 flacon cut-out (targetRef) with a rotating reticle
   · Draws three sweeping volatility traces (top / heart / base)
   · RequestAnimationFrame loop pauses when the hero scrolls off-screen
     (IntersectionObserver) and renders a single static frame under
     prefers-reduced-motion. */

const GOLD = '#F59E0B';
const GOLD_LIGHT = '#FBBF24';
const IRIS = '#C084FC';
const IRIS_LIGHT = '#D8B4FE';
const VELLUM = '#FBF9F5';

export default function OlfactoryHud({ targetRef }) {
  const canvasRef = useRef(null);
  const geoRef = useRef({ w: 0, h: 0, dpr: 1, tx: 0.76, ty: 0.46 });
  const rafRef = useRef(0);
  const visibleRef = useRef(true);
  const tRef = useRef(0);
  const lastMeasureRef = useRef(-9999);
  const reduced = useReducedMotion();

  const draw = useCallback((t) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { w, h, dpr } = geoRef.current;
    if (!w || !h) return;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const narrow = w < 760;
    const time = t / 1000;

    /* track the flacon cut-out so the reticle follows it across breakpoints */
    if (targetRef && targetRef.current && t - lastMeasureRef.current > 220) {
      lastMeasureRef.current = t;
      const a = targetRef.current.getBoundingClientRect();
      const b = canvas.getBoundingClientRect();
      if (a.width && b.width && b.height) {
        geoRef.current.tx = (a.left + a.width / 2 - b.left) / b.width;
        geoRef.current.ty = (a.top + a.height * 0.44 - b.top) / b.height;
      }
    }
    const cxRaw = Math.max(w * 0.2, Math.min(w * 0.92, w * geoRef.current.tx));
    const cy = Math.max(h * 0.16, Math.min(h * 0.86, h * geoRef.current.ty));
    const R = Math.max(86, Math.min(narrow ? 124 : 188, Math.min(w, h) * 0.24));
    const cx = narrow ? Math.max(R * 0.94, Math.min(w - R * 0.94, cxRaw)) : cxRaw;

    const mono = (px, wt = 500) => `${wt} ${px}px "IBM Plex Mono", ui-monospace, monospace`;
    const deco = (px, wt = 700) => `${wt} ${px}px "Cinzel", Georgia, serif`;

    /* ---------------- fine atelier grid ---------------- */
    ctx.lineWidth = 1;
    const cell = narrow ? 58 : 88;
    for (let x = (w / 2) % cell; x < w; x += cell) {
      ctx.strokeStyle = 'rgba(251,249,245,0.038)';
      ctx.beginPath(); ctx.moveTo(Math.round(x) + 0.5, 0); ctx.lineTo(Math.round(x) + 0.5, h); ctx.stroke();
    }
    for (let y = (h / 2) % cell; y < h; y += cell) {
      ctx.strokeStyle = 'rgba(251,249,245,0.038)';
      ctx.beginPath(); ctx.moveTo(0, Math.round(y) + 0.5); ctx.lineTo(w, Math.round(y) + 0.5); ctx.stroke();
    }

    /* ---------------- sweeping olfactory volatility traces ---------------- */
    const tiers = [
      { name: 'TOP', color: IRIS_LIGHT, alpha: 0.34, base: h * 0.88, amp: h * 0.085, freq: 0.0062, speed: 0.42, phase: 0 },
      { name: 'HEART', color: IRIS, alpha: 0.26, base: h * 0.925, amp: h * 0.06, freq: 0.0041, speed: 0.26, phase: 1.7 },
      { name: 'BASE', color: GOLD, alpha: 0.22, base: h * 0.96, amp: h * 0.036, freq: 0.0027, speed: 0.15, phase: 3.4 },
    ];
    tiers.forEach((tier) => {
      ctx.beginPath();
      const step = narrow ? 8 : 12;
      for (let x = -step; x <= w + step; x += step) {
        const env = Math.sin(Math.PI * Math.max(0, Math.min(1, x / w)));
        const y = tier.base
          - tier.amp * env * (0.62 + 0.38 * Math.sin(x * tier.freq + time * tier.speed + tier.phase))
          - tier.amp * 0.22 * env * Math.sin(x * tier.freq * 2.7 + time * tier.speed * 1.6 + tier.phase);
        if (x === -step) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = tier.color;
      ctx.globalAlpha = tier.alpha;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.globalAlpha = 1;
    });

    /* ---------------- Art Deco corner brackets ---------------- */
    const bracket = narrow ? 16 : 26;
    ctx.strokeStyle = 'rgba(245,158,11,0.5)';
    ctx.lineWidth = 1.2;
    [[20, 20, 1, 1], [w - 20, 20, -1, 1], [20, h - 70, 1, -1], [w - 20, h - 70, -1, -1]].forEach(([x, y, sx, sy]) => {
      ctx.beginPath();
      ctx.moveTo(x + sx * bracket, y); ctx.lineTo(x, y); ctx.lineTo(x, y + sy * bracket);
      ctx.moveTo(x + sx * (bracket + 6), y + sy * 4); ctx.lineTo(x + sx * 4, y + sy * 4); ctx.lineTo(x + sx * 4, y + sy * (bracket + 6));
      ctx.stroke();
    });

    /* ---------------- stepped ziggurat fan, top right ---------------- */
    const fanX = w - (narrow ? 30 : 44);
    const fanY = narrow ? 46 : 52;
    ctx.save();
    ctx.strokeStyle = 'rgba(192,132,252,0.34)';
    for (let i = 0; i < 5; i += 1) {
      const r = (narrow ? 12 : 18) + i * (narrow ? 9 : 14);
      ctx.beginPath();
      ctx.arc(fanX, fanY, r, Math.PI * 0.5, Math.PI * 1.0);
      ctx.stroke();
    }
    for (let i = 0; i < 9; i += 1) {
      const a = Math.PI * (0.5 + (i / 8) * 0.5);
      const r0 = narrow ? 12 : 18;
      const r1 = r0 + 4 * (narrow ? 9 : 14);
      ctx.beginPath();
      ctx.moveTo(fanX + Math.cos(a) * r0, fanY + Math.sin(a) * r0);
      ctx.lineTo(fanX + Math.cos(a) * r1, fanY + Math.sin(a) * r1);
      ctx.strokeStyle = 'rgba(245,158,11,0.32)';
      ctx.stroke();
    }
    ctx.restore();

    /* ---------------- reticle tracking L4 ---------------- */
    ctx.save();
    ctx.translate(cx, cy);

    /* soft halo */
    const halo = ctx.createRadialGradient(0, 0, R * 0.18, 0, 0, R * 1.5);
    halo.addColorStop(0, 'rgba(192,132,252,0.14)');
    halo.addColorStop(0.55, 'rgba(245,158,11,0.05)');
    halo.addColorStop(1, 'rgba(17,13,22,0)');
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(0, 0, R * 1.5, 0, Math.PI * 2); ctx.fill();

    /* outer dashed ring, slowly rotating */
    ctx.save();
    ctx.rotate(time * 0.1);
    ctx.strokeStyle = 'rgba(245,158,11,0.72)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([2, 10]);
    ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();

    /* fixed tick ring — 48 ticks, every 4th long gold */
    ctx.save();
    for (let i = 0; i < 48; i += 1) {
      const a = (i / 48) * Math.PI * 2;
      const long = i % 4 === 0;
      const r0 = R - (long ? 13 : 6);
      ctx.strokeStyle = long ? 'rgba(245,158,11,0.85)' : 'rgba(251,249,245,0.34)';
      ctx.lineWidth = long ? 1.4 : 1;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
      ctx.lineTo(Math.cos(a) * (R - 1), Math.sin(a) * (R - 1));
      ctx.stroke();
    }
    ctx.restore();

    /* second inner ring */
    ctx.strokeStyle = 'rgba(192,132,252,0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(0, 0, R * 0.78, 0, Math.PI * 2); ctx.stroke();

    /* four arc segments — violet top-left, amber bottom-right */
    ctx.lineCap = 'butt';
    ctx.strokeStyle = 'rgba(192,132,252,0.85)';
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, 0, R * 0.78 + 9, Math.PI * 1.06, Math.PI * 1.44); ctx.stroke();
    ctx.strokeStyle = 'rgba(245,158,11,0.85)';
    ctx.beginPath(); ctx.arc(0, 0, R * 0.78 + 9, Math.PI * 0.06, Math.PI * 0.44); ctx.stroke();

    /* pulsing inner ring */
    const pulse = 0.5 + 0.5 * Math.sin(time * 2.4);
    ctx.strokeStyle = `rgba(251,249,245,${0.14 + pulse * 0.2})`;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(0, 0, R * 0.78 - 10 - pulse * 5, 0, Math.PI * 2); ctx.stroke();

    /* crosshair with a clear centre */
    ctx.strokeStyle = 'rgba(251,249,245,0.4)';
    ctx.lineWidth = 1;
    const gap = R * 0.16;
    ctx.beginPath();
    ctx.moveTo(-R * 1.22, 0); ctx.lineTo(-gap, 0);
    ctx.moveTo(gap, 0); ctx.lineTo(R * 1.22, 0);
    ctx.moveTo(0, -R * 1.22); ctx.lineTo(0, -gap);
    ctx.moveTo(0, gap); ctx.lineTo(0, R * 1.22);
    ctx.stroke();

    /* cardinal diamonds */
    [[0, -R], [0, R], [-R, 0], [R, 0]].forEach(([dx, dy], i) => {
      ctx.save();
      ctx.translate(dx, dy);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = i % 2 ? 'rgba(192,132,252,0.9)' : 'rgba(245,158,11,0.95)';
      ctx.fillRect(-3.2, -3.2, 6.4, 6.4);
      ctx.restore();
    });

    /* scanning line sweeping across the reticle */
    const sweep = -R + ((time * 46) % (R * 2));
    const grad = ctx.createLinearGradient(sweep - 26, 0, sweep + 26, 0);
    grad.addColorStop(0, 'rgba(192,132,252,0)');
    grad.addColorStop(0.5, 'rgba(192,132,252,0.28)');
    grad.addColorStop(1, 'rgba(192,132,252,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(sweep - 26, -R * 0.78, 52, R * 1.56);

    /* reticle caption (desktop only — on phones it would cross the hero copy) */
    if (!narrow) {
      ctx.textAlign = 'center';
      ctx.font = mono(9.5, 600);
      ctx.fillStyle = 'rgba(245,158,11,0.9)';
      ctx.fillText('OPTICAL RETICLE · L4 FLACON', 0, R + 30);
      ctx.fillStyle = 'rgba(251,249,245,0.5)';
      ctx.font = mono(8.5, 500);
      ctx.fillText('CUT-CRYSTAL · 1926 PATTERN · 704 PX α', 0, R + 44);
    }
    ctx.restore();

    /* ---------------- readouts ---------------- */
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = mono(narrow ? 8 : 9.5, 600);
    ctx.fillStyle = 'rgba(245,158,11,0.88)';
    ctx.fillText('OLFACTORY HUD · SOLVAY · 26', narrow ? 26 : 46, narrow ? 32 : 42);
    ctx.fillStyle = 'rgba(251,249,245,0.5)';
    ctx.font = mono(narrow ? 7.5 : 8.5, 500);
    ctx.fillText('EVAPORATION SERIES · LIVE', narrow ? 26 : 46, narrow ? 44 : 58);

    ctx.textAlign = 'right';
    ctx.font = mono(narrow ? 7.5 : 9, 500);
    ctx.fillStyle = 'rgba(216,180,254,0.82)';
    ctx.fillText('TOP · 12 MIN', w - (narrow ? 26 : 46), h - (narrow ? 78 : 92));
    ctx.fillStyle = 'rgba(192,132,252,0.82)';
    ctx.fillText('HEART · 2 H', w - (narrow ? 26 : 46), h - (narrow ? 66 : 76));
    ctx.fillStyle = 'rgba(245,158,11,0.88)';
    ctx.fillText('BASE · 8 H', w - (narrow ? 26 : 46), h - (narrow ? 54 : 60));

    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(251,249,245,0.42)';
    ctx.font = mono(narrow ? 7.5 : 8.5, 500);
    ctx.fillText('18 °C CELLAR · 62 % RH · 26 RUE DE L’IRIS', narrow ? 26 : 46, h - (narrow ? 76 : 90));

    /* live dot */
    const blink = 0.45 + 0.55 * Math.abs(Math.sin(time * 2.2));
    ctx.fillStyle = `rgba(192,132,252,${blink})`;
    ctx.beginPath(); ctx.arc(narrow ? 20 : 38, narrow ? 29 : 38, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(192,132,252,0.28)';
    ctx.beginPath(); ctx.arc(narrow ? 20 : 38, narrow ? 29 : 38, 6.5, 0, Math.PI * 2); ctx.fill();
  }, [targetRef]);

  /* resize + DPR */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      geoRef.current.w = Math.max(1, Math.round(r.width));
      geoRef.current.h = Math.max(1, Math.round(r.height));
      geoRef.current.dpr = dpr;
      canvas.width = Math.round(geoRef.current.w * dpr);
      canvas.height = Math.round(geoRef.current.h * dpr);
      lastMeasureRef.current = -9999;
      draw(reduced ? 0 : tRef.current);
    };
    resize();
    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize);
      ro.observe(canvas);
    }
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (ro) ro.disconnect();
    };
  }, [draw, reduced]);

  /* rAF loop — paused off-screen and under reduced motion */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    if (reduced) {
      tRef.current = 0;
      draw(0);
      return undefined;
    }
    let last = 0;
    const tick = (now) => {
      if (!visibleRef.current) { rafRef.current = 0; return; }
      if (!last) last = now;
      const t = tRef.current + (now - last);
      last = now;
      tRef.current = t;
      draw(t);
      rafRef.current = window.requestAnimationFrame(tick);
    };
    const start = () => {
      if (!rafRef.current) {
        last = 0;
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };
    let io = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver((entries) => {
        const entry = entries[0];
        visibleRef.current = !!(entry && entry.isIntersecting);
        if (visibleRef.current) start(); else stop();
      }, { threshold: 0.02 });
      io.observe(canvas);
    } else {
      start();
    }
    draw(tRef.current);
    return () => {
      stop();
      if (io) io.disconnect();
    };
  }, [draw, reduced]);

  return (
    <canvas
      ref={canvasRef}
      className="hero__hud"
      data-hud="olfactory"
      aria-hidden="true"
    />
  );
}
