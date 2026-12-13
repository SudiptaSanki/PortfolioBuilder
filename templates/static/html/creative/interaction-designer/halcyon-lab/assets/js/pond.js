/* Swimming Pixel Animals — a small canvas aquarium.
   Hand-plotted sprites, no images. Fish chase food, jellies drift, crabs
   patrol the silt, and every click drops a ripple. */

import { rng } from './art.js';
import { reduceMotion, clamp, whenVisible } from './site.js';

const TYPES = ['fish', 'fish', 'jelly', 'crab', 'turtle'];
const COLORS = [
  { body: '#2dd4bf', accent: '#14b8a6', eye: '#061012' },
  { body: '#a3e635', accent: '#65a30d', eye: '#0a1206' },
  { body: '#f43f5e', accent: '#be123c', eye: '#14060a' },
  { body: '#82cfff', accent: '#38bdf8', eye: '#061018' },
  { body: '#eef2f6', accent: '#94a3b8', eye: '#0b1017' }
];

export class Pond {
  constructor(canvas, opts = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.speed = opts.speed ?? 1;
    this.targetCount = opts.count ?? 12;
    this.animals = [];
    this.pellets = [];
    this.ripples = [];
    this.bubbles = [];
    this.rand = rng(opts.seed || 77);
    this.frame = 0;
    this.last = 0;
    this.raf = null;
    this.paused = reduceMotion;
    this.onResize();
    this.populate(this.targetCount);
    this.bind();
    this.loop = this.loop.bind(this);
    if (window.ResizeObserver) {
      this.ro = new ResizeObserver(() => { this.onResize(); this.draw(); });
      this.ro.observe(canvas);
    }
    this.stopVisibility = whenVisible(canvas, (v) => {
      this.visible = v;
      if (v) { this.onResize(); this.draw(); }
      if (v && !this.paused) this.start();
      else this.stop();
    });
    this.draw();
  }

  onResize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    this.w = Math.max(1, Math.round(rect.width));
    this.h = Math.max(1, Math.round(rect.height));
    this.canvas.width = Math.round(this.w * dpr);
    this.canvas.height = Math.round(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx.imageSmoothingEnabled = false;
    this.floor = this.h * 0.86;
  }

  createAnimal(type, i) {
    const palette = COLORS[Math.floor(this.rand() * COLORS.length)];
    const scale = type === 'turtle' ? 5.2 : type === 'jelly' ? 4.6 : type === 'crab' ? 4.4 : 4.2;
    const a = {
      type,
      x: this.rand() * this.w,
      y: type === 'crab' ? this.floor - 8 : this.h * (0.25 + this.rand() * 0.6),
      vx: (this.rand() > 0.5 ? 1 : -1) * (0.25 + this.rand() * 0.5),
      vy: 0,
      dir: this.rand() > 0.5 ? 1 : -1,
      phase: this.rand() * Math.PI * 2,
      scale,
      palette,
      depth: 0.78 + this.rand() * 0.4,
      wiggle: 0.6 + this.rand() * 0.8
    };
    return a;
  }

  populate(n) {
    this.targetCount = clamp(n, 0, 28);
    this.animals = [];
    for (let i = 0; i < this.targetCount; i++) {
      const type = i === 0 && this.targetCount > 3 ? 'turtle' : TYPES[i % TYPES.length];
      this.animals.push(this.createAnimal(type, i));
    }
    if (this.paused) this.draw();
  }

  setCount(n) {
    this.targetCount = clamp(Math.round(n), 0, 28);
    if (this.animals.length > this.targetCount) {
      this.animals.length = this.targetCount;
    } else {
      while (this.animals.length < this.targetCount) {
        const i = this.animals.length;
        this.animals.push(this.createAnimal(TYPES[i % TYPES.length], i));
      }
    }
    if (this.paused) this.draw();
  }

  setSpeed(v) {
    this.speed = v;
  }

  bind() {
    this.onResizeWin = () => { this.onResize(); this.draw(); };
    window.addEventListener('resize', this.onResizeWin);
    this.canvas.addEventListener('pointerdown', (e) => {
      const r = this.canvas.getBoundingClientRect();
      this.feedAt(e.clientX - r.left, e.clientY - r.top);
      this.addRipple(e.clientX - r.left, e.clientY - r.top, 54);
      if (this.paused) this.draw();
    });
    this.stopVisibility = whenVisible(this.canvas, (v) => {
      this.visible = v;
      if (v && !this.paused) this.start();
      else this.stop();
    });
  }

