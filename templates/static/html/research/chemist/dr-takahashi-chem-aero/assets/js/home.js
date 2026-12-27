/* Dr. Clara Takahashi — home page behaviour.
   Four-plane stage parallax + aero-bubble canvas, the Voronoi UV/ambient
   seam (drag, pointer, keyboard, range), and the publication/course ledger. */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

/* ======================================================== stage parallax */
const stageFrame = document.querySelector('[data-frame]');
const scene = document.querySelector('[data-scene]');
const stage = document.getElementById('stage');

if (stageFrame && scene) {
  let raf = 0;
  let target = { mx: 0, my: 0, rx: 0, ry: 0 };
  let current = { mx: 0, my: 0, rx: 0, ry: 0 };

  const apply = () => {
    raf = 0;
    current.mx += (target.mx - current.mx) * 0.14;
    current.my += (target.my - current.my) * 0.14;
    current.rx += (target.rx - current.rx) * 0.14;
    current.ry += (target.ry - current.ry) * 0.14;
    scene.style.setProperty('--mx', current.mx.toFixed(3));
    scene.style.setProperty('--my', current.my.toFixed(3));
    scene.style.setProperty('--rx', current.rx.toFixed(3) + 'deg');
    scene.style.setProperty('--ry', current.ry.toFixed(3) + 'deg');
    if (Math.abs(target.mx - current.mx) > 0.002 || Math.abs(target.my - current.my) > 0.002) {
      raf = requestAnimationFrame(apply);
    }
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(apply); };

  const onMove = (e) => {
    if (reduceMotion.matches || !finePointer.matches) return;
    const r = stageFrame.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    target.mx = (x - 0.5) * 34;
    target.my = (y - 0.5) * 22;
    target.rx = -(y - 0.5) * 2.4;
    target.ry = (x - 0.5) * 2.8;
    kick();
  };
  const reset = () => {
    target = { mx: 0, my: 0, rx: 0, ry: 0 };
    kick();
  };

  stageFrame.addEventListener('pointermove', onMove, { passive: true });
  stageFrame.addEventListener('pointerleave', reset);

  const onScroll = () => {
    if (!stage || reduceMotion.matches) return;
    const y = Math.min(760, Math.max(0, window.scrollY));
    scene.style.setProperty('--sy', y.toFixed(1));
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ==================================================== L2 · aero bubbles */
const fieldCanvas = document.querySelector('[data-field]');
if (fieldCanvas) {
  const ctx = fieldCanvas.getContext('2d', { alpha: true });
  const TAU = Math.PI * 2;
  let W = 0, H = 0, dpr = 1;
  let bubbles = [];
  let running = true;
  let last = 0;
  let pointer = { x: 0, y: 0, active: false, lastSpawn: 0 };
  let visible = true;

  const rand = (a, b) => a + Math.random() * (b - a);
  const makeBubble = (small) => ({
    x: Math.random(),
    y: small ? (pointer.active ? pointer.y / (H || 1) : Math.random()) : Math.random(),
    r: small ? rand(3, 9) : rand(6, 34),
    vy: small ? rand(0.012, 0.03) : rand(0.006, 0.02),
    wob: rand(0.004, 0.014),
    ph: rand(0, TAU),
    a: small ? rand(0.25, 0.55) : rand(0.28, 0.72)
  });

  const resize = () => {
    const r = fieldCanvas.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(1, Math.round(r.width));
    H = Math.max(1, Math.round(r.height));
    fieldCanvas.width = Math.round(W * dpr);
    fieldCanvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const seed = () => {
    bubbles = [];
    const base = Math.min(20, Math.max(9, Math.round(W / 76)));
    for (let i = 0; i < base; i += 1) bubbles.push(makeBubble(false));
  };

  const drawBubble = (b, t) => {
    const x = (b.x + Math.sin(t * 0.0004 + b.ph) * 0.012) * W;
    const y = (1 - ((b.y + t * 0.00001 * b.vy * 60) % 1)) * H;
    const r = b.r * (W < 700 ? 0.72 : 1);
    if (r < 0.6) return;
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.34, r * 0.08, x, y, r);
    g.addColorStop(0, 'rgba(236, 253, 245, ' + (0.42 * b.a).toFixed(3) + ')');
    g.addColorStop(0.2, 'rgba(94, 234, 212, ' + (0.1 * b.a).toFixed(3) + ')');
    g.addColorStop(0.72, 'rgba(20, 184, 166, ' + (0.07 * b.a).toFixed(3) + ')');
    g.addColorStop(0.9, 'rgba(153, 246, 228, ' + (0.4 * b.a).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(153, 246, 228, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(214, 255, 244, ' + (0.26 * b.a).toFixed(3) + ')';
    ctx.lineWidth = 1;
    ctx.stroke();
    /* specular highlight arc */
    ctx.fillStyle = 'rgba(255, 255, 255, ' + (0.55 * b.a).toFixed(3) + ')';
    ctx.beginPath();
    ctx.ellipse(x - r * 0.34, y - r * 0.38, r * 0.17, r * 0.1, -0.62, 0, TAU);
    ctx.fill();
  };

  const frame = (t) => {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    for (const b of bubbles) {
      b.y = (b.y + b.vy * 0.0016) % 1;
      b.x += Math.sin(t * 0.0006 + b.ph) * b.wob * 0.02;
      if (b.x < 0.02) b.x = 0.02;
      if (b.x > 0.98) b.x = 0.98;
      drawBubble(b, t + b.ph * 900);
    }
    ctx.globalCompositeOperation = 'source-over';
    if (running && visible && !document.hidden) requestAnimationFrame(frame);
    else running = false;
  };

  const start = () => {
    if (running) return;
    running = true;
    requestAnimationFrame(frame);
  };

  resize();
  seed();
  if (reduceMotion.matches) {
    ctx.clearRect(0, 0, W, H);
    for (const b of bubbles) drawBubble(b, b.ph * 900);
  } else {
    requestAnimationFrame(frame);
  }

  window.addEventListener('resize', () => { resize(); seed(); if (reduceMotion.matches) { ctx.clearRect(0, 0, W, H); for (const b of bubbles) drawBubble(b, b.ph * 900); } });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible && !reduceMotion.matches) start();
    }, { threshold: 0.05 });
    io.observe(fieldCanvas);
  }

  if (stageFrame) {
    stageFrame.addEventListener('pointermove', (e) => {
      if (reduceMotion.matches || !finePointer.matches) return;
      const r = fieldCanvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
      const now = performance.now();
      if (now - pointer.lastSpawn > 110 && bubbles.length < 42) {
        pointer.lastSpawn = now;
        const nb = makeBubble(true);
        nb.x = pointer.x / Math.max(1, W);
        nb.y = 1 - pointer.y / Math.max(1, H);
        bubbles.push(nb);
      }
    }, { passive: true });
    stageFrame.addEventListener('pointerleave', () => { pointer.active = false; });
  }
}

