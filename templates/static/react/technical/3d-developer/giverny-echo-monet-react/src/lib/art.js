// Giverny Echo — procedural impressionist painter (Canvas 2D).
// Paints the six exhibition plates, the four Chronicle light studies, and the
// graceful no-WebGL pond fallback. Every mark is generated locally: no images,
// no external assets, no copied artwork.

const TAU = Math.PI * 2;

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rng() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp(v, lo = 0, hi = 1) {
  return Math.max(lo, Math.min(hi, v));
}

function smooth(t) {
  const c = clamp(t);
  return c * c * (3 - 2 * c);
}

function mix(a, b, t) {
  const k = clamp(t);
  return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
}

function jitter(c, R, amt = 16, warm = 0) {
  const n = () => (R() - 0.5) * 2 * amt;
  return [
    clamp(c[0] + n() + warm * 9, 0, 255),
    clamp(c[1] + n() + warm * 2, 0, 255),
    clamp(c[2] + n() - warm * 9, 0, 255),
  ];
}

function css(c, a = 1) {
  return `rgba(${Math.round(c[0])}, ${Math.round(c[1])}, ${Math.round(c[2])}, ${Math.round(clamp(a) * 1000) / 1000})`;
}

function parsePalette(p) {
  const out = {};
  for (const key of Object.keys(p)) {
    const v = p[key];
    if (typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v)) out[key] = hexToRgb(v);
  }
  return out;
}

// A single painted mark: a rounded, slightly loaded brush dab.
function dab(ctx, x, y, len, wid, angle, color, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha = clamp(alpha);
  ctx.fillStyle = color;
  const r = Math.min(len, wid) * 0.5;
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(-len * 0.5, -wid * 0.5, len, wid, r);
  else ctx.rect(-len * 0.5, -wid * 0.5, len, wid);
  ctx.fill();
  ctx.restore();
}

function curvedStroke(ctx, pts, width, color, alpha) {
  ctx.save();
  ctx.globalAlpha = clamp(alpha);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
  }
  ctx.stroke();
  ctx.restore();
}

// --------------------------------------------------------------------- sky
function paintSky(ctx, W, hy, P, R, cfg) {
  const g = ctx.createLinearGradient(0, 0, 0, hy);
  g.addColorStop(0, css(P.skyTop));
  g.addColorStop(0.52, css(P.skyMid));
  g.addColorStop(1, css(P.skyHorizon));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, hy + 2);

  const count = Math.round(390 * (cfg.density || 1) * (0.8 + 0.4 * (cfg.horizon || 0.3)));
  for (let i = 0; i < count; i++) {
    const t = Math.pow(R(), 1.25);
    const y = t * hy;
    const x = R() * W;
    let base = mix(P.skyTop, P.skyMid, smooth(t / 0.55));
    if (t > 0.5) base = mix(P.skyMid, P.skyHorizon, smooth((t - 0.5) / 0.5));
    const roll = R();
    if (roll < 0.16) base = mix(base, P.sunGlow, 0.3 + R() * 0.3);
    else if (roll < 0.3) base = mix(base, P.reflectionTint, 0.24 + R() * 0.3);
    else if (roll < 0.4) base = mix(base, P.skyTop, 0.25 + R() * 0.3);
    const len = W * (0.022 + R() * 0.085) * (0.65 + t * 0.85);
    const wid = (5 + R() * 15) * (0.55 + t * 0.55);
    dab(ctx, x, y, len, wid, (R() - 0.5) * 0.3, css(jitter(base, R, 10, R() < 0.5 ? 1 : -1)), 0.22 + R() * 0.38);
  }

  // swelling cloud bars that cross the sky horizontally
  const bars = Math.round(26 * (cfg.density || 1));
  for (let i = 0; i < bars; i++) {
    const y = hy * (0.12 + R() * 0.7);
    const x = R() * W;
    const len = W * (0.1 + R() * 0.2);
    const wid = 10 + R() * 26;
    const t = y / hy;
    const base = t < 0.5 ? mix(P.skyTop, P.skyMid, t * 2) : mix(P.skyMid, P.skyHorizon, (t - 0.5) * 2);
    const col = mix(base, R() < 0.55 ? P.reflectionTint : P.sunGlow, 0.25 + R() * 0.35);
    dab(ctx, x, y, len, wid, (R() - 0.5) * 0.16, css(jitter(col, R, 8), 0.9), 0.13 + R() * 0.18);
  }

  // sun or veiled glow
  const sx = W * ((cfg.sunPos && cfg.sunPos[0]) || 0.25);
  const sy = hy * ((cfg.sunPos && cfg.sunPos[1]) || 0.24);
  const glowR = W * (0.18 + (cfg.horizon || 0.3) * 0.35);
  const sunOn = cfg.sun !== false;
  if (sunOn) {
    const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, glowR);
    halo.addColorStop(0, css(P.sun, 0.62));
    halo.addColorStop(0.26, css(P.sunGlow, 0.36));
    halo.addColorStop(0.62, css(P.sunGlow, 0.12));
    halo.addColorStop(1, css(P.sunGlow, 0));
    ctx.fillStyle = halo;
    ctx.fillRect(sx - glowR, sy - glowR, glowR * 2, glowR * 2);
    const disc = W * 0.014;
    for (let i = 0; i < 26; i++) {
      const a = R() * TAU;
      const rr = R() * disc * 2.2;
      const len = disc * (1.1 + R() * 1.8);
      dab(
        ctx,
        sx + Math.cos(a) * rr,
        sy + Math.sin(a) * rr,
        len,
        disc * (0.55 + R() * 0.5),
        (R() - 0.5) * 0.5,
        css(jitter(mix(P.sun, P.glint, R() * 0.5), R, 7), 0.95),
        i < 9 ? 0.8 : 0.32 + R() * 0.3
      );
    }
  } else {
    // mist mornings keep a pearly opening in the cloud
    const pearl = ctx.createRadialGradient(sx, sy * 1.25, 0, sx, sy * 1.25, glowR * 1.1);
    pearl.addColorStop(0, css(P.skyHorizon, 0.4));
    pearl.addColorStop(0.5, css(P.skyHorizon, 0.14));
    pearl.addColorStop(1, css(P.skyHorizon, 0));
    ctx.fillStyle = pearl;
    ctx.fillRect(0, 0, W, hy);
  }
}

