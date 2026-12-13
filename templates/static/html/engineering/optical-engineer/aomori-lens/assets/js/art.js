/* ==========================================================================
   Aomori Lens — cutout artwork engine
   Canvas 2D drawings on transparent canvases. No dependencies, no images.
   • StackRenderer  — exploded optical assembly, drawn from the optical axis
   • drawSideLens   — product cutouts for the gallery (side elevation)
   • drawBody       — camera body cutouts (front elevation)
   • drawCrossSection — optical formula diagram for the inspector
   ========================================================================== */

const TAU = Math.PI * 2;
const K = 0.30; // ellipse squash: how much the top view is tilted

export const dpr = () => Math.min(window.devicePixelRatio || 1, 2);

function fit(canvas, w, h, d) {
  const W = Math.max(1, Math.round(w * d));
  const H = Math.max(1, Math.round(h * d));
  if (canvas.width !== W) canvas.width = W;
  if (canvas.height !== H) canvas.height = H;
  if (canvas.style) { canvas.style.width = w + 'px'; canvas.style.height = h + 'px'; }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(d, 0, 0, d, 0, 0);
  return ctx;
}

const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function lg(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [o, c] of stops) g.addColorStop(o, c);
  return g;
}

function ell(ctx, rx, ry, cx = 0, cy = 0) {
  ctx.beginPath();
  ctx.ellipse(cx, cy, Math.max(rx, 0.001), Math.max(ry, 0.001), 0, 0, TAU);
}

/* Metal material gradients, running across the face at the light angle. */
const MAT = {
  anodized: {
    face: [[0, '#3B444F'], [0.14, '#8F9AA7'], [0.26, '#DFE6ED'], [0.38, '#727D8A'], [0.58, '#2C333C'], [0.78, '#161B21'], [0.9, '#10141A'], [1, '#333B45']],
    wall: [[0, '#0E1319'], [0.32, '#2A323C'], [0.62, '#141A21'], [1, '#080B0F']],
    hole: [[0, '#0B0F14'], [0.55, '#141A21'], [1, '#070A0D']],
    ink: 'rgba(232,239,246,.42)'
  },
  black: {
    face: [[0, '#2A3038'], [0.16, '#6B7580'], [0.27, '#9AA5B1'], [0.4, '#4A535D'], [0.62, '#1D232A'], [0.84, '#12161B'], [1, '#22282F']],
    wall: [[0, '#080B0E'], [0.4, '#171C22'], [1, '#05070A']],
    hole: [[0, '#070A0D'], [1, '#04060A']],
    ink: 'rgba(226,234,242,.35)'
  },
  brass: {
    face: [[0, '#5C4A29'], [0.14, '#A98647'], [0.25, '#E7CB8E'], [0.36, '#B09054'], [0.58, '#584728'], [0.8, '#2A2114'], [0.92, '#1B1610'], [1, '#4C3D23']],
    wall: [[0, '#1A1409'], [0.36, '#4C3D20'], [0.7, '#241C10'], [1, '#0D0A06']],
    hole: [[0, '#14100A'], [1, '#0A0806']],
    ink: 'rgba(247,232,201,.5)'
  }
};

function matFor(L) { return MAT[L.mat] || MAT.anodized; }

/* Soft contact shadow under an object. Nothing else paints a box. */
function softShadow(ctx, cx, cy, rx, ry, theme) {
  const a = theme === 'light' ? 0.30 : 0.55;
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(rx, ry));
  g.addColorStop(0, `rgba(4,8,13,${a})`);
  g.addColorStop(0.62, `rgba(4,8,13,${a * 0.45})`);
  g.addColorStop(1, 'rgba(4,8,13,0)');
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1, ry / Math.max(rx, 0.001));
  ctx.translate(-cx, -cy);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, Math.max(rx, ry), 0, TAU);
  ctx.fill();
  ctx.restore();
}

function metalGrad(ctx, R, m, which) {
  return lg(ctx, -R * 0.82, -R * K * 1.05, R * 0.78, R * K * 1.1, m[which]);
}

/* Extruded near wall under the ring face. */
function wall(ctx, R, k, t, m) {
  ctx.beginPath();
  ctx.ellipse(0, 0, R, R * k, 0, 0, Math.PI, false);
  ctx.lineTo(-R, t);
  ctx.ellipse(0, t, R, R * k, 0, Math.PI, 0, true);
  ctx.closePath();
  ctx.fillStyle = lg(ctx, -R, 0, R, 0, m.wall);
  ctx.fill();
}

function faceRing(ctx, R, inner, m) {
  ell(ctx, R, R * K);
  if (inner > 0) {
    ctx.moveTo(inner, 0);
    ctx.ellipse(0, 0, inner, inner * K, 0, 0, TAU, true);
  }
  ctx.fillStyle = metalGrad(ctx, R, m, 'face');
  ctx.fill('evenodd');
}

function glassDisc(ctx, r, tint) {
  const ry = r * K;
  const base = ctx.createRadialGradient(-r * 0.22, -ry * 0.55, r * 0.06, 0, 0, r * 1.02);
  base.addColorStop(0, 'rgba(96,118,140,.97)');
  base.addColorStop(0.30, 'rgba(46,64,82,.99)');
  base.addColorStop(0.66, 'rgba(22,34,46,1)');
  base.addColorStop(0.9, 'rgba(30,44,58,1)');
  base.addColorStop(1, 'rgba(58,76,94,1)');
  ell(ctx, r, ry);
  ctx.fillStyle = base;
  ctx.fill();

  // optical coating, the thin-film band at the edge
  if (ctx.createConicGradient) {
    const c = ctx.createConicGradient(-0.7, 0, 0);
    const band = tint === 'amber'
      ? ['rgba(249,115,22,.55)', 'rgba(56,189,248,.45)', 'rgba(168,85,247,.35)', 'rgba(249,180,80,.5)', 'rgba(56,189,248,.45)', 'rgba(249,115,22,.55)']
      : tint === 'violet'
        ? ['rgba(168,85,247,.5)', 'rgba(56,189,248,.55)', 'rgba(249,115,22,.3)', 'rgba(120,90,220,.45)', 'rgba(56,189,248,.55)', 'rgba(168,85,247,.5)']
        : ['rgba(56,189,248,.6)', 'rgba(96,165,250,.45)', 'rgba(168,85,247,.3)', 'rgba(56,189,248,.35)', 'rgba(125,211,252,.55)', 'rgba(56,189,248,.6)'];
    band.forEach((c2, i) => c.addColorStop(i / (band.length - 1), c2));
    ctx.strokeStyle = c;
    ctx.lineWidth = r * 0.055;
    ell(ctx, r * 0.945, ry * 0.945);
    ctx.stroke();
  }

  // polished specular: top-left crescent
  ctx.save();
  ell(ctx, r * 0.94, ry * 0.94);
  ctx.clip();
  ctx.fillStyle = lg(ctx, -r, -ry, r * 0.35, ry * 0.7, [
    [0, 'rgba(255,255,255,.42)'], [0.30, 'rgba(255,255,255,.10)'], [0.55, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,0)']
  ]);
  ctx.fillRect(-r, -ry, r * 2, ry * 2);
  // cyan streak, lower right
  ctx.fillStyle = lg(ctx, r * 0.1, ry * 0.2, r, ry, [
    [0, 'rgba(56,189,248,0)'], [0.7, 'rgba(56,189,248,.16)'], [1, 'rgba(56,189,248,.34)']
  ]);
  ctx.fillRect(-r, -ry, r * 2, ry * 2);
  // small orange lamp reflection
  const lamp = ctx.createRadialGradient(-r * 0.42, ry * 0.18, 0, -r * 0.42, ry * 0.18, r * 0.3);
  lamp.addColorStop(0, 'rgba(249,140,60,.30)');
  lamp.addColorStop(1, 'rgba(249,140,60,0)');
  ctx.fillStyle = lamp;
  ctx.fillRect(-r, -ry, r * 2, ry * 2);
  ctx.restore();

  // pupil of the element: second reflection
  ctx.strokeStyle = 'rgba(180,205,225,.10)';
  ctx.lineWidth = r * 0.012;
  ell(ctx, r * 0.6, ry * 0.6);
  ctx.stroke();

  // chrome seat
  ctx.strokeStyle = 'rgba(226,238,248,.42)';
  ctx.lineWidth = r * 0.018;
  ell(ctx, r * 0.985, ry * 0.985);
  ctx.stroke();
}

