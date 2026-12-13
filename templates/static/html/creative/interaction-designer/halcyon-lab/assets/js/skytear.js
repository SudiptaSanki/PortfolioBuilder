/* Sky Tear — a showreel photograph that splits along a torn seam.
   Two clipped canvases slide apart; the gap widens as the seam moves.
   Drag, use arrow keys, or double-click to reset. */

import { PROJECTS, paintScene, paintSky, rng, fitCanvas } from './art.js';
import { reduceMotion, clamp } from './site.js';

const project = PROJECTS[0];

export class SkyTear {
  constructor(root, opts = {}) {
    this.root = root;
    this.opts = {
      defaultSeam: opts.defaultSeam ?? 0.62,
      hoverSeam: opts.hoverSeam ?? 0.76,
      initial: opts.initial ?? 0.62
    };
    this.skyA = root.querySelector('.tear-sky-a');
    this.skyB = root.querySelector('.tear-sky-b');
    this.underCanvas = root.querySelector('.tear-under canvas');
    this.handle = root.querySelector('.tear-handle');
    this.hint = root.querySelector('.tear-hint');
    this.seam = this.opts.initial;
    this.userMoved = false;
    this.dragging = false;
    this.skyCanvases = [
      this.skyA ? this.skyA.querySelector('canvas') : null,
      this.skyB ? this.skyB.querySelector('canvas') : null
    ];
    this.jag = Array.from({ length: 22 }, () => (rng(91)() - 0.5) * 2);
    this.offsets = this.jag.map((n, i) => Math.sin(i * 1.7) * 7 + n * 9);
    this.resize = this.resize.bind(this);
    this.render = this.render.bind(this);

    this.paint();
    this.bind();
    if (window.ResizeObserver) {
      this.ro = new ResizeObserver(() => this.resize());
      this.ro.observe(root);
    } else {
      window.addEventListener('resize', this.resize);
    }
    this.render();
  }

  paint() {
    [this.skyA, this.skyB].forEach((wrap, i) => {
      const c = this.skyCanvases[i];
      if (!c) return;
      const { ctx, w, h } = fitCanvas(c, 1.5);
      paintSky(ctx, w, h, { seed: 12 + i });
    });
    if (this.underCanvas) {
      const { ctx, w, h } = fitCanvas(this.underCanvas, 1.5);
      paintScene(ctx, w, h, project);
    }
  }

  resize() {
    this.paint();
    this.render();
  }