// -------------------------------------------------------------- distant bank
function foliageClump(ctx, cx, cy, rx, ry, colors, R, count = 95, alpha = 1) {
  for (let i = 0; i < count; i++) {
    const a = R() * TAU;
    const rr = Math.pow(R(), 0.6);
    const x = cx + Math.cos(a) * rr * rx;
    const y = cy + Math.sin(a) * rr * ry;
    const base = colors[Math.floor(R() * colors.length)];
    const len = (14 + R() * 42) * (rx / 90 + 0.35);
    const wid = (6 + R() * 15) * (ry / 55 + 0.35);
    dab(ctx, x, y, len, wid, Math.PI / 2 + (R() - 0.5) * 1.3, css(jitter(base, R, 12), 0.95), (0.2 + R() * 0.4) * alpha);
  }
}

function paintBank(ctx, W, H, hy, P, R, cfg) {
  const density = cfg.density || 1;
  // far shoreline — a low, broken line of dark dabs
  const bankCols = [P.leaf, P.bridge, P.leafLight, mix(P.leaf, P.waterMid, 0.4)];
  const span = W * 1.06;
  for (let i = 0; i < Math.round(130 * density); i++) {
    const x = -W * 0.03 + R() * span;
    const y = hy - 2 + (R() - 0.5) * H * 0.018;
    const len = 10 + R() * 38;
    const wid = 6 + R() * 18;
    dab(ctx, x, y, len, wid, (R() - 0.5) * 0.35, css(jitter(bankCols[Math.floor(R() * bankCols.length)], R, 10), 0.9), 0.28 + R() * 0.4);
  }

  // side tree masses — smaller if a bridge takes the left middle
  const bridgeSpan = cfg.bridgeSpan || [0.08, 0.44];
  const clumps = cfg.bridge
    ? [
        { x: bridgeSpan[0] * W - W * 0.035, y: hy - H * 0.075, rx: W * 0.085, ry: H * 0.072, n: 96 },
        { x: bridgeSpan[1] * W + W * 0.03, y: hy - H * 0.085, rx: W * 0.09, ry: H * 0.08, n: 116 },
        { x: W * 0.76, y: hy - H * 0.042, rx: W * 0.085, ry: H * 0.036, n: 64 },
      ]
    : [
        { x: W * 0.08, y: hy - H * 0.072, rx: W * 0.09, ry: H * 0.068, n: 104 },
        { x: W * 0.28, y: hy - H * 0.038, rx: W * 0.085, ry: H * 0.036, n: 64 },
        { x: W * 0.87, y: hy - H * 0.08, rx: W * 0.105, ry: H * 0.076, n: 112 },
      ];

  clumps.forEach((cl, ci) => {
    const cols = ci === 2 && !cfg.bridge ? [P.leaf, P.leafLight, P.bridge, mix(P.leafLight, P.skyHorizon, 0.35)] : [P.leaf, P.bridge, P.leafLight, P.leaf];
    foliageClump(ctx, cl.x, cl.y, cl.rx, cl.ry, cols, R, Math.round(cl.n * density), 1);
    // trunk hints
    for (let k = 0; k < 3; k++) {
      const tx = cl.x + (R() - 0.5) * cl.rx * 1.2;
      curvedStroke(ctx, [[tx, hy + 2], [tx + (R() - 0.5) * 8, cl.y + cl.ry * 0.3], [tx + (R() - 0.5) * 14, cl.y]], 3 + R() * 3, css(mix(P.bridge, P.leaf, 0.25), 0.7), 0.32 + R() * 0.2);
    }
    // broken reflection under the clump
    for (let i = 0; i < Math.round(54 * density); i++) {
      const x = cl.x + (R() - 0.5) * cl.rx * 2.1;
      const y = hy + 5 + Math.pow(R(), 1.4) * cl.ry * 1.8;
      if (y > H) continue;
      const base = mix(P.leaf, P.waterMid, 0.35 + R() * 0.3);
      dab(ctx, x, y, 12 + R() * 34, 3 + R() * 7, (R() - 0.5) * 0.18, css(jitter(base, R, 10), 0.9), 0.14 + R() * 0.24);
    }
  });

  // wildflowers / warm flecks along the bank
  for (let i = 0; i < 24; i++) {
    const x = R() * W;
    const y = hy - H * (0.01 + R() * 0.055);
    dab(ctx, x, y, 5 + R() * 9, 3 + R() * 5, R() * TAU, css(jitter(P.blossom, R, 10), 0.8), 0.26 + R() * 0.24);
  }
}

