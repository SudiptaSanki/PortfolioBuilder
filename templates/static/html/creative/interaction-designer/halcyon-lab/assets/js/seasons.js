/* Season Swap — one canvas, four weathers.
   Palette tokens change on <html data-season>, and this field changes what
   falls from the sky: sleet, pollen, summer motes, or leaf litter. */

import { rng } from './art.js';
import { reduceMotion, whenVisible, clamp } from './site.js';

const CONFIG = {
  winter: { color: '#82cfff', kind: 'snow', count: 90, size: [1.4, 3.4], drift: 0.5, fall: 0.7 },
  spring: { color: '#a3e635', kind: 'petal', count: 70, size: [1.6, 3.2], drift: 1.1, fall: 0.5 },
  summer: { color: '#2dd4bf', kind: 'mote', count: 60, size: [1.2, 2.6], drift: 0.4, fall: -0.28 },
  autumn: { color: '#f43f5e', kind: 'leaf', count: 66, size: [2.2, 4.2], drift: 1.4, fall: 0.55 }
};

export class SeasonField {
  constructor(canvas, opts = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.season = opts.season || 'winter';
    this.density = opts.density ?? 1;
    this.wind = opts.wind ?? 0;
    this.rand = rng(4242);
    this.parts = [];
    this.raf = null;
    this.frame = 0;
    this.onResize();
    this.build();
    this.bind();
    this.loop = this.loop.bind(this);
    this.stopVisibility = whenVisible(canvas, (v) => {
      this.visible = v;
      if (v && !reduceMotion) this.start();
      else this.stop();
    });
    this.draw();
    if (!reduceMotion) this.start();
  }

  onResize() {
    const r = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    this.w = Math.max(1, Math.round(r.width));
    this.h = Math.max(1, Math.round(r.height));
    this.canvas.width = Math.round(this.w * dpr);
    this.canvas.height = Math.round(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  build() {
    const cfg = CONFIG[this.season];
    const n = Math.round(cfg.count * this.density);
    this.parts = Array.from({ length: n }, () => this.makePart(cfg, true));
  }

  makePart(cfg, randomY) {
    return {
      x: this.rand() * this.w,
      y: randomY ? this.rand() * this.h : -8,
      s: cfg.size[0] + this.rand() * (cfg.size[1] - cfg.size[0]),
      vx: (this.rand() - 0.5) * cfg.drift,
      vy: cfg.fall * (0.5 + this.rand()),
      phase: this.rand() * Math.PI * 2,
      spin: (this.rand() - 0.5) * 0.05,
      r: this.rand() * Math.PI,
      alpha: 0.3 + this.rand() * 0.65
    };
  }

  setSeason(season) {
    if (!CONFIG[season]) return;
    this.season = season;
    this.build();
    if (reduceMotion) this.draw();
  }

  setDensity(d) {
    this.density = d;
    this.build();
    if (reduceMotion) this.draw();
  }

  setWind(w) {
    this.wind = w;
  }

  bind() {
    this.onResizeWin = () => { this.onResize(); this.build(); this.draw(); };
    window.addEventListener('resize', this.onResizeWin);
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
    this.step();
    this.draw();
    this.raf = requestAnimationFrame(this.loop);
  }

  step() {
    const cfg = CONFIG[this.season];
    this.parts.forEach((p) => {
      p.x += (p.vx + this.wind * 1.4) * (cfg.kind === 'leaf' ? 1.4 : 1);
      p.y += p.vy;
      p.r += p.spin;
      p.phase += 0.02;
      if (cfg.kind === 'snow' || cfg.kind === 'petal') {
        p.x += Math.sin(p.phase * 1.3) * 0.35;
      }
      if (p.y > this.h + 8) { p.y = -8; p.x = this.rand() * this.w; }
      if (p.y < -10 && cfg.fall < 0) { p.y = this.h + 8; p.x = this.rand() * this.w; }
      if (p.x < -12) p.x = this.w + 10;
      if (p.x > this.w + 12) p.x = -10;
    });
  }

  draw() {
    const { ctx, w, h } = this;
    const cfg = CONFIG[this.season];
    ctx.fillStyle = '#080d14';
    ctx.fillRect(0, 0, w, h);

    // stacked flat bands, no glow
    ctx.globalAlpha = 0.5;
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i % 2 ? '#0a1119' : '#0c151e';
      ctx.fillRect(0, (h / 4) * i, w, h / 4 + 1);
    }
    ctx.globalAlpha = 1;

    ctx.strokeStyle = cfg.color;
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.52, Math.min(w, h) * 0.27, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.52, Math.min(w, h) * 0.34, -0.4, 1.2);
    ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.save();
    this.parts.forEach((p) => {
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = cfg.color;
      if (cfg.kind === 'leaf' || cfg.kind === 'petal') {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillRect(-p.s, -p.s * 0.4, p.s * 2, p.s * 0.8);
        ctx.restore();
      } else if (cfg.kind === 'snow') {
        ctx.fillRect(p.x, p.y, p.s, p.s);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.s * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    ctx.restore();
    ctx.globalAlpha = 1;

    // foreground ridge
    ctx.fillStyle = '#060a0f';
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += 14) {
      ctx.lineTo(x, h * 0.925 + Math.sin(x / 120) * 4 + Math.sin(x / 47) * 2);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // horizon ticks
    ctx.strokeStyle = 'rgba(148,163,184,0.2)';
    for (let i = 0; i < 9; i++) {
      const x = (w / 9) * i + 8;
      ctx.beginPath();
      ctx.moveTo(x, h * 0.925);
      ctx.lineTo(x, h * 0.925 + (i % 3 === 0 ? 7 : 3));
      ctx.stroke();
    }
  }

  destroy() {
    this.stop();
    window.removeEventListener('resize', this.onResizeWin);
  }
}
