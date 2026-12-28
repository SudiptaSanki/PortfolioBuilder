// Procedural risograph plate painter — six comic plates, each drawn as three separate ink
// layers (yellow, pink, blue) with halftone screens and hand-cut masks, then composited at
// draw time with toggleable drums and a live misregistration offset.
// Nothing here is a photograph: every mark is Canvas 2D.
import { TAU, clamp, rng } from './util.js';

export const INK = {
  pink: '#FF48B0',
  blue: '#0078BF',
  yellow: '#FFE800',
  green: '#00A95C',
  paper: '#F1F3F2',
};

const DW = 1000;
const DH = 723;
const LW = 820;
const LH = 593;

/* ------------------------------------------------------------------ primitives */

function rr(g, x, y, w, h, r) {
  const k = Math.max(0, Math.min(r, w / 2, h / 2));
  g.beginPath();
  g.moveTo(x + k, y);
  g.lineTo(x + w - k, y);
  g.quadraticCurveTo(x + w, y, x + w, y + k);
  g.lineTo(x + w, y + h - k);
  g.quadraticCurveTo(x + w, y + h, x + w - k, y + h);
  g.lineTo(x + k, y + h);
  g.quadraticCurveTo(x, y + h, x, y + h - k);
  g.lineTo(x, y + k);
  g.quadraticCurveTo(x, y, x + k, y);
  g.closePath();
}
function rect(g, x, y, w, h) {
  g.beginPath();
  g.rect(x, y, w, h);
}
function poly(g, pts) {
  g.beginPath();
  g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i += 1) g.lineTo(pts[i][0], pts[i][1]);
  g.closePath();
}
function circ(g, x, y, r) {
  g.beginPath();
  g.arc(x, y, Math.max(0.01, r), 0, TAU);
}
function ell(g, x, y, rx, ry) {
  g.beginPath();
  g.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), 0, 0, TAU);
}
function fill(g, color, pathFn) {
  g.save();
  g.fillStyle = color;
  g.beginPath();
  pathFn(g);
  g.fill();
  g.restore();
}
function cut(g, pathFn) {
  g.save();
  g.globalCompositeOperation = 'destination-out';
  g.fillStyle = '#000';
  g.beginPath();
  pathFn(g);
  g.fill();
  g.restore();
}
function cutRect(g, x, y, w, h) {
  cut(g, (c) => rect(c, x, y, w, h));
}
function stroke(g, color, lw, pathFn, cap = 'round') {
  g.save();
  g.strokeStyle = color;
  g.lineWidth = lw;
  g.lineCap = cap;
  g.lineJoin = 'round';
  g.beginPath();
  pathFn(g);
  g.stroke();
  g.restore();
}
function line(g, x1, y1, x2, y2) {
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
}

// Dot screen inside an arbitrary bounding box. `taper(x, y)` returns the dot radius;
// `clip` (optional) is a path builder used as a clip.
function dotRaw(g, color, { gap = 9, r = 2.7, angle = 0.55, box = [0, 0, DW, DH], taper = null }) {
  g.fillStyle = color;
  const cx = box[0] + box[2] / 2;
  const cy = box[1] + box[3] / 2;
  const rad = Math.hypot(box[2], box[3]) / 2 + gap;
  const cs = Math.cos(angle);
  const sn = Math.sin(angle);
  const n = Math.ceil(rad / gap);
  const x0 = box[0] - gap;
  const x1 = box[0] + box[2] + gap;
  const y0 = box[1] - gap;
  const y1 = box[1] + box[3] + gap;
  for (let j = -n; j <= n; j += 1) {
    for (let i = -n; i <= n; i += 1) {
      const x = cx + i * gap * cs - j * gap * sn;
      const y = cy + i * gap * sn + j * gap * cs;
      if (x < x0 || x > x1 || y < y0 || y > y1) continue;
      const rr2 = taper ? taper(x, y) : r;
      if (rr2 <= 0.22) continue;
      g.beginPath();
      g.arc(x, y, rr2, 0, TAU);
      g.fill();
    }
  }
}
function dotBox(g, color, box, opts = {}) {
  dotRaw(g, color, Object.assign({ box }, opts));
}
function dotShape(g, color, pathFn, box, opts = {}) {
  g.save();
  pathFn(g);
  g.clip();
  dotRaw(g, color, Object.assign({ box }, opts));
  g.restore();
}
const lin = (x, y, lo, hi, v0, v1) => clamp(v0 + ((v1 - v0) * (y - lo)) / (hi - lo), 0, 99);

// Punch fine ink voids so every layer reads as riso ink rather than vector flat colour.
function finish(g, seed) {
  const rnd = rng(seed);
  g.save();
  g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 1500; i += 1) {
    const x = rnd() * DW;
    const y = rnd() * DH;
    const s = 0.6 + rnd() * 1.5;
    g.fillStyle = `rgba(0,0,0,${(0.22 + rnd() * 0.5).toFixed(2)})`;
    g.beginPath();
    g.arc(x, y, s, 0, TAU);
    g.fill();
  }
  // a few horizontal press streaks
  for (let i = 0; i < 26; i += 1) {
    const y = rnd() * DH;
    const x = rnd() * DW;
    const w = 40 + rnd() * 160;
    g.fillStyle = `rgba(0,0,0,${(0.16 + rnd() * 0.22).toFixed(2)})`;
    g.fillRect(x, y, w, 0.9 + rnd() * 1.2);
  }
  g.restore();
}

function makeLayer(seed, draw) {
  const c = document.createElement('canvas');
  c.width = LW;
  c.height = LH;
  const g = c.getContext('2d');
  g.setTransform(LW / DW, 0, 0, LH / DH, 0, 0);
  g.lineCap = 'round';
  g.lineJoin = 'round';
  draw(g);
  finish(g, seed);
  return c;
}

// A wavy row of scallops across the full width (used for sea and wake lines).
function scallopRow(g, y, { step = 56, amp = 13, phase = 0 } = {}) {
  g.beginPath();
  for (let x = -step + phase; x < DW + step; x += step) {
    g.moveTo(x, y);
    g.quadraticCurveTo(x + step / 2, y - amp, x + step, y);
  }
}
function crossKey(g, x, y, s, lw = 4) {
  stroke(g, g.strokeStyle || INK.blue, lw, (c) => {
    c.beginPath();
    c.moveTo(x - s, y);
    c.lineTo(x + s, y);
    c.moveTo(x, y - s);
    c.lineTo(x, y + s);
  });
}

/* ================================================================== PLATE 01 — NIGHT BUS */

