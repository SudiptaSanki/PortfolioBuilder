/* Prof. Henrik Lindholm — QED · Wave lab.
   Interactive double-slit & wave-packet simulator on <canvas>.
   State: d (µm), lambda (nm), L (m) → Δy = λL/d. */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

const canvas = $('[data-lab-canvas]');
const stage = $('[data-lab-stage]');
const ctx = canvas ? canvas.getContext('2d') : null;

const els = {
  d: $('[data-lab-d]'), lam: $('[data-lab-lambda]'), L: $('[data-lab-dist]'),
  outD: $('[data-out="d"]'), outLam: $('[data-out="lam"]'), outDist: $('[data-out="dist"]'),
  outDy: $('[data-out="dy"]'), outTheta: $('[data-out="theta"]'), outCount: $('[data-out="count"]'), outPd: $('[data-out="pd"]'),
  presets: $$('[data-lab-preset]'), tabs: $$('[data-lab-mode]'),
  run: $('[data-lab-run]'), reset: $('[data-lab-reset]'), fire: $('[data-lab-fire]'),
  file: $('[data-lab-file]'), badge: $('[data-lab-badge]'), caption: $('[data-lab-caption]')
};

const DEFAULTS = { d: 240, lambda: 632.8, L: 2.4 };
const MAX_HITS = 1200;
const T1 = 1.0, T2 = 1.6, HOLD = 6.4;

const state = {
  mode: 'slit',
  d: DEFAULTS.d,
  lambda: DEFAULTS.lambda,
  L: DEFAULTS.L,
  running: !reduce.matches,
  visible: true,
  phase: 0,
  t: 0,
  hits: [],
  dirty: true
};

/* ------------------------------------------------------------ colour helper */
function wavelengthToRGB(wl) {
  let r = 0, g = 0, b = 0;
  if (wl >= 380 && wl < 440) { r = -(wl - 440) / 60; b = 1; }
  else if (wl < 490) { g = (wl - 440) / 50; b = 1; }
  else if (wl < 510) { g = 1; b = -(wl - 510) / 20; }
  else if (wl < 580) { r = (wl - 510) / 70; g = 1; }
  else if (wl < 645) { r = 1; g = -(wl - 645) / 65; }
  else { r = 1; }
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  let f = 1;
  if (wl >= 380 && wl < 420) f = 0.3 + 0.7 * (wl - 380) / 40;
  else if (wl > 700 && wl <= 780) f = 0.3 + 0.7 * (780 - wl) / 80;
  const conv = (c) => Math.round(255 * Math.pow(clamp01(c) * f, 0.8));
  return [conv(r), conv(g), conv(b)];
}

/* ------------------------------------------------------------ readouts */
function updateReadouts() {
  if (!els.outD) return;
  const dyM = (state.lambda * 1e-9 * state.L) / (state.d * 1e-6);
  const dyMm = dyM * 1000;
  els.outD.textContent = `${Math.round(state.d)} µm`;
  els.outLam.textContent = `${state.lambda.toFixed(1)} nm`;
  els.outDist.textContent = `${state.L.toFixed(2)} m`;
  els.outDy.textContent = dyMm >= 1 ? `${dyMm.toFixed(2)} mm` : `${(dyMm * 1000).toFixed(1)} µm`;
  els.outTheta.textContent = `${((state.lambda * 1e-9) / (state.d * 1e-6) * 1000).toFixed(2)} mrad`;
  els.outCount.textContent = String(Math.max(1, Math.floor(60 / dyMm + 1e-9) + 1));
  els.outPd.textContent = `${state.lambda.toFixed(1)} nm`;
  els.presets.forEach((p) => {
    const on = Math.abs(parseFloat(p.dataset.labPreset) - state.lambda) < 0.4;
    p.classList.toggle('is-active', on);
    p.setAttribute('aria-pressed', String(on));
  });
}

