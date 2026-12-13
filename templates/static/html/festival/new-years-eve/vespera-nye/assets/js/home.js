/* Vespera NYE — rooftop page behaviour: timeline, mini sky, countdown. */

import { initPage, initCountdowns } from './site.js';

initPage();
initCountdowns('2027-01-01T00:00:00');

/* ------------------------------------------------------------- timeline */
(() => {
  const vp = document.querySelector('[data-tl-viewport]');
  if (!vp) return;
  const track = vp.querySelector('[data-tl-track]');
  const bar = document.querySelector('[data-tl-bar]');
  const counter = document.querySelector('[data-tl-count]');
  const prev = document.querySelector('[data-tl-prev]');
  const next = document.querySelector('[data-tl-next]');
  const stops = [...track.children];
  const pad = () => parseFloat(getComputedStyle(track).paddingLeft) || 0;

  const step = () => {
    const a = stops[0];
    const b = stops[1];
    return b ? b.offsetLeft - a.offsetLeft : a.offsetWidth;
  };

  function currentIndex() {
    const x = vp.scrollLeft - pad() + 20;
    let best = 0;
    let bestD = Infinity;
    stops.forEach((s, i) => {
      const d = Math.abs(s.offsetLeft - x);
      if (d < bestD) { bestD = d; best = i; }
    });
    return best;
  }

  function update() {
    const max = vp.scrollWidth - vp.clientWidth;
    const p = max > 4 ? vp.scrollLeft / max : 0;
    if (bar) bar.style.width = `${Math.round(8 + p * 92)}%`;
    const i = currentIndex();
    if (counter) counter.textContent = `${String(i + 1).padStart(2, '0')} / ${String(stops.length).padStart(2, '0')}`;
    if (prev) prev.disabled = vp.scrollLeft < 8;
    if (next) next.disabled = vp.scrollLeft > max - 8;
  }

  vp.addEventListener('scroll', update, { passive: true });
  update();

  const go = (dir) => vp.scrollBy({ left: dir * step(), behavior: 'smooth' });
  prev?.addEventListener('click', () => go(-1));
  next?.addEventListener('click', () => go(1));

  vp.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    if (e.key === 'Home') { e.preventDefault(); vp.scrollTo({ left: 0, behavior: 'smooth' }); }
    if (e.key === 'End') { e.preventDefault(); vp.scrollTo({ left: vp.scrollWidth, behavior: 'smooth' }); }
  });

  /* drag with a mouse — touch already scrolls natively */
  let down = false;
  let startX = 0;
  let startScroll = 0;
  let moved = 0;
  vp.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    down = true;
    moved = 0;
    startX = e.clientX;
    startScroll = vp.scrollLeft;
    vp.classList.add('is-dragging');
    vp.setPointerCapture?.(e.pointerId);
  });
  vp.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    moved = Math.max(moved, Math.abs(dx));
    vp.scrollLeft = startScroll - dx;
  });
  const end = () => {
    if (!down) return;
    down = false;
    vp.classList.remove('is-dragging');
    vp.scrollTo({ left: Math.round((vp.scrollLeft - pad()) / step()) * step() + pad(), behavior: 'smooth' });
  };
  vp.addEventListener('pointerup', end);
  vp.addEventListener('pointercancel', end);
  vp.addEventListener('pointerleave', end);
  vp.addEventListener('click', (e) => { if (moved > 6) e.preventDefault(); }, true);
})();