/* ============================================ Voronoi UV/ambient seam */
const compare = document.getElementById('compare');
if (compare) {
  const frame = compare.querySelector('.compare__frame');
  const uv = compare.querySelector('[data-uv]');
  const path = compare.querySelector('[data-seam-path]');
  const range = document.getElementById('seamRange');
  const out = document.getElementById('seamVal');

  /* Voronoi-ridge seam: a shard polygon whose kinks alternate either side of
     the seam — the same maths a Voronoi fracture uses for cell boundaries. */
  const SEAM = [
    [0.00, 0.012],
    [0.12, 0.032],
    [0.24, -0.018],
    [0.37, 0.036],
    [0.50, -0.022],
    [0.62, 0.020],
    [0.75, -0.032],
    [0.88, 0.024],
    [1.00, 0.008]
  ];
  const clamp = (v) => Math.min(100, Math.max(0, v));
  let seam = Number(compare.dataset.seam || 50);

  const render = (value) => {
    seam = Math.round(clamp(value));
    const pts = SEAM.map(([y, dx]) => [clamp(seam + dx * 100), y * 100]);
    const poly = 'polygon(0% 0%, ' + pts.map(([x, y]) => x.toFixed(2) + '% ' + y.toFixed(1) + '%').join(', ') + ', 0% 100%)';
    uv.style.clipPath = poly;
    uv.style.webkitClipPath = poly;
    if (path) {
      path.setAttribute('d', 'M ' + pts.map(([x, y]) => x.toFixed(2) + ' ' + y.toFixed(2)).join(' L '));
    }
    compare.style.setProperty('--seam', String(seam));
    compare.dataset.seam = String(seam);
    if (range) range.value = String(seam);
    if (out) out.textContent = seam + '%';
    if (frame) {
      frame.setAttribute('aria-valuenow', String(seam));
      frame.setAttribute('aria-valuetext', seam + ' percent UV, ' + (100 - seam) + ' percent ambient');
    }
  };

  const fromEvent = (e) => {
    const r = frame.getBoundingClientRect();
    render(((e.clientX - r.left) / r.width) * 100);
  };

  let dragging = false;
  frame.addEventListener('pointerdown', (e) => {
    dragging = true;
    try { frame.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
    fromEvent(e);
    e.preventDefault();
  });
  frame.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    fromEvent(e);
  });
  const stop = (e) => {
    dragging = false;
    try { frame.releasePointerCapture(e.pointerId); } catch (err) { /* noop */ }
  };
  frame.addEventListener('pointerup', stop);
  frame.addEventListener('pointercancel', stop);

  frame.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 10 : 2;
    let next = seam;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = seam - step;
    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = seam + step;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = 100;
    else if (e.key === 'PageDown') next = seam - 10;
    else if (e.key === 'PageUp') next = seam + 10;
    else return;
    e.preventDefault();
    render(next);
  });

  if (range) range.addEventListener('input', () => render(Number(range.value)));

  render(seam);
  window.TakahashiHome = window.TakahashiHome || {};
  window.TakahashiHome.setSeam = render;
  window.TakahashiHome.getSeam = () => seam;
}

