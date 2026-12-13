/* Zoom Into The Screen — a sticky scroll portal that leans into the monitor.
   Scroll drives a transform; a click warps through it into the lab. */

import { PROJECTS, paintScene, fitCanvas } from './art.js';
import { reduceMotion, whenVisible, clamp } from './site.js';

export class ZoomPortal {
  constructor(root, opts = {}) {
    this.root = root;
    this.stage = root.querySelector('.zoom-stage');
    this.screen = root.querySelector('.zoom-screen');
    this.canvas = root.querySelector('.screen-canvas');
    this.hint = root.querySelector('.zoom-hint');
    this.entered = false;
    this.p = 0;
    this.paint();
    this.bind();
    this.update();
  }

  paint() {
    if (!this.canvas) return;
    const w = 1600;
    const h = 1000;
    this.canvas.width = w;
    this.canvas.height = h;
    const ctx = this.canvas.getContext('2d');
    paintScene(ctx, w, h, PROJECTS[0]);
    // interface furniture: left rail and two readout cards, drawn once
    ctx.fillStyle = 'rgba(8,12,18,0.72)';
    ctx.fillRect(0, 0, w * 0.16, h);
    ctx.fillStyle = '#14b8a6';
    ctx.fillRect(w * 0.03, h * 0.06, 26, 3);
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i === 1 ? '#eef2f6' : 'rgba(148,163,184,0.55)';
      ctx.fillRect(w * 0.03, h * (0.16 + i * 0.075), w * 0.07, 4);
    }
    ctx.strokeStyle = 'rgba(148,163,184,0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(w * 0.34, h * 0.12, w * 0.28, h * 0.2);
    ctx.strokeRect(w * 0.68, h * 0.12, w * 0.26, h * 0.2);
    ctx.strokeStyle = 'rgba(45,212,191,0.5)';
    ctx.strokeRect(w * 0.34, h * 0.39, w * 0.6, h * 0.48);
    ctx.fillStyle = 'rgba(244,63,94,0.9)';
    ctx.fillRect(w * 0.36, h * 0.41, 8, 8);
    ctx.fillStyle = 'rgba(238,242,246,0.75)';
    ctx.fillRect(w * 0.38, h * 0.41, 42, 8);
  }

  bind() {
    this.onScroll = () => { if (!this.raf) this.raf = requestAnimationFrame(() => { this.raf = null; this.update(); }); };
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onScroll);
    this.screen.addEventListener('click', () => this.go());
    this.screen.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.go();
      }
    });
    this.screen.setAttribute('role', 'link');
    this.screen.setAttribute('tabindex', '0');
    this.screen.setAttribute('aria-label', 'Open the effects lab');
    this.stopVisibility = whenVisible(this.stage, () => {}, '200px');
  }

  update() {
    if (!this.stage || !this.screen) return;
    const rect = this.stage.getBoundingClientRect();
    const total = Math.max(1, this.stage.offsetHeight - window.innerHeight);
    const p = clamp(-rect.top / total, 0, 1);
    this.p = p;
    if (reduceMotion) {
      this.screen.style.transform = '';
      if (p > 0.5) this.markEntered(true);
      return;
    }
    const scale = 1 + p * 2.35;
    this.screen.style.transform = `scale(${scale.toFixed(3)})`;
    this.screen.style.borderRadius = `${Math.max(0, 10 - p * 10)}px`;
    if (this.hint) this.hint.style.setProperty('--p', p.toFixed(3));
    this.markEntered(p > 0.6);
  }

  markEntered(v) {
    if (v === this.entered) return;
    this.entered = v;
    this.screen.classList.toggle('entered', v);
  }

  go() {
    if (reduceMotion) {
      window.location.href = 'lab.html';
      return;
    }
    const r = this.screen.getBoundingClientRect();
    const overlay = document.createElement('div');
    overlay.style.cssText = `position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;background:#0a0f15;z-index:190;border-radius:10px;transition:left .42s cubic-bezier(.16,1,.3,1),top .42s cubic-bezier(.16,1,.3,1),width .42s cubic-bezier(.16,1,.3,1),height .42s cubic-bezier(.16,1,.3,1),border-radius .42s;`;
    document.body.appendChild(overlay);
    requestAnimationFrame(() => {
      overlay.style.left = '0px';
      overlay.style.top = '0px';
      overlay.style.width = '100vw';
      overlay.style.height = '100vh';
      overlay.style.borderRadius = '0px';
    });
    setTimeout(() => { window.location.href = 'lab.html'; }, 460);
  }

  destroy() {
    window.removeEventListener('scroll', this.onScroll);
  }
}
