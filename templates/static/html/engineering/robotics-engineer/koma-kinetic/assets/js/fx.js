/* KOMA KINETIC LAB — drawing engines.
   Ten effects plus the plate artwork, all hand-drawn Canvas 2D / SVG with
   no libraries. Each engine pauses when it leaves the viewport, respects
   the calm-motion switch, and never allocates inside its frame loop. */

const KKS = (function () {
  'use strict';

  const calm = () => document.documentElement.classList.contains('calm') ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const DPR = () => Math.min(window.devicePixelRatio || 1, 1.5);

  const mix = (a, b, t) => {
    const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
    const ar = (pa >> 16) & 255, ag = (pa >> 8) & 255, ab = pa & 255;
    const br = (pb >> 16) & 255, bg = (pb >> 8) & 255, bb = pb & 255;
    return 'rgb(' + Math.round(ar + (br - ar) * t) + ',' + Math.round(ag + (bg - ag) * t) + ',' + Math.round(ab + (bb - ab) * t) + ')';
  };

  const INK = '#f0fdfa';
  const CORAL = '#ff5e3a';
  const ACID = '#d9f99d';
  const MINT = '#6fd3c7';

  /* Canvas stage: sizing, visibility pause, pointer state, calm handling. */
  function stage(canvas, draw, opts) {
    const o = Object.assign({ fps: 30, pointer: false }, opts || {});
    const ctx = canvas.getContext('2d');
    const dpr = DPR();
    const state = {
      w: 0, h: 0, t: 0, nx: 0.5, ny: 0.5, px: 0, py: 0,
      inside: false, down: false, started: performance.now(), paused: false
    };
    let raf = 0;
    let last = 0;
    let visible = true;
    let live = false;

    function size() {
      /* clientWidth/Height are layout sizes: they ignore transforms and
         keep a canvas from resizing itself mid-animation. */
      const width = Math.round(canvas.clientWidth || 0);
      const height = Math.round(canvas.clientHeight || 0);
      if (!width || !height) return false;
      /* Ignore sub-pixel churn: a canvas with intrinsic-ratio layout can
         otherwise feed its own rounding back through ResizeObserver. */
      if (Math.abs(width - state.w) < 2 && Math.abs(height - state.h) < 2) return true;
      state.w = width;
      state.h = height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return true;
    }

    function render(now) {
      if (!size()) return;
      state.t = now - state.started;
      draw(ctx, state, state.t);
    }

    function frame(now) {
      if (!live) return;
      if (visible && !calm() && !state.paused && now - last >= 1000 / o.fps) {
        last = now;
        render(now);
      }
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (live) return;
      live = true;
      render(performance.now());
      if (!calm()) raf = requestAnimationFrame(frame);
    }

    function stop() {
      live = false;
      cancelAnimationFrame(raf);
    }

    if (o.pointer) {
      const setPointer = (e) => {
        const r = canvas.getBoundingClientRect();
        state.px = e.clientX - r.left;
        state.py = e.clientY - r.top;
        state.nx = state.px / Math.max(1, r.width);
        state.ny = state.py / Math.max(1, r.height);
      };
      canvas.addEventListener('pointermove', (e) => { setPointer(e); state.inside = true; });
      canvas.addEventListener('pointerenter', (e) => { setPointer(e); state.inside = true; });
      canvas.addEventListener('pointerleave', () => { state.inside = false; state.down = false; });
      canvas.addEventListener('pointerdown', (e) => { setPointer(e); state.down = true; state.inside = true; });
      canvas.addEventListener('pointerup', () => { state.down = false; });
    }

    let io = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          visible = entry.isIntersecting;
          if (visible) start();
        });
      }, { rootMargin: '120px' });
      io.observe(canvas);
    } else {
      start();
    }

    let ro = null;
    let resizeQueued = false;
    if (!('ResizeObserver' in window)) window.addEventListener('resize', () => render(performance.now()));
    else {
      ro = new ResizeObserver(() => {
        if (resizeQueued) return;
        resizeQueued = true;
        requestAnimationFrame(() => {
          resizeQueued = false;
          render(performance.now());
        });
      });
      ro.observe(canvas);
    }

    document.addEventListener('visibilitychange', () => {
      state.paused = document.hidden;
      if (!state.paused) render(performance.now());
    });
    document.addEventListener('kk:calm', () => {
      cancelAnimationFrame(raf);
      live = false;
      start();
    });

    start();
    if (calm()) render(performance.now());

    return {
      state,
      redraw: () => render(performance.now()),
      stop,
      start,
      destroy: () => {
        stop();
        if (io) io.disconnect();
        if (ro) ro.disconnect();
        state.paused = true;
      }
    };
  }

  function grid(ctx, w, h, step, color, alpha) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= w; x += step) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, h); }
    for (let y = 0; y <= h; y += step) { ctx.moveTo(0, y + 0.5); ctx.lineTo(w, y + 0.5); }
    ctx.stroke();
    ctx.restore();
  }

  function mono(ctx, size, color, align) {
    ctx.font = '400 ' + size + 'px "IBM Plex Mono", ui-monospace, monospace';
    ctx.fillStyle = color;
    ctx.textAlign = align || 'left';
    ctx.textBaseline = 'alphabetic';
  }

  function noop() {}

  /* ======================================================================
     1. SKY TEAR — a diagonal seam you can drag; the sky above peels back
     to a cold aurora layer with the servo rigs underneath.
     ====================================================================== */

  function skyTear(canvas) {
    let seam = 0.57;
    let target = 0.57;
    const ridges = [];

    for (let i = 0; i < 26; i++) ridges.push(0.4 + Math.random() * 0.7);

    const tearX = (y01, w, t) => {
      const wobble = Math.sin(y01 * 7.2 + t * 0.00035) * 0.012 +
        Math.sin(y01 * 17 - t * 0.0002) * 0.006;
      return (seam + wobble) * w;
    };

    const engine = stage(canvas, (ctx, s, t) => {
      const w = s.w, h = s.h;
      seam += (target - seam) * 0.12;

      /* ---- lower layer: aurora chamber ---- */
      const g = ctx.createLinearGradient(0, h, w, 0);
      g.addColorStop(0, '#0a2c33');
      g.addColorStop(0.45, '#0f4b47');
      g.addColorStop(0.72, '#2b6b54');
      g.addColorStop(1, '#153c3d');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 4; i++) {
        const band = ctx.createLinearGradient(0, h * (0.25 + i * 0.14), w, h * (0.4 + i * 0.1));
        band.addColorStop(0, 'rgba(217,249,157,0)');
        band.addColorStop(0.45 + Math.sin(t * 0.0004 + i) * 0.1, 'rgba(217,249,157,' + (0.16 - i * 0.025) + ')');
        band.addColorStop(1, 'rgba(255,94,58,0)');
        ctx.fillStyle = band;
        ctx.beginPath();
        ctx.moveTo(0, h * (0.2 + i * 0.16));
        ctx.bezierCurveTo(w * 0.3, h * (0.1 + i * 0.17), w * 0.7, h * (0.5 + i * 0.1), w, h * (0.3 + i * 0.15));
        ctx.lineTo(w, h * (0.38 + i * 0.15));
        ctx.bezierCurveTo(w * 0.7, h * (0.58 + i * 0.1), w * 0.3, h * (0.18 + i * 0.17), 0, h * (0.3 + i * 0.16));
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      /* stars in the lower layer */
      ctx.fillStyle = 'rgba(240,253,250,.55)';
      for (let i = 0; i < 46; i++) {
        const sx = ((i * 137.5) % w);
        const sy = ((i * 83.7) % h);
        const r = i % 7 === 0 ? 1.4 : 0.8;
        ctx.globalAlpha = 0.25 + 0.5 * Math.abs(Math.sin(t * 0.0006 + i));
        ctx.fillRect(sx, sy, r, r);
      }
      ctx.globalAlpha = 1;

      /* gimbal ring inside the lower layer */
      const cx = w * 0.74, cy = h * 0.52, rr = Math.min(w, h) * 0.19;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.24 + Math.sin(t * 0.0003) * 0.04);
      ctx.strokeStyle = 'rgba(217,249,157,.5)';
      ctx.lineWidth = 1;
      for (let ring = 0; ring < 3; ring++) {
        ctx.beginPath();
        ctx.ellipse(0, 0, rr - ring * 9, (rr - ring * 9) * 0.52, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = ACID;
      ctx.fillRect(-2, -2, 4, 4);
      ctx.restore();

      /* ---- upper layer: the workshop sky ---- */
      const uw = () => {
        const p = new Path2D();
        p.moveTo(0, 0);
        p.lineTo(w, 0);
        for (let y = 0; y <= h; y += 6) {
          p.lineTo(tearX(y / h, w, t), y);
        }
        p.lineTo(0, h);
        p.closePath();
        return p;
      };
      const clipPath = uw();
      ctx.save();
      ctx.clip(clipPath);

      const ug = ctx.createLinearGradient(0, 0, w, h);
      ug.addColorStop(0, '#0c2a30');
      ug.addColorStop(0.55, '#0a2429');
      ug.addColorStop(1, '#123239');
      ctx.fillStyle = ug;
      ctx.fillRect(0, 0, w, h);

      grid(ctx, w, h, Math.max(26, w / 16), 'rgba(240,253,250,.5)', 0.12);

      /* horizon ticks + schematic arm */
      ctx.save();
      ctx.translate(w * 0.18, h * 0.82);
      ctx.strokeStyle = 'rgba(240,253,250,.5)';
      ctx.lineWidth = 1.2;
      const swing = Math.sin(t * 0.0005) * 0.16;
      const joints = [
        [0, 0],
        [w * 0.16, -h * 0.3],
        [w * 0.3 + Math.sin(swing) * 22, -h * 0.42],
        [w * 0.47, -h * 0.36]
      ];
      ctx.beginPath();
      joints.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
      ctx.stroke();
      joints.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p[0], p[1], 4, 0, Math.PI * 2);
        ctx.fillStyle = '#0a2429';
        ctx.fill();
        ctx.strokeStyle = ACID;
        ctx.stroke();
      });
      ctx.beginPath();
      ctx.arc(joints[3][0] + 8, joints[3][1], 6, 0, Math.PI * 2);
      ctx.strokeStyle = CORAL;
      ctx.stroke();
      ctx.restore();

      /* dimension marks */
      ctx.strokeStyle = 'rgba(240,253,250,.22)';
      ctx.beginPath();
      ctx.moveTo(w * 0.62, h * 0.16);
      ctx.lineTo(w * 0.62, h * 0.9);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const y = h * 0.16 + (h * 0.74 / 7) * i;
        ctx.beginPath();
        ctx.moveTo(w * 0.62 - 4, y);
        ctx.lineTo(w * 0.62 + 4, y);
        ctx.stroke();
      }

      mono(ctx, 9.5, 'rgba(168,198,198,.75)');
      ctx.fillText('UPPER SKY / BAY 03', 14, 22);
      ctx.fillText('KX-04 ARM', w * 0.66, h * 0.12);
      mono(ctx, 9, 'rgba(168,198,198,.5)', 'right');
      ctx.fillText('TEAR  ' + Math.round(seam * 100) + '%', w - 14, h - 52);
      ctx.restore();

      /* ---- torn edge ---- */
      ctx.save();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = CORAL;
      ctx.shadowColor = 'rgba(255,94,58,.55)';
      ctx.shadowBlur = 16;
      ctx.beginPath();
      for (let y = 0; y <= h; y += 6) {
        const x = tearX(y / h, w, t);
        if (y === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(217,249,157,.8)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (let y = 0; y <= h; y += 6) {
        const x = tearX(1 - y / h, w, t) + 2;
        if (y === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      /* shards along the seam */
      ctx.beginPath();
      for (let y = 8; y < h; y += 26) {
        const x = tearX(y / h, w, t);
        const side = Math.sin(y * 0.7 + t * 0.001) > 0 ? 1 : -1;
        ctx.moveTo(x, y);
        ctx.lineTo(x + side * ridges[(y / 26) | 0 % 26] * 9, y + 5);
      }
      ctx.strokeStyle = 'rgba(255,94,58,.45)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      /* drag handle */
      const hy = h * 0.56;
      const hx = tearX(0.56, w, t);
      if (s.inside || s.down) {
        ctx.save();
        ctx.translate(hx, hy);
        ctx.fillStyle = 'rgba(7,30,34,.85)';
        ctx.strokeStyle = ACID;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = ACID;
        ctx.beginPath();
        ctx.moveTo(-6, 0); ctx.lineTo(6, 0);
        ctx.moveTo(-3, -3); ctx.lineTo(-6, 0); ctx.lineTo(-3, 3);
        ctx.moveTo(3, -3); ctx.lineTo(6, 0); ctx.lineTo(3, 3);
        ctx.stroke();
        ctx.restore();
      }

      /* seam label */
      mono(ctx, 9, 'rgba(255,94,58,.85)');
      ctx.fillText('AURORA SIDE', Math.max(10, hx - 92), h * 0.2);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!engine.state.down) return;
      const r = canvas.getBoundingClientRect();
      target = Math.min(0.94, Math.max(0.08, (e.clientX - r.left) / r.width));
    });
    canvas.addEventListener('pointerleave', () => {
      if (!engine.state.down) target = Math.min(0.88, Math.max(0.3, target));
    });
    window.addEventListener('pointermove', (e) => {
      if (!engine.state.down) return;
      const r = canvas.getBoundingClientRect();
      target = Math.min(0.94, Math.max(0.08, (e.clientX - r.left) / r.width));
    });
    window.addEventListener('pointerup', () => { engine.state.down = false; });
    canvas.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { target = Math.min(0.92, target + 0.06); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { target = Math.max(0.1, target - 0.06); e.preventDefault(); }
    });

    return {
      engine,
      peel: () => { target = 0.86; },
      close: () => { target = 0.28; },
      get: () => seam
    };
  }

  /* ======================================================================
     2. VIDEO RIBBON — eight procedural mechanism studies
     ====================================================================== */

  function ribbonArt(canvas, kind) {
    return stage(canvas, (ctx, s, t) => {
      const w = s.w, h = s.h;
      const cx = w / 2, cy = h / 2;
      const T = t * 0.001;

      ctx.fillStyle = '#0a2429';
      ctx.fillRect(0, 0, w, h);
      grid(ctx, w, h, 24, 'rgba(240,253,250,.5)', 0.07);

      const k = Math.min(1.55, Math.min(w, h) / 150);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(k, k);
      ctx.translate(-cx, -cy);

      ctx.strokeStyle = 'rgba(240,253,250,.45)';
      ctx.lineWidth = 1.4;
      ctx.fillStyle = 'rgba(240,253,250,.06)';

      const px = Math.min(w, h) * 0.2;

      if (kind === 0) { /* cam + follower */
        const a = T * 1.5;
        const lift = Math.cos(a) * 10;
        ctx.beginPath();
        ctx.ellipse(cx, cy + 16, 34, 34, a * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(217,249,157,.12)';
        ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * 14, cy + 16 + Math.sin(a) * 14, 5, 0, Math.PI * 2);
        ctx.fillStyle = ACID; ctx.fill();
        const rodY = cy + 16 - 34 - 22 + lift;
        ctx.beginPath();
        ctx.roundRect(cx - 12, rodY, 24, 30, 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, rodY); ctx.lineTo(cx, 24);
        ctx.strokeStyle = CORAL; ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy + 16, 52, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(240,253,250,.16)'; ctx.stroke();
      } else if (kind === 1) { /* four-bar */
        const a = T * 1.2;
        const p0 = [cx - 62, cy + 34];
        const p1 = [cx - 62 + Math.cos(a) * 46, cy + 34 - Math.sin(a) * 46];
        const p3 = [cx + 56, cy + 34];
        const p2 = [cx + 56 + Math.cos(a + 0.9) * 44, cy + 34 - Math.sin(a + 0.9) * 44];
        ctx.beginPath();
        ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]); ctx.lineTo(p3[0], p3[1]);
        ctx.strokeStyle = ACID; ctx.stroke();
        [p0, p3].forEach((p) => { ctx.beginPath(); ctx.arc(p[0], p[1], 4, 0, Math.PI * 2); ctx.fillStyle = CORAL; ctx.fill(); });
        [p1, p2].forEach((p) => { ctx.beginPath(); ctx.arc(p[0], p[1], 4, 0, Math.PI * 2); ctx.fillStyle = ACID; ctx.fill(); });
        ctx.strokeStyle = 'rgba(240,253,250,.2)';
        ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p3[0], p3[1]); ctx.stroke();
      } else if (kind === 2) { /* belt drive */
        const r1 = 20, r2 = 34;
        const x1 = cx - 58, x2 = cx + 52;
        ctx.beginPath(); ctx.arc(x1, cy, r1, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(x2, cy, r2, 0, Math.PI * 2); ctx.stroke();
        const belt = Math.sin(T * 2) * 3;
        ctx.strokeStyle = 'rgba(217,249,157,.8)'; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x1, cy - r1); ctx.lineTo(x2, cy - r2);
        ctx.moveTo(x1, cy + r1); ctx.lineTo(x2, cy + r2);
        ctx.stroke();
        ctx.fillStyle = CORAL;
        for (let i = 0; i < 6; i++) {
          const u = ((T * 0.5 + i / 6) % 1);
          const bx = x1 + (x2 - x1) * u;
          const by = cy - r1 - (r2 - r1) * u + belt;
          ctx.fillRect(bx - 1.5, by - 1.5, 3, 3);
        }
        ctx.strokeStyle = 'rgba(240,253,250,.4)'; ctx.lineWidth = 1.4;
        for (let i = 0; i < 4; i++) {
          const ang = T * 2 + (i * Math.PI) / 2;
          ctx.beginPath();
          ctx.moveTo(x2, cy);
          ctx.lineTo(x2 + Math.cos(ang) * (r2 - 5), cy + Math.sin(ang) * (r2 - 5));
          ctx.stroke();
        }
      } else if (kind === 3) { /* geneva indexer */
        const drive = T * 1.6;
        const steps = 4;
        const idx = Math.floor(T * 0.6) % steps;
        const ang = (idx / steps) * Math.PI * 2;
        ctx.beginPath(); ctx.arc(cx + 30, cy, 42, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = ACID;
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          ctx.moveTo(cx + 30, cy);
          ctx.lineTo(cx + 30 + Math.cos(ang + (i * Math.PI) / 2) * 38, cy + Math.sin(ang + (i * Math.PI) / 2) * 38);
          ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(240,253,250,.4)';
        ctx.beginPath();
        ctx.arc(cx - 46, cy - 10, 7, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - 42, cy - 12);
        ctx.lineTo(cx - 42 + Math.cos(drive) * 30, cy - 12 + Math.sin(drive) * 30);
        ctx.strokeStyle = CORAL; ctx.stroke();
      } else if (kind === 4) { /* delta picker */
        const bob = Math.sin(T * 1.4) * 14;
        const top = [cx, cy - 62];
        const plate = [cx, cy + 30 + bob];
        for (let i = -1; i <= 1; i++) {
          const a = [cx + i * 48, cy - 52];
          ctx.strokeStyle = i === 1 ? ACID : 'rgba(240,253,250,.4)';
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(plate[0] + i * 16, plate[1]); ctx.stroke();
          ctx.beginPath(); ctx.arc(a[0], a[1], 3, 0, Math.PI * 2); ctx.fillStyle = CORAL; ctx.fill();
        }
        ctx.strokeStyle = 'rgba(240,253,250,.35)';
        ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(top[0], cy - 52); ctx.stroke();
        ctx.fillStyle = 'rgba(217,249,157,.18)';
        ctx.strokeStyle = ACID;
        ctx.beginPath(); ctx.roundRect(plate[0] - 22, plate[1], 44, 8, 2); ctx.fill(); ctx.stroke();
      } else if (kind === 5) { /* rack + pinion */
        const a = T * 1.8;
        const shift = Math.sin(a) * 34;
        ctx.beginPath(); ctx.arc(cx, cy - 18, 22, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 8; i++) {
          const ang = a + (i * Math.PI) / 4;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * 22, cy - 18 + Math.sin(ang) * 22);
          ctx.lineTo(cx + Math.cos(ang) * 27, cy - 18 + Math.sin(ang) * 27);
          ctx.strokeStyle = ACID; ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(240,253,250,.6)';
        ctx.beginPath();
        ctx.moveTo(cx - 70 + shift, cy + 8); ctx.lineTo(cx + 46 + shift, cy + 8);
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
          const x = cx - 68 + shift + i * 10;
          if (x < cx - 70 + shift || x > cx + 44 + shift) continue;
          ctx.beginPath();
          ctx.moveTo(x, cy + 8); ctx.lineTo(x, cy + 14);
          ctx.stroke();
        }
      } else if (kind === 6) { /* stewart platform */
        const tilt = Math.sin(T * 1.1) * 0.16;
        const bob = Math.cos(T * 1.1) * 5;
        const baseY = cy + 36;
        const topY = cy - 6 + bob;
        const pts = [-1, 0, 1];
        pts.forEach((i) => {
          const bx = cx + i * 44;
          const tx = cx + i * 26 + tilt * 60;
          const ty = topY + Math.abs(i) * 4;
          ctx.strokeStyle = i === 0 ? ACID : 'rgba(240,253,250,.35)';
          ctx.beginPath(); ctx.moveTo(bx, baseY); ctx.lineTo(tx, ty); ctx.stroke();
          ctx.beginPath(); ctx.arc(bx, baseY, 3, 0, Math.PI * 2); ctx.fillStyle = 'rgba(240,253,250,.6)'; ctx.fill();
        });
        ctx.save();
        ctx.translate(cx, topY);
        ctx.rotate(tilt);
        ctx.strokeStyle = ACID;
        ctx.beginPath(); ctx.roundRect(-48, -6, 96, 12, 2); ctx.stroke();
        ctx.restore();
      } else { /* crank + slider */
        const a = T * 2;
        const crank = 26;
        const px2 = cx - 40 + Math.cos(a) * crank;
        const py2 = cy + Math.sin(a) * crank;
        ctx.beginPath(); ctx.arc(cx - 40, cy, crank, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(240,253,250,.25)'; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - 40, cy); ctx.lineTo(px2, py2); ctx.strokeStyle = ACID; ctx.stroke();
        ctx.beginPath(); ctx.arc(px2, py2, 4, 0, Math.PI * 2); ctx.fillStyle = CORAL; ctx.fill();
        const sliderX = px2 + Math.sqrt(Math.max(0, 70 * 70 - (py2 - cy) * (py2 - cy)));
        ctx.beginPath(); ctx.moveTo(px2, py2); ctx.lineTo(sliderX, cy); ctx.strokeStyle = 'rgba(240,253,250,.6)'; ctx.stroke();
        ctx.beginPath(); ctx.roundRect(sliderX - 6, cy - 14, 12, 28, 2); ctx.strokeStyle = ACID; ctx.stroke();
        ctx.strokeStyle = 'rgba(240,253,250,.25)';
        ctx.beginPath(); ctx.moveTo(cx - 40, cy + 44); ctx.lineTo(cx + 90, cy + 44); ctx.stroke();
      }
      ctx.restore();
    }, { fps: 24 });
  }

  /* ======================================================================
     3. HALFTONE HOVER — duotone dot matrix with a roaming pointer light
     ====================================================================== */

  const plateShapes = [
    (u, v) => Math.max(0, 1 - Math.hypot(u - 0.5, v - 0.55) * 2.1) * 0.9 + 0.1,
    (u, v) => (0.5 + 0.5 * Math.sin(u * 9 + v * 5)) * (1 - Math.abs(v - 0.5)) * 0.85 + 0.15,
    (u, v) => Math.max(0, 1 - Math.abs(Math.hypot(u - 0.5, v - 0.5) - 0.26) * 6) * 0.8 + 0.2 * (1 - v),
    (u, v) => 0.5 + 0.42 * Math.sin(u * 12 - v * 8) * Math.cos(v * 7)
  ];

  function halftone(canvas, variant, opts) {
    const o = opts || {};
    const shape = plateShapes[(variant || 0) % plateShapes.length];
    let hover = false;

    const engine = stage(canvas, (ctx, s, t) => {
      const w = s.w, h = s.h;
      const step = Math.max(5.5, w / 62);
      const base = o.base || '#0b262b';

      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);

      const lightX = hover ? s.px : w * (0.32 + 0.1 * Math.sin(t * 0.0004));
      const lightY = hover ? s.py : h * (0.45 + 0.08 * Math.cos(t * 0.0005));

      /* base gradient */
      const g = ctx.createRadialGradient(w * 0.3, h * 0.8, 8, w * 0.5, h * 0.4, Math.max(w, h));
      g.addColorStop(0, 'rgba(217,249,157,.14)');
      g.addColorStop(0.55, 'rgba(111,211,199,.05)');
      g.addColorStop(1, 'rgba(7,30,34,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      for (let y = step / 2; y < h; y += step) {
        for (let x = step / 2; x < w; x += step) {
          const u = x / w, v = y / h;
          let val = shape(u, v, t);
          const d = Math.hypot(x - lightX, y - lightY);
          const near = Math.max(0, 1 - d / (w * 0.34));
          val = Math.min(1, val * 0.82 + near * 0.55);
          const r = step * 0.44 * val + 0.4;
          const coralMix = near > 0.55 ? (near - 0.55) / 0.45 : 0;
          ctx.fillStyle = coralMix > 0.05
            ? mix('#d9f99d', '#ff5e3a', coralMix)
            : mix('#2c5a58', '#d9f99d', Math.min(1, val * 1.15));
          ctx.globalAlpha = 0.35 + 0.6 * val;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      /* corner registration */
      ctx.strokeStyle = 'rgba(240,253,250,.22)';
      ctx.lineWidth = 1;
      const c = 14;
      [[12, 12, 1, 1], [w - 12, 12, -1, 1], [12, h - 12, 1, -1], [w - 12, h - 12, -1, -1]].forEach((k) => {
        ctx.beginPath();
        ctx.moveTo(k[0], k[1] + k[3] * c); ctx.lineTo(k[0], k[1]); ctx.lineTo(k[0] + k[2] * c, k[1]);
        ctx.stroke();
      });

      mono(ctx, 8, 'rgba(240,253,250,.4)');
      ctx.fillText(o.label || 'PLATE ' + String((variant || 0) + 1).padStart(2, '0'), 18, h - 18);
    }, { fps: 24, pointer: true });

    /* Plates idle as still frames; the dot field only moves under the
       pointer, which keeps a page of twelve plates cheap to run. */
    engine.stop();
    canvas.addEventListener('pointerenter', () => { hover = true; engine.start(); });
    canvas.addEventListener('pointerleave', () => {
      hover = false;
      engine.stop();
      engine.redraw();
    });
    return engine;
  }

  /* ======================================================================
     4. SWIMMING PIXEL ANIMALS — koi, micro-drones and a turtle
     ====================================================================== */

  const SPRITES = {
    koi: [
      '..11111..',
      '.1111111.',
      '111111111',
      '.1111111.',
      '..11111..'
    ],
    drone: [
      '.1.....1.',
      '..1...1..',
      '.1121211.',
      '112222211',
      '.1121211.',
      '..1...1..'
    ],
    turtle: [
      '..11111..',
      '.1222221.',
      '122222221',
      '.1222221.',
      '..11211..'
    ]
  };

  function tank(canvas, opts) {
    const o = opts || {};
    const agents = [];
    const foods = [];
    const bubbles = [];
    let fed = 0;
    let scatterUntil = 0;
    const W = () => canvas.getBoundingClientRect().width || 1;

    const palette = {
      koi: ['#ff5e3a', '#ffb199'],
      drone: ['#d9f99d', '#8fd46a'],
      turtle: ['#6fd3c7', '#2f8e86']
    };

    const kinds = ['koi', 'koi', 'koi', 'drone', 'drone', 'turtle'];

    const engine = stage(canvas, (ctx, s, t) => {
      const w = s.w, h = s.h;
      if (!agents.length) {
        for (let i = 0; i < 22; i++) {
          const kind = kinds[i % kinds.length];
          agents.push({
            kind,
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.6,
            vy: (Math.random() - 0.5) * 0.35,
            ph: Math.random() * 6.28,
            size: kind === 'turtle' ? 3.4 : 2.8
          });
        }
        for (let i = 0; i < 24; i++) {
          bubbles.push({ x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2.2, v: 0.15 + Math.random() * 0.3 });
        }
      }

      /* water */
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#0e343b');
      g.addColorStop(0.6, '#0a282e');
      g.addColorStop(1, '#062026');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      /* caustic bands */
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = 'rgba(217,249,157,' + (0.02 + i * 0.006) + ')';
        ctx.beginPath();
        ctx.moveTo(0, h * (0.15 + i * 0.22));
        ctx.bezierCurveTo(w * 0.3, h * (0.1 + i * 0.2), w * 0.6, h * (0.3 + i * 0.2), w, h * (0.2 + i * 0.22));
        ctx.lineTo(w, h * (0.3 + i * 0.22));
        ctx.bezierCurveTo(w * 0.6, h * (0.4 + i * 0.2), w * 0.3, h * (0.2 + i * 0.2), 0, h * (0.26 + i * 0.22));
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      grid(ctx, w, h, 34, 'rgba(240,253,250,.5)', 0.05);

      /* feed pellets */
      for (let i = foods.length - 1; i >= 0; i--) {
        const f = foods[i];
        f.y += 0.35;
        f.life -= 1;
        if (f.life < 0 || f.y > h) foods.splice(i, 1);
        else {
          ctx.fillStyle = ACID;
          ctx.fillRect(f.x - 1.5, f.y - 1.5, 3, 3);
          ctx.strokeStyle = 'rgba(217,249,157,.25)';
          ctx.beginPath(); ctx.arc(f.x, f.y, 6 + Math.sin(t * 0.004 + i) * 2, 0, Math.PI * 2); ctx.stroke();
        }
      }

      /* agents */
      agents.forEach((a, idx) => {
        const food = foods[0];
        let ax = 0, ay = 0;
        if (food) {
          const dx = food.x - a.x, dy = food.y - a.y;
          const d = Math.hypot(dx, dy) || 1;
          ax += dx / d * 0.09;
          ay += dy / d * 0.09;
        }
        if (s.inside) {
          const dx = a.x - s.px, dy = a.y - s.py;
          const d = Math.hypot(dx, dy) || 1;
          if (d < 110) {
            const force = (1 - d / 110) * 0.5;
            ax += dx / d * force;
            ay += dy / d * force;
          }
        }
        if (performance.now() < scatterUntil) {
          ax += (idx % 3 - 1) * 0.14;
          ay += (idx % 2 ? 0.1 : -0.1);
        }
        if (a.kind === 'drone' && !calm()) ax += Math.sin(t * 0.001 + a.ph) * 0.02;

        a.vx = (a.vx + ax) * 0.97;
        a.vy = (a.vy + ay) * 0.97;
        a.vx = Math.max(-1.5, Math.min(1.5, a.vx));
        a.vy = Math.max(-1.2, Math.min(1.2, a.vy));
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < -12) a.x = w + 12;
        if (a.x > w + 12) a.x = -12;
        if (a.y < 10) { a.y = 10; a.vy = Math.abs(a.vy); }
        if (a.y > h - 10) { a.y = h - 10; a.vy = -Math.abs(a.vy); }

        /* eat */
        for (let i = foods.length - 1; i >= 0; i--) {
          if (Math.hypot(foods[i].x - a.x, foods[i].y - a.y) < 9) {
            foods.splice(i, 1);
            a.vy -= 0.4;
          }
        }

        const dir = a.vx >= 0 ? 1 : -1;
        const bob = Math.sin(t * 0.004 + a.ph) * 2;
        const cols = palette[a.kind];
        const px = a.size;

        ctx.save();
        ctx.translate(Math.round(a.x), Math.round(a.y + (a.kind === 'drone' ? bob : bob * 0.4)));
        ctx.scale(dir, 1);
        const rows = SPRITES[a.kind];
        rows.forEach((row, ry) => {
          for (let rx = 0; rx < row.length; rx++) {
            const ch = row[rx];
            if (ch === '.') continue;
            ctx.fillStyle = ch === '1' ? cols[0] : cols[1];
            ctx.fillRect((rx - 4) * px, (ry - 2) * px, px, px);
          }
        });
        /* tail / rotor blur */
        if (a.kind === 'koi') {
          ctx.fillStyle = 'rgba(255,94,58,.4)';
          ctx.fillRect((-6) * px, -px, px, px * 2);
        } else if (a.kind === 'drone') {
          ctx.fillStyle = 'rgba(217,249,157,.25)';
          ctx.fillRect(-5 * px, -2 * px, px, px);
        }
        ctx.restore();

        /* depth bubbles */
        if (idx % 5 === 0 && Math.random() > 0.994) bubbles.push({ x: a.x, y: a.y, r: 1, v: 0.4 });
      });

      /* rising bubbles */
      bubbles.forEach((b) => {
        b.y -= b.v;
        if (b.y < -4) { b.y = h + 4; b.x = Math.random() * w; }
        ctx.strokeStyle = 'rgba(217,249,157,.28)';
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.stroke();
      });

      /* tank frame marks */
      ctx.strokeStyle = 'rgba(240,253,250,.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(12, h - 30); ctx.lineTo(12, h - 12); ctx.lineTo(30, h - 12);
      ctx.moveTo(w - 12, 12); ctx.lineTo(w - 12, 30); ctx.lineTo(w - 30, 30);
      ctx.stroke();
      mono(ctx, 9, 'rgba(168,198,198,.6)');
      ctx.fillText(o.label || 'TEST TANK 04', 18, 26);
      mono(ctx, 9, 'rgba(168,198,198,.35)', 'right');
      ctx.fillText(agents.length + ' UNITS', w - 18, h - 20);
    }, { fps: 30, pointer: true });

    canvas.addEventListener('dblclick', () => {
      const r = canvas.getBoundingClientRect();
      foods.push({ x: r.width / 2, y: 12, life: 520 });
      fed++;
    });
    canvas.addEventListener('pointerdown', () => {
      if (!engine.state.down) return;
    });

    return {
      feed: () => {
        const r = canvas.getBoundingClientRect();
        foods.push({ x: r.width * (0.2 + Math.random() * 0.6), y: 14, life: 460 });
        fed++;
        return fed;
      },
      scatter: () => { scatterUntil = performance.now() + 2200; },
      count: () => agents.length,
      engine
    };
  }

  /* ======================================================================
     5. GALAXY HOVER REVEAL
     ====================================================================== */

  function galaxy(canvas) {
    const stars = [];
    const engine = stage(canvas, (ctx, s, t) => {
      const w = s.w, h = s.h;
      if (!stars.length) {
        for (let i = 0; i < 190; i++) {
          stars.push({ x: Math.random(), y: Math.random(), r: Math.random() * 1.4 + 0.3, p: Math.random() * 6.28, sp: 0.3 + Math.random() });
        }
      }
      ctx.fillStyle = '#04161a';
      ctx.fillRect(0, 0, w, h);

      /* faint base nebula */
      const paintNebula = (alpha, clip) => {
        ctx.save();
        if (clip) { ctx.beginPath(); ctx.arc(s.px, s.py, Math.min(w, h) * 0.36, 0, Math.PI * 2); ctx.clip(); }
        const g1 = ctx.createRadialGradient(w * 0.3, h * 0.62, 4, w * 0.3, h * 0.62, w * 0.55);
        g1.addColorStop(0, 'rgba(217,249,157,' + alpha + ')');
        g1.addColorStop(0.35, 'rgba(111,211,199,' + alpha * 0.45 + ')');
        g1.addColorStop(0.7, 'rgba(255,94,58,' + alpha * 0.22 + ')');
        g1.addColorStop(1, 'rgba(4,22,26,0)');
        ctx.fillStyle = g1;
        ctx.fillRect(0, 0, w, h);
        const g2 = ctx.createRadialGradient(w * 0.72, h * 0.35, 2, w * 0.72, h * 0.35, w * 0.4);
        g2.addColorStop(0, 'rgba(158,140,255,' + alpha * 0.5 + ')');
        g2.addColorStop(1, 'rgba(4,22,26,0)');
        ctx.fillStyle = g2;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      };

      paintNebula(0.26, false);
      paintNebula(0.62, s.inside);

      stars.forEach((st, i) => {
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 0.0006 * st.sp + st.p));
        const d = s.inside ? Math.hypot(st.x * w - s.px, st.y * h - s.py) : 1e9;
        const lit = s.inside ? Math.max(0, 1 - d / (Math.min(w, h) * 0.42)) : 0;
        ctx.globalAlpha = (0.28 + tw * 0.62) * (0.45 + lit);
        ctx.fillStyle = i % 11 === 0 ? '#ff5e3a' : (i % 7 === 0 ? '#d9f99d' : '#f0fdfa');
        ctx.fillRect(st.x * w, st.y * h, st.r, st.r);
        if (lit > 0.55) {
          ctx.globalAlpha = lit * 0.6;
          ctx.fillRect(st.x * w - 2, st.y * h, st.r + 4, 0.7);
          ctx.fillRect(st.x * w, st.y * h - 2, 0.7, st.r + 4);
        }
      });
      ctx.globalAlpha = 1;

      /* orbital path */
      ctx.strokeStyle = 'rgba(217,249,157,.16)';
      ctx.beginPath();
      ctx.ellipse(w * 0.68, h * 0.42, w * 0.26, h * 0.3, -0.35, 0, Math.PI * 2);
      ctx.stroke();
      if (s.inside) {
        ctx.strokeStyle = 'rgba(217,249,157,.5)';
        ctx.beginPath();
        ctx.arc(s.px, s.py, Math.min(w, h) * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        mono(ctx, 9, 'rgba(217,249,157,.8)');
        ctx.fillText('X ' + Math.round(s.px) + ' / Y ' + Math.round(s.py), Math.min(w - 110, s.px + 14), Math.max(20, s.py - 14));
      }
    }, { fps: 24, pointer: true });
    return engine;
  }

  /* ======================================================================
     6. HEAT MAP
     ====================================================================== */

  function heatmap(canvas, opts) {
    const o = opts || {};
    const state = { palette: 0, events: 0, last: null, enabled: true, intensity: 0 };
    let ctx = null;

    const palettes = [
      (a) => 'rgba(255,94,58,' + a + ')',
      (a) => 'rgba(158,140,255,' + a + ')'
    ];
    const palettes2 = [
      (a) => 'rgba(255,170,96,' + a * 0.7 + ')',
      (a) => 'rgba(56,220,235,' + a * 0.7 + ')'
    ];

    const engine = stage(canvas, (s, st) => {
      ctx = s;
      const w = st.w, h = st.h;

      if (!state.ready || state.lastW !== w || state.lastH !== h) {
        state.ready = true;
        state.lastW = w;
        state.lastH = h;
        s.fillStyle = '#061f24';
        s.fillRect(0, 0, w, h);
      }

      /* decay */
      if (!calm()) {
        s.globalCompositeOperation = 'destination-out';
        s.fillStyle = 'rgba(0,0,0,0.012)';
        s.fillRect(0, 0, w, h);
        s.globalCompositeOperation = 'source-over';
      }

      /* grid overlay */
      grid(s, w, h, 44, 'rgba(240,253,250,.5)', 0.07);

      /* axes */
      s.strokeStyle = 'rgba(240,253,250,.2)';
      s.beginPath();
      s.moveTo(24, h - 26); s.lineTo(w - 16, h - 26);
      s.moveTo(24, h - 26); s.lineTo(24, 18);
      s.stroke();
      mono(s, 9, 'rgba(168,198,198,.6)');
      s.fillText('BENCH X', w - 66, h - 12);
      s.fillText('Z', 12, 24);
      if (state.events) {
        mono(s, 9, 'rgba(168,198,198,.5)', 'right');
        s.fillText('LIVE BUFFER', w - 16, 22);
      }
    }, { fps: 30, pointer: true });

    function dot(x, y, r, alpha) {
      const c = canvas.getContext('2d');
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, palettes[state.palette](alpha));
      g.addColorStop(0.45, palettes2[state.palette](alpha * 0.75));
      g.addColorStop(1, 'rgba(0,0,0,0)');
      c.globalCompositeOperation = 'lighter';
      c.fillStyle = g;
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      c.fill();
      c.globalCompositeOperation = 'source-over';
    }

    canvas.addEventListener('pointermove', (e) => {
      if (!state.enabled) return;
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (state.last) {
        const d = Math.hypot(x - state.last[0], y - state.last[1]);
        if (d < 2) return;
      }
      state.last = [x, y];
      state.events++;
      state.intensity = Math.min(100, state.intensity + 0.6);
      dot(x, y, 28 + Math.random() * 12, 0.34);
    });

    canvas.addEventListener('pointerdown', (e) => {
      if (!state.enabled) return;
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      state.events += 4;
      state.intensity = 100;
      dot(x, y, 58, 0.55);
      for (let i = 0; i < 3; i++) {
        window.setTimeout(() => dot(x + (Math.random() - 0.5) * 40, y + (Math.random() - 0.5) * 40, 32, 0.3), i * 90);
      }
    });

    /* a few faint marks so the panel reads as a live instrument at rest */
    const seedStart = () => {
      const c = canvas.getContext('2d');
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      for (let i = 0; i < 8; i++) {
        const x = w * (0.12 + Math.random() * 0.76);
        const y = h * (0.18 + Math.random() * 0.6);
        state.intensity = Math.min(100, state.intensity + 6);
        dot(x, y, 20 + Math.random() * 16, 0.26);
      }
      state.events = 8;
      void c;
    };
    window.setTimeout(seedStart, 300);

    const api = {
      reset: () => {
        const c = canvas.getContext('2d');
        c.globalCompositeOperation = 'source-over';
        c.fillStyle = '#061f24';
        c.fillRect(0, 0, canvas.width, canvas.height);
        state.events = 0;
        state.intensity = 0;
      },
      palette: () => {
        state.palette = 1 - state.palette;
        return state.palette;
      },
      intensity: () => Math.round(state.intensity),
      events: () => state.events,
      setEnabled: (on) => { state.enabled = on; },
      engine
    };
    return api;
  }

  /* ======================================================================
     7. ASCII REVEAL
     ====================================================================== */

  function ascii(canvas, opts) {
    const o = opts || {};
    const chars = ' .:-=+*#%@';
    let tint = 0;
    let hover = false;

    const engine = stage(canvas, (ctx, s, t) => {
      const w = s.w, h = s.h;
      const cell = Math.max(9, Math.min(14, w / 74));
      const rowH = cell * 1.55;

      ctx.fillStyle = '#061f24';
      ctx.fillRect(0, 0, w, h);

      /* value field */
      const field = (x, y) => {
        const u = x / w, v = y / h;
        let val = 0.5 + 0.5 * Math.sin(u * 9 + v * 4 + t * 0.0006);
        val *= 0.6 + 0.4 * Math.sin(v * 13 - t * 0.0009);
        val = Math.abs(val);
        val *= 0.5 + 0.5 * Math.max(0, 1 - Math.hypot(u - 0.5, v - 0.55) * 1.7);
        return val;
      };

      const lx = hover ? s.px : w * (0.55 + 0.12 * Math.sin(t * 0.0005));
      const ly = hover ? s.py : h * (0.45 + 0.1 * Math.cos(t * 0.0006));
      const radius = Math.max(90, Math.min(w, h) * 0.36);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '400 ' + Math.round(cell * 0.92) + 'px "IBM Plex Mono", monospace';

      for (let y = rowH / 2; y < h; y += rowH) {
        for (let x = cell / 2; x < w; x += cell) {
          const val = field(x, y);
          const d = Math.hypot(x - lx, y - ly);
          const lit = Math.max(0, 1 - d / radius);
          if (lit > 0.02) {
            const idx = Math.max(1, Math.min(chars.length - 1, Math.round(val * 9 * (0.4 + lit))));
            const ch = chars[idx];
            const alpha = 0.18 + lit * 0.8;
            ctx.fillStyle = tint === 0
              ? 'rgba(217,249,157,' + alpha + ')'
              : 'rgba(240,253,250,' + alpha + ')';
            ctx.fillText(ch, x, y);
          } else {
            ctx.fillStyle = 'rgba(240,253,250,.12)';
            ctx.fillRect(x - 0.5, y - 0.5, 1, 1);
          }
        }
      }

      /* spotlight ring */
      if (hover) {
        ctx.strokeStyle = 'rgba(217,249,157,.28)';
        ctx.beginPath();
        ctx.arc(lx, ly, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([2, 5]);
        ctx.beginPath();
        ctx.moveTo(lx, 0); ctx.lineTo(lx, h);
        ctx.moveTo(0, ly); ctx.lineTo(w, ly);
        ctx.strokeStyle = 'rgba(217,249,157,.14)';
        ctx.stroke();
        ctx.setLineDash([]);
      }

      /* frame */
      ctx.strokeStyle = 'rgba(240,253,250,.2)';
      ctx.strokeRect(8.5, 8.5, w - 17, h - 17);
      mono(ctx, 9, 'rgba(168,198,198,.65)');
      ctx.fillText('CH-07 / PRESSURE + TORQUE', 16, 24);
      mono(ctx, 9, 'rgba(168,198,198,.4)', 'right');
      ctx.fillText(tint === 0 ? 'ACID TINT' : 'MONO', w - 16, 24);
    }, { fps: 18, pointer: true, ...(o || {}) });

    canvas.addEventListener('pointerenter', () => { hover = true; });
    canvas.addEventListener('pointerleave', () => { hover = false; });

    return {
      engine,
      toggleTint: () => { tint = 1 - tint; return tint; },
      tint: () => tint
    };
  }

  /* ======================================================================
     8. EYES THAT FOLLOW YOU — SVG gimbal head
     ====================================================================== */

  function eyes(svg, opts) {
    const o = opts || {};
    const pupils = [
      svg.querySelector('[data-pupil="0"]'),
      svg.querySelector('[data-pupil="1"]')
    ];
    const lids = [
      svg.querySelector('[data-lid="0"]'),
      svg.querySelector('[data-lid="1"]')
    ];
    const readPan = o.readPan;
    const readTilt = o.readTilt;
    const glow = svg.querySelector('[data-glow]');

    const centers = [
      { x: 106, y: 100, r: 26 },
      { x: 194, y: 100, r: 26 }
    ];
    const target = [0, 0, 0, 0];
    const current = [0, 0, 0, 0];
    let squint = 0;
    let squintTarget = 0;
    let blinkTimer = 0;
    let nextBlink = 2600;
    let last = performance.now();

    function pointerAt(e) {
      const r = svg.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * 300;
      const py = ((e.clientY - r.top) / r.height) * 200;
      let pan = 0, tilt = 0;
      centers.forEach((c, i) => {
        const dx = px - c.x;
        const dy = py - c.y;
        const dist = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, dist / 160);
        target[i * 2] = (dx / dist) * 9 * k;
        target[i * 2 + 1] = (dy / dist) * 7 * k;
        pan = (dx / 300) * 42;
        tilt = (dy / 200) * 26;
      });
      svg.__pan = pan;
      svg.__tilt = tilt;
    }

    window.addEventListener('pointermove', (e) => {
      pointerAt(e);
    }, { passive: true });

    svg.addEventListener('pointerdown', () => { squintTarget = 1; window.setTimeout(() => { squintTarget = 0; }, 420); });
    svg.addEventListener('pointerenter', () => { squintTarget = 0.35; });
    svg.addEventListener('pointerleave', () => { squintTarget = 0; });

    function frame(now) {
      const dt = Math.min(64, now - last);
      last = now;
      blinkTimer += dt;
      if (blinkTimer > nextBlink) {
        blinkTimer = 0;
        nextBlink = 2400 + Math.random() * 4200;
        svg.classList.add('is-blinking');
        window.setTimeout(() => svg.classList.remove('is-blinking'), 130);
      }
      squint += (squintTarget - squint) * 0.08;

      for (let i = 0; i < 2; i++) {
        const p = pupils[i];
        if (!p) continue;
        current[i * 2] += (target[i * 2] - current[i * 2]) * 0.12;
        current[i * 2 + 1] += (target[i * 2 + 1] - current[i * 2 + 1]) * 0.12;
        const lid = lids[i];
        const s = 1 - squint * 0.45;
        p.setAttribute('transform', 'translate(' + current[i * 2].toFixed(2) + ' ' + (current[i * 2 + 1] * s).toFixed(2) + ')');
        if (lid) lid.setAttribute('transform', 'translate(0 ' + centers[i].y + ') scale(1 ' + s.toFixed(3) + ') translate(0 ' + (-centers[i].y) + ')');
      }
      if (readPan) readPan.textContent = (svg.__pan || 0).toFixed(1) + '\u00B0';
      if (readTilt) readTilt.textContent = (svg.__tilt || 0).toFixed(1) + '\u00B0';
      if (glow) glow.setAttribute('opacity', String(0.4 + 0.3 * Math.sin(now * 0.0016)));
      requestAnimationFrame(frame);
    }
    if (!calm()) requestAnimationFrame(frame);
    document.addEventListener('kk:calm', (e) => {
      if (!e.detail.calm) requestAnimationFrame(frame);
    });
    return { squint: () => { squintTarget = 1; window.setTimeout(() => { squintTarget = 0; }, 420); } };
  }

  /* ======================================================================
     9. SEASON SWAP — field conditions rig
     ====================================================================== */

  function season(canvas, opts) {
    const o = opts || {};
    const palettes = [
      { sky: ['#0b2630', '#123c4a'], ground: '#cfeaec', ridge: '#8fc4c8', particle: '#f0fdfa', name: 'WINTER', temp: '-12 \u00B0C', load: 'SNOW 41 KG' },
      { sky: ['#0a2a2c', '#16504a'], ground: '#9fdcb4', ridge: '#4f9c83', particle: '#d9f99d', name: 'SPRING', temp: '+9 \u00B0C', load: 'POLLEN 12 G/M3' },
      { sky: ['#0b2a33', '#1f5b57'], ground: '#d9f99d', ridge: '#b6d47a', particle: '#ffd9a0', name: 'SUMMER', temp: '+31 \u00B0C', load: 'DUST 0.4 MG' },
      { sky: ['#0a2429', '#3a3b31'], ground: '#c9a06a', ridge: '#8c6b47', particle: '#ff5e3a', name: 'AUTUMN', temp: '+6 \u00B0C', load: 'LEAF 73 / M2' }
    ];
    let index = Number(o.start || 0);
    let prev = palettes[index];
    let blend = 1;
    let particles = [];

    const engine = stage(canvas, (ctx, s, t) => {
      const w = s.w, h = s.h;
      const now = performance.now();
      const target = palettes[index];
      if (blend < 1) blend = Math.min(1, blend + 0.03);
      const lerpHex = (arrA, arrB, i, amt) => mix(arrA[i], arrB[i], amt);

      const skyTop = lerpHex(prev.sky, target.sky, 0, blend);
      const skyBot = lerpHex(prev.sky, target.sky, 1, blend);
      const ground = lerpHex([prev.ground], [target.ground], 0, blend);
      const ridge = lerpHex([prev.ridge], [target.ridge], 0, blend);

      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, skyTop);
      sky.addColorStop(1, skyBot);
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      /* sun / moon */
      const sunX = w * 0.76, sunY = h * 0.26;
      ctx.fillStyle = index === 0 ? 'rgba(240,253,250,.55)' : index === 3 ? 'rgba(255,94,58,.55)' : 'rgba(217,249,157,.5)';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 22 + Math.sin(t * 0.0006) * 2, 0, Math.PI * 2);
      ctx.fill();

      /* ridges */
      const ridgeY = h * 0.52;
      ctx.fillStyle = ridge;
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, ridgeY);
      for (let x = 0; x <= w; x += 18) {
        const y = ridgeY - Math.sin(x * 0.012 + 1.4) * 34 - Math.sin(x * 0.031) * 12;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = ground;
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, h * 0.7);
      for (let x = 0; x <= w; x += 24) {
        ctx.lineTo(x, h * 0.7 + Math.sin(x * 0.02 + 3) * 7);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      /* test rover: simple three-wheel chassis */
      const rx = w * (0.24 + 0.06 * Math.sin(t * 0.0003));
      const ry = h * 0.7 + Math.sin(rx * 0.02 + 3) * 7;
      ctx.strokeStyle = '#06312f';
      ctx.fillStyle = 'rgba(7,30,34,.9)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(rx - 26, ry - 22, 52, 16, 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(240,253,250,.7)';
      ctx.stroke();
      [-18, 18].forEach((dx) => {
        ctx.beginPath(); ctx.arc(rx + dx, ry - 3, 7, 0, Math.PI * 2); ctx.strokeStyle = '#06312f'; ctx.stroke();
      });
      ctx.beginPath();
      ctx.moveTo(rx + 6, ry - 22);
      ctx.lineTo(rx + 18, ry - 38);
      ctx.strokeStyle = ACID;
      ctx.stroke();
      ctx.beginPath(); ctx.arc(rx + 18, ry - 40, 3, 0, Math.PI * 2); ctx.fillStyle = CORAL; ctx.fill();

      /* particles */
      if (!particles.length) {
        for (let i = 0; i < 46; i++) particles.push({ x: Math.random(), y: Math.random(), sp: 0.2 + Math.random(), ph: Math.random() * 6.28, s: 1 + Math.random() * 2 });
      }
      const pc = target.particle;
      particles.forEach((p) => {
        const speed = p.sp * (index === 2 ? 0.3 : 1);
        p.y += speed * 0.0016 * (calm() ? 0 : 1);
        p.x += Math.sin(t * 0.0006 + p.ph) * 0.0004;
        if (p.y > 1) { p.y = 0; p.x = Math.random(); }
        ctx.fillStyle = pc;
        ctx.globalAlpha = 0.55;
        if (index === 0) ctx.fillRect(p.x * w, p.y * h, 2, 2);
        else if (index === 1) {
          ctx.beginPath();
          ctx.ellipse(p.x * w, p.y * h, 2.4, 1.4, p.ph, 0, Math.PI * 2);
          ctx.fill();
        } else if (index === 2) {
          ctx.globalAlpha = 0.25;
          ctx.fillRect(p.x * w, p.y * h, 1, 5);
        } else {
          ctx.beginPath();
          ctx.ellipse(p.x * w, p.y * h, 3, 1.6, Math.sin(t * 0.001 + p.ph), 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.globalAlpha = 1;

      /* HUD */
      mono(ctx, 9, 'rgba(7,30,34,.75)');
      ctx.fillText('FIELD RIG / ' + target.name, 18, h - 34);
      mono(ctx, 9, 'rgba(7,30,34,.6)');
      ctx.fillText(target.temp + '  \u00B7  ' + target.load, 18, h - 18);
    }, { fps: 26 });

    return {
      set: (i) => {
        prev = palettes[index];
        index = i;
        blend = 0;
        if (o.onChange) o.onChange(palettes[i], i);
      },
      engine
    };
  }

  /* ======================================================================
     10. SPEC + ARCHIVE ART (static schematics)
     ====================================================================== */

  function schematic(canvas, item) {
    return stage(canvas, (ctx, s, t) => {
      const w = s.w, h = s.h;
      ctx.fillStyle = '#0a2429';
      ctx.fillRect(0, 0, w, h);
      grid(ctx, w, h, 22, 'rgba(240,253,250,.5)', 0.07);

      const cx = w / 2;
      const baseY = h * 0.78;
      const reach = (item.reach || 1200) / 1900;

      ctx.strokeStyle = 'rgba(240,253,250,.5)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(w * 0.18, baseY);
      ctx.lineTo(cx - 30, baseY - 26);
      ctx.stroke();

      const a1 = -1.1;
      const a2 = -0.5 + Math.sin(t * 0.0002) * 0.02;
      const l1 = Math.min(w, h) * 0.34 * (0.7 + reach * 0.4);
      const j1 = [cx - 30 + Math.cos(a1) * l1, baseY - 26 + Math.sin(a1) * l1];
      const j2 = [j1[0] + Math.cos(a2) * l1 * 0.8, j1[1] + Math.sin(a2) * l1 * 0.8];
      ctx.lineWidth = 3;
      ctx.strokeStyle = ACID;
      ctx.beginPath(); ctx.moveTo(cx - 30, baseY - 26); ctx.lineTo(j1[0], j1[1]); ctx.lineTo(j2[0], j2[1]); ctx.stroke();
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(240,253,250,.25)';
      ctx.beginPath(); ctx.arc(cx - 30, baseY - 26, l1, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([3, 5]);
      ctx.beginPath(); ctx.arc(j1[0], j1[1], l1 * 0.8, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      [ [cx - 30, baseY - 26], j1, j2 ].forEach((p) => {
        ctx.beginPath(); ctx.arc(p[0], p[1], 5, 0, Math.PI * 2);
        ctx.fillStyle = '#0a2429'; ctx.fill();
        ctx.strokeStyle = CORAL; ctx.stroke();
      });
      ctx.beginPath();
      ctx.roundRect(j2[0] - 5, j2[1] - 5, 10, 10, 1);
      ctx.strokeStyle = CORAL;
      ctx.stroke();

      /* dimension line */
      const y = h * 0.9;
      ctx.strokeStyle = 'rgba(240,253,250,.3)';
      ctx.beginPath();
      ctx.moveTo(w * 0.18, y); ctx.lineTo(cx + l1 * 0.9, y);
      ctx.moveTo(w * 0.18, y - 5); ctx.lineTo(w * 0.18, y + 5);
      ctx.moveTo(cx + l1 * 0.9, y - 5); ctx.lineTo(cx + l1 * 0.9, y + 5);
      ctx.stroke();
      mono(ctx, 9, 'rgba(168,198,198,.7)');
      ctx.fillText('REACH ' + (item.reach || 1200) + ' MM', w * 0.18 + 8, y - 8);

      mono(ctx, 9.5, 'rgba(217,249,157,.8)');
      ctx.fillText(item.code || 'KX-00', 16, 24);
      mono(ctx, 9, 'rgba(168,198,198,.55)', 'right');
      ctx.fillText(item.series ? item.series.toUpperCase() : 'ARM', w - 16, 24);
      mono(ctx, 9, 'rgba(168,198,198,.4)', 'right');
      ctx.fillText(item.payload + ' KG PAYLOAD', w - 16, h - 16);
    }, { fps: 20 });
  }

  function ledgerArt(canvas, variant) {
    return halftone(canvas, variant, {
      base: '#0a2429',
      label: ['SCORE 07', 'STAGE 12', 'FILM 03', 'FACTORY 05', 'TOUR 09'][variant % 5]
    });
  }

  /* field-run scene: route, pins, horizon */
  function runArt(canvas, variant) {
    const scenes = [
      { label: 'DUCT / 42 M', sky: ['#0b2b31', '#164a4a'], ground: '#123c3a', pin: '#d9f99d' },
      { label: 'STAGE / 2.4 M', sky: ['#0a2630', '#133f4a'], ground: '#102f34', pin: '#ff5e3a' },
      { label: 'CELL / BAY 2', sky: ['#0b2b2b', '#1a4f45'], ground: '#103331', pin: '#d9f99d' },
      { label: 'TRACK / 9 M', sky: ['#0a2433', '#144052'], ground: '#0e2c38', pin: '#6fd3c7' },
      { label: 'BENCH / HG-09', sky: ['#0b2630', '#123c3a'], ground: '#0d2c2c', pin: '#ff5e3a' }
    ];
    const sc = scenes[variant % scenes.length];
    return stage(canvas, (ctx, s, t) => {
      const w = s.w, h = s.h;
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, sc.sky[0]);
      g.addColorStop(1, sc.sky[1]);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      grid(ctx, w, h, 26, 'rgba(240,253,250,.5)', 0.06);

      ctx.strokeStyle = 'rgba(240,253,250,.22)';
      ctx.beginPath();
      ctx.moveTo(0, h * 0.62);
      for (let x = 0; x <= w; x += 20) ctx.lineTo(x, h * 0.62 - Math.sin(x * 0.02 + variant) * 8);
      ctx.stroke();

      /* route */
      ctx.strokeStyle = sc.pin;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(w * 0.12, h * 0.78);
      ctx.bezierCurveTo(w * 0.3, h * 0.6, w * 0.5, h * 0.84, w * 0.7, h * 0.64);
      ctx.bezierCurveTo(w * 0.8, h * 0.55, w * 0.86, h * 0.6, w * 0.9, h * 0.5);
      ctx.stroke();
      ctx.setLineDash([]);

      const pins = [[0.12, 0.78], [0.42, 0.73], [0.7, 0.64], [0.9, 0.5]];
      pins.forEach((p, i) => {
        const px = p[0] * w, py = p[1] * h;
        const pulse = 0.5 + 0.5 * Math.sin(t * 0.002 + i);
        ctx.strokeStyle = sc.pin;
        ctx.beginPath(); ctx.arc(px, py, 4 + pulse * 3, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = sc.pin;
        ctx.beginPath(); ctx.arc(px, py, 2, 0, Math.PI * 2); ctx.fill();
      });

      /* moving dot */
      const u = (t * 0.00006 + variant * 0.15) % 1;
      const mx = w * (0.12 + u * 0.78);
      const my = h * (0.78 - u * 0.28 + Math.sin(u * 7) * 0.05);
      ctx.fillStyle = '#ff5e3a';
      ctx.beginPath(); ctx.arc(mx, my, 3, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = 'rgba(7,30,34,.62)';
      ctx.fillRect(0, 0, w, 26);
      mono(ctx, 9, 'rgba(217,249,157,.85)');
      ctx.fillText(sc.label, 12, 17);
      mono(ctx, 9, 'rgba(168,198,198,.6)', 'right');
      ctx.fillText('RUN ' + String(variant + 1).padStart(2, '0'), w - 12, 17);
    }, { fps: 22 });
  }

  /* one static halftone frame, used by the ledger preview */
  function plateStill(canvas, variant) {
    const dpr = DPR();
    const rect = canvas.getBoundingClientRect();
    const w = rect.width || 300;
    const h = rect.height || 200;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const shape = plateShapes[variant % plateShapes.length];
    const step = Math.max(5, w / 58);

    ctx.fillStyle = '#0a2429';
    ctx.fillRect(0, 0, w, h);

    const g = ctx.createRadialGradient(w * 0.32, h * 0.78, 6, w * 0.5, h * 0.4, Math.max(w, h));
    g.addColorStop(0, 'rgba(217,249,157,.16)');
    g.addColorStop(1, 'rgba(7,30,34,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const lx = w * (0.32 + (variant % 3) * 0.17);
    const ly = h * (0.42 + (variant % 2) * 0.18);

    for (let y = step / 2; y < h; y += step) {
      for (let x = step / 2; x < w; x += step) {
        const val = shape(x / w, y / h, 0);
        const near = Math.max(0, 1 - Math.hypot(x - lx, y - ly) / (w * 0.36));
        const v = Math.min(1, val * 0.8 + near * 0.5);
        ctx.fillStyle = near > 0.6 ? mix('#d9f99d', '#ff5e3a', (near - 0.6) / 0.4) : mix('#2c5a58', '#d9f99d', v);
        ctx.globalAlpha = 0.35 + 0.6 * v;
        ctx.beginPath();
        ctx.arc(x, y, step * 0.44 * v + 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(240,253,250,.25)';
    ctx.strokeRect(6.5, 6.5, w - 13, h - 13);
    mono(ctx, 8, 'rgba(240,253,250,.5)');
    ctx.fillText(['SCORE 07', 'STAGE 12', 'FILM 03', 'FACTORY 05', 'TOUR 09'][variant % 5], 12, h - 12);
  }

  return {
    stage, skyTear, ribbonArt, halftone, tank, galaxy, heatmap, ascii, eyes, season,
    schematic, ledgerArt, plateStill, runArt, calm, mix
  };
})();

window.KKS = KKS;