  bind() {
    const handle = this.handle;
    if (!handle) return;

    const pointerMove = (e) => {
      if (!this.dragging) return;
      this.moveTo(e.clientX);
    };
    const pointerUp = (e) => {
      if (!this.dragging) return;
      this.dragging = false;
      this.root.classList.remove('dragging');
      window.removeEventListener('pointermove', pointerMove);
      window.removeEventListener('pointerup', pointerUp);
      window.removeEventListener('pointercancel', pointerUp);
      try { handle.releasePointerCapture?.(e.pointerId); } catch (err) { /* already released */ }
    };

    const pointerDown = (e) => {
      if (this.tween) { cancelAnimationFrame(this.tween); this.tween = null; }
      this.dragging = true;
      this.userMoved = true;
      this.root.classList.add('dragging');
      try { handle.setPointerCapture?.(e.pointerId); } catch (err) { /* capture is optional */ }
      window.addEventListener('pointermove', pointerMove, { passive: true });
      window.addEventListener('pointerup', pointerUp);
      window.addEventListener('pointercancel', pointerUp);
      this.moveTo(e.clientX);
      e.preventDefault();
    };

    handle.addEventListener('pointerdown', pointerDown);
    handle.addEventListener('pointermove', pointerMove);

    handle.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 0.08 : 0.02;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault();
        this.setSeam(this.seam - step);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault();
        this.setSeam(this.seam + step);
      } else if (e.key === 'Home') {
        e.preventDefault();
        this.setSeam(this.opts.defaultSeam);
      } else if (e.key === 'End') {
        e.preventDefault();
        this.setSeam(0.9);
      }
    });

    this.root.addEventListener('dblclick', () => this.reset());

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      this.root.addEventListener('pointerenter', () => {
        if (!this.userMoved) this.animateTo(this.opts.hoverSeam);
      });
      this.root.addEventListener('pointerleave', () => {
        if (!this.userMoved) this.animateTo(this.opts.defaultSeam);
      });
    }
  }

  animateTo(target) {
    if (reduceMotion) { this.seam = target; this.render(); return; }
    if (this.tween) cancelAnimationFrame(this.tween);
    const from = this.seam;
    const start = performance.now();
    const dur = 460;
    const step = (now) => {
      const p = clamp((now - start) / dur, 0, 1);
      const e = 1 - Math.pow(1 - p, 3);
      this.seam = from + (target - from) * e;
      this.render();
      if (p < 1) this.tween = requestAnimationFrame(step);
    };
    this.tween = requestAnimationFrame(step);
  }

  moveTo(clientX) {
    const rect = this.root.getBoundingClientRect();
    this.seam = clamp((clientX - rect.left) / rect.width, 0.06, 0.94);
    if (this.hint) this.hint.classList.add('gone');
    this.render();
  }

  setSeam(v) {
    this.userMoved = true;
    this.seam = clamp(v, 0.06, 0.94);
    if (this.hint) this.hint.classList.add('gone');
    this.render();
  }

  reset() {
    this.userMoved = false;
    this.seam = this.opts.initial;
    this.render();
  }

  get openAmount() {
    return Math.abs(this.seam - 0.5) * 2;
  }

  render() {
    if (!this.skyA || !this.skyB) return;
    const rect = this.root.getBoundingClientRect();
    const w = rect.width || 1;
    const gap = this.openAmount * 2.0;
    const l = clamp(this.seam - gap / 2, 0, 1);
    const r = clamp(this.seam + gap / 2, 0, 1);

    const left = this.edgePolygon(l, w, true);
    const right = this.edgePolygon(r, w, false);
    this.skyA.style.clipPath = left;
    this.skyB.style.clipPath = right;

    const shift = this.openAmount * 14;
    this.skyA.style.transform = `translateX(${-shift}px) rotate(${-this.openAmount * 0.8}deg)`;
    this.skyB.style.transform = `translateX(${shift}px) rotate(${this.openAmount * 0.8}deg)`;

    if (this.handle) {
      this.handle.style.left = `${this.seam * 100}%`;
      this.handle.setAttribute('aria-valuenow', String(Math.round(this.seam * 100)));
      this.handle.setAttribute('aria-valuetext', `Sky ${Math.round(this.openAmount * 100)} percent open`);
    }
    if (this.opts.onChange) this.opts.onChange(this.seam, this.openAmount);
  }

  edgePolygon(edge, w, isLeft) {
    const steps = 16;
    const x = edge * w;
    const pts = [];
    if (isLeft) {
      pts.push(['0', '0']);
      pts.push([`${x.toFixed(1)}px`, '0']);
      for (let i = 1; i < steps; i++) {
        const y = (i / steps) * 100;
        const off = this.offsets[i] * (0.5 + this.openAmount * 1.3);
        pts.push([`${(x + off).toFixed(1)}px`, `${y.toFixed(2)}%`]);
      }
      pts.push([`${x.toFixed(1)}px`, '100%']);
      pts.push(['0', '100%']);
    } else {
      pts.push([`${x.toFixed(1)}px`, '0']);
      pts.push(['100%', '0']);
      pts.push(['100%', '100%']);
      pts.push([`${x.toFixed(1)}px`, '100%']);
      for (let i = steps - 1; i >= 1; i--) {
        const y = (i / steps) * 100;
        const off = this.offsets[i] * (0.5 + this.openAmount * 1.3);
        pts.push([`${(x - off).toFixed(1)}px`, `${y.toFixed(2)}%`]);
      }
    }
    return `polygon(${pts.map((p) => p.join(' ')).join(', ')})`;
  }

  destroy() {
    if (this.ro) this.ro.disconnect();
    if (this.tween) cancelAnimationFrame(this.tween);
  }
}