function nightbusBlue(g) {
  const C = INK.blue;
  // sky halftone, heaviest at the top
  dotBox(g, C, [0, 0, DW, 470], {
    gap: 9, angle: 0.5,
    taper: (x, y) => lin(y, 0, 452, 3.4, 0.9),
  });
  // skyline
  fill(g, C, (c) => poly(c, [[34, 470], [34, 356], [112, 356], [112, 470]]));
  fill(g, C, (c) => poly(c, [[112, 470], [112, 312], [168, 312], [168, 292], [196, 292], [196, 312], [232, 312], [232, 470]]));
  fill(g, C, (c) => poly(c, [[232, 470], [232, 378], [296, 378], [296, 470]]));
  fill(g, C, (c) => poly(c, [[742, 470], [742, 330], [790, 330], [790, 300], [806, 286], [822, 300], [822, 330], [872, 330], [872, 470]]));
  fill(g, C, (c) => poly(c, [[872, 470], [872, 356], [940, 356], [940, 340], [968, 340], [968, 470]]));
  // water tower on the tall block
  fill(g, C, (c) => rect(c, 140, 262, 54, 34));
  fill(g, C, (c) => poly(c, [[136, 264], [167, 240], [198, 264]]));
  stroke(g, C, 4, (c) => { line(c, 148, 296, 142, 314); line(c, 186, 296, 192, 314); });
  // antenna
  stroke(g, C, 4, (c) => line(c, 950, 340, 950, 300));
  // bridge deck + railing
  fill(g, C, (c) => rect(c, 0, 540, DW, 36));
  fill(g, C, (c) => rect(c, 0, 470, DW, 10));
  fill(g, C, (c) => rect(c, 0, 506, DW, 6));
  for (let x = 26; x < DW; x += 62) fill(g, C, (c) => rect(c, x, 472, 8, 70));
  // road
  fill(g, C, (c) => rect(c, 0, 576, DW, 147));
  [40, 232, 424, 616, 808].forEach((x) => cut(g, (c) => rr(c, x, 664, 112, 12, 5)));
  // sidewalk hatch left of the bus
  stroke(g, C, 3, (c) => {
    for (let i = 0; i < 9; i += 1) line(c, 20 + i * 26, 600, 46 + i * 26, 660);
  });
  // streetlamp poles
  fill(g, C, (c) => rect(c, 896, 228, 10, 346));
  stroke(g, C, 9, (c) => { c.beginPath(); c.moveTo(901, 232); c.quadraticCurveTo(898, 208, 856, 212); });
  fill(g, C, (c) => rect(c, 58, 252, 10, 322));
  stroke(g, C, 9, (c) => { c.beginPath(); c.moveTo(63, 256); c.quadraticCurveTo(66, 232, 106, 236); });
  // power line
  stroke(g, C, 3.5, (c) => { c.beginPath(); c.moveTo(0, 214); c.quadraticCurveTo(300, 150, 470, 200); c.quadraticCurveTo(740, 262, DW, 196); });

  // bus body
  fill(g, C, (c) => rr(c, 300, 318, 452, 246, 34));
  // windshield + windows + hubs + rear vent, cut out
  cut(g, (c) => rr(c, 318, 344, 80, 104, 10));
  cut(g, (c) => rr(c, 410, 344, 64, 92, 10));
  cut(g, (c) => rr(c, 486, 344, 64, 92, 10));
  cut(g, (c) => rr(c, 562, 344, 64, 92, 10));
  cut(g, (c) => rr(c, 640, 344, 76, 92, 10));
  cut(g, (c) => rr(c, 668, 470, 54, 40, 6));
  // side stripe + roof trim left un-inked so the pink drum prints them clean
  cut(g, (c) => rr(c, 300, 458, 452, 26, 7));
  cut(g, (c) => rr(c, 330, 328, 392, 8, 4));
  // lane dashes cut from the road so the yellow drum prints them
  // wheels
  fill(g, C, (c) => circ(c, 388, 566, 44));
  fill(g, C, (c) => circ(c, 664, 566, 44));
  cut(g, (c) => circ(c, 388, 566, 18));
  cut(g, (c) => circ(c, 664, 566, 18));
  // door seam + body seam
  cutRect(g, 656, 458, 3, 104);
  // keyline border
  g.save();
  g.strokeStyle = C;
  g.lineWidth = 5;
  g.strokeRect(24, 24, DW - 48, DH - 48);
  g.restore();
}

function nightbusPink(g) {
  const C = INK.pink;
  // side stripe
  fill(g, C, (c) => rr(c, 300, 458, 452, 26, 7));
  // roof trim
  fill(g, C, (c) => rr(c, 330, 328, 392, 8, 4));
  // passenger silhouette in window 2, driver in the windshield
  fill(g, C, (c) => circ(c, 520, 392, 15));
  fill(g, C, (c) => rr(c, 494, 412, 52, 30, 12));
  fill(g, C, (c) => circ(c, 356, 398, 14));
  fill(g, C, (c) => rr(c, 330, 418, 52, 26, 10));
  // rear light
  fill(g, C, (c) => rr(c, 746, 470, 10, 24, 4));
  // rain
  const rnd = rng(5101);
  g.save();
  g.strokeStyle = C;
  g.lineCap = 'round';
  for (let i = 0; i < 96; i += 1) {
    const x = rnd() * 1040 - 20;
    const y = 20 + rnd() * 450;
    const len = 20 + rnd() * 28;
    g.lineWidth = 1.7 + rnd() * 1.3;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x - 9, y + len);
    g.stroke();
  }
  g.restore();
  // cloud top right
  dotShape(g, C, (c) => {
    c.beginPath();
    c.ellipse(770, 104, 88, 40, 0, 0, TAU);
    c.ellipse(848, 88, 70, 44, 0, 0, TAU);
    c.ellipse(920, 108, 80, 36, 0, 0, TAU);
    c.rect(690, 104, 310, 40);
  }, [680, 40, 320, 120], { gap: 8, r: 2.9, angle: 0.7 });
  // headlight bounce on the road / wet reflection
  dotBox(g, C, [306, 588, 420, 58], {
    gap: 9, r: 2.6,
    taper: (x, y) => lin(y, 586, 646, 3.1, 0.6),
  });
}

function nightbusYellow(g) {
  const C = INK.yellow;
  // moon
  fill(g, C, (c) => circ(c, 150, 128, 62));
  cut(g, (c) => { circ(c, 126, 112, 14); c.fill(); circ(c, 172, 148, 19); c.fill(); circ(c, 160, 100, 8); c.fill(); });
  dotShape(g, C, (c) => { c.beginPath(); c.arc(150, 128, 108, 0, TAU); c.arc(150, 128, 66, 0, TAU, true); }, [36, 14, 228, 228], { gap: 8, r: 2.2, angle: 0.3 });
  // stars
  const rnd = rng(5207);
  for (let i = 0; i < 24; i += 1) {
    const x = 30 + rnd() * 940;
    const y = 30 + rnd() * 250;
    if (Math.hypot(x - 150, y - 128) < 120) continue;
    fill(g, C, (c) => circ(c, x, y, 2.6 + rnd() * 2.2));
  }
  // bus windows
  fill(g, C, (c) => rr(c, 318, 344, 80, 104, 10));
  fill(g, C, (c) => rr(c, 410, 344, 64, 92, 10));
  fill(g, C, (c) => rr(c, 486, 344, 64, 92, 10));
  fill(g, C, (c) => rr(c, 562, 344, 64, 92, 10));
  fill(g, C, (c) => rr(c, 640, 344, 76, 92, 10));
  // engine vent
  fill(g, C, (c) => rr(c, 668, 470, 54, 40, 6));
  // headlight lamp + beam
  fill(g, C, (c) => circ(c, 302, 508, 11));
  dotShape(g, C, (c) => poly(c, [[300, 486], [16, 536], [16, 696], [300, 544]]), [16, 486, 290, 214], {
    gap: 8, angle: 0.35,
    taper: (x) => clamp(((x - 16) / 284) * 3.3, 0.7, 3.3),
  });
  // streetlamp halos and heads
  fill(g, C, (c) => rr(c, 836, 210, 40, 16, 7));
  dotShape(g, C, (c) => { c.beginPath(); c.arc(856, 224, 86, 0, TAU); c.arc(856, 224, 16, 0, TAU, true); }, [766, 134, 180, 180], { gap: 8, r: 2.4, angle: 0.2 });
  fill(g, C, (c) => rr(c, 86, 234, 40, 16, 7));
  dotShape(g, C, (c) => { c.beginPath(); c.arc(106, 248, 86, 0, TAU); c.arc(106, 248, 16, 0, TAU, true); }, [16, 158, 180, 180], { gap: 8, r: 2.4, angle: 0.2 });
  // lit windows in the skyline
  [[62, 380, 20, 26], [62, 424, 20, 26], [148, 336, 18, 24], [200, 420, 18, 24], [766, 350, 16, 22], [800, 350, 16, 22], [900, 392, 18, 24], [900, 432, 18, 24]].forEach(([x, y, w, h]) => fill(g, C, (c) => rect(c, x, y, w, h)));
  // lane dashes
  [40, 232, 424, 616, 808].forEach((x) => fill(g, C, (c) => rr(c, x, 664, 112, 12, 5)));
  // wheel hubs
  fill(g, C, (c) => circ(c, 388, 566, 8));
  fill(g, C, (c) => circ(c, 664, 566, 8));
}

/* ================================================================ PLATE 02 — LIGHTHOUSE */

const TOWER = { top: [574, 168], bot: [546, 470], cx: 596 };
function towerHalf(y) {
  return 22 + ((y - 168) / 302) * 26;
}