// ------------------------------------------------------------------ water
function paintWater(ctx, W, H, hy, P, R, cfg) {
  const wh = H - hy;
  const top = mix(P.reflectionTint, P.skyHorizon, 0.35);
  const g = ctx.createLinearGradient(0, hy, 0, H);
  g.addColorStop(0, css(top));
  g.addColorStop(0.24, css(mix(P.waterShallow, P.reflectionTint, 0.34)));
  g.addColorStop(0.58, css(P.waterMid));
  g.addColorStop(1, css(P.waterDeep));
  ctx.fillStyle = g;
  ctx.fillRect(0, hy, W, wh);

  const density = cfg.density || 1;
  const count = Math.round(1420 * density);
  for (let i = 0; i < count; i++) {
    const t = Math.pow(R(), 0.86);
    const y = hy + 1 + t * (wh - 1);
    const x = R() * W;
    const persp = 0.48 + t * 1.2;
    const len = W * (0.018 + R() * 0.088) * persp;
    const wid = (3.4 + R() * 8.5) * (0.52 + t * 0.85);
    const roll = R();
    let base;
    if (roll < 0.3) base = mix(P.waterDeep, P.waterMid, 0.25 + R() * 0.6);
    else if (roll < 0.56) base = mix(P.waterMid, P.waterShallow, 0.25 + R() * 0.65);
    else if (roll < 0.78) base = mix(P.waterShallow, P.reflectionTint, 0.2 + R() * 0.65);
    else if (roll < 0.92) base = mix(P.reflectionTint, P.skyHorizon, R() * 0.35);
    else base = mix(P.glint, P.reflectionTint, 0.3);
    if (t < 0.22) base = mix(base, P.skyHorizon, (0.22 - t) * 2.1);
    const a = roll >= 0.92 ? 0.16 + R() * 0.28 : 0.19 + R() * 0.28;
    const ang = (R() - 0.5) * 0.085 + Math.sin(x * 0.008 + y * 0.02) * 0.035;
    dab(ctx, x, y, len, wid, ang, css(jitter(base, R, 11, R() < 0.35 ? 1 : 0)), a);
  }

  // shimmer column under the sun
  if (cfg.reflectionColumn && cfg.sun !== false) {
    const sx = W * ((cfg.sunPos && cfg.sunPos[0]) || 0.25);
    const glint = mix(P.glint, P.sun, 0.55);
    const colCount = Math.round(260 * density);
    for (let i = 0; i < colCount; i++) {
      const t = Math.pow(R(), 0.82);
      const y = hy + 3 + t * (wh - 3);
      const centre = sx + Math.sin(t * 5.2 + 0.8) * W * 0.02 - W * 0.015 * t;
      const spread = W * (0.022 + t * 0.085);
      const x = centre + (R() - 0.5) * spread * 2.2;
      const len = W * (0.018 + R() * 0.075) * (0.55 + t * 1.25);
      const wid = (3.6 + R() * 7.5) * (0.65 + t * 0.8);
      const base = mix(glint, R() < 0.3 ? P.sunGlow : P.glint, R() * 0.45);
      dab(ctx, x, y, len, wid, (R() - 0.5) * 0.055, css(jitter(base, R, 8), 0.95), (0.14 + R() * 0.32) * (1 - t * 0.36));
    }
  }

  // fine ripple glints
  const glints = Math.round(110 * density);
  for (let i = 0; i < glints; i++) {
    const t = Math.pow(R(), 0.72);
    const y = hy + 6 + t * (wh - 10);
    const x = R() * W;
    const len = W * (0.012 + R() * 0.052) * (0.5 + t * 1.2);
    dab(ctx, x, y, len, 2 + R() * 4.5 * (0.6 + t), (R() - 0.5) * 0.05, css(P.glint, 0.9), 0.15 + R() * 0.27);
  }
}

