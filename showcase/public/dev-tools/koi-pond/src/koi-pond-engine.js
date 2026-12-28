/*!
 * Koi Pond — Living Background #01 Engine
 * Zero-dependency Canvas 2D living background: real pond photograph + real koi
 * cutouts bent along a mesh spine, procedural submerged caustics, targeted sunlight
 * pools on the rocks, drifting lily pads & maple leaves, and pointer-driven ripples.
 *
 * Usage:
 *   import { createKoiPond } from './src/koi-pond-engine.js';
 *   const pond = createKoiPond(containerEl, { assets, speed: 1, fishMode: 'scatter' });
 *
 * The engine only ever paints — it never creates audio, network requests, or DOM
 * chrome beyond a single absolutely-positioned <canvas> inside `container`.
 */

const TAU = Math.PI * 2;

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (a, b, x) => {
  x = clamp((x - a) / (b - a), 0, 1);
  return x * x * (3 - 2 * x);
};
const angDiff = (a, b) => {
  let d = (b - a) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return d;
};

/* Seeded pseudo-random so every load composes the same believable pond. */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------------ *
 * Scene constants — measured from assets/pond-bed-raw.png (1152×864)
 * Coordinates are normalised (0..1) fractions of the pond photograph.
 * ------------------------------------------------------------------ */

/* Mossy garden rocks visible in pond-bed-raw.png:
 *   0 upper-left mossy boulder  — x 0.00–0.45, y 0.00–0.41  → heart (0.235, 0.155)
 *   1 upper-left lower lobe     — x 0.00–0.24, y 0.18–0.42  → heart (0.085, 0.275)
 *   2 top-edge stone            — x 0.46–0.61, y 0.00–0.06  → heart (0.520, 0.035)
 *   3 right-middle boulder      — x 0.83–1.00, y 0.46–0.70  → heart (0.915, 0.585)
 *   4 lower-right mossy boulder — x 0.58–0.87, y 0.82–1.00  → heart (0.730, 0.868)
 *   5 right-lower stone         — x 0.82–1.00, y 0.78–0.96  → heart (0.915, 0.862)
 */
const ROCKS = [
  { x: 0.235, y: 0.155, r: 0.205, i: 1.0, shaft: 1.0 },
  { x: 0.085, y: 0.275, r: 0.125, i: 0.82, shaft: 0.55 },
  { x: 0.52, y: 0.035, r: 0.09, i: 0.5, shaft: 0.35 },
  { x: 0.915, y: 0.585, r: 0.125, i: 0.95, shaft: 0.8 },
  { x: 0.73, y: 0.868, r: 0.15, i: 1.0, shaft: 0.9 },
  { x: 0.915, y: 0.862, r: 0.1, i: 0.8, shaft: 0.5 }
];

/* Ripple physics helpers shared by pointer + pads/leaves + fish. */
const DEFAULT_ASSETS = {
  bed: './assets/web/pond-bed.webp',
  koi: [
    './assets/web/koi-kohaku.webp',
    './assets/web/koi-yamabuki.webp',
    './assets/web/koi-sanke.webp',
    './assets/web/koi-platinum.webp'
  ],
  lilyPad: './assets/web/lily-pad.webp',
  mapleLeaf: './assets/web/maple-leaf.webp'
};

const DEFAULTS = {
  assets: null,
  speed: 1, // 0.5 / 1 / 2
  interactive: true, // pointer + touch ripples
  fishMode: 'scatter', // 'scatter' | 'curious'
  fishCount: 6,
  sunlight: 1, // 0..1.5 multiplier on sun pools & shafts
  paused: false,
  quality: 'high', // 'high' | 'medium' | 'low'
  reducedMotion: 'auto', // 'auto' | 'off'  (auto follows prefers-reduced-motion)
  seed: 20261227,
  onReady: null
};

const QUALITY = {
  high: { dprCap: 2, slices: 20, shadowSlices: 12, causticScale: 0.5, sunScale: 0.25 },
  medium: { dprCap: 1.5, slices: 16, shadowSlices: 10, causticScale: 0.42, sunScale: 0.2 },
  low: { dprCap: 1, slices: 12, shadowSlices: 8, causticScale: 0.3, sunScale: 0.16 }
};

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('KoiPond: failed to load image ' + String(src).slice(0, 80)));
    img.src = src;
  });
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}

/* Blurred black silhouette used for submerged drop shadows (baked once). */
function makeSilhouette(img, color) {
  const w = Math.max(8, Math.round(img.width / 2));
  const h = Math.max(8, Math.round(img.height / 2));
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  g.filter = `blur(${Math.max(2, Math.round(w * 0.009))}px)`;
  g.drawImage(img, 0, 0, w, h);
  g.filter = 'none';
  g.globalCompositeOperation = 'source-in';
  g.fillStyle = color || '#02130f';
  g.fillRect(0, 0, w, h);
  return c;
}

/* Water-veiled copy of a sprite: deeper fish get a teal submersion tint. */
function makeTint(img, alpha) {
  const c = makeCanvas(img.width, img.height);
  const g = c.getContext('2d');
  g.drawImage(img, 0, 0);
  g.globalCompositeOperation = 'source-atop';
  g.fillStyle = `rgba(14, 68, 62, ${alpha})`;
  g.fillRect(0, 0, c.width, c.height);
  g.globalCompositeOperation = 'source-over';
  return c;
}

/* ------------------------------------------------------------------ */