/* ------------------------------------------------------------ geometry */
function computeGeometry(W, H) {
  const apX = Math.round(W * 0.23);
  const scrW = Math.max(20, Math.min(46, Math.round(W * 0.042)));
  const screenX = W - scrW - Math.max(58, Math.round(W * 0.085));
  const cy = H * 0.5;
  const pxPerMm = (H * 0.84) / 80;              // screen shows 80 mm of wall
  const dyM = (state.lambda * 1e-9 * state.L) / (state.d * 1e-6);
  const dyMm = dyM * 1000;
  const spacingPx = Math.min(H * 0.92, Math.max(5, dyMm * pxPerMm));
  const dpxMax = Math.min(112, H * 0.4);
  const dpx = dpxMax * (0.14 + 0.8 * ((state.d - 40) / 560));
  return { apX, scrW, screenX, cy, pxPerMm, dyM, dyMm, spacingPx, dpx };
}

const I_dyy = (dyy) => {
  const base = Math.pow(Math.cos(Math.PI * dyy), 2);
  const u = (Math.PI * dyy) / 8;
  const env = u === 0 ? 1 : Math.pow(Math.sin(u) / u, 2);
  return base * env;
};

function sampleDyy() {
  for (let k = 0; k < 80; k += 1) {
    const dyy = (Math.random() * 2 - 1) * 4.2;
    if (Math.random() < I_dyy(dyy)) return dyy + (Math.random() - 0.5) * 0.035;
  }
  return 0;
}

/* ------------------------------------------------------------ canvas plumbing */
let W = 0, H = 0, dpr = 1;
let off = null, octx = null, offImg = null, fw = 0, fh = 0;
let lastDraw = 0;

function roundRect(c, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + rr, y);
  c.lineTo(x + w - rr, y);
  c.arcTo(x + w, y, x + w, y + rr, rr);
  c.lineTo(x + w, y + h - rr);
  c.arcTo(x + w, y + h, x + w - rr, y + h, rr);
  c.lineTo(x + rr, y + h);
  c.arcTo(x, y + h, x, y + h - rr, rr);
  c.lineTo(x, y + rr);
  c.arcTo(x, y, x + rr, y, rr);
  c.closePath();
}

function resize() {
  if (!canvas || !stage) return;
  const r = stage.getBoundingClientRect();
  if (!r.width || !r.height) return;
  dpr = Math.min(2, window.devicePixelRatio || 1);
  W = Math.round(r.width);
  H = Math.round(r.height);
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  fw = Math.max(70, Math.round(W / 3));
  fh = Math.max(56, Math.round(H / 3));
  if (!off) off = document.createElement('canvas');
  off.width = fw;
  off.height = fh;
  octx = off.getContext('2d');
  offImg = octx.createImageData(fw, fh);
  draw();
}

/* ------------------------------------------------------------ screen & curve */
function drawScreen(g, cr, cg, cb, opts) {
  const scrTop = H * 0.075, scrBot = H * 0.925, scrH = scrBot - scrTop;
  const { screenX, scrW, cy, spacingPx } = g;

  /* dark detector plate */
  ctx.fillStyle = '#02070F';
  roundRect(ctx, screenX, scrTop, scrW, scrH, 7);
  ctx.fill();
  ctx.strokeStyle = 'rgba(241,245,249,.26)';
  ctx.lineWidth = 1;
  roundRect(ctx, screenX + 0.5, scrTop + 0.5, scrW - 1, scrH - 1, 7);
  ctx.stroke();

  /* expected fringe band on the plate */
  const strength = opts && opts.faint ? 0.3 : 1;
  for (let y = Math.floor(scrTop) + 2; y < scrBot - 2; y += 1) {
    const dyy = (y - cy) / spacingPx;
    const I = I_dyy(dyy);
    const b = Math.min(1, 0.035 + I) * strength;
    const wmix = 0.22 * I * I;
    ctx.fillStyle = `rgb(${Math.round(cr * b + 255 * wmix)},${Math.round(cg * b + 255 * wmix)},${Math.round(cb * b + 255 * wmix)})`;
    ctx.fillRect(screenX + 1.6, y, scrW - 3.2, 1.15);
  }

  /* intensity curve to the right of the plate */
  const cx0 = screenX + scrW + 8;
  const maxLen = Math.max(18, W - cx0 - 14);
  ctx.beginPath();
  for (let y = scrTop; y <= scrBot; y += 2) {
    const x = cx0 + I_dyy((y - cy) / spacingPx) * maxLen;
    if (y === scrTop) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = opts && opts.faint ? 'rgba(251,191,36,.5)' : `rgba(${Math.min(255, cr + 80)},${Math.min(255, cg + 120)},${Math.min(255, cb + 60)},.95)`;
  ctx.lineWidth = 1.7;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx0, scrTop);
  ctx.lineTo(cx0, scrBot);
  ctx.strokeStyle = 'rgba(241,245,249,.2)';
  ctx.lineWidth = 1;
  ctx.stroke();
}