// ------------------------------------------------------------------ bridge
function paintBridge(ctx, W, H, hy, P, R, cfg) {
  const [f0, f1] = cfg.bridgeSpan || [0.08, 0.44];
  const x0 = W * f0;
  const x1 = W * f1;
  const span = x1 - x0;
  const baseY = hy + H * 0.002;
  const peak = hy - H * (cfg.bridgeHeight || 0.06);
  const railH = Math.max(7, span * 0.05);
  const yAt = (t) => baseY - Math.sin(Math.PI * t) * (baseY - peak);
  const slope = (t) => Math.atan2(-Math.cos(Math.PI * t) * Math.PI * (baseY - peak), span);

  const deckCols = [P.bridge, mix(P.bridge, P.leaf, 0.35), mix(P.bridge, P.waterDeep, 0.3)];

  // soft blue-green shadow under the arch
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = css(mix(P.bridge, P.waterMid, 0.25));
  ctx.beginPath();
  ctx.ellipse((x0 + x1) / 2, hy + 2, span * 0.5, H * 0.02, 0, 0, Math.PI);
  ctx.fill();
  ctx.restore();

  // deck — layered loaded dabs following the arch
  const deckN = Math.round(span * 1.9);
  for (let i = 0; i < deckN; i++) {
    const t = i / (deckN - 1);
    const x = x0 + span * t;
    const y = yAt(t);
    dab(ctx, x, y + (R() - 0.5) * 3, span * (0.028 + R() * 0.02), 7 + R() * 5, slope(t) + (R() - 0.5) * 0.18, css(jitter(deckCols[Math.floor(R() * deckCols.length)], R, 9), 0.95), 0.56 + R() * 0.34);
  }

  // top rail
  const railN = Math.round(span * 1.4);
  for (let i = 0; i < railN; i++) {
    const t = 0.02 + (i / (railN - 1)) * 0.96;
    const x = x0 + span * t;
    const y = yAt(t) - railH;
    dab(ctx, x, y, span * 0.03, 3.5 + R() * 2.6, slope(t) + (R() - 0.5) * 0.2, css(jitter(mix(P.bridge, P.leaf, 0.5), R, 9), 0.9), 0.45 + R() * 0.3);
  }

  // posts and faint criss-cross lattice
  const posts = 10;
  for (let k = 0; k < posts; k++) {
    const t = 0.07 + (k / (posts - 1)) * 0.86;
    const x = x0 + span * t;
    const yD = yAt(t);
    const yR = yD - railH;
    dab(ctx, x, (yD + yR) / 2, 3 + R() * 2.2, railH + 3, 0.04 + (R() - 0.5) * 0.08, css(jitter(deckCols[0], R, 8), 0.9), 0.45 + R() * 0.22);
    if (k < posts - 1) {
      const t2 = 0.07 + ((k + 0.55) / (posts - 1)) * 0.86;
      const x2 = x0 + span * t2;
      const yD2 = yAt(t2) - railH * 0.3;
      curvedStroke(ctx, [[x, yR + 2], [x2, yD2], [x2, yD2]], 1.5 + R(), css(mix(P.bridge, P.leaf, 0.35), 0.7), 0.24 + R() * 0.14);
    }
  }

  // foliage spilling over the bridge ends
  const endCols = [P.leaf, P.leafLight, P.bridge, mix(P.leafLight, P.skyHorizon, 0.28)];
  foliageClump(ctx, x0 - span * 0.05, hy - H * 0.035, W * 0.065, H * 0.052, endCols, R, 72, 1);
  foliageClump(ctx, x1 + span * 0.03, hy - H * 0.045, W * 0.07, H * 0.058, endCols, R, 86, 1);

  // reflection — a shorter, broken mirror image in water
  const mirrorN = Math.round(span * 1.6);
  for (let i = 0; i < mirrorN; i++) {
    const t = R();
    const x = x0 + span * (0.04 + t * 0.92) + (R() - 0.5) * 8;
    const y = hy + 8 + Math.sin(Math.PI * t) * (baseY - yAt(t)) * 0.68 + R() * H * 0.028;
    if (y > H - 2) continue;
    const base = mix(P.bridge, P.waterMid, 0.35 + R() * 0.35);
    dab(ctx, x, y, span * (0.022 + R() * 0.034), 3 + R() * 5, (R() - 0.5) * 0.12, css(jitter(base, R, 9), 0.9), 0.15 + R() * 0.24);
  }
}

