/* Video Ribbon — two counter-scrolling runs of canvas "clips".
   Each loop is a cached still (the shipped art) with a small mechanical
   overlay moving across it, so the ribbon costs almost nothing per frame. */

import { PROJECTS, paintScene, rng } from './art.js';
import { reduceMotion, whenVisible } from './site.js';

const cache = new Map();

function sceneFor(index, w = 320, h = 200) {
  if (cache.has(index)) return cache.get(index);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  paintScene(ctx, w, h, PROJECTS[index]);
  cache.set(index, c);
  return c;
}

function drawClip(canvas, index, t) {
  const ctx = canvas.getContext('2d');
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(1, Math.round(rect.width || 240));
  const h = Math.max(1, Math.round(rect.height || 150));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const scene = sceneFor(index);
  ctx.drawImage(scene, 0, 0, w, h);

  // scrim so captions and overlays sit cleanly
  ctx.fillStyle = 'rgba(6,9,13,0.28)';
  ctx.fillRect(0, 0, w, h);

  const p = PROJECTS[index];
  const a = p.colors.a;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  if (index % 3 === 0) {
    const x = ((t * 0.06 + index * 0.12) % 1) * w;
    const grad = ctx.createLinearGradient(x - w * 0.2, 0, x + w * 0.2, 0);
    grad.addColorStop(0, 'rgba(45,212,191,0)');
    grad.addColorStop(0.5, 'rgba(45,212,191,0.28)');
    grad.addColorStop(1, 'rgba(45,212,191,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - w * 0.2, 0, w * 0.4, h);
  } else if (index % 3 === 1) {
    const cx = w * (0.5 + Math.sin(t * 0.5 + index) * 0.28);
    const cy = h * (0.5 + Math.cos(t * 0.4 + index) * 0.2);
    ctx.strokeStyle = p.colors.b;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy, h * 0.26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, h * 0.34, 0, Math.PI * 2);
    ctx.globalAlpha = 0.2;
    ctx.stroke();
  } else {
    const y = ((t * 0.1 + index * 0.2) % 1) * h;
    ctx.strokeStyle = 'rgba(238,242,246,0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
    ctx.fillStyle = a;
    ctx.fillRect(w - 8, y - 2, 4, 4);
  }
  ctx.restore();

  // timecode-ish corner mark
  ctx.fillStyle = 'rgba(238,242,246,0.5)';
  ctx.fillRect(10, 10, 3, 3);
}

function buildClip(index, animated) {
  const p = PROJECTS[index];
  const el = document.createElement('figure');
  el.className = 'clip';
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 200;
  canvas.setAttribute('aria-hidden', 'true');
  drawClip(canvas, index, 0);
  if (animated) {
    el.dataset.clip = String(index);
    el.appendChild(canvas);
  } else {
    const still = document.createElement('div');
    still.className = 'clip-still';
    still.style.backgroundImage = `url(${canvas.toDataURL('image/jpeg', 0.82)})`;
    still.setAttribute('aria-hidden', 'true');
    el.appendChild(still);
    el.setAttribute('aria-hidden', 'true');
  }
  const meta = document.createElement('figcaption');
  meta.className = 'clip-meta';
  const dur = 8 + ((index * 7) % 19);
  meta.innerHTML = `<strong>${p.name}</strong><span class="dur">00:${String(dur).padStart(2, '0')}</span>`;
  el.appendChild(meta);
  return el;
}

export class Ribbon {
  constructor(wrap) {
    this.wrap = wrap;
    this.ensureStructure();
    this.tracks = Array.from(wrap.querySelectorAll('.ribbon-track'));
    this.paused = false;
    this.animated = [];
    this.build();
    this.loop = this.loop.bind(this);
    this.stopVisibility = whenVisible(wrap, (v) => {
      this.visible = v;
      if (v && !this.paused) this.start();
      else this.stop();
    });
    if (reduceMotion) this.setPaused(true);
  }

  ensureStructure() {
    if (this.wrap.querySelector('.ribbon-track')) return;
    ['ribbon-a', 'ribbon-b'].forEach((cls) => {
      const row = document.createElement('div');
      row.className = `ribbon ${cls}`;
      const track = document.createElement('div');
      track.className = 'ribbon-track';
      row.appendChild(track);
      this.wrap.appendChild(row);
    });
  }

  build() {
    this.tracks.forEach((track, row) => {
      const order = PROJECTS.map((_, i) => (i + row * 3) % PROJECTS.length);
      for (let copy = 0; copy < 2; copy++) {
        order.forEach((idx) => {
          const animated = copy === 0;
          const clip = buildClip(idx, animated);
          track.appendChild(clip);
          if (animated) this.animated.push({ canvas: clip.querySelector('canvas'), index: idx });
        });
      }
    });
    this.trackWidth = 0;
    requestAnimationFrame(() => {
      const first = this.tracks[0];
      if (first) this.trackWidth = first.scrollWidth / 2;
    });
  }

  start() {
    if (this.raf || reduceMotion) return;
    this.last = 0;
    this.raf = requestAnimationFrame(this.loop);
  }

  stop() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = null;
  }

  loop(now) {
    if (!this.raf) return;
    if (!this.paused && !document.hidden && now - this.last > 72) {
      this.last = now;
      const t = now / 1000;
      this.animated.forEach(({ canvas, index }) => {
        if (!canvas.offsetParent) return;
        drawClip(canvas, index, t + index);
      });
    }
    this.raf = requestAnimationFrame(this.loop);
  }

  setPaused(paused) {
    this.paused = paused;
    this.wrap.classList.toggle('paused', paused);
    if (paused) this.stop();
    else if (this.visible) this.start();
  }

  toggle() {
    this.setPaused(!this.paused);
    return this.paused;
  }
}