function lighthouseBlue(g) {
  const C = INK.blue;
  // sky
  dotBox(g, C, [0, 0, DW, 440], { gap: 9, angle: 0.55, taper: (x, y) => lin(y, 0, 420, 3.4, 0.9) });
  // sea
  dotBox(g, C, [0, 440, DW, 283], { gap: 8, angle: 0.4, taper: (x, y) => lin(y, 440, 700, 1.1, 3.5) });
  fill(g, C, (c) => rect(c, 0, 438, DW, 7));
  // wave rows in blue
  [486, 536, 592, 654, 706].forEach((y, i) => stroke(g, C, 7, (c) => scallopRow(c, y, { step: 62, amp: 14, phase: (i % 2) * 31 })));
  // rocks
  fill(g, C, (c) => poly(c, [[376, 628], [446, 524], [512, 486], [544, 466], [650, 466], [700, 502], [812, 600], [726, 644], [560, 636], [468, 650]]));
  // tower outline + shadow face
  stroke(g, C, 9, (c) => poly(c, [[546, 470], [574, 168], [618, 168], [644, 470]]));
  dotShape(g, C, (c) => poly(c, [[620, 168], [618, 168], [644, 470], [622, 470]]), [600, 160, 60, 320], { gap: 7, r: 2.7, angle: 0.8 });
  // gallery
  fill(g, C, (c) => rr(c, 550, 150, 92, 18, 5));
  for (let x = 556; x <= 636; x += 13) fill(g, C, (c) => rect(c, x, 116, 5, 36));
  fill(g, C, (c) => rect(c, 548, 112, 96, 7));
  // lantern room + roof + mast
  fill(g, C, (c) => rr(c, 572, 96, 48, 56, 5));
  cut(g, (c) => rect(c, 578, 102, 36, 44));
  fill(g, C, (c) => poly(c, [[554, 96], [596, 52], [638, 96]]));
  stroke(g, C, 5, (c) => line(c, 596, 54, 596, 16));
  fill(g, C, (c) => circ(c, 596, 12, 5));
  // radio arcs (blue pair)
  [112, 212].forEach((rad) => stroke(g, C, 6, (c) => { c.beginPath(); c.arc(596, 118, rad, Math.PI * 1.08, Math.PI * 1.92); }));
  // gulls
  [[236, 200, 20], [304, 168, 15], [368, 222, 17], [176, 286, 13]].forEach(([x, y, s]) => stroke(g, C, 5, (c) => { c.beginPath(); c.moveTo(x - s, y); c.quadraticCurveTo(x - s * 0.4, y - s * 0.8, x, y - s * 0.1); c.quadraticCurveTo(x + s * 0.4, y - s * 0.8, x + s, y); }));
  // a little sailboat on the horizon
  fill(g, C, (c) => poly(c, [[836, 470], [884, 470], [874, 486], [846, 486]]));
  stroke(g, C, 4, (c) => line(c, 860, 470, 860, 430));
  fill(g, C, (c) => poly(c, [[860, 432], [886, 462], [860, 462]]));
  // keyline
  g.save();
  g.strokeStyle = C;
  g.lineWidth = 5;
  g.strokeRect(24, 24, DW - 48, DH - 48);
  g.restore();
}

function lighthousePink(g) {
  const C = INK.pink;
  // tower stripes clipped to the tower silhouette
  dotShape(g, C, (c) => { c.beginPath(); c.moveTo(546, 470); c.lineTo(574, 168); c.lineTo(618, 168); c.lineTo(644, 470); c.closePath(); }, [540, 160, 110, 320], {
    gap: 7, angle: 0.3,
    taper: (x, y) => (((y > 196 && y < 250) || (y > 300 && y < 352) || (y > 402 && y < 452)) ? 3.1 : 0),
  });
  // beam wedges (halftone)
  dotShape(g, C, (c) => poly(c, [[566, 112], [0, 40], [0, 196]]), [0, 40, 566, 160], { gap: 9, angle: 0.2, taper: (x) => clamp(3.2 - (x / 566) * 1.4, 1.4, 3.2) });
  dotShape(g, C, (c) => poly(c, [[626, 112], [DW, 30], [DW, 176]]), [626, 30, 374, 150], { gap: 9, angle: 0.2, taper: (x) => clamp(3.2 - ((DW - x) / 374) * 1.4, 1.4, 3.2) });
  // outer radio arcs
  [162, 262].forEach((rad, k) => stroke(g, C, 8, (c) => { c.beginPath(); c.arc(596, 118, rad, Math.PI * (k ? 1.12 : 1.06), Math.PI * (k ? 1.88 : 1.94)); }));
  // wave crests
  const rnd = rng(6203);
  g.save();
  g.strokeStyle = C;
  g.lineCap = 'round';
  for (let i = 0; i < 26; i += 1) {
    const x = 30 + rnd() * 900;
    const y = 462 + rnd() * 232;
    const w = 36 + rnd() * 46;
    g.lineWidth = 4 + rnd() * 3;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + w / 2, y - 11, x + w, y);
    g.stroke();
  }
  g.restore();
  // cloud top-left
  dotShape(g, C, (c) => {
    c.beginPath();
    c.ellipse(120, 96, 74, 32, 0, 0, TAU);
    c.ellipse(196, 84, 56, 34, 0, 0, TAU);
    c.rect(50, 96, 200, 32);
  }, [40, 40, 230, 100], { gap: 8, r: 2.8, angle: 0.7 });
  // a few rays of sun sparkle on the water
  [[656, 520], [742, 564], [686, 612], [770, 654]].forEach(([x, y]) => fill(g, C, (c) => rr(c, x, y, 46, 8, 4)));
}

function lighthouseYellow(g) {
  const C = INK.yellow;
  // lantern light
  fill(g, C, (c) => rect(c, 578, 102, 36, 44));
  fill(g, C, (c) => circ(c, 596, 124, 17));
  dotShape(g, C, (c) => { c.beginPath(); c.arc(596, 124, 78, 0, TAU); c.arc(596, 124, 22, 0, TAU, true); }, [516, 44, 160, 160], { gap: 8, r: 2.3, angle: 0.4 });
  // inner beam cones
  dotShape(g, C, (c) => poly(c, [[578, 112], [0, 76], [0, 150]]), [0, 70, 580, 90], { gap: 7, angle: 0.15 });
  dotShape(g, C, (c) => poly(c, [[614, 112], [DW, 66], [DW, 136]]), [614, 60, 386, 80], { gap: 7, angle: 0.15 });
  // horizon glow
  dotBox(g, C, [0, 396, DW, 46], { gap: 8, angle: 0.3, taper: (x, y) => lin(y, 440, 398, 2.9, 0.4) });
  // portholes
  fill(g, C, (c) => circ(c, 596, 276, 7));
  fill(g, C, (c) => circ(c, 596, 378, 7));
  // stars
  const rnd = rng(6309);
  for (let i = 0; i < 16; i += 1) {
    const x = 40 + rnd() * 920;
    const y = 30 + rnd() * 180;
    if (x > 400 && x < 800) continue;
    fill(g, C, (c) => circ(c, x, y, 2.4 + rnd() * 2));
  }
}

/* ============================================================== PLATE 03 — FIRE ESCAPE */