// ------------------------------------------------------------------ willow
function paintWillow(ctx, W, H, P, R, cfg) {
  const mode = cfg.willow;
  if (!mode) return;
  const heavy = mode === 'heavy';
  const sparse = mode === 'sparse';
  const sides = mode === 'left' ? [-1] : mode === 'right' ? [1] : [-1, 1];
  const perSide = sparse ? 7 : heavy ? 17 : 11;
  const reachBase = H * (cfg.willowReach || 0.52);

  sides.forEach((side) => {
    for (let s = 0; s < perSide; s++) {
      const topX = side < 0 ? R() * W * 0.25 - W * 0.015 : W - R() * W * 0.25 + W * 0.015;
      const reach = reachBase * (0.55 + R() * 0.58);
      const drift = -side * (W * (0.035 + R() * 0.12));
      const bend = (R() - 0.5) * W * 0.045;
      const startY = -H * 0.03 - R() * H * 0.02;

      const pt = (t) => [
        topX + drift * Math.pow(t, 1.45) + Math.sin(t * Math.PI) * bend,
        startY + reach * t,
      ];

      // thin stem
      const pts = [];
      for (let k = 0; k <= 8; k++) pts.push(pt(k / 8));
      curvedStroke(ctx, pts, 1.4 + R() * 1.4, css(mix(P.leaf, P.leafLight, 0.3), 0.6), 0.3 + R() * 0.16);

      // leaves draped down the strand
      const leaves = Math.round((heavy ? 52 : 36) * (0.8 + R() * 0.5));
      for (let i = 0; i < leaves; i++) {
        const t = 0.025 + Math.pow(R(), 0.85) * 0.97;
        const q = pt(t);
        const x = q[0] + (R() - 0.5) * W * 0.04;
        const y = q[1] + (R() - 0.5) * H * 0.015;
        const roll = R();
        let base = mix(P.leaf, P.leafLight, 0.15 + R() * 0.7);
        if (roll < 0.14) base = mix(P.leafLight, P.skyHorizon, 0.35);
        else if (roll < 0.26) base = mix(P.leaf, P.waterDeep, 0.35);
        const len = W * (0.018 + R() * 0.03);
        const wid = len * (0.26 + R() * 0.22);
        const ang = Math.PI / 2 + drift * 0.0024 + (R() - 0.5) * 0.95;
        dab(ctx, x, y, len, wid, ang, css(jitter(base, R, 10), 0.95), 0.32 + R() * 0.46);
        if (R() < 0.2) {
          dab(ctx, x + len * 0.28, y + len * 0.14, len * 0.7, wid * 0.72, ang + 0.35, css(mix(base, P.waterDeep, 0.35)), 0.28 + R() * 0.2);
        }
      }
    }

    // a soft veil of shadow leaves inside each corner
    for (let i = 0; i < (sparse ? 12 : 24); i++) {
      const x = side < 0 ? R() * W * 0.19 : W - R() * W * 0.19;
      const y = R() * H * 0.24;
      const col = mix(P.leaf, P.waterDeep, 0.2 + R() * 0.3);
      dab(ctx, x, y, W * (0.025 + R() * 0.04), W * (0.012 + R() * 0.018), Math.PI / 2 + (R() - 0.5) * 0.9, css(col, 0.9), 0.13 + R() * 0.18);
    }
  });
}

