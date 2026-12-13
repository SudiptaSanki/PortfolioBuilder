/* Halftone Hover — dot plates that swell and part around the pointer.
   Each plate samples its project's artwork into a dot grid once, then only
   redraws while the pointer is on it. */

import { paintScene } from './art.js';
import { reduceMotion, whenVisible, clamp } from './site.js';

export class HalftonePlate {
  constructor(canvas, project) {
    this.canvas = canvas;
    this.project = project;
    this.ctx = canvas.getContext('2d');
    this.pointer = { x: 0, y: 0, active: false };
    this.influence = 0;
    this.raf = null;
    this.visible = true;
    this.buildSample();
    this.bind();
    this.onResize();
    this.loop = this.loop.bind(this);
  }

  buildSample() {
    const c = document.createElement('canvas');
    c.width = 84;
    c.height = 56;
    const ctx = c.getContext('2d');
    paintScene(ctx, c.width, c.height, this.project);
    this.sample = ctx.getImageData(0, 0, c.width, c.height).data;
    this.sw = c.width;
    this.sh = c.height;
    this.image = c;
  }

  bind() {
    const onMove = (e) => {
      const r = this.canvas.getBoundingClientRect();
      this.pointer.x = e.clientX - r.left;
      this.pointer.y = e.clientY - r.top;
      this.pointer.active = true;
      if (!this.raf) this.start();
    };
    this.canvas.addEventListener('pointermove', onMove, { passive: true });
    this.canvas.addEventListener('pointerenter', onMove, { passive: true });
    this.canvas.addEventListener('pointerleave', () => {
      this.pointer.active = false;
      if (!this.raf) this.start();
    });
    this.canvas.addEventListener('pointerdown', onMove, { passive: true });
    this.onWinResize = () => this.onResize();
    window.addEventListener('resize', this.onWinResize);
    this.stopVisibility = whenVisible(this.canvas, (v) => {
      this.visible = v;
      if (!v) this.stop();
      else if (this.pointer.active) this.start();
    });
  }

  onResize() {
    const r = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    const w = Math.max(1, Math.round(r.width));
    const h = Math.max(1, Math.round(r.height));
    this.w = w;
    this.h = h;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.spacing = clamp(w / 44, 6.5, 12);
    this.cols = Math.ceil(w / this.spacing);
    this.rows = Math.ceil(h / this.spacing);
    this.draw();
  }

  brightness(col, row) {
    const x = clamp(Math.round((col / this.cols) * this.sw), 0, this.sw - 1);
    const y = clamp(Math.round((row / this.rows) * this.sh), 0, this.sh - 1);
    const i = (y * this.sw + x) * 4;
    const d = this.sample;
    return (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
  }

  draw() {
    const { ctx, w, h } = this;
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#0e141b';
    ctx.fillRect(0, 0, w, h);

    const m = Math.round(w / 14);
    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.drawImage(this.image, m, m, w - m * 2, h - m * 2);
    ctx.restore();

    const spacing = this.spacing;
    const baseR = spacing * 0.15;
    const maxR = spacing * 0.46;
    const radius = Math.min(w, h) * 0.42;
    const inf = this.influence;
    const d = this.sample;

    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        let x = col * spacing + spacing / 2;
        let y = row * spacing + spacing / 2;
        const sx = clamp(Math.round((col / this.cols) * this.sw), 0, this.sw - 1);
        const sy = clamp(Math.round((row / this.rows) * this.sh), 0, this.sh - 1);
        const i = (sy * this.sw + sx) * 4;
        const pr = d[i];
        const pg = d[i + 1];
        const pb = d[i + 2];
        const b = (0.2126 * pr + 0.7152 * pg + 0.0722 * pb) / 255;
        let r = baseR + Math.pow(b, 1.35) * maxR;

        if (inf > 0.001) {
          const dx = x - this.pointer.x;
          const dy = y - this.pointer.y;
          const dd = Math.hypot(dx, dy);
          const fall = Math.exp(-Math.pow(dd / (radius * 0.85), 2));
          const pull = fall * inf;
          x += (dx / (dd || 1)) * -pull * spacing * 1.5;
          y += (dy / (dd || 1)) * -pull * spacing * 1.5;
          r += pull * spacing * 0.7;
        }

        const lift = 0.55 + b * 0.45;
        ctx.fillStyle = `rgb(${Math.round(pr * lift)},${Math.round(pg * lift)},${Math.round(pb * lift)})`;
        ctx.globalAlpha = 0.3 + Math.min(0.7, b * 0.9);
        ctx.beginPath();
        ctx.arc(x, y, Math.max(0.6, r), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  start() {
    if (this.raf || reduceMotion) return;
    this.raf = requestAnimationFrame(this.loop);
  }

  stop() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = null;
  }

  loop() {
    if (!this.raf) return;
    const target = this.pointer.active ? 1 : 0;
    this.influence += (target - this.influence) * 0.14;
    this.draw();
    if (Math.abs(this.influence - target) < 0.01) {
      this.influence = target;
      this.draw();
      this.raf = null;
      return;
    }
    this.raf = requestAnimationFrame(this.loop);
  }
}