function fireescapeBlue(g) {
  const C = INK.blue;
  // night sky
  dotBox(g, C, [0, 0, 470, DH], { gap: 9, angle: 0.55, taper: (x, y) => lin(y, 0, 560, 3.4, 1.3) });
  // distant skyline, bottom-left
  fill(g, C, (c) => poly(c, [[0, 724], [0, 560], [58, 560], [58, 524], [132, 524], [132, 594], [184, 594], [184, 640], [250, 640], [250, 724]]));
  fill(g, C, (c) => rect(c, 70, 496, 46, 30));
  fill(g, C, (c) => poly(c, [[66, 498], [93, 476], [120, 498]]));
  cut(g, (c) => rect(c, 20, 600, 16, 20));
  cut(g, (c) => rect(c, 88, 566, 16, 20));
  cut(g, (c) => rect(c, 150, 630, 16, 20));
  cut(g, (c) => rect(c, 206, 674, 16, 20));

  // brick wall on the right: paper wall, blue brick lines, a few solid bricks
  g.save();
  g.strokeStyle = C;
  g.lineWidth = 4;
  for (let row = 0, y = 14; y < DH + 30; row += 1, y += 34) {
    g.beginPath();
    g.moveTo(470, y);
    g.lineTo(DW, y);
    g.stroke();
    const off = row % 2 ? 0 : 43;
    for (let x = 470 + off; x < DW; x += 86) {
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x, y + 34);
      g.stroke();
    }
  }
  g.restore();
  // solid dark bricks scattered across the wall
  const rnd = rng(7301);
  for (let i = 0; i < 24; i += 1) {
    const col = Math.floor(rnd() * 6);
    const row = Math.floor(rnd() * 20);
    const x = 470 + col * 86 + (row % 2 ? 43 : 0);
    const y = 14 + row * 34;
    if (x + 86 > DW + 2) continue;
    if (x > 586 && x < 812 && y > 108 && y < 392) continue;
    if (x < 910 && y > 392 && y < 478) continue;
    fill(g, C, (c) => rect(c, x + 1, y + 1, 84, 32));
  }
  // clear the window opening, then draw its frame, mullions and sill
  cut(g, (c) => rr(c, 614, 144, 172, 204, 4));
  stroke(g, C, 13, (c) => rect(c, 610, 140, 180, 212));
  stroke(g, C, 8, (c) => { line(c, 700, 144, 700, 344); line(c, 614, 250, 782, 250); });
  fill(g, C, (c) => rr(c, 596, 352, 208, 16, 5));

  // fire-escape deck: open on the left (where the cat sits), railed on the right
  fill(g, C, (c) => rr(c, 438, 468, 462, 16, 5));
  fill(g, C, (c) => rect(c, 566, 372, 334, 8));
  fill(g, C, (c) => rect(c, 566, 420, 334, 5));
  [566, 676, 786, 892].forEach((x) => fill(g, C, (c) => rect(c, x, 372, 8, 98)));
  fill(g, C, (c) => rect(c, 438, 460, 10, 12));
  // diagonal braces under the deck
  stroke(g, C, 8, (c) => { line(c, 474, 486, 566, 548); line(c, 878, 486, 786, 548); line(c, 566, 548, 786, 548); });
  // stairs down to a lower landing
  stroke(g, C, 7, (c) => { line(c, 446, 482, 344, 606); line(c, 462, 500, 382, 606); });
  for (let i = 0; i < 5; i += 1) {
    const t = (i + 0.6) / 5.6;
    const x = 446 - t * 102;
    const y = 484 + t * 122;
    stroke(g, C, 5, (c) => line(c, x, y, x + 42, y));
  }
  fill(g, C, (c) => rr(c, 296, 604, 190, 14, 5));
  [302, 386, 424, 470].forEach((x) => fill(g, C, (c) => rect(c, x, 548, 7, 58)));
  fill(g, C, (c) => rect(c, 296, 548, 186, 6));

  // cat silhouette, sitting on the open end of the deck facing left
  fill(g, C, (c) => {
    c.beginPath();
    c.ellipse(528, 432, 38, 36, 0, 0, TAU); // haunches
    c.ellipse(514, 398, 24, 36, 0.12, 0, TAU); // chest
    c.arc(494, 368, 24, 0, TAU); // head
    c.moveTo(470, 362); c.lineTo(474, 334); c.lineTo(496, 350); c.closePath();
    c.moveTo(498, 350); c.lineTo(516, 336); c.lineTo(520, 362); c.closePath();
  });
  // tail
  stroke(g, C, 15, (c) => { c.beginPath(); c.moveTo(560, 458); c.bezierCurveTo(606, 462, 616, 424, 600, 400); });
  // front paws
  fill(g, C, (c) => rr(c, 478, 452, 18, 18, 7));
  fill(g, C, (c) => rr(c, 498, 454, 16, 16, 7));
  // eye slits, nose notch and a collar band, cut for the other drums
  cut(g, (c) => ell(c, 482, 366, 6, 4));
  cut(g, (c) => ell(c, 504, 366, 6, 4));
  cut(g, (c) => poly(c, [[466, 382], [476, 386], [466, 392]]));
  cut(g, (c) => rr(c, 498, 389, 34, 9, 4));

  // pot plant on the right end of the deck
  fill(g, C, (c) => poly(c, [[806, 424], [860, 424], [850, 468], [816, 468]]));
  stroke(g, C, 5, (c) => { line(c, 833, 426, 810, 384); line(c, 833, 426, 834, 370); line(c, 833, 426, 858, 386); });

  // laundry line
  stroke(g, C, 4, (c) => { c.beginPath(); c.moveTo(0, 128); c.quadraticCurveTo(230, 232, 470, 190); });
  fill(g, C, (c) => { rect(c, 142, 172, 7, 20); rect(c, 156, 176, 7, 20); rect(c, 286, 200, 7, 20); rect(c, 300, 202, 7, 20); });

  // keyline
  g.save();
  g.strokeStyle = C;
  g.lineWidth = 5;
  g.strokeRect(24, 24, DW - 48, DH - 48);
  g.restore();
}

function fireescapePink(g) {
  const C = INK.pink;
  // a scatter of solid pink bricks
  const rnd = rng(7411);
  for (let i = 0; i < 30; i += 1) {
    const col = Math.floor(rnd() * 6);
    const row = Math.floor(rnd() * 20);
    const x = 470 + col * 86 + (row % 2 ? 43 : 0);
    const y = 14 + row * 34;
    if (x + 86 > DW + 2) continue;
    if (x > 580 && x < 816 && y > 104 && y < 396) continue;
    if (x < 910 && y > 392 && y < 478) continue;
    fill(g, C, (c) => rect(c, x + 2, y + 2, 82, 30));
  }
  // curtains inside the window
  dotShape(g, C, (c) => poly(c, [[618, 148], [662, 148], [634, 316], [618, 346]]), [612, 144, 56, 208], { gap: 7, r: 3, angle: 0.5 });
  dotShape(g, C, (c) => poly(c, [[778, 148], [734, 148], [762, 316], [778, 346]]), [730, 144, 54, 208], { gap: 7, r: 3, angle: 1.1 });
  // plant leaves
  [[-0.9, 804, 372], [-0.4, 824, 356], [0.05, 838, 350], [0.5, 852, 358], [0.95, 866, 376]].forEach(([rot, x, y]) => {
    fill(g, C, (c) => { c.beginPath(); c.ellipse(x, y, 21, 10, rot, 0, TAU); });
  });
  // T-shirt and sock on the line
  fill(g, C, (c) => poly(c, [[112, 176], [152, 166], [180, 176], [204, 200], [188, 222], [176, 210], [176, 282], [120, 276], [120, 208], [106, 220], [90, 198]]));
  fill(g, C, (c) => poly(c, [[270, 208], [292, 206], [296, 258], [318, 266], [314, 284], [270, 272]]));
  // collar on the cat
  fill(g, C, (c) => rr(c, 500, 391, 30, 6, 3));
  // clouds
  dotShape(g, C, (c) => { c.beginPath(); c.ellipse(120, 300, 70, 28, 0, 0, TAU); c.ellipse(186, 292, 46, 28, 0, 0, TAU); c.rect(52, 300, 180, 26); }, [44, 260, 200, 80], { gap: 8, r: 2.6, angle: 0.6 });
  dotShape(g, C, (c) => { c.beginPath(); c.ellipse(292, 92, 58, 24, 0.2, 0, TAU); c.ellipse(344, 86, 42, 24, 0.2, 0, TAU); c.rect(244, 94, 140, 26); }, [236, 58, 168, 72], { gap: 8, r: 2.4, angle: 0.9 });
  // scarf draped over the rail
  fill(g, C, (c) => rr(c, 626, 368, 70, 14, 6));
  fill(g, C, (c) => rr(c, 678, 372, 14, 52, 6));
}

function fireescapeYellow(g) {
  const C = INK.yellow;
  // lit window interior
  fill(g, C, (c) => rr(c, 618, 148, 164, 198, 3));
  // the small lamp hanging inside
  cut(g, (c) => { c.beginPath(); c.arc(752, 268, 26, 0, TAU); c.fill(); });
  fill(g, C, (c) => circ(c, 752, 268, 10));
  // glow spilling onto the brick
  dotShape(g, C, (c) => rect(c, 540, 100, 312, 340), [540, 100, 312, 340], {
    gap: 9, angle: 0.4,
    taper: (x, y) => clamp(3.0 - (Math.max(Math.abs(x - 700) / 9, Math.abs(y - 246) / 10)), 0, 3),
  });
  // moon
  fill(g, C, (c) => circ(c, 128, 108, 54));
  cut(g, (c) => { circ(c, 108, 96, 12); c.fill(); circ(c, 146, 128, 16); c.fill(); });
  dotShape(g, C, (c) => { c.beginPath(); c.arc(128, 108, 92, 0, TAU); c.arc(128, 108, 58, 0, TAU, true); }, [32, 12, 192, 192], { gap: 8, r: 2, angle: 0.3 });
  // stars
  const rnd = rng(7517);
  for (let i = 0; i < 14; i += 1) {
    const x = 30 + rnd() * 400;
    const y = 30 + rnd() * 300;
    if (Math.hypot(x - 128, y - 108) < 100) continue;
    fill(g, C, (c) => circ(c, x, y, 2.2 + rnd() * 2.2));
  }
  // cat eyes
  fill(g, C, (c) => ell(c, 482, 366, 4.5, 3));
  fill(g, C, (c) => ell(c, 504, 366, 4.5, 3));
  // lit windows in the distant skyline
  fill(g, C, (c) => rect(c, 100, 540, 14, 18));
  fill(g, C, (c) => rect(c, 200, 602, 14, 18));
}

/* ============================================================= PLATE 04 — SIX-FORTY COFFEE */