// ------------------------------------------------------------------- lilies
function drawPad(ctx, cx, cy, rx, ry, P, R) {
  // shadow slipping out from under the pad
  ctx.save();
  ctx.globalAlpha = 0.24;
  ctx.fillStyle = css(P.waterDeep);
  ctx.beginPath();
  ctx.ellipse(cx + rx * 0.12, cy + ry * 0.24, rx * 1.03, ry * 0.95, 0, 0, TAU);
  ctx.fill();
  ctx.restore();

  const notch = R() * TAU;
  const notchHalf = 0.16 + R() * 0.1;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((R() - 0.5) * 0.5);
  ctx.scale(1, ry / rx);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, rx, notch + notchHalf, notch + TAU - notchHalf);
  ctx.closePath();
  ctx.clip();

  const g = ctx.createRadialGradient(-rx * 0.28, -rx * 0.3, rx * 0.06, 0, 0, rx * 1.04);
  g.addColorStop(0, css(mix(P.pad, P.padLight, 0.36)));
  g.addColorStop(0.56, css(P.pad));
  g.addColorStop(1, css(P.padDark));
  ctx.fillStyle = g;
  ctx.fillRect(-rx * 1.2, -rx * 1.2, rx * 2.4, rx * 2.4);

  const marks = 36 + Math.floor(R() * 22);
  for (let i = 0; i < marks; i++) {
    const a = R() * TAU;
    const rr = Math.sqrt(R()) * rx * 0.86;
    const len = rx * (0.24 + R() * 0.5);
    const wid = rx * (0.07 + R() * 0.11);
    const roll = R();
    let base;
    if (roll < 0.28) base = P.padDark;
    else if (roll < 0.58) base = P.pad;
    else if (roll < 0.82) base = P.padLight;
    else if (roll < 0.93) base = mix(P.padLight, P.blossom, 0.28);
    else base = mix(P.pad, P.glint, 0.28);
    dab(ctx, Math.cos(a) * rr, Math.sin(a) * rr, len, wid, a + (R() - 0.5) * 0.45, css(jitter(base, R, 10, R() < 0.3 ? 1 : 0)), 0.26 + R() * 0.36);
  }

  // veins
  ctx.strokeStyle = css(P.padDark, 0.32);
  ctx.lineWidth = Math.max(1.2, rx * 0.026);
  ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + R() * 0.3;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * rx * 0.08, Math.sin(a) * rx * 0.08);
    ctx.quadraticCurveTo(Math.cos(a + 0.12) * rx * 0.5, Math.sin(a + 0.12) * rx * 0.5, Math.cos(a) * rx * 0.86, Math.sin(a) * rx * 0.86);
    ctx.stroke();
  }

  // rim light
  const rimN = 20;
  for (let i = 0; i < rimN; i++) {
    const a = notch + notchHalf + 0.08 + R() * (TAU - notchHalf * 2 - 0.16);
    const rr = rx * (0.82 + R() * 0.12);
    dab(ctx, Math.cos(a) * rr, Math.sin(a) * rr, rx * (0.18 + R() * 0.22), rx * (0.045 + R() * 0.05), a + Math.PI / 2 + (R() - 0.5) * 0.4, css(jitter(R() < 0.7 ? P.padLight : P.glint, R, 10), 0.95), 0.32 + R() * 0.4);
  }
  ctx.restore();
}