/* ------------------------------------------------------------ slit mode */
function drawSlit(g, cr, cg, cb) {
  const { apX, screenX, cy, dpx, spacingPx } = g;

  /* centre reference line */
  ctx.strokeStyle = 'rgba(241,245,249,.10)';
  ctx.setLineDash([3, 7]);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(apX + 8, cy);
  ctx.lineTo(W - 6, cy);
  ctx.stroke();
  ctx.setLineDash([]);

  /* incoming plane wavefronts */
  const lamPx = 24;
  const shift = (state.phase * 4) % lamPx;
  ctx.strokeStyle = `rgba(${cr},${cg},${cb},.26)`;
  ctx.lineWidth = 1.3;
  for (let x = apX - 10 - shift; x > 6; x -= lamPx) {
    ctx.beginPath();
    ctx.moveTo(x, H * 0.2);
    ctx.lineTo(x, H * 0.8);
    ctx.stroke();
  }

  /* two-source field, rendered at 1/3 res into the offscreen buffer */
  const s = fw / W, sh = fh / H;
  const sx = apX * s, sy1 = (cy - dpx / 2) * sh, sy2 = (cy + dpx / 2) * sh;
  const ax0 = Math.max(0, Math.floor(apX * s));
  const ax1 = Math.min(fw - 1, Math.ceil(screenX * s));
  const y0f = Math.max(0, Math.floor(H * 0.06 * sh));
  const y1f = Math.min(fh - 1, Math.ceil(H * 0.94 * sh));
  const D = Math.max(1, (screenX - apX) * s);
  const lamOff = (spacingPx * s * dpx) / Math.max(1, screenX - apX);
  const k = Math.PI / Math.max(0.8, lamOff);
  const data = offImg.data;
  data.fill(0);
  const edgeSpan = Math.max(1, fh * 0.07);

  for (let oy = y0f; oy <= y1f; oy += 1) {
    const dy1 = oy - sy1, dy2 = oy - sy2;
    const edge = Math.min(1, Math.min(oy - y0f, y1f - oy) / edgeSpan + 0.15);
    for (let ox = ax0; ox <= ax1; ox += 1) {
      const dx = ox - sx;
      const r1 = Math.sqrt(dx * dx + dy1 * dy1);
      const r2 = Math.sqrt(dx * dx + dy2 * dy2);
      const c = Math.cos(k * (r1 - r2) - state.phase);
      const I = 0.5 + 0.5 * c;
      let a = Math.pow(I, 1.9);
      const prog = dx / D;
      a *= (0.34 + 0.66 * Math.pow(prog, 0.75)) * edge * 0.92;
      const p = (oy * fw + ox) * 4;
      data[p] = cr; data[p + 1] = cg; data[p + 2] = cb;
      data[p + 3] = Math.round(240 * a);
    }
  }
  octx.putImageData(offImg, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.drawImage(off, 0, 0, W, H);
  ctx.restore();

  /* slit plate with two apertures */
  drawBarrier(g, cr, cg, cb);

  /* screen + intensity curve */
  drawScreen(g, cr, cg, cb, { faint: false });

  /* Δy bracket between centre line and first bright fringe */
  const y1 = cy + spacingPx;
  if (spacingPx >= 12 && y1 < H * 0.92) {
    const bx = screenX - 16;
    ctx.strokeStyle = '#FBBF24';
    ctx.fillStyle = '#FBBF24';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(bx - 5, cy); ctx.lineTo(bx + 5, cy);
    ctx.moveTo(bx - 5, y1); ctx.lineTo(bx + 5, y1);
    ctx.moveTo(bx, cy); ctx.lineTo(bx, y1);
    ctx.stroke();
    /* arrow heads */
    ctx.beginPath();
    ctx.moveTo(bx - 3, cy + 5); ctx.lineTo(bx, cy); ctx.lineTo(bx + 3, cy + 5);
    ctx.moveTo(bx - 3, y1 - 5); ctx.lineTo(bx, y1); ctx.lineTo(bx + 3, y1 - 5);
    ctx.stroke();
    if (W > 430) {
      const label = `Δy ${g.dyMm >= 1 ? g.dyMm.toFixed(2) + ' mm' : (g.dyMm * 1000).toFixed(1) + ' µm'}`;
      ctx.font = `700 ${Math.max(8.5, Math.round(W / 100))}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FBBF24';
      ctx.fillText(label, bx - 10, (cy + y1) / 2);
      ctx.textAlign = 'left';
    }
  }

  /* mono captions — along the bottom edge so the HUD badges stay clear */
  ctx.font = `600 ${Math.max(7.5, Math.round(W / 108))}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.fillStyle = 'rgba(157,178,204,.85)';
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.fillText('COHERENT SOURCE', 10, H * 0.962);
  ctx.fillText('SLIT PLATE', Math.max(4, apX - 30), H * 0.962);
  ctx.fillText('SCREEN · 80 mm', Math.max(4, screenX - 52), H * 0.962);
  ctx.textAlign = 'right';
  ctx.fillText('I(y)', W - 10, H * 0.962);
  ctx.textAlign = 'left';
}

function drawBarrier(g, cr, cg, cb) {
  const { apX, cy, dpx } = g;
  const bw = Math.max(7, Math.round(W * 0.011));
  const gapH = Math.max(6, Math.round(H * 0.018));
  const top = H * 0.1, bot = H * 0.9;
  const y1 = cy - dpx / 2, y2 = cy + dpx / 2;

  const grad = ctx.createLinearGradient(apX - bw, 0, apX + bw, 0);
  grad.addColorStop(0, '#102544');
  grad.addColorStop(0.5, '#2E5A8E');
  grad.addColorStop(1, '#0B1C36');
  ctx.fillStyle = grad;
  const segs = [[top, y1 - gapH / 2], [y1 + gapH / 2, y2 - gapH / 2], [y2 + gapH / 2, bot]];
  segs.forEach(([ya, yb]) => { if (yb > ya) ctx.fillRect(apX - bw / 2, ya, bw, yb - ya); });

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  [y1, y2].forEach((yc) => {
    const R = gapH * 3.2;
    const gg = ctx.createRadialGradient(apX, yc, 0, apX, yc, R);
    gg.addColorStop(0, `rgba(${cr},${cg},${cb},.95)`);
    gg.addColorStop(0.45, `rgba(${cr},${cg},${cb},.38)`);
    gg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.arc(apX, yc, R, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  /* d dimension between the slits */
  if (W > 430 && dpx > 26) {
    const dx = apX + 10;
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(apX + 4, y1); ctx.lineTo(dx + 6, y1);
    ctx.moveTo(apX + 4, y2); ctx.lineTo(dx + 6, y2);
    ctx.moveTo(dx, y1); ctx.lineTo(dx, y2);
    ctx.stroke();
    ctx.font = `600 ${Math.max(7.5, Math.round(W / 112))}px "JetBrains Mono", ui-monospace, monospace`;
    ctx.fillStyle = '#FBBF24';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillText(`d ${Math.round(state.d)} µm`, dx + 8, cy);
    ctx.textBaseline = 'alphabetic';
  }
}

/* ------------------------------------------------------------ packet mode */
function drawPacket(g, cr, cg, cb) {
  const { apX, screenX, cy, dpx, spacingPx } = g;
  const s = fw / W, sh = fh / H;

  /* detector plate + expected curve (faint) */
  drawScreen(g, cr, cg, cb, { faint: true });

  /* barrier */
  drawBarrier(g, cr, cg, cb);

  if (state.t < T1) {
    /* packet in flight, before the plate */
    const prog = state.t / T1;
    const x0 = W * 0.045;
    const xb = apX - 12;
    const xc = x0 + (xb - x0) * prog;
    const sigma = Math.max(16, W * 0.03);
    const xa = Math.max(0, xc - sigma * 3);
    const xz = Math.min(apX - 2, xc + sigma * 3);

    ctx.beginPath();
    for (let x = xa; x <= xz; x += 1) {
      const env = Math.exp(-Math.pow((x - xc) / sigma, 2) * 1.5);
      const y = cy - Math.sin(((x - xc) * 2 * Math.PI) / (sigma * 0.55)) * env * H * 0.078;
      if (x === xa) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(${cr},${cg},${cb},.95)`;
    ctx.lineWidth = 2.2;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = `rgba(${cr},${cg},${cb},.22)`;
    ctx.lineWidth = 9;
    ctx.stroke();
    /* source emitter dot */
    const sg = ctx.createRadialGradient(x0, cy, 0, x0, cy, 16);
    sg.addColorStop(0, 'rgba(255,255,255,.95)');
    sg.addColorStop(0.4, `rgba(${cr},${cg},${cb},.7)`);
    sg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sg;
    ctx.beginPath(); ctx.arc(x0, cy, 16, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    ctx.font = `600 ${Math.max(7.5, Math.round(W / 108))}px "JetBrains Mono", ui-monospace, monospace`;
    ctx.fillStyle = 'rgba(157,178,204,.85)';
    ctx.fillText('SINGLE-PHOTON SOURCE', 10, H * 0.962);
    return;
  }

  if (state.t < T1 + T2) {
    /* two circular wavelets leaving the slits */
    const p = (state.t - T1) / T2;
    const Rfull = p * (screenX - apX);
    const Ro = Rfull * s;
    const sx = apX * s, sy1 = (cy - dpx / 2) * sh, sy2 = (cy + dpx / 2) * sh;
    const ax0 = Math.max(0, Math.floor(apX * s));
    const ax1 = Math.min(fw - 1, Math.ceil(screenX * s));
    const y0f = Math.max(0, Math.floor(H * 0.06 * sh));
    const y1f = Math.min(fh - 1, Math.ceil(H * 0.94 * sh));
    const sigO = Math.max(1.4, (9 + p * 15) * s);
    const lamFull = Math.max(8, Math.min(22, spacingPx * 0.42));
    const kp = (2 * Math.PI) / (lamFull * s);
    const data = offImg.data;
    data.fill(0);
    const inv2s2 = 1 / (2 * sigO * sigO);

    for (let oy = y0f; oy <= y1f; oy += 1) {
      const dy1 = oy - sy1, dy2 = oy - sy2;
      for (let ox = ax0; ox <= ax1; ox += 1) {
        const dx = ox - sx;
        const r1 = Math.sqrt(dx * dx + dy1 * dy1);
        const r2 = Math.sqrt(dx * dx + dy2 * dy2);
        const e1 = Math.exp(-Math.pow(r1 - Ro, 2) * inv2s2) / Math.sqrt(1 + r1 * 0.6);
        const e2 = Math.exp(-Math.pow(r2 - Ro, 2) * inv2s2) / Math.sqrt(1 + r2 * 0.6);
        const f = e1 * Math.cos(kp * (r1 - Ro)) + e2 * Math.cos(kp * (r2 - Ro));
        const b = Math.min(1, Math.abs(f) * 2.4);
        const a = Math.pow(b, 1.3) * 235;
        const p4 = (oy * fw + ox) * 4;
        const wh = 0.3 * b * b;
        data[p4] = Math.min(255, cr + 255 * wh * 0.4);
        data[p4 + 1] = Math.min(255, cg + 255 * wh * 0.4);
        data[p4 + 2] = Math.min(255, cb + 255 * wh * 0.4);
        data[p4 + 3] = Math.round(a);
      }
    }
    octx.putImageData(offImg, 0, 0);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.drawImage(off, 0, 0, W, H);
    ctx.restore();
  }

  /* photon hits on the plate */
  const scrTop = H * 0.075, scrBot = H * 0.925;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < state.hits.length; i += 1) {
    const y = cy + state.hits[i] * spacingPx;
    if (y < scrTop + 4 || y > scrBot - 4) continue;
    const jx = ((i * 37) % 11) / 11 - 0.5;           // deterministic x jitter across plate
    const x = screenX + g.scrW * 0.5 + jx * (g.scrW - 10) + (state.hits[i] * 53 % 5 - 2);
    ctx.fillStyle = `rgba(${cr},${cg},${cb},.95)`;
    ctx.beginPath();
    ctx.arc(x, y, 1.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.75)';
    ctx.beginPath();
    ctx.arc(x, y, 0.7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  /* captions — detections centred at the top, expected curve at the bottom right */
  ctx.font = `600 ${Math.max(7.5, Math.round(W / 108))}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.fillStyle = 'rgba(157,178,204,.9)';
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'center';
  ctx.fillText(`DETECTIONS ${String(state.hits.length).padStart(4, '0')} / ${MAX_HITS}`, W * 0.5, H * 0.075);
  ctx.textAlign = 'right';
  ctx.fillText('I(y) · expected', W - 10, H * 0.962);
  ctx.textAlign = 'left';
  ctx.fillText('SLIT PLATE', Math.max(4, apX - 30), H * 0.962);
  ctx.fillText('SCREEN · 80 mm', Math.max(4, screenX - 52), H * 0.962);

  if (state.hits.length === 0 && state.t >= T1 + T2) {
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(241,245,249,.75)';
    ctx.fillText('waiting for photons — press “Fire 200 photons”', W * 0.5, H * 0.5);
    ctx.textAlign = 'left';
  }
}

/* ------------------------------------------------------------ draw dispatcher */
function draw() {
  if (!ctx || !W || !H || !offImg) return;
  ctx.clearRect(0, 0, W, H);
  const g = computeGeometry(W, H);
  const [cr, cg, cb] = wavelengthToRGB(state.lambda);
  if (state.mode === 'slit') drawSlit(g, cr, cg, cb);
  else drawPacket(g, cr, cg, cb);
  state.dirty = false;
}

let last = 0;
function frame(now) {
  requestAnimationFrame(frame);
  if (!state.visible) return;
  const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
  if (state.running && !reduce.matches) {
    if (state.mode === 'slit') state.phase += dt * 5.4;
    else {
      state.t += dt;
      if (state.t >= T1 + T2 && state.t < HOLD && state.hits.length < MAX_HITS) {
        for (let i = 0; i < 2; i += 1) {
          if (state.hits.length < MAX_HITS) state.hits.push(sampleDyy());
        }
      }
      if (state.t > HOLD) state.t = 0;
    }
    if (now - lastDraw > 30) { draw(); lastDraw = now; }
  } else if (state.dirty) {
    draw();
    lastDraw = now;
  }
  last = now;
}

/* ------------------------------------------------------------ events */
if (canvas && els.d) {
  const syncInputs = () => {
    els.d.value = String(state.d);
    els.lam.value = String(state.lambda);
    els.L.value = String(state.L);
  };

  const setMode = (mode) => {
    state.mode = mode;
    els.tabs.forEach((t) => {
      const on = t.dataset.labMode === mode;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-pressed', String(on));
    });
    if (mode === 'packet') {
      state.t = reduce.matches ? T1 + T2 + 0.5 : 0;
      if (els.fire) els.fire.hidden = false;
      if (els.file) els.file.textContent = 'wave-packet.sim';
      if (els.badge) els.badge.textContent = 'single-photon source · 1200 max';
      if (els.caption) els.caption.innerHTML = '<b>Wave packet.</b> One photon leaves the source as a single lump of amplitude. It passes both slits at once, spreads as two wavelets and lands on the screen as one dot. Fire 200 photons by hand and watch the dots pile up into the same fringes — the pattern is a statistic, not a smear.';
    } else {
      state.phase = 0;
      if (els.fire) els.fire.hidden = true;
      if (els.file) els.file.textContent = 'double-slit.sim';
      if (els.badge) els.badge.textContent = '2 slits · coherent beam';
      if (els.caption) els.caption.innerHTML = '<b>Double slit.</b> A coherent plane wave reaches the slit plate; two circular wavelets spread out and add. Where crests meet crests the screen lights up — where crest meets trough it stays dark. The amber bracket marks the centre-to-centre distance between two bright fringes, Δy = λL / d.';
    }
    draw();
  };

  els.d.addEventListener('input', () => { state.d = parseFloat(els.d.value); updateReadouts(); state.dirty = true; if (!state.running) draw(); });
  els.lam.addEventListener('input', () => { state.lambda = parseFloat(els.lam.value); updateReadouts(); state.dirty = true; if (!state.running) draw(); });
  els.L.addEventListener('input', () => { state.L = parseFloat(els.L.value); updateReadouts(); state.dirty = true; if (!state.running) draw(); });

  els.presets.forEach((p) => {
    p.addEventListener('click', () => {
      state.lambda = parseFloat(p.dataset.labPreset);
      els.lam.value = String(state.lambda);
      updateReadouts();
      state.dirty = true;
      if (!state.running) draw();
      if (window.LindholmSound && window.LindholmSound.running) window.LindholmSound.tick(0.35);
    });
  });

  els.tabs.forEach((t) => t.addEventListener('click', () => setMode(t.dataset.labMode)));

  if (els.run) {
    els.run.addEventListener('click', () => {
      state.running = !state.running;
      els.run.setAttribute('aria-pressed', String(state.running));
      els.run.textContent = state.running ? 'Pause beam' : 'Resume beam';
      if (!state.running) draw();
    });
  }

  if (els.reset) {
    els.reset.addEventListener('click', () => {
      state.d = DEFAULTS.d; state.lambda = DEFAULTS.lambda; state.L = DEFAULTS.L;
      state.phase = 0; state.t = 0; state.hits = [];
      syncInputs();
      updateReadouts();
      state.running = !reduce.matches;
      if (els.run) {
        els.run.setAttribute('aria-pressed', String(state.running));
        els.run.textContent = state.running ? 'Pause beam' : 'Resume beam';
      }
      state.dirty = true;
      draw();
    });
  }

  if (els.fire) {
    els.fire.addEventListener('click', () => {
      for (let i = 0; i < 200 && state.hits.length < MAX_HITS; i += 1) state.hits.push(sampleDyy());
      if (state.t < T1 + T2) state.t = T1 + T2 + 0.01;
      state.dirty = true;
      draw();
      if (window.LindholmSound && window.LindholmSound.running) window.LindholmSound.tick(0.3);
    });
  }

  if (els.run && reduce.matches) {
    els.run.setAttribute('aria-pressed', 'false');
    els.run.textContent = 'Resume beam';
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      entries.forEach((e) => { state.visible = e.isIntersecting; });
    }, { threshold: 0.02 }).observe(stage);
  }

  let rt = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(rt);
    rt = window.setTimeout(resize, 140);
  });

  syncInputs();
  updateReadouts();
  resize();
  requestAnimationFrame(frame);

  window.LindholmLab = {
    state,
    readouts() {
      const dyM = (state.lambda * 1e-9 * state.L) / (state.d * 1e-6);
      return { dyMm: dyM * 1000, thetaMrad: (state.lambda * 1e-9 / (state.d * 1e-6)) * 1000, count: Math.max(1, Math.floor(60 / (dyM * 1000) + 1e-9) + 1) };
    },
    setPaused(p) {
      state.running = !p;
      if (els.run) { els.run.setAttribute('aria-pressed', String(state.running)); els.run.textContent = state.running ? 'Pause beam' : 'Resume beam'; }
    }
  };
}
