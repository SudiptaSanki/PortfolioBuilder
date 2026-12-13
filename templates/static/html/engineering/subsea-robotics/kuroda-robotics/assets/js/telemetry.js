/* Kuroda Robotics — telemetry page
   heat map, ASCII multibeam waterfall, gaze dome, dive-log carousel */

import { $, $$, REDUCED } from './site.js';
import { DIVES } from './data.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ==========================================================================
   01 — thermal vent heat map
   ========================================================================== */
(function heatMap() {
  const canvas = $('[data-heat-map]');
  if (!canvas) return;
  const box = canvas.parentElement;
  const cross = $('[data-heat-cross]');
  const tempEl = $('[data-heat-temp]');
  const posEl = $('[data-heat-pos]');

  const VENTS = [
    { x: 0.27, y: 0.34, t: 1.00 },
    { x: 0.58, y: 0.52, t: 0.66 },
    { x: 0.74, y: 0.30, t: 0.46 },
    { x: 0.47, y: 0.69, t: 0.24 },
    { x: 0.88, y: 0.63, t: 0.18 }
  ];

  const noise = (x, y) => {
    const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
    return s - Math.floor(s);
  };

  function field(x, y, phase = 0) {
    let v = 0.05 + 0.055 * (1 - y) + 0.018 * noise(Math.floor(x * 120), Math.floor(y * 60));
    for (const vnt of VENTS) {
      const ang = -0.52;
      const dx = x - vnt.x;
      const dy = y - vnt.y;
      const rx = dx * Math.cos(ang) - dy * Math.sin(ang);
      const ry = dx * Math.sin(ang) + dy * Math.cos(ang);
      const sx = 0.034 + 0.02 * vnt.t;
      const sy = 0.016 + 0.012 * vnt.t;
      const g = Math.exp(-((rx * rx) / (2 * sx * sx) + (ry * ry) / (2 * sy * sy)));
      v += vnt.t * g * (0.92 + 0.08 * Math.sin(phase + vnt.x * 20));
    }
    return clamp(v, 0, 1);
  }

  const STOPS = [
    [0.00, [8, 24, 38]],
    [0.10, [11, 59, 82]],
    [0.26, [14, 116, 144]],
    [0.44, [6, 182, 212]],
    [0.60, [103, 232, 249]],
    [0.74, [253, 230, 138]],
    [0.87, [249, 115, 22]],
    [1.00, [255, 247, 237]]
  ];

  function ramp(v) {
    for (let i = 1; i < STOPS.length; i++) {
      if (v <= STOPS[i][0]) {
        const [p0, c0] = STOPS[i - 1];
        const [p1, c1] = STOPS[i];
        const k = (v - p0) / (p1 - p0);
        return [
          Math.round(c0[0] + (c1[0] - c0[0]) * k),
          Math.round(c0[1] + (c1[1] - c0[1]) * k),
          Math.round(c0[2] + (c1[2] - c0[2]) * k)
        ];
      }
    }
    return STOPS[STOPS.length - 1][1];
  }

  const off = document.createElement('canvas');
  off.width = 260;
  off.height = 101;
  const octx = off.getContext('2d');

  let ctx = null;
  let W = 0;
  let H = 0;
  let dpr = 1;

  function size() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(2, Math.round(rect.width * dpr));
    H = Math.max(2, Math.round(rect.height * dpr));
    canvas.width = W;
    canvas.height = H;
    ctx = canvas.getContext('2d');
    draw(performance.now() / 1000);
  }

  function draw(t) {
    if (!ctx) return;
    const phase = t * 0.35;
    const img = octx.createImageData(off.width, off.height);
    for (let y = 0; y < off.height; y++) {
      for (let x = 0; x < off.width; x++) {
        const v = Math.pow(field(x / (off.width - 1), y / (off.height - 1), phase), 0.86);
        const [r, g, b] = ramp(v);
        const i = (y * off.width + x) * 4;
        img.data[i] = r;
        img.data[i + 1] = g;
        img.data[i + 2] = b;
        img.data[i + 3] = 255;
      }
    }
    octx.putImageData(img, 0, 0);

    ctx.clearRect(0, 0, W, H);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(off, 0, 0, W, H);

    /* survey grid */
    ctx.strokeStyle = 'rgba(241,245,249,0.09)';
    ctx.lineWidth = Math.max(1, dpr * 0.6);
    for (let i = 1; i < 8; i++) {
      ctx.beginPath();
      ctx.moveTo((W / 8) * i, 0);
      ctx.lineTo((W / 8) * i, H);
      ctx.stroke();
    }
    for (let i = 1; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(0, (H / 4) * i);
      ctx.lineTo(W, (H / 4) * i);
      ctx.stroke();
    }

    /* scale bar */
    const bar = W * 0.1;
    ctx.fillStyle = 'rgba(241,245,249,0.75)';
    ctx.fillRect(W - 24 * dpr - bar, H - 22 * dpr, bar, Math.max(1.4, dpr));
    ctx.font = `${Math.round(9 * dpr)}px "Commit Mono", monospace`;
    ctx.fillText('200 m', W - 24 * dpr - bar, H - 30 * dpr);
  }

  let raf = null;
  let visible = false;
  function loop(t) {
    if (!visible) { raf = null; return; }
    draw(t / 1000);
    raf = setTimeout(() => { raf = requestAnimationFrame(loop); }, 850);
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        visible = entry.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(loop);
        if (!visible && raf) { cancelAnimationFrame(raf); clearTimeout(raf); raf = null; }
      });
    }, { rootMargin: '80px' }).observe(canvas);
  } else {
    visible = true;
    raf = requestAnimationFrame(loop);
  }

  const ro = new ResizeObserver(() => size());
  ro.observe(canvas);
  size();

  /* probe */
  function probe(clientX, clientY) {
    const r = canvas.getBoundingClientRect();
    const u = clamp((clientX - r.left) / r.width, 0, 1);
    const v = clamp((clientY - r.top) / r.height, 0, 1);
    const temp = 1.8 + 310.2 * Math.pow(field(u, v), 1.15);
    const depth = Math.round(3712 + v * 468);
    if (tempEl) tempEl.textContent = `${temp.toFixed(temp > 40 ? 0 : 1)} °C`;
    if (posEl) posEl.textContent = `${Math.round(u * 1820)} E · ${depth.toLocaleString('en-US')} m`;
    if (cross) {
      cross.dataset.on = 'true';
      cross.style.left = `${(u * 100).toFixed(2)}%`;
      cross.style.top = `${(v * 100).toFixed(2)}%`;
    }
    return { temp, depth, u, v };
  }

  function clearProbe() {
    if (cross) cross.dataset.on = 'false';
    if (tempEl) tempEl.textContent = '—';
    if (posEl) posEl.textContent = 'move across the field';
  }

  canvas.addEventListener('pointermove', (e) => probe(e.clientX, e.clientY));
  canvas.addEventListener('pointerleave', clearProbe);

  /* keyboard probe */
  let ku = 0.5, kv = 0.5;
  canvas.addEventListener('focus', () => {
    const r = canvas.getBoundingClientRect();
    probe(r.left + ku * r.width, r.top + kv * r.height);
  });
  canvas.addEventListener('blur', clearProbe);
  canvas.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 0.02 : 0.06;
    let used = true;
    if (e.key === 'ArrowLeft') ku -= step;
    else if (e.key === 'ArrowRight') ku += step;
    else if (e.key === 'ArrowUp') kv -= step;
    else if (e.key === 'ArrowDown') kv += step;
    else used = false;
    if (!used) return;
    e.preventDefault();
    ku = clamp(ku, 0, 1);
    kv = clamp(kv, 0, 1);
    const r = canvas.getBoundingClientRect();
    probe(r.left + ku * r.width, r.top + kv * r.height);
  });
})();