function drawBlossom(ctx, cx, cy, size, P, R, openness = 1) {
  // shadow cup on the water
  ctx.save();
  ctx.globalAlpha = 0.22;
  ctx.fillStyle = css(P.waterDeep);
  ctx.beginPath();
  ctx.ellipse(cx + size * 0.1, cy + size * 0.22, size * 0.85, size * 0.36, 0, 0, TAU);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1, 0.72);
  const outer = 7 + Math.floor(R() * 4);
  const petalCols = [P.blossomAlt, P.blossom, mix(P.blossom, P.glint, 0.45), mix(P.blossom, P.blossomAlt, 0.5)];

  // back row
  for (let i = 0; i < outer; i++) {
    const a = (i / outer) * TAU + R() * 0.32;
    const len = size * (0.62 + R() * 0.34);
    const wid = size * (0.24 + R() * 0.14);
    const dist = size * (0.34 + R() * 0.16) * openness;
    const col = mix(P.blossom, P.blossomAlt, 0.15 + R() * 0.45);
    dab(ctx, Math.cos(a) * dist, Math.sin(a) * dist, len, wid, a, css(jitter(col, R, 8, 1), 0.95), 0.58 + R() * 0.28);
  }
  // front row, tighter and brighter
  const inner = Math.round(outer * 0.66);
  for (let i = 0; i < inner; i++) {
    const a = (i / inner) * TAU + R() * 0.4 + 0.3;
    const len = size * (0.48 + R() * 0.24);
    const wid = size * (0.2 + R() * 0.12);
    const dist = size * (0.16 + R() * 0.12);
    const col = petalCols[Math.floor(R() * petalCols.length)];
    dab(ctx, Math.cos(a) * dist, Math.sin(a) * dist, len, wid, a, css(jitter(col, R, 7, 1), 0.96), 0.7 + R() * 0.24);
  }
  // warm heart
  for (let i = 0; i < 6; i++) {
    const a = R() * TAU;
    const rr = R() * size * 0.13;
    dab(ctx, Math.cos(a) * rr, Math.sin(a) * rr, size * (0.11 + R() * 0.1), size * (0.07 + R() * 0.06), a, css(jitter(P.stamen, R, 8), 0.95), 0.65 + R() * 0.3);
  }
  ctx.restore();
}

function paintLilies(ctx, W, H, hy, P, R, cfg) {
  const wh = H - hy;
  const unit = W / 800;
  const bias = cfg.padBias || 'balanced';
  const blossomRate = cfg.blossomRate ?? 0.4;

  // curated clusters, expressed in normalised water coordinates [x, t]
  let clusters = [
    [0.77, 0.63, 1.15],
    [0.25, 0.4, 0.85],
    [0.58, 0.3, 0.7],
    [0.32, 0.82, 1.05],
    [0.57, 0.89, 0.72],
    [0.87, 0.3, 0.62],
    [0.12, 0.63, 0.74],
    [0.46, 0.55, 0.6],
  ];
  if (bias === 'right') clusters = clusters.filter((c) => c[0] > 0.36 || c[2] > 0.9);
  else if (bias === 'left') clusters = clusters.filter((c) => c[0] < 0.68 || c[2] > 0.9);
  if (cfg.padCount < 0.8) clusters = clusters.slice(0, 6);

  clusters.forEach(([nx, nt, scale]) => {
    const n = 2 + Math.floor(R() * 3);
    const baseX = nx * W;
    const baseY = hy + nt * wh;
    const baseScale = scale * (0.72 + (cfg.padCount || 1) * 0.32);
    const baseR = W * 0.047 * baseScale;
    for (let i = 0; i < n; i++) {
      const spread = baseR * 1.9;
      const cx = clamp(baseX + (R() - 0.5) * spread * 2, baseR * 1.25, W - baseR * 1.25);
      const cy = clamp(baseY + (R() - 0.5) * spread * 1.15, hy + baseR * 0.34, H - baseR * 0.36);
      const rx = baseR * (0.7 + R() * 0.58);
      const ry = rx * (0.34 + R() * 0.07);
      drawPad(ctx, cx, cy, rx, ry, P, R);
      if (R() < blossomRate * (0.65 + baseScale * 0.36)) {
        const bx = cx + rx * (R() - 0.5) * 0.9;
        const by = cy - ry * (0.12 + R() * 0.28);
        const size = rx * (0.32 + R() * 0.2);
        drawBlossom(ctx, bx, by, size, P, R, 0.86 + R() * 0.22);
      }
    }
  });

  // loose petals and a few small far pads for depth
  for (let i = 0; i < 12; i++) {
    const t = 0.12 + R() * 0.8;
    const x = R() * W;
    const y = hy + t * wh;
    const sz = W * (0.008 + R() * 0.009);
    dab(ctx, x, y, sz * 2.2, sz, (R() - 0.5) * 0.7, css(jitter(R() < 0.6 ? P.blossom : P.blossomAlt, R, 8, 1), 0.95), 0.45 + R() * 0.32);
  }

  if (cfg.singleHeroBloom) {
    // plate 6: one open lily as the still point of the picture
    const cx = W * 0.63;
    const cy = hy + wh * 0.68;
    drawPad(ctx, cx + W * 0.05, cy + H * 0.012, W * 0.105, W * 0.042, P, R);
    drawPad(ctx, cx - W * 0.065, cy + H * 0.038, W * 0.07, W * 0.028, P, R);
    drawBlossom(ctx, cx, cy, W * 0.062, P, R, 1.08);
  }
}