function sixfortyBlue(g) {
  const C = INK.blue;
  // window sky
  dotBox(g, C, [0, 44, DW, 308], { gap: 9, angle: 0.5, taper: (x, y) => lin(y, 44, 352, 1.2, 3.2) });
  // window frame
  fill(g, C, (c) => rect(c, 0, 24, DW, 16));
  fill(g, C, (c) => rect(c, 246, 40, 16, 312));
  fill(g, C, (c) => rect(c, 742, 40, 16, 312));
  fill(g, C, (c) => rect(c, 0, 352, DW, 22));
  // skyline
  fill(g, C, (c) => poly(c, [[24, 352], [24, 262], [96, 262], [96, 352]]));
  fill(g, C, (c) => poly(c, [[274, 352], [274, 282], [340, 282], [340, 352]]));
  fill(g, C, (c) => poly(c, [[560, 352], [560, 256], [612, 256], [612, 236], [632, 236], [632, 256], [700, 256], [700, 352]]));
  fill(g, C, (c) => poly(c, [[776, 352], [776, 288], [860, 288], [860, 352]]));
  fill(g, C, (c) => poly(c, [[860, 352], [860, 302], [966, 302], [966, 352]]));
  stroke(g, C, 4, (c) => line(c, 596, 236, 596, 196));
  // counter edge + surface
  fill(g, C, (c) => rect(c, 0, 374, DW, 46));
  cutRect(g, 18, 384, 964, 5);
  fill(g, C, (c) => rect(c, 0, 420, DW, 319));
  cut(g, (c) => rect(c, 0, 420, DW, 319));
  dotBox(g, C, [0, 420, DW, 303], { gap: 9, angle: 0.55, taper: (x, y) => lin(y, 420, 700, 1.5, 3.4) });
  // satin highlight on the counter
  stroke(g, C, 4, (c) => { line(c, 40, 430, 360, 430); line(c, 640, 430, 940, 430); });

  // clear paper behind the still-life so the counter band doesn't print through the objects
  cut(g, (c) => { c.beginPath(); c.moveTo(304, 380); c.lineTo(498, 380); c.quadraticCurveTo(496, 500, 468, 566); c.quadraticCurveTo(400, 584, 334, 566); c.quadraticCurveTo(306, 500, 304, 380); c.closePath(); });
  cut(g, (c) => ell(c, 400, 578, 156, 36));
  cut(g, (c) => ell(c, 706, 582, 150, 36));
  cut(g, (c) => rr(c, 92, 474, 96, 88, 14));

  // mug (outline, handle, coffee)
  const mugBody = (c) => {
    c.beginPath();
    c.moveTo(304, 380);
    c.lineTo(498, 380);
    c.quadraticCurveTo(496, 500, 468, 566);
    c.quadraticCurveTo(400, 584, 334, 566);
    c.quadraticCurveTo(306, 500, 304, 380);
    c.closePath();
  };
  stroke(g, C, 11, mugBody);
  // shadow side
  dotShape(g, C, (c) => { c.beginPath(); c.moveTo(448, 382); c.lineTo(498, 382); c.quadraticCurveTo(496, 500, 468, 566); c.quadraticCurveTo(448, 574, 432, 576); c.quadraticCurveTo(448, 480, 448, 382); c.closePath(); }, [430, 376, 76, 206], { gap: 7, r: 2.8, angle: 0.9 });
  // handle
  stroke(g, C, 20, (c) => { c.beginPath(); c.ellipse(502, 468, 50, 60, 0, -1.15, 1.15); });
  // coffee
  fill(g, C, (c) => ell(c, 401, 382, 97, 24));
  cut(g, (c) => ell(c, 372, 374, 36, 7));
  // saucer
  stroke(g, C, 9, (c) => ell(c, 400, 578, 156, 36));
  dotShape(g, C, (c) => { c.beginPath(); c.ellipse(400, 578, 156, 36, 0, 0, TAU); c.ellipse(400, 578, 96, 20, 0, 0, TAU, true); }, [240, 536, 320, 84], { gap: 7, r: 2.4, angle: 0.2 });
  cut(g, (c) => { c.beginPath(); c.ellipse(400, 578, 156, 36, 0, 0, TAU); c.fill(); });
  stroke(g, C, 9, (c) => ell(c, 400, 578, 156, 36));

  // plate
  stroke(g, C, 9, (c) => ell(c, 706, 582, 150, 36));
  stroke(g, C, 4, (c) => ell(c, 706, 582, 112, 24));
  cut(g, (c) => ell(c, 706, 582, 150, 36));
  // toast slices
  const toastA = (c) => { c.save(); c.translate(682, 478); c.rotate(-0.08); c.translate(-682, -478); rr(c, 636, 416, 98, 108, 26); c.restore(); };
  const toastB = (c) => { c.save(); c.translate(760, 498); c.rotate(0.1); c.translate(-760, -498); rr(c, 716, 440, 90, 98, 24); c.restore(); };
  stroke(g, C, 9, toastB);
  stroke(g, C, 9, toastA);
  // toast crumb holes
  [[660, 452, 5], [700, 470, 6], [676, 496, 4], [706, 502, 5]].forEach(([x, y, r]) => cut(g, (c) => circ(c, x, y, r)));
  // jam jar
  stroke(g, C, 9, (c) => rr(c, 92, 474, 96, 88, 14));
  fill(g, C, (c) => rr(c, 90, 460, 100, 20, 7));
  cut(g, (c) => rr(c, 104, 506, 72, 36, 7));
  // pendant lamp
  stroke(g, C, 5, (c) => line(c, 896, 40, 896, 122));
  fill(g, C, (c) => poly(c, [[856, 164], [870, 122], [922, 122], [936, 164]]));
  // OPEN sign wires
  stroke(g, C, 4, (c) => { line(c, 350, 40, 350, 80); line(c, 468, 40, 468, 80); });
  // keyline
  g.save();
  g.strokeStyle = C;
  g.lineWidth = 5;
  g.strokeRect(24, 24, DW - 48, DH - 48);
  g.restore();
}

function sixfortyPink(g) {
  const C = INK.pink;
  // mug body halftone + cut highlight
  dotShape(g, C, (c) => {
    c.beginPath();
    c.moveTo(304, 380);
    c.lineTo(498, 380);
    c.quadraticCurveTo(496, 500, 468, 566);
    c.quadraticCurveTo(400, 584, 334, 566);
    c.quadraticCurveTo(306, 500, 304, 380);
    c.closePath();
  }, [300, 376, 204, 210], { gap: 7, r: 3.1, angle: 0.4 });
  cut(g, (c) => rr(c, 344, 402, 40, 158, 20));
  // steam
  [[372, 356, 352, 250, 388, 178, 360, 126], [414, 352, 438, 264, 394, 198, 430, 108], [456, 356, 474, 288, 448, 230, 470, 168]].forEach(([x0, y0, cx1, cy1, cx2, cy2, x1, y1]) => {
    stroke(g, C, 10, (c) => { c.beginPath(); c.moveTo(x0, y0); c.bezierCurveTo(cx1, cy1, cx2, cy2, x1, y1); });
  });
  // OPEN sign
  fill(g, C, (c) => rr(c, 334, 80, 150, 58, 10));
  cut(g, (c) => {
    c.save();
    c.font = '800 42px "Bricolage Grotesque", "Arial Black", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    const t = 'OPEN';
    // hand-cut letters are drawn individually so tracking stays even
    const widths = Array.from(t).map((ch) => c.measureText(ch).width);
    const total = widths.reduce((a, b) => a + b, 0) + 12 * (t.length - 1);
    let x = 409 - total / 2;
    Array.from(t).forEach((ch, i) => {
      c.fillText(ch, x + widths[i] / 2, 112);
      x += widths[i] + 12;
    });
    c.restore();
  });
  // sun-ray stripes inside the window (radiating from the low sun)
  const sunX = 168, sunY = 356;
  for (let k = 0; k < 9; k += 1) {
    const a = -Math.PI + 0.2 + k * 0.3;
    const a2 = a + 0.13;
    const r0 = 86, r1 = 330;
    dotShape(g, C, (c) => poly(c, [[sunX + Math.cos(a) * r0, sunY + Math.sin(a) * r0], [sunX + Math.cos(a) * r1, sunY + Math.sin(a) * r1], [sunX + Math.cos(a2) * r1, sunY + Math.sin(a2) * r1], [sunX + Math.cos(a2) * r0, sunY + Math.sin(a2) * r0]]), [0, 44, 246, 310], { gap: 8, r: 2.2, angle: 0.4 });
  }
  // cloud in window
  dotShape(g, C, (c) => { c.beginPath(); c.ellipse(64, 128, 46, 22, 0, 0, TAU); c.ellipse(108, 120, 36, 24, 0, 0, TAU); c.rect(16, 128, 130, 22); }, [12, 92, 144, 62], { gap: 8, r: 2.6, angle: 0.6 });
  // jam jar body
  dotShape(g, C, (c) => rr(c, 96, 480, 88, 78, 12), [94, 478, 94, 84], { gap: 7, r: 3, angle: 0.5 });
  // toast butter
  fill(g, C, (c) => { c.save(); c.translate(682, 478); c.rotate(-0.08); c.translate(-682, -478); rr(c, 660, 452, 38, 28, 6); c.restore(); });
  // plate rim ticks
  for (let k = 0; k < 18; k += 1) {
    const a = (k / 18) * TAU;
    const x = 706 + Math.cos(a) * 132;
    const y = 582 + Math.sin(a) * 30;
    fill(g, C, (c) => circ(c, x, y, 3));
  }
  // pendant lamp glow ring
  dotShape(g, C, (c) => { c.beginPath(); c.arc(896, 178, 72, 0, TAU); c.arc(896, 178, 16, 0, TAU, true); }, [820, 104, 152, 152], { gap: 8, r: 2.3, angle: 0.3 });
}