function knurl(ctx, R, k, count, color) {
  ctx.save();
  ctx.lineWidth = R * 0.012;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * TAU;
    const s = Math.sin(a);
    const light = 0.15 + 0.85 * clamp((-Math.cos(a) * 0.7 - s * 0.9 + 0.6) / 1.6);
    ctx.strokeStyle = color.replace('ALPHA', (light * 0.42).toFixed(3));
    const x1 = Math.cos(a) * R * 0.985, y1 = Math.sin(a) * R * k * 0.985;
    const x2 = Math.cos(a) * R * 0.935, y2 = Math.sin(a) * R * k * 0.935;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  ctx.restore();
}

function engrave(ctx, text, R, y, size, color) {
  ctx.save();
  ctx.translate(0, y);
  ctx.scale(1, K * 1.18);
  ctx.font = `500 ${size * R}px "Commit Mono", ui-monospace, monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(0,0,0,.55)';
  ctx.fillText(text, 0, size * R * 0.06);
  ctx.fillStyle = color;
  ctx.fillText(text, 0, 0);
  ctx.restore();
}

function apertureRadius(f) {
  return clamp(0.95 * Math.pow(1.4 / f, 0.74), 0.10, 0.94);
}

function blades(ctx, inner, f, R) {
  const a = apertureRadius(f) * inner;
  ell(ctx, inner, inner * K);
  ctx.fillStyle = '#04070A';
  ctx.fill();

  const n = 11;
  const off = -Math.PI / 2;
  const v = [];
  for (let i = 0; i < n; i++) {
    const th = off + (i / n) * TAU;
    v.push([Math.cos(th) * a, Math.sin(th) * a * K]);
  }
  for (let i = 0; i < n; i++) {
    const th1 = off + (i / n) * TAU;
    const th2 = off + ((i + 1) / n) * TAU;
    ctx.beginPath();
    ctx.moveTo(v[i][0], v[i][1]);
    ctx.lineTo(v[(i + 1) % n][0], v[(i + 1) % n][1]);
    ctx.lineTo(Math.cos(th2) * inner, Math.sin(th2) * inner * K);
    ctx.ellipse(0, 0, inner, inner * K, 0, th2, th1 + 0.115, true);
    ctx.closePath();
    ctx.fillStyle = lg(ctx, Math.cos(th1) * inner, Math.sin(th1) * inner * K, Math.cos(th2) * inner, Math.sin(th2) * inner * K, [
      [0, '#3A3020'], [0.35, '#7A6438'], [0.55, '#A98B4E'], [0.78, '#4E3F22'], [1, '#241C10']
    ]);
    ctx.fill();
    // blade edge catching light
    ctx.beginPath();
    ctx.moveTo(v[i][0], v[i][1]);
    ctx.lineTo(v[(i + 1) % n][0], v[(i + 1) % n][1]);
    ctx.strokeStyle = 'rgba(255,236,196,.30)';
    ctx.lineWidth = R * 0.004;
    ctx.stroke();
    // shadow where the next blade overlaps
    ctx.beginPath();
    ctx.moveTo(v[(i + 1) % n][0], v[(i + 1) % n][1]);
    ctx.lineTo(Math.cos(th2) * inner, Math.sin(th2) * inner * K);
    ctx.strokeStyle = 'rgba(0,0,0,.4)';
    ctx.lineWidth = R * 0.007;
    ctx.stroke();
  }
}

function lugs(ctx, R, k, m) {
  for (let i = 0; i < 3; i++) {
    const a0 = 0.5 + (i / 3) * TAU;
    const a1 = a0 + 0.52;
    ctx.beginPath();
    ctx.ellipse(0, 0, R * 1.115, R * 1.115 * k, 0, a0, a1, false);
    ctx.ellipse(0, 0, R * 1.0, R * 1.0 * k, 0, a1, a0, true);
    ctx.closePath();
    ctx.fillStyle = metalGrad(ctx, R, m, 'face');
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.45)';
    ctx.lineWidth = R * 0.008;
    ctx.stroke();
  }
}

function screws(ctx, R, k, n, rad) {
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i / n) * TAU;
    const x = Math.cos(a) * R * rad, y = Math.sin(a) * R * k * rad;
    ctx.beginPath();
    ctx.arc(x, y, R * 0.018, 0, TAU);
    ctx.fillStyle = 'rgba(6,9,13,.9)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(236,244,252,.35)';
    ctx.lineWidth = R * 0.004;
    ctx.stroke();
  }
}

export const STACK_LAYERS = [
  {
    key: 'filter', no: '01', name: 'Filter ring', short: 'Filter ring',
    spec: 'Duralumin, 0.9 mm knurl, 62 mm thread',
    blurb: 'The part that gets replaced. Anodised 22 µm thick so a brass hood still turns freely after a wet week on the coast.',
    R: 1.00, inner: 0.845, t: 0.085, mat: 'anodized', knurlCount: 210,
    engrave: 'AOMORI  APO 1:1.4  f=55  No.1194', accent: true
  },
  {
    key: 'front', no: '02', name: 'Front element', short: 'Front element',
    spec: 'Negative meniscus, 4-layer coating',
    blurb: 'Ground on a 1958 Draht generator, then polished by hand for eleven minutes. The coating is applied one side at a time.',
    R: 0.925, inner: 0, t: 0.09, mat: 'anodized', glass: { r: 0.93, tint: 'cyan' }
  },
  {
    key: 'second', no: '03', name: 'Second element', short: 'Second element',
    spec: 'Positive meniscus, lanthanum crown',
    blurb: 'Sits 0.4 mm behind the front element. The gap is set with a shim cut from the same sheet as the barrel liner.',
    R: 0.86, inner: 0, t: 0.115, mat: 'anodized', glass: { r: 0.9, tint: 'violet' }
  },
  {
    key: 'iris', no: '04', name: 'Iris diaphragm', short: 'Iris',
    spec: '11 blades, brass, 0.02 mm clearance',
    blurb: 'Eleven blades, hand-lapped flat. At f/16 the opening is a clean eleven-sided polygon, which is what makes the sunstars in the sample roll.',
    R: 0.80, inner: 0.70, t: 0.06, mat: 'brass', iris: true
  },
  {
    key: 'doublet', no: '05', name: 'Cemented doublet', short: 'Doublet',
    spec: 'Apochromatic pair, UV-cured',
    blurb: 'Two glasses with different dispersion, joined with a 12 µm cement line. This is the pair that keeps red and blue in the same plane.',
    R: 0.755, inner: 0, t: 0.14, mat: 'anodized', glass: { r: 0.92, tint: 'amber', doublet: true }
  },
  {
    key: 'rear', no: '06', name: 'Rear group', short: 'Rear group',
    spec: 'Three elements in one cell',
    blurb: 'Aligned on the same jig as the doublet, so the pair stays matched when the lens is opened for service.',
    R: 0.71, inner: 0.60, t: 0.10, mat: 'black', glass: { r: 0.57, tint: 'cyan' }, rear: true
  },
  {
    key: 'mount', no: '07', name: 'Bayonet mount', short: 'Mount',
    spec: 'Brass, M-bayonet, three lugs',
    blurb: 'Machined from brass bar, not cast. It wears into the body flange over about ten years, which is the point.',
    R: 0.84, inner: 0.58, t: 0.055, mat: 'brass', lugs: true
  }
];

function drawLayerBody(ctx, L, theme, aperture) {
  const m = matFor(L);
  const R = L.R, k = K, t = L.t, inner = (L.inner || 0) * R;

  if (L.lugs) lugs(ctx, R, k, m);

  wall(ctx, R, k, t, m);

  if (inner > 0) {
    faceRing(ctx, R, inner, m);
    // near inner wall of the bore
    ctx.beginPath();
    ctx.ellipse(0, 0, inner, inner * k, 0, 0, Math.PI, false);
    ctx.lineTo(-inner, -t * 0.55);
    ctx.ellipse(0, -t * 0.55, inner, inner * k, 0, Math.PI, 0, true);
    ctx.closePath();
    ctx.fillStyle = 'rgba(3,6,9,.92)';
    ctx.fill();

    if (L.glass) {
      glassDisc(ctx, R * L.glass.r, L.glass.tint);
    } else {
      ell(ctx, inner, inner * k);
      ctx.fillStyle = lg(ctx, -inner, -inner * k, inner, inner * k, m.hole);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.18)';
      ctx.lineWidth = R * 0.005;
      ell(ctx, inner, inner * k);
      ctx.stroke();
    }

    if (L.key === 'mount') {
      // inner bayonet seat and the three tabs that lock the body flange
      ctx.strokeStyle = 'rgba(255,233,196,.22)';
      ctx.lineWidth = R * 0.008;
      ell(ctx, inner * 0.86, inner * 0.86 * k);
      ctx.stroke();
      for (let i = 0; i < 3; i++) {
        const a0 = 0.2 + (i / 3) * TAU;
        ctx.beginPath();
        ctx.ellipse(0, 0, inner * 0.9, inner * 0.9 * k, 0, a0, a0 + 0.42, false);
        ctx.ellipse(0, 0, inner * 0.82, inner * 0.82 * k, 0, a0 + 0.42, a0, true);
        ctx.closePath();
        ctx.fillStyle = 'rgba(20,15,8,.75)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,226,178,.35)';
        ctx.lineWidth = R * 0.003;
        ctx.stroke();
      }
    }
  } else {
    ell(ctx, R, R * k);
    ctx.fillStyle = metalGrad(ctx, R, m, 'face');
    ctx.fill();
    if (L.glass) {
      // chamfered cell seat, then the element
      ctx.strokeStyle = 'rgba(0,0,0,.6)';
      ctx.lineWidth = R * 0.022;
      ell(ctx, R * L.glass.r * 1.035, R * L.glass.r * 1.035 * k);
      ctx.stroke();
      glassDisc(ctx, R * L.glass.r, L.glass.tint);
    }
    if (L.glass && L.glass.doublet) {
      // cement line and the second element behind
      ctx.strokeStyle = 'rgba(255,214,160,.20)';
      ctx.lineWidth = R * 0.006;
      ell(ctx, R * 0.62, R * 0.62 * k);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(56,189,248,.16)';
      ctx.lineWidth = R * 0.005;
      ell(ctx, R * 0.4, R * 0.4 * k);
      ctx.stroke();
    }
    if (L.rear) {
      // two element seams read as a cemented group, seen through the glass
      ctx.strokeStyle = 'rgba(210,232,248,.16)';
      ctx.lineWidth = R * 0.006;
      ell(ctx, R * 0.40, R * 0.40 * k);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(249,180,120,.13)';
      ctx.lineWidth = R * 0.005;
      ell(ctx, R * 0.24, R * 0.24 * k);
      ctx.stroke();
    }
  }

  if (L.iris) blades(ctx, inner, aperture, R);

  if (L.knurlCount) knurl(ctx, R, k, L.knurlCount, 'rgba(222,232,242,ALPHA)');

  // rim light around the top edge and a cyan edge at the bottom right
  ctx.save();
  ell(ctx, R * 0.998, R * 0.998 * k);
  ctx.strokeStyle = lg(ctx, -R, -R * k, R, R * k, [
    [0, 'rgba(255,255,255,.55)'], [0.36, 'rgba(255,255,255,.06)'], [0.72, 'rgba(56,189,248,.30)'], [1, 'rgba(56,189,248,.05)']
  ]);
  ctx.lineWidth = R * 0.007;
  ctx.stroke();
  ctx.restore();

  if (L.engrave) engrave(ctx, L.engrave, R, R * k * 0.52, 0.052, m.ink);

  if (L.accent) {
    // orange index mark on the filter ring
    ctx.beginPath();
    ctx.moveTo(-R * 0.30, -R * k * 0.10);
    ctx.lineTo(R * 0.30, -R * k * 0.10);
    ctx.strokeStyle = '#F97316';
    ctx.lineWidth = R * 0.012;
    ctx.stroke();
  }

  if (L.mat === 'brass') screws(ctx, R, k, 3, 0.9);
}

function renderLayer(L, R, theme, aperture) {
  const d = dpr();
  const extra = (L.lugs ? 0.14 : 0) + 0.035;
  const rr = L.R + extra;
  const padX = R * 0.11;
  const padTop = R * 0.12;
  const wCss = 2 * rr * R + padX * 2;
  const hCss = 2 * rr * R * K + L.t * R + padTop + R * (0.20 + L.t * 0.9);
  const cv = document.createElement('canvas');
  const ctx = fit(cv, wCss, hCss, d);
  const cx = wCss / 2;
  const cy = padTop + rr * R * K;

  softShadow(ctx, cx, cy + L.t * R * 0.85, rr * R * 1.0, rr * R * K * 0.92, theme);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(R, R);
  drawLayerBody(ctx, L, theme, aperture);
  ctx.restore();

  return { cv, cx, cy, w: wCss, h: hCss, maxR: rr, key: L.key };
}

export class StackRenderer {
  constructor(canvas, opts = {}) {
    this.cv = canvas;
    this.ctx = canvas.getContext('2d');
    this.theme = opts.theme || 'dark';
    this.gap = opts.gap ?? 0.44;
    this.fit = opts.fit || 'explode';
    this.base = opts.base ?? 0.042;
    this.cy = opts.cy ?? 0.5;
    this.progress = 0;
    this.active = null;
    this.aperture = 2.8;
    this.time = 0;
    this.idle = opts.idle !== false;
    this.layers = [];
    this.geometry = [];
    this.R = 0;
    this.w = 0;
    this.h = 0;
    this.d = 1;
  }

  resize(w, h) {
    if (w < 2 || h < 2) return;
    this.w = w;
    this.h = h;
    this.d = dpr();
    fit(this.cv, w, h, this.d);
    const n = STACK_LAYERS.length;
    this.R = this.fit === 'hero'
      ? Math.min(w * 0.42, h / 1.32)
      : Math.min((w * 0.5) / 2.4, h / ((n - 1) * this.gap + 1.35));
    this.build();
    this.draw();
  }

  build() {
    this.layers = STACK_LAYERS.map((L) => renderLayer(L, this.R, this.theme, this.aperture));
  }

  redrawIris() {
    const i = STACK_LAYERS.findIndex((L) => L.iris);
    if (i >= 0) this.layers[i] = renderLayer(STACK_LAYERS[i], this.R, this.theme, this.aperture);
  }

  setAperture(f) {
    this.aperture = f;
    this.redrawIris();
    this.draw();
  }

  setProgress(p) {
    this.progress = clamp(p);
    this.draw();
  }

  setActive(i) {
    this.active = i;
    this.draw();
  }

  draw() {
    if (!this.layers.length) return;
    const ctx = this.ctx;
    const w = this.w, h = this.h;
    ctx.setTransform(this.d, 0, 0, this.d, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cyBase = h * this.cy;
    const n = this.layers.length;
    const mid = (n - 1) / 2;
    const p = this.progress;
    const e = ease(clamp((p - 0.03) / 0.8));
    const R = this.R;
    const order = [];
    for (let i = n - 1; i >= 0; i--) order.push(i);

    this.geometry = new Array(n);

    for (const i of order) {
      const L = this.layers[i];
      const spec = STACK_LAYERS[i];
      const dir = i - mid;
      const bob = this.idle ? Math.sin(this.time * 0.0011 + i * 0.85) * R * 0.006 * (1 - e) : 0;
      const y = cyBase + dir * (R * this.base + e * R * this.gap) + bob;
      const rot = (dir * 0.016 + (this.idle ? Math.sin(this.time * 0.0007 + i * 1.3) * 0.003 : 0)) * (0.3 + e);
      const sc = (1 - Math.abs(dir) * 0.012 * e) * (this.active === i ? 1.05 : 1);

      ctx.save();
      ctx.translate(cx, y);
      ctx.rotate(rot);
      ctx.scale(sc, sc);
      ctx.globalAlpha = this.active != null && this.active !== i ? 0.22 : 1;
      ctx.drawImage(L.cv, -L.cx, -L.cy, L.w, L.h);
      ctx.restore();

      this.geometry[i] = {
        i,
        key: spec.key,
        x: cx,
        y,
        rx: L.maxR * R * sc,
        ry: (L.maxR * K + spec.t / 2) * R * sc
      };

      if (this.active === i) {
        ctx.save();
        ctx.translate(cx, y);
        ctx.rotate(rot);
        ctx.setLineDash([4, 5]);
        ctx.strokeStyle = 'rgba(56,189,248,.85)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, (L.maxR * R + 10) * sc, (L.maxR * K * R + 10) * sc, 0, 0, TAU);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  hitTest(px, py) {
    let best = null;
    let bestD = Infinity;
    for (const g of this.geometry) {
      if (!g) continue;
      const dx = (px - g.x) / (g.rx * 0.94);
      const dy = (py - g.y) / Math.max(g.ry * 1.05, 1);
      const d = dx * dx + dy * dy;
      if (d <= 1 && d < bestD) { bestD = d; best = g.i; }
    }
    return best;
  }
}

/* ==========================================================================
   Side elevation lens cutout
   ========================================================================== */

const PRESET = {
  wide: [[0, 0.80], [0.03, 1.0], [0.10, 1.0], [0.19, 0.95], [0.30, 0.95], [0.40, 0.99], [0.52, 0.99], [0.57, 0.86], [0.72, 0.85], [0.86, 0.84], [0.91, 0.78], [0.92, 0.78], [1, 0.78]],
  normal: [[0, 0.66], [0.04, 0.86], [0.12, 0.85], [0.22, 0.83], [0.34, 0.92], [0.50, 0.92], [0.555, 0.79], [0.72, 0.79], [0.86, 0.78], [0.90, 0.74], [0.91, 0.74], [1, 0.74]],
  short: [[0, 0.74], [0.05, 0.88], [0.14, 0.88], [0.26, 0.86], [0.36, 0.95], [0.47, 0.95], [0.53, 0.83], [0.70, 0.83], [0.86, 0.80], [0.90, 0.75], [0.91, 0.75], [1, 0.75]],
  tele: [[0, 0.54], [0.03, 0.70], [0.09, 0.70], [0.22, 0.68], [0.30, 0.80], [0.44, 0.80], [0.48, 0.68], [0.70, 0.68], [0.84, 0.72], [0.89, 0.72], [0.90, 0.72], [1, 0.72]],
  long: [[0, 0.58], [0.03, 0.72], [0.12, 0.72], [0.26, 0.70], [0.33, 0.79], [0.42, 0.79], [0.46, 0.70], [0.62, 0.70], [0.78, 0.74], [0.85, 0.86], [0.88, 0.86], [0.91, 0.74], [1, 0.74]]
};

function profileFn(keys) {
  return (t) => {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      if (t <= keys[i][0]) {
        const [x0, y0] = keys[i - 1];
        const [x1, y1] = keys[i];
        const u = (t - x0) / (x1 - x0 || 1);
        const s = u * u * (3 - 2 * u);
        return y0 + (y1 - y0) * s;
      }
    }
    return keys[keys.length - 1][1];
  };
}

/**
 * spec: { preset, len (0..1), bands:[{from,to,mat}], glassTint, orange, hood, tab, label }
 */
export function drawSideLens(canvas, spec, wCss, hCss) {
  const d = dpr();
  const ctx = fit(canvas, wCss, hCss, d);
  ctx.clearRect(0, 0, wCss, hCss);

  const base = profileFn(PRESET[spec.preset] || PRESET.normal);
  const girth = spec.girth ?? 1;
  const cy = hCss * 0.5;
  const half = hCss * 0.375 * girth;
  const L = wCss * (spec.len || 0.9);
  const x0 = (wCss - L) / 2;
  const N = 150;

  // the mount is always a straight cylinder, stepped down from the barrel
  const mountStart = spec.mountStart ?? 0.885;
  const mountR = spec.mountR ?? base(mountStart) * 0.9;
  const r = (t) => (t >= mountStart ? mountR : base(t));

  const yTop = (t) => cy - r(t) * half;
  const yBot = (t) => cy + r(t) * half;

  // contact shadow
  const sh = ctx.createRadialGradient(wCss / 2, cy + half * 0.98, 2, wCss / 2, cy + half * 0.98, L * 0.5);
  sh.addColorStop(0, 'rgba(3,7,11,.42)');
  sh.addColorStop(1, 'rgba(3,7,11,0)');
  ctx.save();
  ctx.translate(0, cy + half * 0.98);
  ctx.scale(1, 0.16);
  ctx.translate(0, -(cy + half * 0.98));
  ctx.fillStyle = sh;
  ctx.beginPath();
  ctx.arc(wCss / 2, cy + half * 0.98, L * 0.5, 0, TAU);
  ctx.fill();
  ctx.restore();

  const shape = () => {
    ctx.beginPath();
    ctx.moveTo(x0, yTop(0));
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      ctx.lineTo(x0 + t * L, yTop(t));
    }
    for (let i = N; i >= 0; i--) {
      const t = i / N;
      ctx.lineTo(x0 + t * L, yBot(t));
    }
    ctx.closePath();
  };

  // bayonet lugs, behind the mount face
  const lx = x0 + L * (mountStart + 0.075);
  for (let i = 0; i < 3; i++) {
    const yy = cy + (i - 1) * half * 0.46;
    ctx.fillStyle = lg(ctx, 0, yy - 4, 0, yy + 4, [[0, '#D9BC7E'], [0.45, '#7C6236'], [1, '#2A2114']]);
    ctx.fillRect(lx, yy - 2.5 * girth, L * 0.045, 5 * girth);
  }

  // lens hood, a straight cylinder in front of the barrel
  if (spec.hood) {
    const hx = x0 - L * 0.10;
    const hw = L * 0.14;
    const hy = half * 1.045;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(hx, cy - hy, hw, hy * 2, 3) : ctx.rect(hx, cy - hy, hw, hy * 2);
    ctx.fillStyle = lg(ctx, 0, cy - hy, 0, cy + hy, [
      [0, '#59636F'], [0.10, '#C7D2DE'], [0.22, '#66717E'], [0.38, '#2A323B'], [0.62, '#12171D'], [0.86, '#1C232B'], [1, '#6A7582']
    ]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(4,7,10,.8)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    // inner throat
    ctx.beginPath();
    ctx.ellipse(hx + 1.5, cy, Math.max(2, hw * 0.07), hy * 0.86, 0, 0, TAU);
    ctx.fillStyle = 'rgba(5,8,12,.95)';
    ctx.fill();
  }

  // body
  shape();
  ctx.fillStyle = '#1B2129';
  ctx.fill();

  ctx.save();
  shape();
  ctx.clip();

  const finishStops = spec.finish === 'chrome'
    ? [[0, '#E3EAF1'], [0.14, '#A9B5C1'], [0.34, '#5E6A77'], [0.5, '#39424D'], [0.66, '#59646F'], [0.84, '#8B98A5'], [0.885, '#8A6C3C'], [1, '#4A3A20']]
    : spec.finish === 'black'
      ? [[0, '#2B323A'], [0.16, '#1D232A'], [0.34, '#171C22'], [0.5, '#10151A'], [0.64, '#171C22'], [0.84, '#20262D'], [0.885, '#8A6C3C'], [1, '#4A3A20']]
      : [[0, '#333B45'], [0.16, '#262D36'], [0.34, '#232A33'], [0.5, '#1A2027'], [0.64, '#232A33'], [0.84, '#2A323B'], [0.885, '#8A6C3C'], [1, '#4A3A20']];
  ctx.fillStyle = lg(ctx, x0, 0, x0 + L, 0, finishStops);
  ctx.fillRect(x0, 0, L, hCss);

  // brushed aluminium striations
  for (let i = 0; i < 80; i++) {
    const yy = cy - half + Math.random() * half * 2;
    ctx.strokeStyle = `rgba(255,255,255,${Math.random() * 0.03})`;
    ctx.lineWidth = Math.random() * 1.4 + 0.4;
    ctx.beginPath();
    ctx.moveTo(x0 + Math.random() * L * 0.25, yy);
    ctx.lineTo(x0 + L * (0.4 + Math.random() * 0.45), yy);
    ctx.stroke();
  }

  for (const b of spec.bands || []) {
    const bx = x0 + L * b.from;
    const bw = L * (b.to - b.from);
    ctx.fillStyle = b.mat === 'brass'
      ? lg(ctx, 0, cy - half, 0, cy + half, [[0, '#4A3A20'], [0.22, '#C9A961'], [0.4, '#8A6C3C'], [0.7, '#3A2D18'], [1, '#1A140C']])
      : b.mat === 'black'
        ? lg(ctx, 0, cy - half, 0, cy + half, [[0, '#1A1F25'], [0.2, '#4A545E'], [0.38, '#2A3138'], [0.7, '#15191E'], [1, '#0A0D10']])
        : lg(ctx, 0, cy - half, 0, cy + half, [[0, '#2A323B'], [0.22, '#9AA6B3'], [0.36, '#5C6672'], [0.62, '#242B33'], [1, '#12161B']]);
    ctx.fillRect(bx, 0, bw, hCss);

    if (b.knurl) {
      const step = Math.max(2.4, half * 0.03);
      for (let x = bx + 2; x < bx + bw - 1; x += step) {
        ctx.strokeStyle = `rgba(0,0,0,${0.18 + Math.random() * 0.24})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, cy - half * 0.94);
        ctx.lineTo(x, cy + half * 0.94);
        ctx.stroke();
        ctx.strokeStyle = `rgba(255,255,255,${0.05 + Math.random() * 0.09})`;
        ctx.beginPath();
        ctx.moveTo(x + 1, cy - half * 0.9);
        ctx.lineTo(x + 1, cy + half * 0.9);
        ctx.stroke();
      }
    }

    if (b.ribs) {
      ctx.strokeStyle = 'rgba(255,255,255,.09)';
      ctx.lineWidth = 1;
      for (let x = bx + bw * 0.2; x < bx + bw; x += bw * 0.2) {
        ctx.beginPath();
        ctx.moveTo(x, cy - half);
        ctx.lineTo(x, cy + half);
        ctx.stroke();
      }
    }
  }

  // engraved barrel text
  if (spec.label) {
    const size = Math.max(6, half * 0.115);
    ctx.font = `500 ${size}px "Commit Mono", ui-monospace, monospace`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(0,0,0,.65)';
    ctx.fillText(spec.label, x0 + L * 0.1, cy + 1);
    ctx.fillStyle = 'rgba(232,240,248,.60)';
    ctx.fillText(spec.label, x0 + L * 0.1, cy);
  }

  // distance scale on the barrel
  if (spec.scale !== false) {
    const sx = x0 + L * 0.62;
    const sw = L * 0.12;
    ctx.strokeStyle = 'rgba(232,240,248,.34)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(sx, cy - half * 0.34);
    ctx.lineTo(sx + sw, cy - half * 0.34);
    ctx.stroke();
    for (let i = 0; i <= 6; i++) {
      const x = sx + (sw * i) / 6;
      ctx.beginPath();
      ctx.moveTo(x, cy - half * 0.34);
      ctx.lineTo(x, cy - half * (i % 2 ? 0.26 : 0.22));
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(249,115,22,.9)';
    ctx.fillRect(sx + sw * 0.52, cy - half * 0.42, 2, half * 0.16);
  }

  // cylinder shading
  ctx.fillStyle = lg(ctx, 0, cy - half, 0, cy + half, [
    [0, 'rgba(0,0,0,.62)'], [0.05, 'rgba(255,255,255,.16)'], [0.13, 'rgba(255,255,255,.30)'],
    [0.24, 'rgba(255,255,255,.06)'], [0.38, 'rgba(0,0,0,0)'], [0.58, 'rgba(0,0,0,.20)'],
    [0.80, 'rgba(0,0,0,.38)'], [0.93, 'rgba(0,0,0,.26)'], [1, 'rgba(255,255,255,.16)']
  ]);
  ctx.fillRect(x0, 0, L, hCss);

  // long specular sweep
  ctx.fillStyle = lg(ctx, 0, cy - half * 0.62, 0, cy - half * 0.2, [
    [0, 'rgba(255,255,255,0)'], [0.5, 'rgba(255,255,255,.13)'], [1, 'rgba(255,255,255,0)']
  ]);
  ctx.fillRect(x0, 0, L, hCss);

  // chrome lip at the front
  ctx.fillStyle = lg(ctx, 0, cy - half, 0, cy + half, [[0, '#3A444F'], [0.22, '#E8F0F8'], [0.44, '#8A96A3'], [0.78, '#232A32'], [1, '#7A8693']]);
  ctx.fillRect(x0, 0, Math.max(2, L * 0.016), hCss);

  // shadow line at the mount shoulder
  ctx.fillStyle = 'rgba(0,0,0,.6)';
  ctx.fillRect(x0 + L * (mountStart - 0.004), 0, Math.max(1.5, L * 0.006), hCss);
  ctx.restore();

  // convex front element, bulging past the barrel face
  const fr = r(0) * half;
  const fx = x0 + Math.max(1.5, L * 0.004);
  const frx = Math.max(2.4, Math.min(L * 0.018, half * 0.07));
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(fx, cy, frx, fr, 0, 0, TAU);
  ctx.clip();
  const gg = ctx.createLinearGradient(fx - frx, cy - fr, fx + frx, cy + fr);
  gg.addColorStop(0, 'rgba(176,204,226,.9)');
  gg.addColorStop(0.22, 'rgba(46,66,84,1)');
  gg.addColorStop(0.62, 'rgba(12,20,28,1)');
  gg.addColorStop(0.88, 'rgba(24,38,52,1)');
  gg.addColorStop(1, 'rgba(56,189,248,.22)');
  ctx.fillStyle = gg;
  ctx.fillRect(fx - frx, cy - fr, frx * 2, fr * 2);
  ctx.fillStyle = 'rgba(255,255,255,.55)';
  ctx.fillRect(fx - frx * 0.55, cy - fr * 0.62, Math.max(1, frx * 0.16), fr * 0.7);
  ctx.fillStyle = 'rgba(56,189,248,.22)';
  ctx.fillRect(fx + frx * 0.3, cy - fr * 0.8, Math.max(0.8, frx * 0.14), fr * 1.6);
  ctx.restore();
  ctx.strokeStyle = 'rgba(220,238,252,.45)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(fx, cy, frx, fr, 0, 0, TAU);
  ctx.stroke();

  // focus tab
  if (spec.tab) {
    const tx = x0 + L * (spec.bands?.[0] ? (spec.bands[0].from + spec.bands[0].to) / 2 : 0.45);
    const tw = Math.max(6, L * 0.05);
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(tx - tw / 2, cy + half * 0.9, tw, half * 0.18, 2) : ctx.rect(tx - tw / 2, cy + half * 0.9, tw, half * 0.18);
    ctx.fillStyle = lg(ctx, 0, cy + half * 0.9, 0, cy + half * 1.1, [[0, '#6D7885'], [0.4, '#2A3139'], [1, '#0E1319']]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(220,235,250,.25)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // outline
  shape();
  ctx.strokeStyle = 'rgba(4,7,10,.75)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // tripod collar
  if (spec.collar) {
    const cxx = x0 + L * 0.46;
    const cw = Math.max(8, L * 0.09);
    const ch = half * 1.16;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(cxx - cw / 2, cy - ch, cw, ch * 2, cw * 0.35) : ctx.rect(cxx - cw / 2, cy - ch, cw, ch * 2);
    ctx.fillStyle = lg(ctx, 0, cy - ch, 0, cy + ch, [[0, '#59636F'], [0.22, '#2A323B'], [0.6, '#171C22'], [1, '#3A444F']]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(220,235,250,.22)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cxx, cy + ch);
    ctx.lineTo(cxx, cy + ch + half * 0.22);
    ctx.strokeStyle = 'rgba(200,215,230,.3)';
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(cxx - cw * 0.55, cy + ch + half * 0.18, cw * 1.1, half * 0.1, 2) : ctx.rect(cxx - cw * 0.55, cy + ch + half * 0.18, cw * 1.1, half * 0.1);
    ctx.fillStyle = '#232A32';
    ctx.fill();
  }

  // orange index dot
  if (spec.orange) {
    ctx.beginPath();
    ctx.arc(x0 + L * 0.8, cy - half * 0.74, Math.max(1.8, half * 0.028), 0, TAU);
    ctx.fillStyle = '#F97316';
    ctx.fill();
  }

  return { x0, L, cy, half, r };
}

/* ==========================================================================
   Camera body cutout (front elevation)
   ========================================================================== */

export function drawBody(canvas, spec, wCss, hCss) {
  const d = dpr();
  const ctx = fit(canvas, wCss, hCss, d);
  ctx.clearRect(0, 0, wCss, hCss);

  const bw = wCss * 0.84;
  const bh = hCss * 0.48;
  const bx = (wCss - bw) / 2;
  const by = (hCss - bh) / 2 + hCss * 0.04;
  const rad = bh * 0.10;

  const sh = ctx.createRadialGradient(wCss / 2, by + bh * 1.06, 2, wCss / 2, by + bh * 1.06, bw * 0.56);
  sh.addColorStop(0, 'rgba(3,7,11,.42)');
  sh.addColorStop(1, 'rgba(3,7,11,0)');
  ctx.save();
  ctx.translate(0, by + bh * 1.06);
  ctx.scale(1, 0.15);
  ctx.translate(0, -(by + bh * 1.06));
  ctx.fillStyle = sh;
  ctx.beginPath();
  ctx.arc(wCss / 2, by + bh * 1.06, bw * 0.56, 0, TAU);
  ctx.fill();
  ctx.restore();

  const bodyPath = () => {
    const x = bx, y = by, w2 = bw, h2 = bh, r2 = rad;
    ctx.beginPath();
    ctx.moveTo(x + r2, y);
    ctx.lineTo(x + w2 - r2, y);
    ctx.quadraticCurveTo(x + w2, y, x + w2, y + r2);
    ctx.lineTo(x + w2, y + h2 - r2);
    ctx.quadraticCurveTo(x + w2, y + h2, x + w2 - r2, y + h2);
    ctx.lineTo(x + r2, y + h2);
    ctx.quadraticCurveTo(x, y + h2, x, y + h2 - r2);
    ctx.lineTo(x, y + r2);
    ctx.quadraticCurveTo(x, y, x + r2, y);
    ctx.closePath();
  };

  for (const sx of [bx - bw * 0.014, bx + bw - bw * 0.002]) {
    ctx.fillStyle = lg(ctx, 0, by + bh * 0.30, 0, by + bh * 0.48, [[0, '#D6DEE7'], [0.4, '#77828F'], [1, '#20262D']]);
    ctx.fillRect(sx, by + bh * 0.30, bw * 0.018, bh * 0.16);
  }

  ctx.fillStyle = lg(ctx, 0, by - bh * 0.10, 0, by, [[0, '#C4CDD7'], [0.35, '#8A94A1'], [0.6, '#4A545F'], [1, '#20262D']]);
  ctx.fillRect(bx + bw * 0.33, by - bh * 0.10, bw * 0.18, bh * 0.11);
  ctx.fillStyle = 'rgba(8,12,16,.8)';
  ctx.fillRect(bx + bw * 0.365, by - bh * 0.075, bw * 0.11, bh * 0.035);

  bodyPath();
  ctx.fillStyle = lg(ctx, bx, by, bx + bw, by + bh, [
    [0, '#2E3742'], [0.16, '#242B34'], [0.5, '#1A2027'], [0.82, '#12171C'], [1, '#0C1014']
  ]);
  ctx.fill();

  ctx.save();
  bodyPath();
  ctx.clip();

  // top plate: dark chrome, not a silver bar
  ctx.fillStyle = lg(ctx, 0, by, 0, by + bh * 0.19, [[0, '#C9D2DC'], [0.16, '#9AA5B1'], [0.42, '#4E5864'], [0.72, '#252C34'], [1, '#171D24']]);
  ctx.fillRect(bx, by, bw, bh * 0.19);
  ctx.fillStyle = 'rgba(0,0,0,.30)';
  ctx.fillRect(bx, by + bh * 0.19, bw, bh * 0.012);
  ctx.fillStyle = 'rgba(255,255,255,.10)';
  ctx.fillRect(bx, by + bh * 0.016, bw, 1);

  // grip lines, left third
  for (let i = 0; i < 140; i++) {
    const x = bx + bw * 0.03 + i * (bw * 0.0105);
    if (x > bx + bw * 0.19) break;
    ctx.strokeStyle = i % 2 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, by + bh * 0.22);
    ctx.lineTo(x + bh * 0.02, by + bh);
    ctx.stroke();
  }

  // rangefinder window
  ctx.fillStyle = lg(ctx, 0, by + bh * 0.27, 0, by + bh * 0.44, [[0, 'rgba(150,190,215,.85)'], [0.45, 'rgba(40,62,82,.95)'], [1, '#0A1118']]);
  ctx.fillRect(bx + bw * 0.735, by + bh * 0.26, bw * 0.155, bh * 0.17);
  ctx.strokeStyle = 'rgba(226,238,250,.55)';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(bx + bw * 0.735, by + bh * 0.26, bw * 0.155, bh * 0.17);
  ctx.fillStyle = 'rgba(56,189,248,.28)';
  ctx.fillRect(bx + bw * 0.70, by + bh * 0.275, bw * 0.03, bh * 0.14);

  // frame counter
  ctx.fillStyle = 'rgba(8,12,16,.9)';
  ctx.fillRect(bx + bw * 0.735, by + bh * 0.50, bw * 0.09, bh * 0.085);
  ctx.font = `500 ${Math.max(7, Math.round(bw * 0.016))}px "Commit Mono", ui-monospace, monospace`;
  ctx.fillStyle = 'rgba(249,115,22,.85)';
  ctx.fillText('24', bx + bw * 0.748, by + bh * 0.562);

  // lens mount
  const lx = bx + bw * 0.40;
  const ly = by + bh * 0.62;
  const lr = bh * 0.33;
  ctx.fillStyle = lg(ctx, lx - lr, ly - lr, lx + lr, ly + lr, [[0, '#0A0E12'], [0.5, '#232A32'], [1, '#05080B']]);
  ctx.beginPath();
  ctx.arc(lx, ly, lr * 1.14, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = lg(ctx, lx - lr, ly - lr, lx + lr, ly + lr, [[0, '#EEF4FA'], [0.45, '#8E99A5'], [0.75, '#2A3139'], [1, '#5A6470']]);
  ctx.lineWidth = Math.max(1.6, lr * 0.05);
  ctx.beginPath();
  ctx.arc(lx, ly, lr * 1.07, 0, TAU);
  ctx.stroke();
  const gg = ctx.createRadialGradient(lx - lr * 0.3, ly - lr * 0.35, 2, lx, ly, lr);
  gg.addColorStop(0, 'rgba(120,150,176,.95)');
  gg.addColorStop(0.4, 'rgba(28,44,60,.98)');
  gg.addColorStop(1, 'rgba(5,9,14,1)');
  ctx.fillStyle = gg;
  ctx.beginPath();
  ctx.arc(lx, ly, lr * 0.84, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(56,189,248,.5)';
  ctx.lineWidth = Math.max(1.6, lr * 0.05);
  ctx.beginPath();
  ctx.arc(lx, ly, lr * 0.70, 0, TAU);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.20)';
  ctx.beginPath();
  ctx.ellipse(lx - lr * 0.28, ly - lr * 0.32, lr * 0.16, lr * 0.40, -0.55, 0, TAU);
  ctx.fill();

  // dials
  for (const [dx, dr] of [[0.18, 0.042], [0.28, 0.030]]) {
    ctx.fillStyle = lg(ctx, 0, by - bh * 0.02, 0, by + bh * 0.10, [[0, '#D6DEE6'], [0.5, '#7C8794'], [1, '#2A3139']]);
    ctx.fillRect(bx + bw * dx - bw * dr, by - bh * 0.045, bw * dr * 2, bh * 0.072);
    ctx.fillStyle = 'rgba(0,0,0,.45)';
    for (let i = 0; i < 9; i++) ctx.fillRect(bx + bw * dx - bw * dr + (bw * dr * 2 * i) / 9, by - bh * 0.040, 1.1, bh * 0.018);
  }

  // shutter collar
  ctx.fillStyle = lg(ctx, 0, by - bh * 0.03, 0, by + bh * 0.02, [[0, '#F0F5FA'], [0.5, '#98A3AF'], [1, '#2A3139']]);
  ctx.beginPath();
  ctx.arc(bx + bw * 0.58, by - bh * 0.005, bh * 0.035, 0, TAU);
  ctx.fill();

  // nameplate
  ctx.font = `600 ${Math.max(8, Math.round(bw * 0.020))}px "Commit Mono", ui-monospace, monospace`;
  ctx.fillStyle = 'rgba(232,240,248,.55)';
  ctx.fillText(spec.name || 'AOMORI', bx + bw * 0.035, by + bh * 0.245);

  // vignette
  const vg = ctx.createLinearGradient(bx, 0, bx + bw, 0);
  vg.addColorStop(0, 'rgba(0,0,0,.28)');
  vg.addColorStop(0.25, 'rgba(0,0,0,0)');
  vg.addColorStop(0.75, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,.30)');
  ctx.fillStyle = vg;
  ctx.fillRect(bx, by, bw, bh);
  ctx.restore();

  bodyPath();
  ctx.strokeStyle = 'rgba(220,232,244,.30)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  return { bx, by, bw, bh };
}

/* ==========================================================================
   Optical formula cross-section (inspector sheet)
   ========================================================================== */

export function drawCrossSection(canvas, spec, wCss, hCss) {
  const d = dpr();
  const ctx = fit(canvas, wCss, hCss, d);
  ctx.clearRect(0, 0, wCss, hCss);

  const cy = hCss * 0.52;
  const half = hCss * 0.28;
  const x0 = wCss * 0.13;
  const x1 = wCss * 0.87;
  const count = spec.elements || 7;

  ctx.strokeStyle = 'rgba(56,189,248,.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x0, cy);
  ctx.lineTo(x1, cy);
  ctx.stroke();

  // barrel outline
  ctx.strokeStyle = 'rgba(200,215,230,.32)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x0, cy - half);
  ctx.lineTo(x1 - wCss * 0.06, cy - half);
  ctx.lineTo(x1 - wCss * 0.06, cy - half * 0.55);
  ctx.lineTo(x1, cy - half * 0.55);
  ctx.moveTo(x0, cy + half);
  ctx.lineTo(x1 - wCss * 0.06, cy + half);
  ctx.lineTo(x1 - wCss * 0.06, cy + half * 0.55);
  ctx.lineTo(x1, cy + half * 0.55);
  ctx.stroke();

  const gap = (x1 - x0 - wCss * 0.06) / (count + 1);
  for (let i = 0; i < count; i++) {
    const x = x0 + gap * (i + 0.9);
    const r = half * (0.88 - Math.abs(i - count / 2) * 0.045);
    const th = gap * (i === 0 || i === count - 1 ? 0.16 : 0.11);
    const bend = i % 3 === 2 ? -0.35 : 1;
    ctx.beginPath();
    ctx.moveTo(x, cy - r);
    ctx.bezierCurveTo(x + th * 1.6 * bend, cy - r * 0.62, x + th * 1.6 * bend, cy + r * 0.62, x, cy + r);
    ctx.bezierCurveTo(x - th * 1.6, cy + r * 0.62, x - th * 1.6, cy - r * 0.62, x, cy - r);
    ctx.closePath();
    const g = ctx.createLinearGradient(x - th, cy, x + th, cy);
    g.addColorStop(0, 'rgba(56,189,248,.62)');
    g.addColorStop(0.5, 'rgba(150,212,246,.16)');
    g.addColorStop(1, 'rgba(249,115,22,.42)');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = 'rgba(200,230,250,.55)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // rays
  ctx.strokeStyle = 'rgba(249,115,22,.75)';
  ctx.lineWidth = 1;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(x0 - wCss * 0.02, cy + i * half * 0.34);
    ctx.lineTo(x0 + (x1 - x0) * 0.55, cy + i * half * 0.12);
    ctx.lineTo(x1 + wCss * 0.03, cy);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(56,189,248,.9)';
  ctx.beginPath();
  ctx.arc(x1 + wCss * 0.03, cy, 2.5, 0, TAU);
  ctx.fill();
}

/* ==========================================================================
   Heat map helper (MTF field)
   ========================================================================== */

export function drawHeat(canvas, cols, rows, valueFn, hot = false) {
  const d = dpr();
  const w = canvas.clientWidth || 600;
  const h = canvas.clientHeight || 320;
  const ctx = fit(canvas, w, h, d);
  ctx.clearRect(0, 0, w, h);
  const cw = w / cols;
  const ch = h / rows;
  const ramp = [
    [13, 17, 23], [10, 46, 66], [10, 74, 104], [14, 116, 144], [56, 189, 248],
    [125, 211, 252], [251, 191, 36], [249, 115, 22], [239, 68, 68]
  ];
  const color = (v) => {
    const x = clamp(v) * (ramp.length - 1);
    const i = Math.floor(x);
    const f = x - i;
    const a = ramp[i], b = ramp[Math.min(i + 1, ramp.length - 1)];
    return `rgb(${Math.round(a[0] + (b[0] - a[0]) * f)},${Math.round(a[1] + (b[1] - a[1]) * f)},${Math.round(a[2] + (b[2] - a[2]) * f)})`;
  };
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const v = valueFn((x + 0.5) / cols, (y + 0.5) / rows);
      ctx.fillStyle = color(v);
      ctx.fillRect(x * cw + 0.6, y * ch + 0.6, cw - 1.2, ch - 1.2);
    }
  }
  return { cw, ch, w, h };
}

/* ==========================================================================
   Coated element disc (coating run slides)
   ========================================================================== */

export function drawCoatDisc(canvas, tone, wCss, hCss) {
  const d = dpr();
  const ctx = fit(canvas, wCss, hCss, d);
  ctx.clearRect(0, 0, wCss, hCss);
  const cx = wCss / 2;
  const cy = hCss / 2;
  const r = Math.min(wCss, hCss) * 0.40;

  softShadow(ctx, cx, cy + r * 0.28, r * 1.02, r * 0.4, 'dark');

  ctx.save();
  ctx.translate(cx, cy);

  // dark glass body
  const base = ctx.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.05, 0, 0, r);
  base.addColorStop(0, 'rgba(78,96,116,.95)');
  base.addColorStop(0.42, 'rgba(34,48,62,1)');
  base.addColorStop(0.84, 'rgba(14,22,30,1)');
  base.addColorStop(1, 'rgba(30,44,58,1)');
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, TAU);
  ctx.fillStyle = base;
  ctx.fill();

  // thin-film interference band at the edge
  if (ctx.createConicGradient) {
    const c = ctx.createConicGradient(-0.8, 0, 0);
    c.addColorStop(0, tone[0] + 'B0');
    c.addColorStop(0.28, tone[1] + '90');
    c.addColorStop(0.5, tone[0] + '70');
    c.addColorStop(0.72, tone[1] + 'AA');
    c.addColorStop(0.88, '#F97316' + '55');
    c.addColorStop(1, tone[0] + 'B0');
    ctx.strokeStyle = c;
    ctx.lineWidth = r * 0.075;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.94, 0, TAU);
    ctx.stroke();
  }

  // specular
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.96, 0, TAU);
  ctx.clip();
  const sp = ctx.createLinearGradient(-r, -r, r * 0.4, r * 0.7);
  sp.addColorStop(0, 'rgba(255,255,255,.34)');
  sp.addColorStop(0.4, 'rgba(255,255,255,.03)');
  sp.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sp;
  ctx.fillRect(-r, -r, r * 2, r * 2);
  const streak = ctx.createLinearGradient(r * 0.2, r * 0.1, r, r);
  streak.addColorStop(0, 'rgba(255,255,255,0)');
  streak.addColorStop(1, 'rgba(255,255,255,.16)');
  ctx.fillStyle = streak;
  ctx.fillRect(-r, -r, r * 2, r * 2);
  ctx.restore();

  // inner reflection
  ctx.strokeStyle = 'rgba(180,205,225,.10)';
  ctx.lineWidth = r * 0.012;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.56, 0, TAU);
  ctx.stroke();

  // rim
  ctx.strokeStyle = 'rgba(226,238,248,.5)';
  ctx.lineWidth = r * 0.016;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.985, 0, TAU);
  ctx.stroke();
  ctx.restore();
}