export function createKoiPond(container, userOptions = {}) {
  if (!container) throw new Error('KoiPond: container element is required');
  const cfg = Object.assign({}, DEFAULTS, userOptions);
  cfg.assets = Object.assign({}, DEFAULT_ASSETS, userOptions.assets || {});
  if (Array.isArray(cfg.assets.koi) && cfg.assets.koi.length === 0) cfg.assets.koi = DEFAULT_ASSETS.koi;

  const reducedQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let calm = false;
  const readCalm = () => {
    calm = cfg.reducedMotion === 'auto' ? !!(reducedQuery && reducedQuery.matches) : false;
  };
  readCalm();

  /* ---- DOM: one canvas, absolutely filling the container ---- */
  const prevPos = container.style.position;
  if (getComputedStyle(container).position === 'static') container.style.position = 'relative';
  const canvas = document.createElement('canvas');
  canvas.className = 'koi-pond__canvas';
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {
    position: 'absolute',
    inset: '0',
    width: '100%',
    height: '100%',
    display: 'block',
    pointerEvents: 'none'
  });
  container.insertBefore(canvas, container.firstChild);
  const ctx = canvas.getContext('2d', { alpha: false });

  let W = 1, H = 1, DPR = 1, unit = 1, portrait = false;
  let layout = { scale: 1, ox: 0, oy: 0, dw: 1, dh: 1, fx: 0.5, fy: 0.5 };
  const caustCanvas = makeCanvas(8, 8);
  const caustCtx = caustCanvas.getContext('2d');
  const sunCanvas = makeCanvas(8, 8);
  const sunCtx = sunCanvas.getContext('2d');

  let destroyed = false;
  let ready = false;
  let rafId = 0;
  let lastNow = 0;
  let simTime = 0; // advanced simulation seconds (paused stops this)
  let speedNow = 0; // smoothed user speed
  let frames = 0;
  let visible = true;
  let docVisible = !document.hidden;
  let dirty = true;
  let lastFrameStamp = 0;

  /* Loaded assets */
  let bed = null;
  const koiSprites = []; // { img, frame, deep, shadow }
  let padSprite = null, leafSprite = null;

  /* Scene entities */
  let fish = [];
  let pads = [];
  let leaves = [];
  const ripples = [];
  let nextRippleId = 1;
  let pingRipples = []; // queued sections from earlier code paths (unused)
  const pointer = { x: -9999, y: -9999, t: -99, active: false, inside: false };
  let lastHoverSpawnX = -9999, lastHoverSpawnY = -9999, lastHoverSpawnT = -99;
  let splashSerial = 0;

  /* ---------------------------------------------------------------- */
  /* Asset loading                                                     */
  /* ---------------------------------------------------------------- */
  const loadAll = async () => {
    const a = cfg.assets;
    const koiSrc = Array.isArray(a.koi) ? a.koi : [a.koi];
    const [bedImg, ...rest] = await Promise.all([
      loadImage(a.bed),
      ...koiSrc.map(loadImage),
      loadImage(a.lilyPad),
      loadImage(a.mapleLeaf)
    ]);
    if (destroyed) return;
    bed = bedImg;
    for (let i = 0; i < koiSrc.length; i++) {
      const img = rest[i];
      koiSprites.push({
        img,
        frame: makeTint(img, 0.045),
        deep: makeTint(img, 0.2),
        shadow: makeSilhouette(img, '#02130f')
      });
    }
    const padImg = rest[koiSrc.length];
    const leafImg = rest[koiSrc.length + 1];
    padSprite = { img: makeTint(padImg, 0.1), shadow: makeSilhouette(padImg, '#02130f') };
    leafSprite = { img: makeTint(leafImg, 0.05), shadow: makeSilhouette(leafImg, '#02130f') };
    ready = true;
    resize();
    buildScene();
    dirty = true;
    if (typeof cfg.onReady === 'function') {
      try { cfg.onReady(api); } catch (e) { console.error(e); }
    }
  };

  /* ---------------------------------------------------------------- */
  /* Layout: cover framing of the pond bed, mapped to the viewport     */
  /* ---------------------------------------------------------------- */
  function computeLayout() {
    const iw = bed.width, ih = bed.height;
    const scale = Math.max(W / iw, H / ih);
    const dw = iw * scale, dh = ih * scale;
    portrait = W / H < 0.85;
    const fx = portrait ? 0.43 : 0.5;
    const fy = portrait ? 0.48 : 0.5;
    layout = { scale, ox: (W - dw) * fx, oy: (H - dh) * fy, dw, dh, fx, fy, iw, ih };
  }
  /* Map a normalised pond-bed coordinate to viewport CSS px. */
  function mapBed(u, v) {
    return { x: layout.ox + u * layout.dw, y: layout.oy + v * layout.dh };
  }
  function resize() {
    const rect = container.getBoundingClientRect();
    const oldW = W, oldH = H, oldUnit = unit;
    W = Math.max(1, Math.round(rect.width || container.clientWidth || window.innerWidth));
    H = Math.max(1, Math.round(rect.height || container.clientHeight || window.innerHeight));
    const q = QUALITY[cfg.quality] || QUALITY.high;
    DPR = Math.min(window.devicePixelRatio || 1, q.dprCap, 2);
    canvas.width = Math.max(1, Math.round(W * DPR));
    canvas.height = Math.max(1, Math.round(H * DPR));
    unit = Math.min(W, H);
    if (bed && ready) computeLayout();
    caustCanvas.width = Math.max(32, Math.round(W * q.causticScale));
    caustCanvas.height = Math.max(32, Math.round(H * q.causticScale));
    sunCanvas.width = Math.max(32, Math.round(W * q.sunScale));
    sunCanvas.height = Math.max(32, Math.round(H * q.sunScale));
    if (ready && oldW > 1 && (oldW !== W || oldH !== H)) {
      const sx = W / oldW, sy = H / oldH, su = unit / (oldUnit || unit);
      fish.forEach((f) => { f.x *= sx; f.y *= sy; f.L *= su; });
      pads.forEach((p) => { p.x *= sx; p.y *= sy; p.size *= su; });
      leaves.forEach((l) => { l.x *= sx; l.y *= sy; l.size *= su; });
    }
    dirty = true;
  }

  /* ---------------------------------------------------------------- */
  /* Scene construction                                                */
  /* ---------------------------------------------------------------- */
  function buildScene() {
    const rnd = mulberry32(cfg.seed);
    unit = Math.min(W, H);
    portrait = W / H < 0.85;

    /* ---- koi ---- */
    fish = [];
    const count = clamp(Math.round(cfg.fishCount), 1, 12);
    const palette = [0, 1, 2, 3, 2, 0, 3, 1, 0, 2, 1, 3];
    for (let i = 0; i < count; i++) {
      const spriteIndex = palette[i % palette.length] % koiSprites.length;
      const sp = koiSprites[spriteIndex];
      const aspect = sp.img.height / sp.img.width;
      const depth = rnd(); // 0 = near surface, 1 = deep
      const baseL = unit * lerp(portrait ? 0.29 : 0.255, portrait ? 0.37 : 0.345, rnd());
      const L = baseL * lerp(1.06, 0.84, depth);
      const ang = rnd() * TAU;
      fish.push({
        id: i,
        sprite: spriteIndex,
        x: W * (0.5 + (rnd() - 0.5) * 0.5),
        y: H * (0.5 + (rnd() - 0.5) * 0.46),
        angle: ang,
        turnVel: 0,
        L,
        Hh: L * aspect,
        depth,
        baseSpeed: L * lerp(0.125, 0.185, rnd()),
        speed: L * 0.15,
        phase: rnd() * TAU,
        wagBase: TAU * lerp(1.0, 1.4, rnd()),
        ampMul: lerp(0.9, 1.12, rnd()),
        agitate: 0,
        seed: rnd() * 100,
        burst: 0,
        lastSplash: -1
      });
      // start near the centre so they don't begin over a rock
      const f = fish[fish.length - 1];
      const a = rnd() * TAU, rr = Math.sqrt(rnd()) * 0.3;
      f.x = W * (0.5 + Math.cos(a) * rr * (W > H ? 1.25 : 0.8));
      f.y = H * (0.5 + Math.sin(a) * rr * 0.86);
    }
    if (count > fish.length) fish = fish.slice(0, count);
    sortFish();

    /* ---- lily pads (viewport-normalised home + slow drift) ---- */
    const padDefs = portrait
      ? [
          { x: 0.22, y: 0.72, s: 0.23, rot: 0.4 },
          { x: 0.78, y: 0.58, s: 0.19, rot: 2.2 },
          { x: 0.30, y: 0.30, s: 0.16, rot: 4.1 },
          { x: 0.72, y: 0.86, s: 0.17, rot: 1.3 },
          { x: 0.16, y: 0.50, s: 0.13, rot: 5.2 }
        ]
      : [
          { x: 0.17, y: 0.76, s: 0.2, rot: 0.4 },
          { x: 0.33, y: 0.88, s: 0.145, rot: 2.1 },
          { x: 0.80, y: 0.26, s: 0.175, rot: 1.2 },
          { x: 0.68, y: 0.74, s: 0.13, rot: 3.6 },
          { x: 0.905, y: 0.17, s: 0.145, rot: 5.1 },
          { x: 0.075, y: 0.56, s: 0.12, rot: 0.9 }
        ];
    pads = padDefs.slice(0, 6).map((p, i) => ({
      x: p.x * W, y: p.y * H, size: unit * p.s, rot: p.rot, av: 0, vx: 0, vy: 0,
      seed: i * 3.7 + 1.3, bobAmp: 0.03 + rnd() * 0.025, depth: 0.55 + rnd() * 0.45
    }));

    /* ---- floating maple leaves ---- */
    const leafCount = 6;
    leaves = [];
    for (let i = 0; i < leafCount; i++) {
      // even angular spread with a seeded jitter so leaves never clump in one corner
      const a = (i / leafCount) * TAU + (rnd() - 0.5) * 0.7;
      const rr = 0.2 + rnd() * 0.22;
      leaves.push({
        x: W * clamp(0.5 + Math.cos(a) * rr * 1.3, 0.07, 0.93),
        y: H * clamp(0.5 + Math.sin(a) * rr * 0.9, 0.1, 0.9),
        size: unit * lerp(0.052, 0.078, rnd()),
        rot: rnd() * TAU, av: (rnd() - 0.5) * 0.25, vx: 0, vy: 0,
        seed: rnd() * 50, spin: (rnd() - 0.5) * 0.14
      });
    }

    ripples.length = 0;
    pointer.x = -9999; pointer.y = -9999; pointer.t = -99; pointer.active = false;
    dirty = true;
  }

  function sortFish() {
    fish.sort((a, b) => b.depth - a.depth); // far (deep) first
  }

  /* ---------------------------------------------------------------- */
  /* Ripple spawning (pointer hover, click splash)                     */
  /* ---------------------------------------------------------------- */
  function spawnRipple(x, y, opts = {}) {
    if (!ready) return;
    const strength = opts.strength != null ? opts.strength : 0.72;
    const r = {
      id: nextRippleId++,
      x, y,
      age: -(opts.delay || 0),
      life: opts.life || 2.0,
      maxR: opts.maxR != null ? opts.maxR : unit * 0.2,
      strength,
      rings: opts.rings || 2,
      kind: opts.kind || 'hover',
      jitter: opts.jitter || 0
    };
    ripples.push(r);
    if (ripples.length > 26) ripples.shift();
    pushFloaters(x, y, r.maxR, strength);
    return r;
  }

  function pushFloaters(x, y, radius, strength) {
    const R = radius * 1.12;
    for (const p of pads) {
      const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy);
      if (d < R && d > 0.001) {
        const f = (1 - d / R) * strength * unit * 0.5;
        p.vx += (dx / d) * f; p.vy += (dy / d) * f;
        p.av += (Math.sin(p.seed + x * 0.01) * 0.5 + 0.35) * (1 - d / R) * strength * 1.5;
      }
    }
    for (const l of leaves) {
      const dx = l.x - x, dy = l.y - y, d = Math.hypot(dx, dy);
      if (d < R && d > 0.001) {
        const f = (1 - d / R) * strength * unit * 0.78;
        l.vx += (dx / d) * f; l.vy += (dy / d) * f;
        l.av += (Math.sin(l.seed + y * 0.013)) * (1 - d / R) * strength * 2.2;
      }
    }
  }

  function handleHover(x, y) {
    if (!cfg.interactive || calm) return;
    const t = simTime;
    const dx = x - lastHoverSpawnX, dy = y - lastHoverSpawnY;
    if (Math.hypot(dx, dy) < Math.max(38, unit * 0.045)) return;
    if (t - lastHoverSpawnT < 0.07) return;
    lastHoverSpawnX = x; lastHoverSpawnY = y; lastHoverSpawnT = t;
    spawnRipple(x, y, {
      maxR: unit * 0.155, life: 1.95, strength: 0.74, rings: 2, kind: 'hover'
    });
  }

  function handleSplash(x, y) {
    const k = calm ? 0.6 : 1;
    spawnRipple(x, y, { maxR: unit * 0.42, life: 2.5, strength: 1.0 * k, rings: 3, kind: 'splash', jitter: 1 });
    spawnRipple(x, y, { maxR: unit * 0.31, life: 2.2, strength: 0.62 * k, rings: 2, kind: 'splash', delay: 0.1 });
    spawnRipple(x, y, { maxR: unit * 0.2, life: 1.9, strength: 0.45 * k, rings: 1, kind: 'splash', delay: 0.2 });
    spawnRipple(x, y, { maxR: unit * 0.085, life: 1.0, strength: 0.9 * k, rings: 2, kind: 'drop' });
    splashSerial++;
    const R = unit * 0.52;
    for (const f of fish) {
      const d = Math.hypot(f.x - x, f.y - y);
      if (d > R) continue;
      const push = 1 - d / R;
      const away = Math.atan2(f.y - y, f.x - x);
      if (cfg.fishMode === 'curious') {
        const toward = Math.atan2(y - f.y, x - f.x);
        f.turnVel += clamp(angDiff(f.angle, toward), -1.3, 1.3) * 2.1 * (0.5 + push);
      } else {
        f.turnVel += clamp(angDiff(f.angle, away), -1.3, 1.3) * 2.4 * (0.5 + push);
      }
      f.agitate = Math.max(f.agitate, 0.8 + 0.9 * push);
      f.burst = Math.max(f.burst, 0.55 + 0.55 * push);
      f.lastSplash = splashSerial;
    }
  }

  /* ---------------------------------------------------------------- */
  /* Pointer listeners (window-level → background stays interactive)   */
  /* ---------------------------------------------------------------- */
  const isUiTarget = (t) => {
    if (!t || !t.closest) return false;
    return !!t.closest('button, a, input, select, textarea, dialog, label, [contenteditable="true"], [data-koi-ui]');
  };
  const localPoint = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top, inside: e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom };
  };
  const onPointerMove = (e) => {
    if (!ready || destroyed) return;
    const p = localPoint(e);
    pointer.inside = p.inside;
    if (!p.inside) { pointer.active = false; return; }
    pointer.x = p.x; pointer.y = p.y; pointer.t = simTime; pointer.active = true;
    if (cfg.interactive && !isUiTarget(e.target)) handleHover(p.x, p.y);
  };
  const onPointerLeave = () => { pointer.inside = false; pointer.active = false; };
  const onPointerDown = (e) => {
    if (!ready || destroyed || !cfg.interactive) return;
    if (isUiTarget(e.target)) return;
    const p = localPoint(e);
    if (!p.inside) return;
    pointer.x = p.x; pointer.y = p.y; pointer.t = simTime; pointer.active = true;
    handleSplash(p.x, p.y);
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerdown', onPointerDown, { passive: true });
  document.addEventListener('pointerleave', onPointerLeave, { passive: true });

  /* ---------------------------------------------------------------- */
  /* Visibility / intersection / reduced-motion watchers               */
  /* ---------------------------------------------------------------- */
  const onVisibility = () => { docVisible = !document.hidden; lastNow = 0; };
  document.addEventListener('visibilitychange', onVisibility);
  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver((entries) => {
      for (const en of entries) visible = en.isIntersecting || en.intersectionRatio > 0;
      lastNow = 0;
    }, { threshold: 0.01 });
    io.observe(canvas);
  }
  const onReducedChange = () => { readCalm(); dirty = true; };
  if (reducedQuery) {
    if (reducedQuery.addEventListener) reducedQuery.addEventListener('change', onReducedChange);
    else if (reducedQuery.addListener) reducedQuery.addListener(onReducedChange);
  }
  let ro = null;
  if ('ResizeObserver' in window) {
    ro = new ResizeObserver(() => { if (!destroyed) resize(); });
    ro.observe(container);
  }
  const onWinResize = () => { if (!destroyed) resize(); };
  window.addEventListener('resize', onWinResize);
  window.addEventListener('orientationchange', onWinResize);

  /* ---------------------------------------------------------------- */
  /* Simulation                                                        */
  /* ---------------------------------------------------------------- */
  const rockMap = () => ROCKS.map((r) => {
    const p = mapBed(r.x, r.y);
    return { x: p.x, y: p.y, r: r.r * layout.iw * layout.scale * 0.92, home: p };
  });

  function updateFish(dt) {
    const t = simTime;
    const cx = W * 0.5, cy = H * 0.5;
    const rx = W * 0.445, ry = H * 0.44;
    const rocks = rockMap();
    const mode = cfg.fishMode;
    const idle = t - pointer.t;
    const pr = unit * 0.3;

    for (const f of fish) {
      let steer = (Math.sin(t * 0.41 + f.seed * 3.1) * 0.55 + Math.sin(t * 0.23 + f.seed * 5.7) * 0.45) * 0.85;
      let speedMul = 1;

      /* neighbour separation — koi keep polite spacing instead of stacking */
      for (const o of fish) {
        if (o === f) continue;
        const dx = f.x - o.x, dy = f.y - o.y;
        const d = Math.hypot(dx, dy) || 0.001;
        const minD = (f.L + o.L) * 0.34;
        if (d < minD) {
          const away = Math.atan2(dy, dx);
          steer += angDiff(f.angle, away) * 1.6 * (1 - d / minD);
        }
      }

      /* boundary ellipse — steer back toward the open water */
      const nx = (f.x - cx) / rx, ny = (f.y - cy) / ry;
      const rr = Math.hypot(nx, ny);
      if (rr > 0.68) {
        const toC = Math.atan2(cy - f.y, cx - f.x);
        const strength = smoothstep(0.68, 1.02, rr) * 5.2 + 0.6;
        steer += angDiff(f.angle, toC) * strength;
      }

      /* rock avoidance — never cross over a boulder */
      const hx = f.x + Math.cos(f.angle) * f.L * 0.32;
      const hy = f.y + Math.sin(f.angle) * f.L * 0.32;
      for (const rk of rocks) {
        const d = Math.hypot(hx - rk.x, hy - rk.y);
        const reach = rk.r + f.L * 0.2;
        if (d < reach + unit * 0.08) {
          const away = Math.atan2(hy - rk.y, hx - rk.x);
          const k = smoothstep(reach + unit * 0.08, reach * 0.7, d);
          steer += angDiff(f.angle, away) * (2.2 * k + 0.4);
          // soft positional push to slide along the rock edge
          if (d < reach) {
            const push = (reach - d) * 0.5;
            f.x += Math.cos(away) * push * dt * 4;
            f.y += Math.sin(away) * push * dt * 4;
          }
        }
      }

      /* pointer interaction */
      if (pointer.active) {
        const d = Math.hypot(f.x - pointer.x, f.y - pointer.y);
        if (mode === 'curious') {
          if (idle < 7.5) {
            const ang = Math.atan2(pointer.y - f.y, pointer.x - f.x);
            const orbitR = unit * 0.115;
            if (d > orbitR * 1.55) {
              steer += angDiff(f.angle, ang) * 2.5;
              speedMul = Math.max(speedMul, 0.9);
            } else {
              steer += angDiff(f.angle, ang + 1.32) * 2.4;
              speedMul = Math.max(speedMul, 0.62);
            }
            f.agitate = Math.max(f.agitate, 0.4);
          }
        } else if (idle < 0.5) {
          if (d < pr) {
            const away = Math.atan2(f.y - pointer.y, f.x - pointer.x);
            steer += angDiff(f.angle, away) * (2.6 + 3.6 * (1 - d / pr));
            f.agitate = Math.max(f.agitate, 1.5);
            speedMul = Math.max(speedMul, 1.75);
          } else if (d < pr * 1.35) {
            f.agitate = Math.max(f.agitate, 0.55 * (1 - d / (pr * 1.35)));
          }
        }
      }

      /* splash aftermath */
      if (f.burst > 0) {
        f.burst = Math.max(0, f.burst - dt);
        speedMul = Math.max(speedMul, 1.5 + f.burst * 0.9);
      }

      f.agitate = Math.max(0, f.agitate - dt * 0.85);

      /* critically-damped turning */
      steer = clamp(steer, -9, 9);
      f.turnVel += (steer - f.turnVel * 2.3) * dt * 3.4;
      f.turnVel = clamp(f.turnVel, -2.9, 2.9);
      f.angle += f.turnVel * dt;
      if (f.angle > Math.PI) f.angle -= TAU;
      if (f.angle < -Math.PI) f.angle += TAU;

      /* speed + tail beat */
      const targetSpeed = f.baseSpeed * speedMul * (1 + f.agitate * 0.75);
      f.speed += (targetSpeed - f.speed) * Math.min(1, dt * 2.6);
      f.x += Math.cos(f.angle) * f.speed * dt;
      f.y += Math.sin(f.angle) * f.speed * dt;

      const wag = f.wagBase * (1 + f.agitate * 1.05) * (0.72 + 0.45 * (f.speed / f.baseSpeed));
      f.phase += wag * dt;

      /* hard backstop inside the pond */
      const nx2 = (f.x - cx) / rx, ny2 = (f.y - cy) / ry, rr2 = Math.hypot(nx2, ny2);
      if (rr2 > 1.0) {
        f.x = cx + (nx2 / rr2) * rx;
        f.y = cy + (ny2 / rr2) * ry;
      }
    }
  }

  function updateFloaters(dt) {
    const t = simTime;
    for (const p of pads) {
      const nx = p.x / W, ny = p.y / H;
      // gentle surface current: slow orbit around the pond centre + bob
      const curX = Math.cos(t * 0.11 + p.seed) * unit * 0.004;
      const curY = Math.sin(t * 0.09 + p.seed * 1.7) * unit * 0.004;
      p.x += (p.vx + curX) * dt;
      p.y += (p.vy + curY) * dt;
      p.vx *= Math.exp(-2.2 * dt); p.vy *= Math.exp(-2.2 * dt);
      p.rot += p.av * dt;
      p.av *= Math.exp(-1.5 * dt);
      const m = p.size * 0.42;
      if (p.x < m) { p.x = m; p.vx = Math.abs(p.vx) * 0.4; }
      if (p.x > W - m) { p.x = W - m; p.vx = -Math.abs(p.vx) * 0.4; }
      if (p.y < m) { p.y = m; p.vy = Math.abs(p.vy) * 0.4; }
      if (p.y > H - m) { p.y = H - m; p.vy = -Math.abs(p.vy) * 0.4; }
    }
    for (const l of leaves) {
      const fx = Math.sin(l.y * 0.011 + t * 0.21 + l.seed) * unit * 0.012 + Math.cos(l.x * 0.009 - t * 0.17) * unit * 0.006;
      const fy = Math.cos(l.x * 0.012 + t * 0.19 + l.seed * 1.3) * unit * 0.008 + Math.sin(t * 0.13 + l.seed) * unit * 0.004;
      l.x += (l.vx + fx) * dt;
      l.y += (l.vy + fy) * dt;
      l.vx *= Math.exp(-2.4 * dt); l.vy *= Math.exp(-2.4 * dt);
      l.rot += (l.av + l.spin + Math.sin(t * 0.3 + l.seed) * 0.05) * dt;
      l.av *= Math.exp(-1.8 * dt);
      const m = l.size * 0.4;
      if (l.x < m) { l.x = m; l.vx = Math.abs(l.vx) * 0.4; }
      if (l.x > W - m) { l.x = W - m; l.vx = -Math.abs(l.vx) * 0.4; }
      if (l.y < m) { l.y = m; l.vy = Math.abs(l.vy) * 0.4; }
      if (l.y > H - m) { l.y = H - m; l.vy = -Math.abs(l.vy) * 0.4; }
    }
    // swirl pads very slightly with the current
    for (const p of pads) p.rot += 0.035 * dt;
    for (let i = ripples.length - 1; i >= 0; i--) {
      ripples[i].age += dt;
      if (ripples[i].age > ripples[i].life) ripples.splice(i, 1);
    }
  }

  /* ---------------------------------------------------------------- */
  /* Rendering                                                         */
  /* ---------------------------------------------------------------- */
  function renderCaustics(t) {
    const q = QUALITY[cfg.quality] || QUALITY.high;
    const g = caustCtx, cw = caustCanvas.width, ch = caustCanvas.height;
    const sc = cw / 720;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = 'source-over';
    g.clearRect(0, 0, cw, ch);
    g.globalCompositeOperation = 'lighter';
    g.lineCap = 'round';
    g.lineJoin = 'round';
    const calmK = calm ? 0.55 : 1;
    const step = 14 * Math.max(0.6, sc);

    // Family A — flowing horizontal ribbons
    const na = q.slices >= 18 ? 9 : 7;
    for (let k = 0; k < na; k++) {
      const ph = k * 1.93 + 0.4;
      const yb = ((k + 0.53) / na) * ch;
      for (let pass = 0; pass < 2; pass++) {
        g.beginPath();
        for (let x = -30; x <= cw + 30; x += step) {
          const X = x / sc;
          const y = yb + sc * (
            Math.sin(X * 0.0072 + t * 0.5 + ph) * 26 +
            Math.sin(X * 0.0031 - t * 0.32 + ph * 1.7) * 22 +
            pass * 7
          );
          if (x === -30) g.moveTo(x, y); else g.lineTo(x, y);
        }
        g.strokeStyle = `rgba(158,234,212,${(pass === 0 ? 0.07 : 0.105) * calmK})`;
        g.lineWidth = (pass === 0 ? 5.4 : 1.5) * Math.max(0.6, sc);
        g.stroke();
      }
    }
    // Family B — crossing vertical ribbons (forms the light web)
    const nb = q.slices >= 18 ? 7 : 5;
    for (let k = 0; k < nb; k++) {
      const ph = k * 2.31 + 1.1;
      const xb = ((k + 0.5) / nb) * cw;
      for (let pass = 0; pass < 2; pass++) {
        g.beginPath();
        for (let y = -30; y <= ch + 30; y += step) {
          const Y = y / sc;
          const x = xb + sc * (
            Math.sin(Y * 0.0092 + t * 0.44 + ph) * 28 +
            Math.sin(Y * 0.0041 - t * 0.27 + ph * 1.4) * 22 +
            pass * 6
          );
          if (y === -30) g.moveTo(x, y); else g.lineTo(x, y);
        }
        g.strokeStyle = `rgba(148,226,206,${(pass === 0 ? 0.056 : 0.092) * calmK})`;
        g.lineWidth = (pass === 0 ? 4.4 : 1.3) * Math.max(0.6, sc);
        g.stroke();
      }
    }
    // Slow diagonal shimmer sheet sweeping across the pond
    const sweep = ((t * 0.045) % 1.6) - 0.3;
    const grad = g.createLinearGradient(cw * (sweep - 0.35), 0, cw * (sweep + 0.35), ch * 0.9);
    grad.addColorStop(0, 'rgba(190,240,225,0)');
    grad.addColorStop(0.45, `rgba(190,240,225,${0.055 * calmK})`);
    grad.addColorStop(0.55, `rgba(190,240,225,${0.055 * calmK})`);
    grad.addColorStop(1, 'rgba(190,240,225,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, cw, ch);
  }

  function renderSun(t) {
    const g = sunCtx, cw = sunCanvas.width, ch = sunCanvas.height;
    const k = cw / W;
    const amt = cfg.sunlight;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = 'source-over';
    g.clearRect(0, 0, cw, ch);
    if (amt <= 0.001) return;
    g.globalCompositeOperation = 'lighter';
    const ang = 0.93; // light travels toward lower-right (~53°)
    const dirx = Math.cos(ang), diry = Math.sin(ang);
    const calmK = calm ? 0.35 : 1;
    for (let i = 0; i < ROCKS.length; i++) {
      const rk = ROCKS[i];
      const p = mapBed(rk.x, rk.y);
      if (p.x < -W * 0.25 || p.x > W * 1.25 || p.y < -H * 0.25 || p.y > H * 1.25) continue;
      const rad = rk.r * layout.iw * layout.scale;
      const b1 = Math.sin(t * 0.55 + i * 1.7);
      const b2 = Math.sin(t * 1.23 + i * 2.9 + 0.7 * Math.sin(t * 0.19 + i));
      const breath = clamp(0.64 + 0.36 * (0.62 * b1 + 0.38 * b2), 0.25, 1);
      const driftK = calm ? 0.25 : 1;
      const dx = Math.sin(t * 0.31 + i * 1.1) * rad * 0.07 * driftK;
      const dy = Math.cos(t * 0.27 + i * 1.7) * rad * 0.055 * driftK;
      const px = (p.x + dx) * k, py = (p.y + dy) * k, pr = rad * k;
      const a = rk.i * breath * amt;

      // warm dappled pool resting on the rock
      const gr = g.createRadialGradient(px, py, 0, px, py, pr);
      gr.addColorStop(0, `rgba(255,236,184,${0.5 * a})`);
      gr.addColorStop(0.42, `rgba(255,228,166,${0.22 * a})`);
      gr.addColorStop(1, 'rgba(255,220,150,0)');
      g.fillStyle = gr;
      g.beginPath();
      g.ellipse(px, py, pr, pr * 0.8, -0.55, 0, TAU);
      g.fill();

      // secondary smaller hot-spot that flickers like a leaf shadow passing
      const hx = px + Math.cos(t * 0.4 + i * 2.1) * pr * 0.22, hy = py + Math.sin(t * 0.36 + i) * pr * 0.16;
      const gr2 = g.createRadialGradient(hx, hy, 0, hx, hy, pr * 0.5);
      gr2.addColorStop(0, `rgba(255,244,206,${0.34 * a})`);
      gr2.addColorStop(1, 'rgba(255,240,190,0)');
      g.fillStyle = gr2;
      g.beginPath(); g.arc(hx, hy, pr * 0.5, 0, TAU); g.fill();

      // diagonal light shaft streaming in from the upper-left canopy
      if (rk.shaft > 0) {
        const len = rad * 3.6;
        const w0 = rad * 0.9, w1 = rad * 1.5;
        const bx = px - dirx * len, by = py - diry * len;
        const px1 = -diry, py1 = dirx;
        g.beginPath();
        g.moveTo(px + px1 * w0 * 0.5, py + py1 * w0 * 0.5);
        g.lineTo(bx + px1 * w1 * 0.5, by + py1 * w1 * 0.5);
        g.lineTo(bx - px1 * w1 * 0.5, by - py1 * w1 * 0.5);
        g.lineTo(px - px1 * w0 * 0.5, py - py1 * w0 * 0.5);
        g.closePath();
        const bg = g.createLinearGradient(px, py, bx, by);
        bg.addColorStop(0, `rgba(255,240,196,${0.2 * a * rk.shaft})`);
        bg.addColorStop(0.55, `rgba(255,236,190,${0.075 * a * rk.shaft})`);
        bg.addColorStop(1, 'rgba(255,236,190,0)');
        g.fillStyle = bg;
        g.fill();
      }
      void calmK;
    }
  }

  /* Lateral offset of the koi mesh spine at normalised body coordinate u
     (0 = nose … 1 = tail tip). Amplitude ramps head 0.04 → torso 0.18 → tail 0.95. */
  function lateralAt(f, u, ampNow) {
    const head = 0.04, torso = 0.18, tail = 0.95;
    const amp = head
      + (torso - head) * smoothstep(0.1, 0.52, u)
      + (tail - torso) * smoothstep(0.5, 1.0, u);
    const anchor = 0.04 + (torso - head) * smoothstep(0.1, 0.52, 0.42);
    return ampNow * (amp - anchor) * Math.sin(f.phase - u * 6.3);
  }

  /* Draw a sliced, bending fish from any horizontal sprite (koi or silhouette).
     The sprite is cut into `slices` vertical strips perpendicular to the spine;
     each strip is offset laterally by the travelling sine wave and rotated to the
     local tangent, so the real photograph bends like a living body. */
  function drawSliced(sp, imgW, imgH, f, cx, cy, angle, L, ampNow, slices) {
    const Hh = L * (imgH / imgW);
    const du = 0.35 / slices;
    ctx.save();
    ctx.translate(cx, cy);
    // Source koi sprites face LEFT (u = 0 is nose, u = 1 is tail tip), so rotate
    // by angle + Math.PI so local -X (head) leads along the velocity vector.
    ctx.rotate(angle + Math.PI);
    for (let i = 0; i < slices; i++) {
      const u0 = i / slices, u1 = (i + 1) / slices, um = (u0 + u1) * 0.5;
      const s = (um - 0.5) * L;
      const lat = lateralAt(f, um, ampNow);
      const ua = Math.max(0, um - du), ub = Math.min(1, um + du);
      const la = lateralAt(f, ua, ampNow), lb = lateralAt(f, ub, ampNow);
      const dlat = (lb - la) / ((ub - ua) * L);
      const psi = Math.atan(dlat);
      ctx.save();
      ctx.translate(s, lat);
      ctx.rotate(psi);
      const dw = (u1 - u0) * L + 1.1;
      ctx.drawImage(sp, u0 * imgW, 0, (u1 - u0) * imgW, imgH, -dw / 2, -Hh / 2, dw, Hh);
      ctx.restore();
    }
    ctx.restore();
  }

  function drawFishAll(t) {
    for (const f of fish) {
      const sp = koiSprites[f.sprite % koiSprites.length];
      if (!sp) continue;
      const src = f.depth > 0.5 ? sp.deep : sp.frame;
      const ampNow = f.L * 0.105 * f.ampMul * (0.85 + 0.45 * f.agitate) * (calm ? 0.5 : 1);
      const q = QUALITY[cfg.quality] || QUALITY.high;

      // ----- submerged drop shadow (offset along the sunlight direction) -----
      const shOff = f.L * 0.062;
      const shX = f.x + shOff * 0.9, shY = f.y + shOff * 1.15;
      ctx.save();
      ctx.globalAlpha = lerp(0.44, 0.32, f.depth) * (1 - f.depth * 0.16);
      // shadow lags slightly behind the body wave
      const savedPhase = f.phase;
      f.phase = savedPhase - 0.3;
      drawSliced(sp.shadow, sp.shadow.width, sp.shadow.height, f, shX, shY, f.angle, f.L, ampNow * 1.06, q.shadowSlices);
      f.phase = savedPhase;
      ctx.restore();

      // ----- the koi itself -----
      ctx.save();
      ctx.globalAlpha = lerp(1, 0.94, f.depth);
      drawSliced(src, src.width, src.height, f, f.x, f.y, f.angle, f.L, ampNow, q.slices);
      ctx.restore();
    }
  }

  function drawFloaters(t) {
    // lily pads
    for (const p of pads) {
      if (!padSprite) continue;
      const D = p.size;
      const bob = Math.sin(t * 0.5 + p.seed) * p.bobAmp;
      const rot = p.rot + bob;
      const sx = p.x + D * 0.055, sy = p.y + D * 0.085;
      ctx.save();
      ctx.globalAlpha = 0.34;
      ctx.translate(sx, sy); ctx.rotate(rot);
      ctx.drawImage(padSprite.shadow, -D * 0.5, -D * 0.52, D, D * 1.02);
      ctx.restore();
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(rot);
      const sc = 1 + Math.sin(t * 0.42 + p.seed * 1.4) * 0.006;
      ctx.scale(sc, sc * (1 - Math.abs(bob) * 0.12));
      ctx.drawImage(padSprite.img, -D * 0.5, -D * 0.52, D, D * 1.02);
      ctx.restore();
    }
    // maple leaves
    for (const l of leaves) {
      if (!leafSprite) continue;
      const D = l.size;
      const sx = l.x + D * 0.05, sy = l.y + D * 0.075;
      ctx.save();
      ctx.globalAlpha = 0.3;
      ctx.translate(sx, sy); ctx.rotate(l.rot);
      ctx.drawImage(leafSprite.shadow, -D * 0.5, -D * 0.52, D, D * 1.02);
      ctx.restore();
      ctx.save();
      ctx.translate(l.x, l.y); ctx.rotate(l.rot);
      ctx.drawImage(leafSprite.img, -D * 0.5, -D * 0.52, D, D * 1.02);
      ctx.restore();
    }
  }

  function drawRipples() {
    for (const r of ripples) {
      if (r.age <= 0) continue;
      const p = clamp(r.age / r.life, 0, 1);
      const ease = 1 - Math.pow(1 - p, 2.3);
      const fade = Math.pow(1 - p, 1.55);
      const baseR = r.maxR * ease;
      // drop impact flash
      if (r.kind === 'drop' && p < 0.35) {
        const fp = p / 0.35;
        const g = ctx.createRadialGradient(r.x, r.y, 0, r.x, r.y, r.maxR * (0.4 + fp * 0.6));
        g.addColorStop(0, `rgba(235,250,240,${0.55 * (1 - fp) * r.strength})`);
        g.addColorStop(0.5, `rgba(210,245,235,${0.22 * (1 - fp) * r.strength})`);
        g.addColorStop(1, 'rgba(200,240,230,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(r.x, r.y, r.maxR * (0.4 + fp * 0.6), 0, TAU); ctx.fill();
      }
      for (let k = 0; k < r.rings; k++) {
        const rr = baseR * (1 - k * 0.2);
        if (rr < 1.5) continue;
        const a = fade * r.strength * Math.pow(0.66, k);
        // cool trough shadow pushed downward-right
        ctx.beginPath();
        ctx.arc(r.x + 1.6, r.y + 2.4, rr, 0, TAU);
        ctx.strokeStyle = `rgba(2, 22, 18, ${a * 0.46})`;
        ctx.lineWidth = 3.2 + k * 0.5 + (1 - p) * 1.2;
        ctx.stroke();
        // warm specular highlight crest
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.beginPath();
        ctx.arc(r.x, r.y, rr, 0, TAU);
        ctx.strokeStyle = `rgba(240, 250, 236, ${a * 0.74})`;
        ctx.lineWidth = 2.2 + (1 - p) * 1.1;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(r.x - 0.8, r.y - 1.0, rr + 3.4, 0, TAU);
        ctx.strokeStyle = `rgba(220, 246, 232, ${a * 0.26})`;
        ctx.lineWidth = 4.6;
        ctx.stroke();
        // faint glossy band riding inside the crest so the ring feels like water, not wire
        ctx.beginPath();
        ctx.arc(r.x, r.y, rr, 0, TAU);
        ctx.strokeStyle = `rgba(200, 240, 226, ${a * 0.12})`;
        ctx.lineWidth = 9 + (1 - p) * 5;
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  function render(now) {
    const q = QUALITY[cfg.quality] || QUALITY.high;
    const t = simTime;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    /* 1 — real pond bed photograph, cover-framed */
    if (bed) {
      ctx.drawImage(bed, layout.ox, layout.oy, layout.dw, layout.dh);
    } else {
      ctx.fillStyle = '#0d2a24';
      ctx.fillRect(0, 0, W, H);
    }

    /* 2 — submerged caustic ribbons (screen) */
    renderCaustics(t);
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = 0.72 * (calm ? 0.55 : 1);
    ctx.drawImage(caustCanvas, 0, 0, W, H);
    ctx.restore();

    /* 3 — water body tint: emerald centre + soft depth vignette */
    const tg = ctx.createRadialGradient(W * 0.52, H * 0.58, unit * 0.05, W * 0.52, H * 0.56, Math.max(W, H) * 0.72);
    tg.addColorStop(0, 'rgba(8, 70, 58, 0.10)');
    tg.addColorStop(0.45, 'rgba(6, 42, 36, 0.05)');
    tg.addColorStop(1, 'rgba(3, 18, 15, 0.42)');
    ctx.fillStyle = tg;
    ctx.fillRect(0, 0, W, H);

    /* 4 — targeted sunlight pools & shafts on the exact rock coordinates */
    renderSun(t);
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = 0.9;
    ctx.drawImage(sunCanvas, 0, 0, W, H);
    ctx.restore();

    /* 5 — koi shadows + sliced mesh-spine koi */
    drawFishAll(t);

    /* 6 — lily pads & maple leaves on the surface */
    drawFloaters(t);

    /* 7 — water veil: caustics lie OVER the fish and floats (screen) */
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = 0.26 * (calm ? 0.5 : 1);
    ctx.drawImage(caustCanvas, 0, 0, W, H);
    ctx.restore();

    /* 8 — ripples */
    drawRipples();

    /* 9 — final vignette + gentle top-left sun wash */
    const vg = ctx.createRadialGradient(W * 0.5, H * 0.5, unit * 0.35, W * 0.5, H * 0.5, Math.max(W, H) * 0.78);
    vg.addColorStop(0, 'rgba(2,14,12,0)');
    vg.addColorStop(1, 'rgba(2,14,12,0.46)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
    void q; void now;
  }

  /* ---------------------------------------------------------------- */
  /* Frame loop                                                        */
  /* ---------------------------------------------------------------- */
  function frame(now) {
    if (destroyed) return;
    rafId = requestAnimationFrame(frame);
    if (!lastNow) lastNow = now;
    let dtReal = (now - lastNow) / 1000;
    lastNow = now;
    if (!visible || !docVisible) return;
    if (dtReal > 0.1) dtReal = 0.1; // tab-switch / breakpoint guard
    if (dtReal < 0) dtReal = 0;

    const targetSpeed = cfg.speed * (calm ? 0.18 : 1);
    speedNow += (targetSpeed - speedNow) * Math.min(1, dtReal * 6);

    if (cfg.paused || !ready) {
      if (dirty && ready) { render(now); dirty = false; }
      return;
    }

    const dt = dtReal * speedNow;
    simTime += dt;
    updateFish(dt);
    updateFloaters(dt);
    render(now);
    frames++;
    dirty = false;
    lastFrameStamp = now;
  }

  /* ---------------------------------------------------------------- */
  /* Public API                                                        */
  /* ---------------------------------------------------------------- */
  const api = {
    get ready() { return ready; },
    setOptions(next = {}) {
      if (!next || typeof next !== 'object') return;
      const needRebuild = ('fishCount' in next && next.fishCount !== cfg.fishCount) || ('seed' in next && next.seed !== cfg.seed);
      const needQuality = 'quality' in next && next.quality !== cfg.quality;
      Object.assign(cfg, next);
      if ('reducedMotion' in next) readCalm();
      if (needRebuild && ready) buildScene();
      if (needQuality) resize();
      dirty = true;
    },
    getOptions() { return { speed: cfg.speed, interactive: cfg.interactive, fishMode: cfg.fishMode, fishCount: cfg.fishCount, sunlight: cfg.sunlight, paused: cfg.paused, quality: cfg.quality }; },
    pause() { cfg.paused = true; dirty = true; },
    play() { cfg.paused = false; lastNow = 0; },
    setPaused(v) { cfg.paused = !!v; dirty = true; if (!v) lastNow = 0; },
    splash(x, y) { handleSplash(x, y); },
    pointerMove(x, y) { pointer.x = x; pointer.y = y; pointer.t = simTime; pointer.active = true; handleHover(x, y); },
    resize,
    getState() {
      const r = canvas.getBoundingClientRect();
      return {
        ready, paused: cfg.paused, calm, speed: cfg.speed, speedNow, fishMode: cfg.fishMode,
        interactive: cfg.interactive, sunlight: cfg.sunlight, quality: cfg.quality,
        fishCount: fish.length, rippleCount: ripples.length, frames, simTime,
        width: W, height: H, dpr: DPR, canvasRect: { x: r.left, y: r.top, w: r.width, h: r.height },
        pointer: { x: pointer.x, y: pointer.y, active: pointer.active, inside: pointer.inside },
        fish: fish.map((f) => ({ x: Math.round(f.x), y: Math.round(f.y), angle: +f.angle.toFixed(2), L: Math.round(f.L), agitate: +f.agitate.toFixed(2) })),
        ripples: ripples.map((r) => ({ x: Math.round(r.x), y: Math.round(r.y), kind: r.kind, age: +r.age.toFixed(2), maxR: Math.round(r.maxR) })),
        assets: {
          bed: bed ? [bed.naturalWidth, bed.naturalHeight] : [0, 0],
          koiDecoded: koiSprites.length > 0 && koiSprites.every((s) => s.img.naturalWidth > 0),
          koiCount: koiSprites.length,
          padDecoded: !!(padSprite && padSprite.img.width > 0),
          leafDecoded: !!(leafSprite && leafSprite.img.width > 0)
        },
        visible, docVisible, lastFrameStamp
      };
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onWinResize);
      window.removeEventListener('orientationchange', onWinResize);
      if (reducedQuery) {
        if (reducedQuery.removeEventListener) reducedQuery.removeEventListener('change', onReducedChange);
        else if (reducedQuery.removeListener) reducedQuery.removeListener(onReducedChange);
      }
      if (io) io.disconnect();
      if (ro) ro.disconnect();
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
      if (!prevPos) container.style.position = '';
      try { delete container.__koiPond; } catch (e) {}
    }
  };

  container.__koiPond = api;
  resize();
  loadAll().catch((err) => { console.error(err); });
  rafId = requestAnimationFrame(frame);
  return api;
}

if (typeof window !== 'undefined') {
  window.KoiPond = window.KoiPond || {};
  window.KoiPond.createKoiPond = createKoiPond;
  window.KoiPond.ROCKS = ROCKS;
}