function sixfortyYellow(g) {
  const C = INK.yellow;
  // low sun (half circle at the sill)
  fill(g, C, (c) => { c.beginPath(); c.arc(168, 356, 70, Math.PI, TAU); c.closePath(); });
  dotShape(g, C, (c) => rect(c, 44, 232, 246, 124), [44, 232, 246, 124], { gap: 8, angle: 0.4, taper: (x, y) => clamp(3.2 - Math.hypot((x - 168) / 9, (y - 356) / 9), 0, 3) });
  // window sky halftone, strongest low
  dotBox(g, C, [0, 44, 246, 308], { gap: 9, angle: 0.55, taper: (x, y) => lin(y, 44, 352, 0.5, 2.9) });
  dotBox(g, C, [762, 44, 238, 308], { gap: 9, angle: 0.55, taper: (x, y) => lin(y, 44, 352, 0.5, 2.6) });
  // skyline lit windows
  [[36, 286, 14, 18], [62, 286, 14, 18], [36, 318, 14, 18], [288, 304, 14, 18], [580, 282, 16, 20], [618, 282, 16, 20], [580, 314, 16, 20], [656, 282, 16, 20], [796, 310, 14, 18], [868, 324, 14, 18], [916, 324, 14, 18]].forEach(([x, y, w, h]) => fill(g, C, (c) => rect(c, x, y, w, h)));
  // mug band + top rim
  fill(g, C, (c) => { c.save(); c.beginPath(); c.rect(304, 380, 196, 196); c.clip(); c.fillRect(296, 522, 212, 26); c.beginPath(); c.restore(); });
  fill(g, C, (c) => { c.save(); c.beginPath(); c.moveTo(304, 380); c.lineTo(498, 380); c.quadraticCurveTo(496, 500, 468, 566); c.quadraticCurveTo(400, 584, 334, 566); c.quadraticCurveTo(306, 500, 304, 380); c.closePath(); c.clip(); c.fillRect(296, 380, 212, 14); c.beginPath(); c.restore(); });
  // toast
  fill(g, C, (c) => { c.save(); c.translate(760, 498); c.rotate(0.1); c.translate(-760, -498); rr(c, 722, 446, 78, 86, 20); c.restore(); });
  dotShape(g, C, (c) => { c.save(); c.translate(682, 478); c.rotate(-0.08); c.translate(-682, -478); rr(c, 642, 422, 86, 96, 22); c.restore(); }, [636, 416, 100, 110], { gap: 7, r: 2.8, angle: 0.6 });
  // pendant bulb + halo
  fill(g, C, (c) => circ(c, 896, 180, 16));
  dotShape(g, C, (c) => { c.beginPath(); c.arc(896, 180, 110, 0, TAU); c.arc(896, 180, 22, 0, TAU, true); }, [786, 70, 220, 220], { gap: 9, r: 2.2, angle: 0.2 });
  // counter light pool under the lamp
  dotBox(g, C, [640, 428, 360, 200], { gap: 10, angle: 0.5, taper: (x, y) => clamp(2.8 - Math.hypot((x - 896) / 10, (y - 440) / 8), 0, 2.8) });
}

/* ================================================================== PLATE 05 — CROWS */

function crow(g, cx, baseY, s, dir) {
  const C = INK.blue;
  g.save();
  g.translate(cx, baseY);
  g.scale(dir * s, s);
  g.fillStyle = C;
  // legs
  g.fillRect(-7, -12, 4, 12);
  g.fillRect(4, -12, 4, 12);
  // body
  g.beginPath();
  g.ellipse(-2, -30, 26, 19, -0.18, 0, TAU);
  g.fill();
  // tail
  g.beginPath();
  g.moveTo(-22, -26);
  g.lineTo(-52, -8);
  g.lineTo(-44, -2);
  g.lineTo(-16, -18);
  g.closePath();
  g.fill();
  // head + neck
  g.beginPath();
  g.arc(22, -50, 13, 0, TAU);
  g.fill();
  g.beginPath();
  g.ellipse(14, -42, 10, 12, 0.5, 0, TAU);
  g.fill();
  // beak
  g.beginPath();
  g.moveTo(33, -54);
  g.lineTo(58, -46);
  g.lineTo(33, -42);
  g.closePath();
  g.fill();
  g.restore();
}

function crowsBlue(g) {
  const C = INK.blue;
  // sky
  dotBox(g, C, [0, 0, DW, 396], { gap: 9, angle: 0.5, taper: (x, y) => lin(y, 0, 380, 3.3, 1.1) });
  // far skyline strip between the hills
  fill(g, C, (c) => poly(c, [[392, 390], [392, 344], [430, 344], [430, 360], [470, 360], [470, 336], [508, 336], [508, 354], [552, 354], [552, 342], [600, 342], [600, 390]]));
  // hills
  fill(g, C, (c) => poly(c, [[0, 390], [0, 322], [112, 290], [248, 340], [366, 352], [402, 390]]));
  fill(g, C, (c) => poly(c, [[630, 390], [690, 346], [812, 306], [DW, 326], [DW, 390]]));
  // overpass deck
  fill(g, C, (c) => rect(c, 0, 386, DW, 74));
  fill(g, C, (c) => rect(c, 0, 334, DW, 12));
  for (let x = 14; x < DW; x += 96) fill(g, C, (c) => rect(c, x, 346, 14, 42));
  // concrete scoring cuts on the deck
  for (let i = 0; i < 12; i += 1) cutRect(g, 30 + i * 82, 432, 44, 3);
  // a painted-over patch where the pink graffiti number will sit
  cut(g, (c) => rr(c, 138, 390, 92, 62, 8));
  // support columns
  fill(g, C, (c) => rect(c, 74, 460, 30, 180));
  fill(g, C, (c) => rect(c, 486, 460, 30, 180));
  fill(g, C, (c) => rect(c, 890, 460, 30, 180));
  // highway below
  dotBox(g, C, [0, 486, DW, 237], { gap: 9, angle: 0.55, taper: (x, y) => lin(y, 486, 700, 1.6, 3.4) });
  // guard rail
  fill(g, C, (c) => rect(c, 0, 496, DW, 7));
  for (let x = 40; x < DW; x += 128) fill(g, C, (c) => rect(c, x, 496, 8, 32));
  // telephone wire
  stroke(g, C, 3.5, (c) => { c.beginPath(); c.moveTo(0, 142); c.quadraticCurveTo(310, 220, 640, 164); c.quadraticCurveTo(830, 130, DW, 196); });
  // six crows on the rail
  crow(g, 150, 334, 1.05, 1);
  crow(g, 302, 334, 0.9, -1);
  crow(g, 466, 334, 1.12, 1);
  crow(g, 618, 334, 0.86, 1);
  crow(g, 776, 334, 1.02, -1);
  crow(g, 902, 334, 0.94, 1);
  // keyline
  g.save();
  g.strokeStyle = C;
  g.lineWidth = 5;
  g.strokeRect(24, 24, DW - 48, DH - 48);
  g.restore();
}

