/* Galaxy Hover Reveal — a pointer-masked starfield.
   Canvas lightness: stars drift slowly, the mask eases after the cursor,
   and the whole thing idles into a slow orbit so touch screens see it too. */

import { rng } from './art.js';
import { reduceMotion, whenVisible, clamp, lerp } from './site.js';

export class GalaxyReveal {
  constructor(canvas, opts = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.opts = {
      stars: opts.stars ?? 150,
      radius: opts.radius ?? 1,
      speed: opts.speed ?? 1,
      hint: opts.hint || null
    };
    this.stars = [];
    this.dpr = 1;
    this.w = 1;
    this.h = 1;
    this.pointer = { x: 0.5, y: 0.5 };
    this.mask = { x: 0.5, y: 0.5 };
    this.target = { x: 0.5, y: 0.5 };
    this.hasPointer = false;
    this.lastMove = performance.now();
    this.frame = 0;
    this.raf = null;
    this.running = false;
    this.buildStars();
    this.resize();
    this.bind();
    this.tick();
    if (window.ResizeObserver) {
      this.ro = new ResizeObserver(() => this.resize());
      this.ro.observe(this.canvas);
    }
    this.loop = this.loop.bind(this);
    this.stopVisibility = whenVisible(canvas, (vis) => {
      if (vis) {
        this.resize();
        this.start();
      } else {
        this.stop();
      }
    });
  }

  buildStars() {
    const rand = rng(20261208);
    const count = Math.round(this.opts.stars);
    this.stars = Array.from({ length: count }, () => ({
      x: rand(),
      y: rand(),
      r: 0.6 + rand() * 2.0,
      d: 0.35 + rand() * 0.65,
      tw: rand() * Math.PI * 2,
      hue: rand()
    }));
  }

  setStars(n) {
    this.opts.stars = n;
    this.buildStars();
  }

  setRadius(n) {
    this.opts.radius = n;
  }

  setSpeed(n) {
    this.opts.speed = n;
  }

  reset() {
    this.opts.stars = 150;
    this.opts.radius = 1;
    this.opts.speed = 1;
    this.buildStars();
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    this.w = Math.max(1, rect.width);
    this.h = Math.max(1, rect.height);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.draw();
  }

  bind() {
    const move = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      this.target.x = clamp(px, 0.05, 0.95);
      this.target.y = clamp(py, 0.05, 0.95);
      this.hasPointer = true;
      this.lastMove = performance.now();
      if (this.opts.hint) this.opts.hint.classList.add('gone');
    };
    this.canvas.addEventListener('pointermove', move, { passive: true });
    this.canvas.addEventListener('pointerdown', move, { passive: true });
    this.canvas.addEventListener('pointerleave', () => {
      this.lastMove = performance.now() - 2600;
    });