// --------------------------------------------------------------- finishing
function paintFinish(ctx, W, H, P, R, cfg) {
  // veil of mist
  if (cfg.mistVeil) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, css(P.fog, 0));
    g.addColorStop(0.42, css(P.fog, cfg.mistVeil));
    g.addColorStop(0.58, css(P.fog, cfg.mistVeil * 0.72));
    g.addColorStop(1, css(P.fog, cfg.mistVeil * 0.12));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 70; i++) {
      const y = H * (0.1 + R() * 0.52);
      const x = R() * W;
      dab(ctx, x, y, W * (0.06 + R() * 0.14), 8 + R() * 22, (R() - 0.5) * 0.06, css(jitter(P.fog, R, 7), 0.9), 0.05 + R() * 0.09);
    }
  }

  // edge vignette, kept cool and never black
  const vig = cfg.vignette ?? 0.24;
  const v = ctx.createRadialGradient(W * 0.5, H * 0.47, Math.min(W, H) * 0.24, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
  v.addColorStop(0, 'rgba(9, 17, 29, 0)');
  v.addColorStop(0.7, `rgba(9, 17, 29, ${vig * 0.32})`);
  v.addColorStop(1, `rgba(9, 17, 29, ${vig})`);
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);

  // sparse film of paint flecks
  for (let i = 0; i < 80; i++) {
    const x = R() * W;
    const y = R() * H;
    const col = R() < 0.5 ? P.glint : R() < 0.8 ? P.blossomAlt : P.skyHorizon;
    dab(ctx, x, y, 1.5 + R() * 4.5, 1 + R() * 2.4, R() * TAU, css(col, 0.85), 0.08 + R() * 0.18);
  }
}

// ------------------------------------------------------------- public API
export function paintPondScene(canvas, { palette, config = {}, width, height }) {
  const W = Math.round(width || canvas.width);
  const H = Math.round(height || canvas.height);
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const P = parsePalette(palette);
  const R = mulberry32((config.seed || 1) * 7919 + 13);
  const cfg = { horizon: 0.32, density: 1, padCount: 1, blossomRate: 0.4, ...config };
  const hy = Math.round(H * clamp(cfg.horizon, 0.12, 0.62));
  ctx.clearRect(0, 0, W, H);
  paintSky(ctx, W, hy, P, R, cfg);
  paintWater(ctx, W, H, hy, P, R, cfg);
  paintBank(ctx, W, H, hy, P, R, cfg);
  if (cfg.bridge) paintBridge(ctx, W, H, hy, P, R, cfg);
  paintWillow(ctx, W, H, P, R, cfg);
  paintLilies(ctx, W, H, hy, P, R, cfg);
  paintFinish(ctx, W, H, P, R, cfg);
  return { width: W, height: H };
}

const artCache = new Map();

export function getArtDataURL(key, options) {
  if (artCache.has(key)) return artCache.get(key);
  const c = document.createElement('canvas');
  paintPondScene(c, options);
  const url = c.toDataURL('image/jpeg', 0.9);
  artCache.set(key, url);
  return url;
}

export function getPlateURL(plate) {
  return getArtDataURL(`plate:${plate.id}`, {
    palette: plate.palette,
    config: { seed: 1, ...plate.art, seed: plate.art.seed },
    width: 840,
    height: 1050,
  });
}

// Chronicle studies are 4:3 landscapes.
export function getStudyURL(hour, palette) {
  return getArtDataURL(`study:${hour.id}`, {
    palette,
    config: { ...hour.art },
    width: 800,
    height: 600,
  });
}