function crowsPink(g) {
  const C = INK.pink;
  // dusk clouds
  dotShape(g, C, (c) => { c.beginPath(); c.ellipse(120, 104, 78, 34, 0, 0, TAU); c.ellipse(196, 88, 60, 36, 0, 0, TAU); c.rect(44, 104, 216, 34); }, [40, 46, 230, 100], { gap: 8, r: 2.9, angle: 0.65 });
  dotShape(g, C, (c) => { c.beginPath(); c.ellipse(640, 68, 84, 30, 0, 0, TAU); c.ellipse(716, 56, 62, 34, 0, 0, TAU); c.rect(560, 68, 230, 30); }, [552, 18, 244, 90], { gap: 8, r: 2.9, angle: 0.5 });
  dotShape(g, C, (c) => { c.beginPath(); c.ellipse(524, 232, 66, 24, 0, 0, TAU); c.ellipse(580, 222, 46, 26, 0, 0, TAU); c.rect(462, 232, 170, 24); }, [456, 192, 180, 72], { gap: 8, r: 2.5, angle: 0.8 });
  // tail-light streaks below
  [[54, 566, 156, 14], [420, 596, 186, 14], [764, 574, 176, 14], [232, 654, 200, 16], [604, 678, 190, 16], [30, 700, 160, 13], [840, 648, 130, 14]].forEach(([x, y, w, h]) => fill(g, C, (c) => rr(c, x, y, w, h, h / 2)));
  // scrawled 4 on the overpass
  stroke(g, C, 9, (c) => {
    c.save();
    c.translate(180, 424);
    c.rotate(-0.1);
    c.beginPath();
    c.moveTo(12, -26); c.lineTo(-8, 4); c.lineTo(26, 4);
    c.moveTo(14, -26); c.lineTo(14, 20);
    c.restore();
    c.stroke();
  });
  // pink wing highlight dashes over two crows
  [[454, 300, 18], [764, 300, 16]].forEach(([x, y, w]) => fill(g, C, (c) => rr(c, x, y, w, 6, 3)));
  // hill crest highlight
  stroke(g, C, 5, (c) => { c.beginPath(); c.moveTo(40, 336); c.quadraticCurveTo(112, 304, 200, 330); c.moveTo(720, 338); c.quadraticCurveTo(820, 310, 950, 334); });
}

function crowsYellow(g) {
  const C = INK.yellow;
  // sun sitting on the hill
  fill(g, C, (c) => circ(c, 790, 306, 74));
  // sun banding cuts
  cut(g, (c) => { rect(c, 700, 286, 190, 8); c.fill(); rect(c, 700, 316, 190, 13); c.fill(); });
  // halo sky
  dotBox(g, C, [500, 60, 500, 336], { gap: 9, angle: 0.55, taper: (x, y) => clamp(3.3 - Math.hypot((x - 790) / 12, (y - 306) / 12), 0, 3.3) });
  // far-city lit windows
  [[408, 364, 12, 14], [440, 370, 12, 14], [478, 350, 12, 14], [516, 368, 12, 14], [560, 360, 12, 14], [580, 372, 12, 12], [436, 348, 10, 10]].forEach(([x, y, w, h]) => fill(g, C, (c) => rect(c, x, y, w, h)));
  // headlight cones rising from the bottom edge
  dotShape(g, C, (c) => poly(c, [[96, DH + 10], [186, DH + 10], [330, 524], [212, 524]]), [96, 520, 236, 210], { gap: 7, angle: 0.3, taper: (x, y) => lin(y, 723, 524, 3.2, 1.4) });
  dotShape(g, C, (c) => poly(c, [[636, DH + 10], [724, DH + 10], [822, 524], [700, 524]]), [636, 520, 188, 210], { gap: 7, angle: 0.3, taper: (x, y) => lin(y, 723, 524, 3.2, 1.4) });
  fill(g, C, (c) => circ(c, 140, 706, 12));
  fill(g, C, (c) => circ(c, 680, 706, 12));
  // lane dashes
  [64, 300, 540, 780].forEach((x) => fill(g, C, (c) => rr(c, x, 638, 122, 12, 5)));
  // stars
  const rnd = rng(9521);
  for (let i = 0; i < 12; i += 1) {
    const x = 40 + rnd() * 920;
    const y = 30 + rnd() * 170;
    if (x > 560 && x < 980 && y > 100) continue;
    fill(g, C, (c) => circ(c, x, y, 2.2 + rnd() * 2));
  }
}

/* ================================================================= PLATE 06 — FERRY */

function ferryBlue(g) {
  const C = INK.blue;
  // sky
  dotBox(g, C, [0, 0, DW, 400], { gap: 9, angle: 0.55, taper: (x, y) => lin(y, 0, 390, 3.2, 1.0) });
  // sea + horizon
  dotBox(g, C, [0, 400, DW, 323], { gap: 8, angle: 0.35, taper: (x, y) => lin(y, 400, 700, 1.2, 3.5) });
  fill(g, C, (c) => rect(c, 0, 396, DW, 7));
  // island + trees
  fill(g, C, (c) => poly(c, [[12, 402], [52, 362], [104, 336], [162, 350], [228, 372], [280, 402]]));
  [[88, 340, 16], [122, 344, 13], [152, 352, 12]].forEach(([x, y, s]) => fill(g, C, (c) => poly(c, [[x - s * 0.7, y], [x, y - s * 1.8], [x + s * 0.7, y]])));
  // wave strokes
  [442, 486, 538, 594, 652, 704].forEach((y, i) => stroke(g, C, 6, (c) => scallopRow(c, y, { step: 74, amp: 13, phase: (i % 2) * 37 })));

  // hull
  fill(g, C, (c) => poly(c, [[268, 420], [662, 420], [642, 492], [312, 492], [228, 452]]));
  // portholes, cut
  for (let i = 0; i < 6; i += 1) cut(g, (c) => circ(c, 326 + i * 52, 452, 9));
  // cabin
  fill(g, C, (c) => rect(c, 322, 316, 250, 104));
  // cabin windows cut
  [338, 392, 446, 500].forEach((x) => cut(g, (c) => rr(c, x, 336, 42, 46, 6)));
  fill(g, C, (c) => rr(c, 308, 300, 278, 18, 6));
  // funnel
  fill(g, C, (c) => poly(c, [[418, 300], [432, 232], [470, 232], [484, 300]]));
  cutRect(g, 426, 254, 52, 18);
  // mast + rigging
  fill(g, C, (c) => rect(c, 556, 190, 7, 112));
  fill(g, C, (c) => rect(c, 532, 218, 56, 5));
  stroke(g, C, 3, (c) => { line(c, 559, 192, 268, 420); line(c, 559, 192, 662, 420); });
  // stern rail
  [566, 598, 630, 660].forEach((x) => fill(g, C, (c) => rect(c, x, 396, 5, 24)));
  fill(g, C, (c) => rect(c, 560, 396, 104, 5));
  // dock posts + beam
  [872, 920, 968].forEach((x) => fill(g, C, (c) => rr(c, x, 452, 22, 142, 8)));
  fill(g, C, (c) => rect(c, 856, 496, 144, 9));
  // gulls
  [[196, 130, 20], [286, 92, 15], [356, 162, 17], [128, 214, 13], [452, 96, 12]].forEach(([x, y, s]) => stroke(g, C, 5, (c) => { c.beginPath(); c.moveTo(x - s, y); c.quadraticCurveTo(x - s * 0.4, y - s * 0.8, x, y - s * 0.1); c.quadraticCurveTo(x + s * 0.4, y - s * 0.8, x + s, y); }));
  // keyline
  g.save();
  g.strokeStyle = C;
  g.lineWidth = 5;
  g.strokeRect(24, 24, DW - 48, DH - 48);
  g.restore();
}

function ferryPink(g) {
  const C = INK.pink;
  // funnel band
  fill(g, C, (c) => rect(c, 428, 256, 48, 16));
  // wake curls
  stroke(g, C, 9, (c) => { c.beginPath(); c.moveTo(660, 462); c.quadraticCurveTo(782, 466, 900, 496); });
  stroke(g, C, 8, (c) => { c.beginPath(); c.moveTo(656, 480); c.quadraticCurveTo(790, 500, 948, 542); });
  stroke(g, C, 7, (c) => { c.beginPath(); c.moveTo(646, 498); c.quadraticCurveTo(750, 532, 856, 588); });
  stroke(g, C, 6, (c) => { c.beginPath(); c.moveTo(690, 446); c.quadraticCurveTo(770, 430, 840, 444); });
  // bow wave
  stroke(g, C, 8, (c) => { c.beginPath(); c.moveTo(238, 466); c.quadraticCurveTo(206, 480, 176, 474); });
  // deckhand at the stern
  fill(g, C, (c) => circ(c, 606, 364, 12));
  fill(g, C, (c) => rr(c, 590, 378, 30, 42, 9));
  fill(g, C, (c) => rr(c, 592, 354, 30, 8, 4));
  // buoy
  fill(g, C, (c) => circ(c, 140, 566, 26));
  cut(g, (c) => rect(c, 108, 558, 64, 12));
  fill(g, C, (c) => rect(c, 136, 514, 7, 28));
  fill(g, C, (c) => circ(c, 140, 510, 7));
  // clouds
  dotShape(g, C, (c) => { c.beginPath(); c.ellipse(110, 90, 74, 30, 0, 0, TAU); c.ellipse(184, 76, 56, 34, 0, 0, TAU); c.rect(36, 90, 204, 30); }, [30, 30, 220, 92], { gap: 8, r: 2.8, angle: 0.65 });
  dotShape(g, C, (c) => { c.beginPath(); c.ellipse(862, 82, 70, 28, 0, 0, TAU); c.ellipse(922, 70, 50, 30, 0, 0, TAU); c.rect(790, 82, 200, 28); }, [780, 26, 216, 86], { gap: 8, r: 2.8, angle: 0.5 });
  // flag
  fill(g, C, (c) => poly(c, [[563, 192], [616, 206], [563, 222]]));
  // pink crests lower sea
  const rnd = rng(11311);
  g.save();
  g.strokeStyle = C;
  g.lineCap = 'round';
  for (let i = 0; i < 22; i += 1) {
    const x = 30 + rnd() * 900;
    const y = 520 + rnd() * 180;
    if (x > 640 && y > 440 && y < 600) continue;
    const w = 34 + rnd() * 44;
    g.lineWidth = 4 + rnd() * 3;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + w / 2, y - 10, x + w, y);
    g.stroke();
  }
  g.restore();
}