/* ------------------------------------------------------------- mini sky */
(() => {
  const c = document.getElementById('mini-sky');
  if (!c) return;
  const ctx = c.getContext('2d');
  const W = c.width;
  const H = c.height;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bursts = [];
  const rockets = [];
  const palette = [[250, 204, 21], [56, 189, 248], [236, 72, 153], [253, 230, 138]];

  function skyline() {
    ctx.fillStyle = '#060913';
    let x = 0;
    let seed = 13;
    while (x < W) {
      seed = (seed * 9301 + 49297) % 233280;
      const bw = 30 + (seed / 233280) * 86;
      seed = (seed * 9301 + 49297) % 233280;
      const bh = 34 + Math.pow(seed / 233280, 1.6) * 150;
      ctx.fillRect(x, H - bh, bw - 3, bh);
      ctx.fillStyle = 'rgba(250,204,21,.32)';
      for (let wy = H - bh + 9; wy < H - 10; wy += 16) {
        for (let wx = x + 7; wx < x + bw - 10; wx += 14) {
          if ((wx * 3 + wy * 7) % 11 < 3) ctx.fillRect(wx, wy, 3, 4);
        }
      }
      ctx.fillStyle = '#060913';
      x += bw;
    }
  }

  function shell(x, y) {
    const col = palette[Math.floor(Math.random() * 2) === 0 ? 0 : Math.floor(Math.random() * palette.length)];
    const n = 44;
    const parts = [];
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 0.8 + Math.random() * 2.6;
      parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1 });
    }
    bursts.push({ parts, col, age: 0 });
  }

  function drawFrame(t) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#080B1C');
    g.addColorStop(0.62, '#0C1028');
    g.addColorStop(1, '#11162F');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    const haze = ctx.createRadialGradient(W * 0.66, H * 0.9, 8, W * 0.66, H * 0.9, W * 0.55);
    haze.addColorStop(0, 'rgba(236,72,153,.14)');
    haze.addColorStop(0.55, 'rgba(56,189,248,.05)');
    haze.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = haze;
    ctx.fillRect(0, 0, W, H);

    skyline();

    if (!reduced) {
      if (Math.random() < 0.02) {
        rockets.push({ x: W * (0.2 + Math.random() * 0.62), y: H - 30, ty: H * (0.12 + Math.random() * 0.3), t: 0 });
      }
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.t += 0.03;
        r.y += (r.ty - r.y) * 0.06;
        ctx.fillStyle = 'rgba(253,230,138,.9)';
        ctx.fillRect(r.x, r.y, 2, 6);
        if (r.t > 0.9) { shell(r.x, r.y); rockets.splice(i, 1); }
      }
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.age += 0.016;
        b.parts.forEach((p) => {
          p.vy += 0.028;
          p.vx *= 0.985;
          p.vy *= 0.985;
          p.x += p.vx;
          p.y += p.vy;
          const a = Math.max(0, 1 - b.age / 2.1);
          ctx.fillStyle = `rgba(${b.col[0]},${b.col[1]},${b.col[2]},${a})`;
          ctx.fillRect(p.x, p.y, 1.8, 1.8);
        });
        if (b.age > 2.1) bursts.splice(i, 1);
      }
      if (bursts.length < 3 && Math.random() < 0.008) shell(W * (0.35 + Math.random() * 0.5), H * (0.2 + Math.random() * 0.3));
    } else if (!bursts.length) {
      shell(W * 0.62, H * 0.3);
      bursts[0].age = 0.9;
      bursts[0].parts.forEach((p) => { p.x += p.vx * 10; p.y += p.vy * 10; });
    }

    ctx.fillStyle = 'rgba(248,250,252,.5)';
    ctx.font = '500 15px "Commit Mono", monospace';
    ctx.fillText('VESPERA / SKY 01', 30, 40);
    ctx.fillStyle = 'rgba(148,163,184,.65)';
    ctx.font = '400 13px "Commit Mono", monospace';
    ctx.fillText('LIVE FROM THE ROOF', 30, 62);
  }

  let visible = true;
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; }, { threshold: 0.05 }).observe(c);
  let raf = 0;
  let last = 0;
  const loop = (t) => {
    raf = requestAnimationFrame(loop);
    if (!visible || document.hidden) return;
    if (t - last < 60) return;
    last = t;
    drawFrame(t);
  };
  drawFrame(0);
  if (!reduced) raf = requestAnimationFrame(loop);
})();

/* ------------------------------------------------------------- magnetic */
(() => {
  if (matchMedia('(pointer: coarse)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.12;
      const y = (e.clientY - r.top - r.height / 2) * 0.18;
      el.style.transform = `translate(${x}px,${y - 2}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
})();