    this.onResize = () => this.resize();
    window.addEventListener('resize', this.onResize);
  }

  start() {
    if (this.running || reduceMotion) return;
    this.running = true;
    this.raf = requestAnimationFrame(this.loop);
  }

  stop() {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = null;
  }

  tick() {
    this.target.x = 0.62;
    this.target.y = 0.44;
    this.mask.x = 0.62;
    this.mask.y = 0.44;
  }

  loop(now) {
    if (!this.running) return;
    const idle = now - this.lastMove > 2600;
    if (idle) {
      const t = now / 5200;
      this.target.x = 0.5 + Math.cos(t) * 0.2;
      this.target.y = 0.48 + Math.sin(t * 1.3) * 0.16;
    }
    this.mask.x = lerp(this.mask.x, this.target.x, 0.07);
    this.mask.y = lerp(this.mask.y, this.target.y, 0.07);
    this.draw(now);
    this.raf = requestAnimationFrame(this.loop);
  }

  draw(now = 0) {
    const { ctx, w, h } = this;
    const t = now / 1000;
    const speed = this.opts.speed;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#070a0f';
    ctx.fillRect(0, 0, w, h);

    // Base: dust you can barely see, plus a target ring
    for (const s of this.stars) {
      ctx.globalAlpha = 0.1 + s.d * 0.11;
      ctx.fillStyle = '#dbe7f0';
      ctx.fillRect(s.x * w, s.y * h, 1, 1);
    }
    ctx.globalAlpha = 1;

    const baseR = Math.min(w, h) * 0.36 * this.opts.radius;
    const cx = this.mask.x * w;
    const cy = this.mask.y * h;
    const r = Math.max(42, baseR);

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();

    ctx.fillStyle = '#04060a';
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

    // Nebula masses
    const neb = [
      { x: 0.36, y: 0.42, r: 0.7, c: [20, 184, 166] },
      { x: 0.68, y: 0.62, r: 0.52, c: [244, 63, 94] },
      { x: 0.55, y: 0.28, r: 0.38, c: [163, 230, 53] }
    ];
    neb.forEach((n, i) => {
      const nx = cx + (n.x - 0.5) * r * 1.1;
      const ny = cy + (n.y - 0.5) * r * 1.1;
      const grad = ctx.createRadialGradient(nx, ny, 0, nx, ny, r * n.r);
      grad.addColorStop(0, `rgba(${n.c[0]},${n.c[1]},${n.c[2]},${i === 1 ? 0.2 : 0.15})`);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(nx, ny, r * n.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Drifting stars inside the mask
    for (const s of this.stars) {
      const drift = (t * 0.004 * speed * s.d) % 1;
      const x = ((s.x + drift) % 1) * w;
      const y = s.y * h;
      const dx = x - cx;
      const dy = y - cy;
      if (dx * dx + dy * dy > r * r) continue;
      const tw = 0.45 + Math.sin(t * (1.1 + s.d) * speed + s.tw) * 0.35;
      ctx.globalAlpha = clamp(tw, 0.15, 1);
      ctx.fillStyle = s.hue > 0.93 ? '#a3e635' : s.hue > 0.87 ? '#f43f5e' : s.hue > 0.6 ? '#bfeef0' : '#ffffff';
      const size = s.r * (s.hue > 0.93 ? 1.9 : 1);
      ctx.fillRect(x, y, size, size);
    }
    ctx.globalAlpha = 1;

    // A small ringed body for scale
    const px = cx + r * 0.44;
    const py = cy - r * 0.36;
    ctx.fillStyle = '#d9b17a';
    ctx.beginPath();
    ctx.arc(px, py, Math.max(3, r * 0.035), 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(238,242,246,0.55)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(px, py, r * 0.095, r * 0.026, -0.42, 0, Math.PI * 2);
    ctx.stroke();

    // Constellation lines between a few bright anchors
    ctx.strokeStyle = 'rgba(45,212,191,0.28)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.52, cy + r * 0.3);
    ctx.lineTo(cx - r * 0.18, cy - r * 0.05);
    ctx.lineTo(cx + r * 0.12, cy + r * 0.24);
    ctx.lineTo(cx + r * 0.4, cy - r * 0.12);
    ctx.stroke();

    ctx.restore();

    // Rim + tick marks
    ctx.strokeStyle = 'rgba(45,212,191,0.55)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(163,230,53,0.55)';
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(cx + dir * (r + 4), cy);
      ctx.lineTo(cx + dir * (r + 12), cy);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, cy + dir * (r + 4));
      ctx.lineTo(cx, cy + dir * (r + 12));
      ctx.stroke();
    });

    // faint outer arc to hint at a second orbit
    ctx.strokeStyle = 'rgba(148,163,184,0.14)';
    ctx.beginPath();
    ctx.arc(cx, cy, r + 26, -0.9 + Math.sin(t * 0.2) * 0.1, 1.1 + Math.sin(t * 0.2) * 0.1);
    ctx.stroke();
  }
}