  addRipple(x, y, r = 30) {
    this.ripples.push({ x, y, r: 4, max: r, life: 1 });
  }

  feedAt(x, y) {
    this.pellets.push({ x, y: Math.min(y, this.floor - 4), vy: 0.2 + this.rand() * 0.3, life: 1 });
    if (this.pellets.length > 40) this.pellets.shift();
  }

  feed() {
    for (let i = 0; i < 6; i++) {
      const x = this.w * (0.2 + this.rand() * 0.6);
      const y = this.h * (0.15 + this.rand() * 0.3);
      this.feedAt(x, y);
      this.addRipple(x, y, 26);
    }
    if (this.paused) this.draw();
  }

  stir() {
    this.animals.forEach((a) => {
      a.vx = (this.rand() > 0.5 ? 1 : -1) * (0.5 + this.rand());
      a.vy = (this.rand() - 0.5) * 0.6;
      a.phase = this.rand() * Math.PI * 2;
    });
    for (let i = 0; i < 5; i++) {
      this.addRipple(this.rand() * this.w, this.rand() * this.h, 60);
    }
    if (this.paused) this.draw();
  }

  reset() {
    this.pellets = [];
    this.ripples = [];
    this.populate(this.targetCount);
    this.draw();
  }

  start() {
    if (this.raf) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.loop);
  }

  stop() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = null;
  }

  loop(now) {
    if (!this.raf) return;
    const dt = Math.min(34, now - this.last) / 16.67;
    this.last = now;
    this.step(dt);
    this.draw(now);
    this.raf = requestAnimationFrame(this.loop);
  }

  step(dt) {
    const t = performance.now() / 1000;
    const sp = this.speed;

    this.animals.forEach((a) => {
      a.phase += 0.05 * dt * sp;
      if (a.type === 'crab') {
        a.x += a.vx * 0.55 * dt * sp;
        a.y = this.floor - 9 + Math.sin(a.phase * 2) * 1.2;
        if (a.x < 12 || a.x > this.w - 12) a.vx *= -1;
        a.dir = a.vx > 0 ? 1 : -1;
        return;
      }
      if (a.type === 'jelly') {
        a.x += Math.sin(a.phase * 0.6) * 0.28 * dt * sp;
        a.y -= 0.18 * dt * sp;
        if (a.y < 20) a.y = this.h * 0.8;
        if (a.x < 10) a.x = this.w - 10;
        if (a.x > this.w - 10) a.x = 10;
        return;
      }
      // fish and turtle
      let target = null;
      let best = 240;
      for (const p of this.pellets) {
        const d = Math.hypot(p.x - a.x, p.y - a.y);
        if (d < best) { best = d; target = p; }
      }
      if (target) {
        const ang = Math.atan2(target.y - a.y, target.x - a.x);
        a.vx += Math.cos(ang) * 0.03 * dt;
        a.vy += Math.sin(ang) * 0.03 * dt;
        if (best < 8) {
          target.life = 0;
          this.addRipple(a.x, a.y, 14);
        }
      } else {
        a.vy += Math.sin(a.phase * 0.7) * 0.006 * dt;
      }
      a.vx = clamp(a.vx, -1.1, 1.1);
      a.vy = clamp(a.vy, -0.5, 0.5);
      a.x += a.vx * dt * sp;
      a.y += a.vy * dt * sp;
      if (a.type === 'turtle') a.y += Math.sin(a.phase) * 0.02;
      if (a.x < 8) { a.x = 8; a.vx = Math.abs(a.vx); }
      if (a.x > this.w - 8) { a.x = this.w - 8; a.vx = -Math.abs(a.vx); }
      if (a.y < 14) { a.y = 14; a.vy = Math.abs(a.vy) * 0.5; }
      if (a.y > this.floor - 12) { a.y = this.floor - 12; a.vy = -Math.abs(a.vy) * 0.4; }
      a.dir = a.vx >= 0 ? 1 : -1;
    });

    this.pellets.forEach((p) => {
      p.y += p.vy * dt;
      p.vy *= 0.995;
      if (p.y > this.floor - 3) { p.y = this.floor - 3; p.vy = 0; }
    });
    this.pellets = this.pellets.filter((p) => p.life > 0);

    this.ripples.forEach((r) => {
      r.r += 0.9 * dt;
      r.life -= 0.014 * dt;
    });
    this.ripples = this.ripples.filter((r) => r.life > 0);

    if (this.bubbles.length < 34 && Math.random() < 0.12) {
      this.bubbles.push({
        x: this.rand() * this.w,
        y: this.h,
        r: 1 + this.rand() * 2,
        vy: 0.2 + this.rand() * 0.5,
        phase: this.rand() * 6
      });
    }
    this.bubbles.forEach((b) => {
      b.y -= b.vy * dt * sp;
      b.x += Math.sin(t + b.phase) * 0.12;
    });
    this.bubbles = this.bubbles.filter((b) => b.y > -6);
  }

  draw(now = 0) {
    const { ctx, w, h } = this;
    if (!w || !h) return;
    const t = now / 1000;
    ctx.fillStyle = '#071018';
    ctx.fillRect(0, 0, w, h);

    // water bands
    ctx.globalAlpha = 0.5;
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i % 2 ? '#08131d' : '#0a1721';
      ctx.fillRect(0, (h / 5) * i, w, h / 5 + 1);
    }
    ctx.globalAlpha = 1;

    // caustic lines
    ctx.strokeStyle = 'rgba(45,212,191,0.18)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      const y0 = (h * 0.12) + i * (h * 0.1);
      for (let x = 0; x <= w; x += 14) {
        const y = y0 + Math.sin(x / 70 + t * 0.35 + i) * 5;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // silt
    ctx.fillStyle = '#0d1a15';
    ctx.fillRect(0, this.floor, w, h - this.floor);
    ctx.fillStyle = 'rgba(163,230,53,0.22)';
    for (let i = 0; i < 60; i++) {
      const x = (i * 97 + 31) % w;
      const y = this.floor + 4 + ((i * 53) % Math.max(6, h - this.floor - 4));
      ctx.fillRect(x, y, 2, 2);
    }

    // stones along the silt
    ctx.fillStyle = '#16232b';
    [[0.14, 10], [0.46, 7], [0.63, 13], [0.86, 8]].forEach(([fx, sw]) => {
      ctx.fillRect(Math.round(w * fx), Math.round(this.floor - 3), sw * 2, 4);
      ctx.fillStyle = '#1d2e33';
      ctx.fillRect(Math.round(w * fx) + 3, Math.round(this.floor - 5), sw, 3);
      ctx.fillStyle = '#16232b';
    });

    // pond weed
    for (let i = 0; i < 9; i++) {
      const px = w * (0.05 + i * 0.112);
      const hgt = 22 + ((i * 41) % 34);
      const sway = Math.sin(t * 0.9 + i * 1.7) * 6;
      for (let seg = 0; seg < hgt; seg += 5) {
        const k = seg / hgt;
        ctx.fillStyle = seg % 10 === 0 ? 'rgba(45,120,92,0.65)' : 'rgba(31,92,74,0.6)';
        ctx.fillRect(
          Math.round(px + sway * k * k),
          Math.round(this.floor - seg - 2),
          2,
          5
        );
      }
    }

    // bubbles
    ctx.fillStyle = 'rgba(191,238,240,0.4)';
    this.bubbles.forEach((b) => {
      ctx.fillRect(Math.round(b.x), Math.round(b.y), Math.round(b.r), Math.round(b.r));
    });

    // food
    this.pellets.forEach((p) => {
      const blink = Math.sin(t * 6 + p.x) > -0.6;
      if (!blink) return;
      ctx.fillStyle = '#a3e635';
      ctx.fillRect(Math.round(p.x) - 1, Math.round(p.y) - 1, 3, 3);
      ctx.fillStyle = 'rgba(163,230,53,0.2)';
      ctx.fillRect(Math.round(p.x) - 3, Math.round(p.y) - 3, 7, 7);
    });

    // animals, back to front
    const ordered = [...this.animals].sort((a, b) => a.depth - b.depth);
    ordered.forEach((a) => this.drawAnimal(a, t));

    // ripples
    this.ripples.forEach((r) => {
      ctx.strokeStyle = `rgba(191,238,240,${0.45 * r.life})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(r.x, r.y, r.r, r.r * 0.55, 0, 0, Math.PI * 2);
      ctx.stroke();
    });

    // surface line
    ctx.strokeStyle = 'rgba(191,238,240,0.25)';
    ctx.beginPath();
    for (let x = 0; x <= w; x += 10) {
      const y = 2 + Math.sin(x / 46 + t * 0.8) * 2;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  drawAnimal(a, t) {
    const ctx = this.ctx;
    const px = a.scale * a.depth;
    const { body, accent, eye } = a.palette;
    ctx.save();
    ctx.translate(Math.round(a.x), Math.round(a.y));
    if (a.dir < 0) ctx.scale(-1, 1);

    const cell = (cx, cy, color, s = 1) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(cx * px), Math.round(cy * px), Math.ceil(px * s), Math.ceil(px * s));
    };

    if (a.type === 'fish') {
      const wag = Math.sin(a.phase * 2.4) > 0 ? 1 : 0;
      for (let y = -2; y <= 2; y++) {
        const width = y === 0 ? 9 : y === -1 || y === 1 ? 7 : 4;
        for (let x = -Math.floor(width / 2); x <= Math.floor(width / 2); x++) {
          cell(x, y, body);
        }
      }
      // forked tail
      cell(-5, -2, accent);
      cell(-6, -2, accent);
      cell(-6, -1, accent);
      cell(-7, 0, accent);
      cell(-6, 1, accent);
      cell(-6, 2, accent);
      cell(-5, 2, accent);
      cell(-5, 0 + wag, body);
      // fins
      cell(0, -3, accent);
      cell(1, -3, accent);
      cell(0, 3, accent);
      // face
      cell(3, -1, eye);
      cell(4, -1, accent);
    } else if (a.type === 'jelly') {
      const pulse = 1 + Math.sin(a.phase * 2) * 0.12;
      const rows = [[-2, 3], [-1, 5], [0, 6], [1, 6], [2, 5]];
      rows.forEach(([y, wd]) => {
        for (let x = -Math.floor(wd / 2); x <= Math.floor(wd / 2); x++) {
          cell(x * pulse, y, body);
        }
      });
      cell(-2, -3, accent); cell(0, -3, accent); cell(2, -3, accent);
      for (let i = -2; i <= 2; i += 2) {
        const sway = Math.sin(a.phase * 2 + i) > 0 ? 0.5 : -0.5;
        cell(i, 3, accent, 0.7);
        cell(i + sway, 4, accent, 0.6);
        cell(i - sway, 5, accent, 0.5);
      }
    } else if (a.type === 'crab') {
      for (let y = -1; y <= 1; y++) {
        const wd = y === 0 ? 7 : 5;
        for (let x = -Math.floor(wd / 2); x <= Math.floor(wd / 2); x++) cell(x, y, body);
      }
      cell(-4, -1, accent); cell(-5, -2, accent);
      cell(4, -1, accent); cell(5, -2, accent);
      cell(-3, 2, accent, 0.7); cell(0, 2, accent, 0.7); cell(3, 2, accent, 0.7);
      cell(-2, -1, eye); cell(2, -1, eye);
    } else {
      // turtle
      for (let y = -2; y <= 1; y++) {
        const wd = y === -2 ? 4 : y === 1 ? 6 : 7;
        for (let x = -Math.floor(wd / 2); x <= Math.floor(wd / 2); x++) cell(x, y, body);
      }
      cell(-1, -1, accent); cell(1, 0, accent); cell(0, -2, accent);
      cell(4, 0, body); cell(5, 0, body); cell(5, -1, eye);
      cell(-3, 2, accent, 0.8); cell(3, 2, accent, 0.8);
      cell(-4, 0, accent, 0.7); cell(3, -2, accent, 0.7);
    }
    ctx.restore();
  }

  destroy() {
    this.stop();
    window.removeEventListener('resize', this.onResizeWin);
  }
}