function ferryYellow(g) {
  const C = INK.yellow;
  // sun on the horizon with band cuts
  fill(g, C, (c) => { c.beginPath(); c.arc(700, 402, 76, Math.PI, TAU); c.closePath(); });
  cut(g, (c) => { rect(c, 610, 352, 180, 7); c.fill(); rect(c, 610, 374, 180, 10); c.fill(); });
  // sun halo
  dotShape(g, C, (c) => rect(c, 540, 190, 330, 212), [540, 190, 330, 212], { gap: 9, angle: 0.4, taper: (x, y) => clamp(3.2 - Math.hypot((x - 700) / 12, (y - 402) / 12), 0, 3.2) });
  // sun reflection column
  [[110, 430], [78, 468], [124, 510], [72, 556], [104, 604], [64, 654], [84, 700]].forEach(([w, y]) => fill(g, C, (c) => rr(c, 700 - w / 2, y, w, 12, 6)));
  // cabin windows + portholes
  [338, 392, 446, 500].forEach((x) => fill(g, C, (c) => rr(c, x, 336, 42, 46, 6)));
  for (let i = 0; i < 6; i += 1) fill(g, C, (c) => circ(c, 326 + i * 52, 452, 8));
  // dock lantern + halo
  fill(g, C, (c) => circ(c, 931, 438, 15));
  dotShape(g, C, (c) => { c.beginPath(); c.arc(931, 438, 66, 0, TAU); c.arc(931, 438, 18, 0, TAU, true); }, [860, 368, 142, 142], { gap: 8, r: 2.2, angle: 0.3 });
  // stars
  const rnd = rng(11417);
  for (let i = 0; i < 12; i += 1) {
    const x = 40 + rnd() * 900;
    const y = 30 + rnd() * 130;
    if (Math.hypot(x - 700, y - 360) < 140) continue;
    fill(g, C, (c) => circ(c, x, y, 2.3 + rnd() * 2));
  }
}

/* ------------------------------------------------------------------ plate registry */

const DEFS = {
  nightbus: { blue: nightbusBlue, pink: nightbusPink, yellow: nightbusYellow, seed: 5100 },
  lighthouse: { blue: lighthouseBlue, pink: lighthousePink, yellow: lighthouseYellow, seed: 6100 },
  fireescape: { blue: fireescapeBlue, pink: fireescapePink, yellow: fireescapeYellow, seed: 7100 },
  sixforty: { blue: sixfortyBlue, pink: sixfortyPink, yellow: sixfortyYellow, seed: 8100 },
  crows: { blue: crowsBlue, pink: crowsPink, yellow: crowsYellow, seed: 9100 },
  ferry: { blue: ferryBlue, pink: ferryPink, yellow: ferryYellow, seed: 11100 },
};

const LAYER_CACHE = new Map();

function getLayers(kind) {
  if (LAYER_CACHE.has(kind)) return LAYER_CACHE.get(kind);
  const def = DEFS[kind] || DEFS.nightbus;
  const out = {
    yellow: makeLayer(def.seed + 1, def.yellow),
    pink: makeLayer(def.seed + 2, def.pink),
    blue: makeLayer(def.seed + 3, def.blue),
  };
  LAYER_CACHE.set(kind, out);
  return out;
}

// Paper grain tile + riso void tile (shared, built once).
let _paperTile = null;
let _voidTile = null;
function paperTile() {
  if (_paperTile) return _paperTile;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  const rnd = rng(1301);
  g.fillStyle = INK.paper;
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i += 1) {
    const x = rnd() * 256;
    const y = rnd() * 256;
    const light = rnd() > 0.5;
    g.fillStyle = light ? `rgba(255,255,255,${(0.02 + rnd() * 0.06).toFixed(3)})` : `rgba(96,110,120,${(0.015 + rnd() * 0.045).toFixed(3)})`;
    g.fillRect(x, y, 1 + rnd() * 2.2, 1 + rnd() * 1.4);
  }
  for (let i = 0; i < 60; i += 1) {
    g.fillStyle = `rgba(120,132,140,${(0.02 + rnd() * 0.03).toFixed(3)})`;
    const x = rnd() * 256;
    const y = rnd() * 256;
    g.fillRect(x, y, 4 + rnd() * 16, 1);
  }
  _paperTile = c;
  return c;
}
function voidTile() {
  if (_voidTile) return _voidTile;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  const rnd = rng(1403);
  for (let i = 0; i < 240; i += 1) {
    const x = rnd() * 256;
    const y = rnd() * 256;
    g.fillStyle = `rgba(241,243,242,${(0.3 + rnd() * 0.5).toFixed(2)})`;
    g.beginPath();
    g.arc(x, y, 0.5 + rnd() * 1.1, 0, TAU);
    g.fill();
  }
  _voidTile = c;
  return c;
}

/* ------------------------------------------------------------------ compositor */

export function layerOffset(misreg, W, key) {
  // misregistration drift in target pixels for the given drum
  const off = (misreg / 10) * (W * 0.03);
  if (key === 'pink') return { dx: -off, dy: off * 0.16 };
  if (key === 'blue') return { dx: off * 0.92, dy: off * 0.24 };
  return { dx: off * 0.14, dy: off * 1.0 };
}

// Paint a full plate onto `canvas` (day: paper + multiply inks; neon: transparent + additive inks).
export function paintPlate(canvas, kind, opts = {}) {
  const { pink = true, blue = true, yellow = true, misreg = 2, mode = 'day', opaque = false, fresh = false } = opts;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const layers = getLayers(kind);
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;
  ctx.clearRect(0, 0, W, H);
  const order = ['yellow', 'pink', 'blue'];
  const on = { yellow, pink, blue };
  if (mode === 'neon') {
    if (opaque) {
      ctx.fillStyle = '#0b0814';
      ctx.fillRect(0, 0, W, H);
    }
    ctx.globalCompositeOperation = 'lighter';
    order.forEach((k) => {
      if (!on[k]) return;
      const o = layerOffset(misreg, W, k);
      ctx.globalAlpha = 0.94;
      ctx.drawImage(layers[k], o.dx, o.dy, W, H);
    });
    // soft bloom pass
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.3;
    ctx.filter = 'blur(6px)';
    order.forEach((k) => {
      if (!on[k]) return;
      const o = layerOffset(misreg, W, k);
      ctx.drawImage(layers[k], o.dx - 9, o.dy - 9, W + 18, H + 18);
    });
    ctx.filter = 'none';
  } else {
    // paper
    const pat = ctx.createPattern(paperTile(), 'repeat');
    ctx.fillStyle = pat || INK.paper;
    ctx.fillRect(0, 0, W, H);
    // very slight paper falloff at the edges
    const gr = ctx.createLinearGradient(0, 0, W, H);
    gr.addColorStop(0, 'rgba(255,255,255,0.16)');
    gr.addColorStop(0.5, 'rgba(255,255,255,0)');
    gr.addColorStop(1, 'rgba(110,125,135,0.10)');
    ctx.fillStyle = gr;
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'multiply';
    ctx.globalAlpha = 0.95;
    order.forEach((k) => {
      if (!on[k]) return;
      const o = layerOffset(misreg, W, k);
      ctx.drawImage(layers[k], o.dx, o.dy, W, H);
    });
    // riso ink skips
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 0.5;
    const vp = ctx.createPattern(voidTile(), 'repeat');
    if (vp) {
      ctx.fillStyle = vp;
      ctx.fillRect(0, 0, W, H);
    }
  }
  ctx.restore();
  void fresh;
}

// Build a lightweight preview canvas of a plate (used for tabs, zine cover and the fork).
export function paintPlateTo(canvas, kind, opts = {}) {
  paintPlate(canvas, kind, opts);
  return canvas;
}

export function plateKerf() {
  return { DW, DH, LW, LH };
}
