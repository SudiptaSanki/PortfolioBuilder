import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

/* L2 of the hero stage — anamorphic frame-lines, halation bloom and an
   optical timecode HUD drawn on one DPR-aware canvas.
   · 2.39:1 ground-glass frame with corner marks + 90% safe area
   · amber (tungsten) and cyan (anamorphic) halation blooms that breathe slowly
   · a single horizontal anamorphic light streak
   · aperture scale (T-stops) on the left edge, focal-length ruler along the bottom
   · a rotating focus-ring reticle around the cut-out zone
   · drifting dust motes + a live 24 fps SMPTE timecode
   Under prefers-reduced-motion the canvas draws one static frame. */

function tcFromFrames(frames) {
  const totalSec = Math.floor(frames / 24);
  const ff = frames % 24;
  const ss = totalSec % 60;
  const mm = Math.floor(totalSec / 60) % 60;
  const hh = 1; /* reel 2 of the reel — fixed hour */
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}:${String(ff).padStart(2, '0')}`;
}

const T_STOPS = ['1.4', '2', '2.8', '4', '5.6', '8', '11', '16', '22'];

export default function FilmHud() {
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
    let inView = true;
    let dpr = 1;
    /* static ground-glass layer, repainted only on resize / font load */
    const stat = document.createElement('canvas');
    const sctx = stat.getContext('2d');

    const paintStatic = () => {
      stat.width = Math.round(w * dpr);
      stat.height = Math.round(h * dpr);
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sctx.clearRect(0, 0, w, h);
      const narrow = w < 780;
      const fw = Math.min(w * 0.86, h * 0.74 * 2.39);
      const fh = fw / 2.39;
      const fx = (w - fw) / 2;
      const fy = h * 0.39 - fh / 2;
      sctx.save();
      sctx.strokeStyle = 'rgba(241,245,249,0.16)';
      sctx.lineWidth = 1;
      sctx.strokeRect(Math.round(fx) + 0.5, Math.round(fy) + 0.5, Math.round(fw), Math.round(fh));
      sctx.setLineDash([3, 6]);
      sctx.strokeStyle = 'rgba(241,245,249,0.10)';
      const m = 0.05;
      sctx.strokeRect(fx + fw * m, fy + fh * m, fw * (1 - 2 * m), fh * (1 - 2 * m));
      sctx.setLineDash([]);
      const c = narrow ? 10 : 16;
      sctx.strokeStyle = 'rgba(241,245,249,0.62)';
      sctx.lineWidth = 1.6;
      [[fx, fy, 1, 1], [fx + fw, fy, -1, 1], [fx, fy + fh, 1, -1], [fx + fw, fy + fh, -1, -1]].forEach(([x, y, sx, sy]) => {
        sctx.beginPath();
        sctx.moveTo(x + sx * c, y);
        sctx.lineTo(x, y);
        sctx.lineTo(x, y + sy * c);
        sctx.stroke();
      });
      sctx.strokeStyle = 'rgba(241,245,249,0.34)';
      sctx.lineWidth = 1;
      sctx.beginPath();
      sctx.moveTo(w / 2 - 9, h * 0.39);
      sctx.lineTo(w / 2 + 9, h * 0.39);
      sctx.moveTo(w / 2, h * 0.39 - 9);
      sctx.lineTo(w / 2, h * 0.39 + 9);
      sctx.stroke();
      sctx.fillStyle = 'rgba(241,245,249,0.55)';
      sctx.font = '600 10px "JetBrains Mono", monospace';
      sctx.textBaseline = 'alphabetic';
      sctx.textAlign = 'left';
      sctx.fillText('2.39 : 1', fx + 6, fy - 8);
      sctx.textAlign = 'right';
      sctx.fillText('SAFE 90%', fx + fw - 6, fy - 8);
      sctx.restore();

      /* aperture scale on the left edge */
      sctx.save();
      const ax = fx + (narrow ? 8 : 16);
      const aTop = fy + fh * 0.14;
      const aBot = fy + fh * 0.86;
      sctx.strokeStyle = 'rgba(241,245,249,0.28)';
      sctx.lineWidth = 1;
      sctx.beginPath();
      sctx.moveTo(ax, aTop);
      sctx.lineTo(ax, aBot);
      for (let i = 0; i < T_STOPS.length; i += 1) {
        const y = aTop + ((aBot - aTop) * i) / (T_STOPS.length - 1);
        sctx.moveTo(ax, y);
        sctx.lineTo(ax + (i === 3 ? 14 : 8), y);
      }
      sctx.stroke();
      sctx.fillStyle = 'rgba(241,245,249,0.5)';
      sctx.font = '500 8.5px "JetBrains Mono", monospace';
      sctx.textAlign = 'left';
      for (let i = 0; i < T_STOPS.length; i += 2) {
        const y = aTop + ((aBot - aTop) * i) / (T_STOPS.length - 1);
        sctx.fillText(`T${T_STOPS[i]}`, ax + 17, y + 3);
      }
      sctx.restore();

      /* focal-length ruler along the bottom of the frame */
      sctx.save();
      const ry = fy + fh + (narrow ? 12 : 18);
      sctx.strokeStyle = 'rgba(241,245,249,0.16)';
      sctx.lineWidth = 1;
      sctx.beginPath();
      sctx.moveTo(fx, ry);
      sctx.lineTo(fx + fw, ry);
      const cols = 48;
      for (let i = 0; i <= cols; i += 1) {
        const x = fx + (fw * i) / cols;
        sctx.moveTo(x, ry);
        sctx.lineTo(x, ry - (i % 4 === 0 ? 9 : 4));
      }
      sctx.stroke();
      sctx.fillStyle = 'rgba(241,245,249,0.48)';
      sctx.font = '500 8.5px "JetBrains Mono", monospace';
      sctx.textAlign = 'center';
      ['24', '35', '50', '75', '100'].forEach((l, i) => {
        const x = fx + fw * (0.12 + i * 0.19);
        sctx.fillText(`${l}mm`, x, ry + 12);
      });
      sctx.restore();
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paintStatic();
    };
    resize();
    let ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(resize);
      ro.observe(canvas);
    } else {
      window.addEventListener('resize', resize);
    }
    let io = null;
    if (window.IntersectionObserver) {
      io = new IntersectionObserver((entries) => {
        inView = entries[0] ? entries[0].isIntersecting : true;
        if (inView && !reduced && alive && !raf) raf = requestAnimationFrame(draw);
      }, { threshold: 0.02 });
      io.observe(canvas);
    }

    const motes = [];
    for (let i = 0; i < 34; i += 1) {
      motes.push({
        x: (i * 0.137 + 0.05) % 1,
        y: (i * 0.213 + 0.11) % 1,
        r: 0.7 + ((i * 31) % 10) / 10 * 1.5,
        vx: 0.004 + ((i * 17) % 9) / 9 * 0.006,
        vy: -0.003 - ((i * 13) % 7) / 7 * 0.006,
        ph: (i * 0.9) % 6.28,
        cyan: i % 5 === 2
      });
    }

    let lastDraw = 0;
    const draw = (now) => {
      raf = 0;
      if (!alive || !inView) return;
      if (now - lastDraw < 38) { raf = requestAnimationFrame(draw); return; }
      lastDraw = now;
      ctx.clearRect(0, 0, w, h);
      const t = now / 1000;
      const narrow = w < 780;

      /* ------- halation blooms ------- */
      const blooms = [
        { fx: 0.14, fy: 0.7, rad: 0.52, col: '245,158,11', a: 0.20, sp: 0.55 },
        { fx: 0.82, fy: 0.36, rad: 0.46, col: '6,182,212', a: 0.24, sp: 0.7 },
        { fx: 0.52, fy: 0.5, rad: 0.62, col: '241,245,249', a: 0.06, sp: 0.4 }
      ];
      blooms.forEach((b) => {
        const pulse = 0.78 + 0.22 * Math.sin(t * b.sp + b.fx * 9);
        const R = Math.min(w, h) * b.rad;
        const g = ctx.createRadialGradient(b.fx * w, b.fy * h, 0, b.fx * w, b.fy * h, R);
        g.addColorStop(0, `rgba(${b.col},${b.a * pulse})`);
        g.addColorStop(0.45, `rgba(${b.col},${b.a * 0.32 * pulse})`);
        g.addColorStop(1, `rgba(${b.col},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      });

      /* ------- static ground-glass layer (frame lines, aperture scale, ruler) ------- */
      ctx.drawImage(stat, 0, 0, w, h);
      const fw = Math.min(w * 0.86, h * 0.74 * 2.39);
      const fh = fw / 2.39;
      const fx = (w - fw) / 2;
      const fy = h * 0.39 - fh / 2;

      /* breathing T-stop marker on the cached aperture scale */
      {
        const ax = fx + (narrow ? 8 : 16);
        const aTop = fy + fh * 0.14;
        const aBot = fy + fh * 0.86;
        const markerY = aTop + (aBot - aTop) * (0.27 + 0.04 * Math.sin(t * 0.7));
        ctx.fillStyle = '#F59E0B';
        ctx.shadowColor = 'rgba(245,158,11,0.8)';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.moveTo(ax - 5, markerY);
        ctx.lineTo(ax - 1, markerY - 4);
        ctx.lineTo(ax - 1, markerY + 4);
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      /* ------- rotating focus-ring reticle around the cut-out zone ------- */
      const cx = w * (narrow ? 0.76 : 0.74);
      const cy = h * 0.36;
      const R = Math.min(w, h) * (narrow ? 0.17 : 0.24);
      ctx.save();
      ctx.strokeStyle = 'rgba(241,245,249,0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(6,182,212,0.46)';
      ctx.lineWidth = 1.6;
      const a = t * 0.32;
      ctx.beginPath();
      ctx.arc(cx, cy, R, a, a + 0.8);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(245,158,11,0.4)';
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.72, -a * 1.4, -a * 1.4 + 0.5);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(241,245,249,0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 56; i += 1) {
        const ang = (i / 56) * Math.PI * 2 + t * 0.05;
        const r1 = R * 1.035;
        const r2 = R * (i % 4 === 0 ? 1.09 : 1.062);
        ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
        ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
      }
      ctx.stroke();
      ctx.restore();

      /* ------- anamorphic streak ------- */
      const sy = fy + fh * 0.34 + Math.sin(t * 0.5) * 5;
      const g = ctx.createLinearGradient(0, sy, w, sy);
      g.addColorStop(0, 'rgba(245,158,11,0)');
      g.addColorStop(0.22, 'rgba(245,158,11,0.30)');
      g.addColorStop(0.52, 'rgba(241,245,249,0.46)');
      g.addColorStop(0.78, 'rgba(6,182,212,0.34)');
      g.addColorStop(1, 'rgba(6,182,212,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, Math.round(sy), w, 1.6);
      ctx.fillStyle = 'rgba(241,245,249,0.07)';
      ctx.fillRect(0, Math.round(sy) - 2, w, 5);

      /* ------- optical timecode HUD ------- */
      const frames = Math.floor(t * 24) % (24 * 60);
      ctx.save();
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(241,245,249,0.86)';
      ctx.textAlign = 'right';
      ctx.fillText(tcFromFrames(frames), fx + fw - 14, fy + fh - 34);
      ctx.font = '500 9px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(241,245,249,0.52)';
      ctx.fillText('A-CAM · 24 FPS · 180° · T2.0', fx + fw - 14, fy + fh - 20);
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(6,182,212,0.85)';
      ctx.fillText('ANAMORPHIC 2× · 2.39:1', fx + 14, fy + fh - 20);
      ctx.fillStyle = 'rgba(241,245,249,0.52)';
      ctx.fillText('REEL 02 · TAKE 04', fx + 14, fy + fh - 34);
      ctx.restore();

      /* ------- drifting dust motes ------- */
      motes.forEach((p) => {
        if (!reduced) {
          p.x += p.vx * 0.016;
          p.y += p.vy * 0.016;
          if (p.x > 1.02) p.x = -0.02;
          if (p.y < -0.02) p.y = 1.02;
        }
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.9 + p.ph));
        ctx.fillStyle = p.cyan ? `rgba(6,182,212,${0.5 * tw})` : `rgba(245,196,120,${0.5 * tw})`;
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (alive && !reduced) raf = requestAnimationFrame(draw);
    };

    if (reduced) draw(1600);
    else raf = requestAnimationFrame(draw);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { paintStatic(); if (reduced) draw(1600); }).catch(() => {});
    }

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', resize);
      if (io) io.disconnect();
    };
  }, [reduced]);

  return <canvas ref={ref} className="hud-canvas" aria-hidden="true" />;
}