/* ====================================================== publication ledger */
const ledger = document.getElementById('ledgerRows');
if (ledger) {
  const rows = Array.from(ledger.querySelectorAll('.ledger__row'));
  const chips = Array.from(document.querySelectorAll('.ledger-filters .chip'));
  const countEl = document.getElementById('ledgerCount');
  const total = rows.length;
  let filter = 'all';

  const closeRow = (row) => {
    const btn = row.querySelector('.ledger__toggle');
    const body = row.querySelector('.ledger__body');
    btn.setAttribute('aria-expanded', 'false');
    if (body) body.hidden = true;
  };

  const applyFilter = (kind) => {
    filter = kind;
    let shown = 0;
    rows.forEach((row) => {
      const show = kind === 'all' || row.dataset.kind === kind;
      row.hidden = !show;
      if (show) shown += 1;
      else closeRow(row);
    });
    chips.forEach((chip) => {
      const active = chip.dataset.filter === kind;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', String(active));
    });
    if (countEl) countEl.textContent = shown + ' of ' + total + ' records';
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => applyFilter(chip.dataset.filter));
  });

  rows.forEach((row) => {
    const btn = row.querySelector('.ledger__toggle');
    const body = row.querySelector('.ledger__body');
    if (!btn || !body) return;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      body.hidden = open;
      if (!open && window.TakahashiChem) window.TakahashiChem.sound.ring(1174.7, 0.35);
    });
  });

  applyFilter('all');
  window.TakahashiHome = window.TakahashiHome || {};
  window.TakahashiHome.filterLedger = applyFilter;
}