/* ==========================================================================
   02 — ASCII multibeam waterfall
   ========================================================================== */
(function asciiWaterfall() {
  const base = $('[data-ascii-base]');
  const lit = $('[data-ascii-lit]');
  const sweep = $('[data-ascii-sweep]');
  const frame = base?.closest('.ascii-frame');
  const countEl = $('[data-ascii-count]');
  const runBtn = $('[data-ascii-run]');
  const skipBtn = $('[data-ascii-skip]');
  if (!base || !lit) return;

  const COLS = 138;
  const ROWS = 21;

  /* deterministic noise */
  let seed = 20261207;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const CTRL = [
    [0.00, 3712], [0.10, 3752], [0.22, 3850], [0.36, 3995], [0.46, 4108],
    [0.55, 4176], [0.60, 4128], [0.66, 4022], [0.72, 3990], [0.80, 3902],
    [0.88, 3796], [0.94, 3760], [1.00, 3784]
  ];

  function seabed(u) {
    for (let i = 1; i < CTRL.length; i++) {
      if (u <= CTRL[i][0]) {
        const [u0, d0] = CTRL[i - 1];
        const [u1, d1] = CTRL[i];
        const k = (u - u0) / (u1 - u0);
        const ease = k * k * (3 - 2 * k);
        return d0 + (d1 - d0) * ease;
      }
    }
    return 3784;
  }

  const RAMP = ' .:-=+*#%@';
  const TOP = 3712;
  const BOTTOM = 4180;

  function build() {
    seed = 20261207;
    const lines = [];
    for (let r = 0; r < ROWS; r++) {
      let line = '';
      for (let c = 0; c < COLS; c++) {
        const u = c / (COLS - 1);
        const depth = seabed(u) + (rnd() - 0.5) * 9;
        const row = ((depth - TOP) / (BOTTOM - TOP)) * (ROWS - 1);
        const dist = r - row;
        let ch = '';
        if (Math.abs(dist) < 0.62) ch = RAMP[9];
        else if (dist < 0 && dist > -1.9) ch = RAMP[8];
        else if (dist < 0 && dist > -3.2) ch = RAMP[6];
        else if (dist < 0 && dist > -4.6) ch = RAMP[4];
        else if (dist > 0 && dist < 1.5) ch = RAMP[7];
        else if (dist > 0 && dist < 2.4) ch = RAMP[3];
        else {
          const n = rnd();
          if (n > 0.982) ch = RAMP[2];
          else if (n > 0.955) ch = RAMP[1];
          else ch = ' ';
        }
        line += ch;
      }
      lines.push(line);
    }
    /* vent plume: a soft column of returns above the field */
    const vc = Math.round(COLS * 0.645);
    for (let r = 2; r < 12; r++) {
      const arr = lines[r].split('');
      for (let k = -2; k <= 2; k++) {
        if (rnd() > 0.45) arr[clamp(vc + k, 0, COLS - 1)] = k === 0 ? '|' : ':';
      }
      lines[r] = arr.join('');
    }
    return lines.join('\n');
  }

  const text = build();
  base.textContent = text;
  lit.textContent = text;
  if (countEl) countEl.textContent = String(COLS);

  let pos = 0;
  let timer = null;
  let running = false;

  function setProgress(p) {
    const clamped = clamp(p, 0, 1);
    lit.style.clipPath = `inset(0 ${(100 - clamped * 100).toFixed(3)}% 0 0)`;
    if (sweep) sweep.style.left = `calc(${(clamped * 100).toFixed(3)}% - 1px)`;
  }

  function stop() {
    running = false;
    clearTimeout(timer);
    timer = null;
    frame?.classList.remove('is-running');
  }

  function finish() {
    stop();
    setProgress(1);
  }

  function run() {
    stop();
    if (REDUCED) { finish(); return; }
    pos = 0;
    setProgress(0);
    frame?.classList.add('is-running');
    running = true;
    const start = performance.now();
    const duration = 3200;
    const step = (now) => {
      if (!running) return;
      const p = clamp((now - start) / duration, 0, 1);
      setProgress(p);
      if (p >= 1) { finish(); return; }
      timer = setTimeout(() => requestAnimationFrame(step), 16);
    };
    requestAnimationFrame(step);
  }

  runBtn?.addEventListener('click', run);
  skipBtn?.addEventListener('click', finish);

  /* start when it scrolls into view */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          io.disconnect();
          setTimeout(run, 260);
        }
      });
    }, { threshold: 0.28 });
    io.observe(frame || base);
  } else {
    run();
  }
})();

/* ==========================================================================
   03 — gaze dome
   ========================================================================== */
(function gazeDome() {
  const dome = $('[data-dome]');
  if (!dome) return;
  const left = $('[data-eye="left"]', dome);
  const right = $('[data-eye="right"]', dome);
  const lids = $$('[data-lid]', dome);
  const azEl = $('[data-gaze-az]');
  const elEl = $('[data-gaze-el]');
  const modeEl = $('[data-gaze-mode]');
  const badge = $('[data-dome-badge]');
  const lockBtn = $('[data-gaze-lock]');

  const CENTER = { x: 210, y: 158 };
  const EYE = { left: { x: 176, y: 150 }, right: { x: 244, y: 150 } };
  const MAX = 9;

  let target = { x: 0, y: 0 };
  let current = { x: 0, y: 0 };
  let lastMove = 0;
  let locked = false;
  let blinking = false;
  let raf = null;
  let visible = true;

  function move(clientX, clientY) {
    if (locked) return;
    const r = dome.getBoundingClientRect();
    const nx = clamp(((clientX - r.left) / r.width) * 2 - 1, -1, 1);
    const ny = clamp(((clientY - r.top) / r.height) * 2 - 1, -1, 1);
    target.x = nx;
    target.y = ny;
    lastMove = performance.now();
    if (azEl) azEl.textContent = `${Math.round(nx * 42)}°`.replace('-', '−');
    if (elEl) elEl.textContent = `${Math.round(-ny * 26)}°`.replace('-', '−');
    if (modeEl && !locked) modeEl.textContent = 'Track';
    if (badge && !locked) badge.textContent = 'Tracking';
  }

  dome.addEventListener('pointermove', (e) => move(e.clientX, e.clientY));
  dome.addEventListener('pointerleave', () => {
    if (locked) return;
    target = { x: 0, y: 0 };
    if (azEl) azEl.textContent = '000°';
    if (elEl) elEl.textContent = '000°';
    if (modeEl) modeEl.textContent = 'Acquire';
  });

  function setLock(on) {
    locked = on;
    dome.classList.toggle('is-locked', on);
    if (badge) badge.textContent = on ? 'Locked' : 'Tracking';
    if (modeEl) modeEl.textContent = on ? 'Lock' : 'Acquire';
    if (lockBtn) lockBtn.textContent = on ? 'Release gaze' : 'Lock gaze';
    if (on) {
      target = { x: 0, y: 0 };
      if (azEl) azEl.textContent = '000°';
      if (elEl) elEl.textContent = '000°';
    }
  }

  dome.addEventListener('click', () => setLock(!locked));
  lockBtn?.addEventListener('click', () => setLock(!locked));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && locked) setLock(false);
  });

  function blink() {
    if (blinking) return;
    blinking = true;
    lids.forEach((l) => { l.setAttribute('height', '46'); });
    setTimeout(() => {
      lids.forEach((l) => { l.setAttribute('height', '0'); });
      blinking = false;
    }, 110);
    setTimeout(blink, 3200 + Math.random() * 3600);
  }
  if (!REDUCED) setTimeout(blink, 2400);

  function frameLoop(t) {
    if (!visible) { raf = null; return; }
    const idle = performance.now() - lastMove > 2200 && !locked;
    let tx = target.x;
    let ty = target.y;
    if (idle) {
      tx = Math.sin(t / 2600) * 0.42;
      ty = Math.cos(t / 3300) * 0.3;
    }
    current.x += (tx - current.x) * 0.12;
    current.y += (ty - current.y) * 0.12;

    const dx = current.x * MAX;
    const dy = current.y * MAX;
    left.setAttribute('transform', `translate(${(dx * 1.06).toFixed(2)} ${(dy * 1.06).toFixed(2)})`);
    right.setAttribute('transform', `translate(${(dx * 0.94).toFixed(2)} ${(dy * 0.94).toFixed(2)})`);
    raf = requestAnimationFrame(frameLoop);
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        visible = entry.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(frameLoop);
      });
    }).observe(dome);
  }
  raf = requestAnimationFrame(frameLoop);
})();

/* ==========================================================================
   04 — dive log carousel
   ========================================================================== */
(function diveCarousel() {
  const root = $('[data-carousel]');
  const track = $('[data-car-track]');
  const dots = $('[data-car-dots]');
  const count = $('[data-car-count]');
  const prev = $('[data-car-prev]');
  const next = $('[data-car-next]');
  if (!root || !track) return;

  const sparkline = (values) => {
    const w = 420;
    const h = 96;
    const pad = 6;
    const max = Math.max(...values);
    const pts = values.map((v, i) => {
      const x = pad + (i / (values.length - 1)) * (w - pad * 2);
      const y = h - pad - (v / max) * (h - pad * 2);
      return [x, y];
    });
    const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
    const area = `${line} L${w - pad} ${h - pad} L${pad} ${h - pad} Z`;
    const grid = [0.25, 0.5, 0.75].map((g) => `<line x1="${pad}" y1="${(h * g).toFixed(1)}" x2="${w - pad}" y2="${(h * g).toFixed(1)}" stroke="rgba(241,245,249,.12)" stroke-width="1"/>`).join('');
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Depth profile">
      ${grid}
      <path d="${area}" fill="url(#sparkFill)" opacity="0.55"/>
      <path d="${line}" fill="none" stroke="#22d3ee" stroke-width="1.8" stroke-linejoin="round"/>
      <defs><linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#22d3ee" stop-opacity="0"/>
      </linearGradient></defs>
      ${pts.map((p) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="1.6" fill="#d9fbff"/>`).join('')}
    </svg>`;
  };

  track.innerHTML = DIVES.map((d, i) => `
    <article class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${DIVES.length}: ${d.site}">
      <div class="slide-head">
        <div class="slide-ref"><b>${d.ref}</b><span>${d.date}</span><span>${d.unit}</span></div>
        <span class="mono" style="font-size:8.5px;letter-spacing:.14em;color:#55697d">LOG ${String(i + 1).padStart(2, '0')} / ${String(DIVES.length).padStart(2, '0')}</span>
      </div>
      <h3 class="slide-site">${d.site}</h3>
      <div class="slide-grid">
        <dl class="slide-stats">
          <div><dt>Max depth</dt><dd>${d.depth}</dd></div>
          <div><dt>Bottom time</dt><dd>${d.bottom}</dd></div>
          <div><dt>Water temp</dt><dd>${d.temp}</dd></div>
          <div><dt>Vehicle</dt><dd>${d.unit.split(' ')[0]}</dd></div>
        </dl>
        <figure class="slide-profile">
          ${sparkline(d.profile)}
          <figcaption>Dive profile · 14 samples · depth against time</figcaption>
        </figure>
      </div>
      <p class="slide-note">${d.note}</p>
    </article>`).join('');

  const slides = $$('.slide', track);
  let index = 0;

  dots.innerHTML = DIVES.map((_, i) => `<button class="car-dot" type="button" data-dot="${i}" aria-label="Go to dive ${i + 1}" aria-current="${i === 0}"></button>`).join('');

  function go(i, animate = true) {
    index = (i + slides.length) % slides.length;
    track.style.transition = animate && !REDUCED ? '' : 'none';
    track.style.transform = `translateX(-${index * 100}%)`;
    if (!animate) requestAnimationFrame(() => { track.style.transition = ''; });
    $$('.car-dot', dots).forEach((d, k) => d.setAttribute('aria-current', String(k === index)));
    if (count) count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    slides.forEach((s, k) => s.setAttribute('aria-hidden', String(k !== index)));
  }

  prev?.addEventListener('click', () => go(index - 1));
  next?.addEventListener('click', () => go(index + 1));
  dots.addEventListener('click', (e) => {
    const d = e.target.closest('[data-dot]');
    if (d) go(Number(d.dataset.dot));
  });

  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
  });

  /* drag / swipe */
  let startX = null;
  let delta = 0;
  let dragging = false;
  root.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    startX = e.clientX;
    delta = 0;
    dragging = true;
    root.classList.add('is-dragging');
    root.setPointerCapture(e.pointerId);
  });
  root.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    delta = e.clientX - startX;
    track.style.transform = `translateX(calc(-${index * 100}% + ${delta}px))`;
  });
  const end = () => {
    if (!dragging) return;
    dragging = false;
    root.classList.remove('is-dragging');
    if (Math.abs(delta) > 56) go(index + (delta < 0 ? 1 : -1));
    else go(index);
    delta = 0;
  };
  root.addEventListener('pointerup', end);
  root.addEventListener('pointercancel', end);

  go(0, false);
})();
