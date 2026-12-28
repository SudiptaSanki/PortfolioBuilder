// Procedural Canvas 2D textures for Kenzo Sato's vinyl console desk.
// Every surface — smoked walnut, brushed steel faceplates, the record label, the cassettes,
// the liner sleeve — is drawn here once at load. No external images, no network requests.
import { cv, tex, rng, rrect, speckle, brushed, spaced, fitFont, TAU } from './util.js';

export const C = {
  walnut: '#241C18',
  walnutHi: '#3d2f26',
  walnutLo: '#140f0c',
  steel: '#9AA1A8',
  steelHi: '#C6CDD4',
  steelLo: '#5E656C',
  charcoal: '#1C1F24',
  charcoal2: '#23282E',
  charcoal3: '#2C323A',
  amber: '#F5A623',
  amberHi: '#FFC55E',
  amberLo: '#A66A10',
  teal: '#2AA198',
  tealHi: '#63CCC4',
  tealLo: '#186964',
  cream: '#EAEDF0',
  creamDim: '#C7CED4',
  ink: '#13161A',
  vinyl: '#101114',
};

const FRAUNCES = '"Fraunces", "Iowan Old Style", Georgia, serif';
const SANS = '"Manrope", system-ui, sans-serif';
const MONO = '"IBM Plex Mono", ui-monospace, monospace';

/* --------------------------------------------------------------- primitives */

function arcTop(g, text, cx, cy, r, center, { size = 26, weight = 500, family = MONO, color = C.ink, spacing = 2 } = {}) {
  g.save();
  g.font = `${weight} ${size}px ${family}`;
  g.fillStyle = color;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const chars = [...text];
  const widths = chars.map((ch) => g.measureText(ch).width + spacing);
  const total = widths.reduce((a, b) => a + b, 0);
  let acc = -total / 2;
  for (let i = 0; i < chars.length; i += 1) {
    const mid = acc + widths[i] / 2;
    const th = center + mid / r;
    g.save();
    g.translate(cx + r * Math.sin(th), cy - r * Math.cos(th));
    g.rotate(th);
    g.fillText(chars[i], 0, 0);
    g.restore();
    acc += widths[i];
  }
  g.restore();
}

function arcBottom(g, text, cx, cy, r, { size = 26, weight = 500, family = MONO, color = C.ink, spacing = 2 } = {}) {
  g.save();
  g.font = `${weight} ${size}px ${family}`;
  g.fillStyle = color;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const chars = [...text];
  const widths = chars.map((ch) => g.measureText(ch).width + spacing);
  const total = widths.reduce((a, b) => a + b, 0);
  let acc = -total / 2;
  for (let i = 0; i < chars.length; i += 1) {
    const mid = acc + widths[i] / 2;
    const th = mid / r;
    g.save();
    g.translate(cx + r * Math.sin(th), cy + r * Math.cos(th));
    g.rotate(-th);
    g.fillText(chars[i], 0, 0);
    g.restore();
    acc += widths[i];
  }
  g.restore();
}

function screw(g, x, y, r = 14) {
  g.save();
  g.fillStyle = 'rgba(12,14,17,0.55)';
  g.beginPath();
  g.arc(x + 1.5, y + 2, r, 0, TAU);
  g.fill();
  const gr = g.createRadialGradient(x - r * 0.35, y - r * 0.35, 1, x, y, r);
  gr.addColorStop(0, '#87909a');
  gr.addColorStop(0.6, '#4d545b');
  gr.addColorStop(1, '#2a2e33');
  g.fillStyle = gr;
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.fill();
  g.strokeStyle = 'rgba(10,12,14,0.7)';
  g.lineWidth = Math.max(2, r * 0.2);
  g.beginPath();
  const a = 0.6;
  g.moveTo(x - Math.cos(a) * r * 0.62, y - Math.sin(a) * r * 0.62);
  g.lineTo(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62);
  g.stroke();
  g.restore();
}

/* ---------------------------------------------------------------- 1. desk */

export function drawDesk() {
  const W = 2048;
  const H = 1280;
  const { c, g } = cv(W, H);
  const rnd = rng(16801);
  g.fillStyle = C.walnut;
  g.fillRect(0, 0, W, H);

  // five long boards running left → right
  const boards = 5;
  const bh = H / boards;
  for (let b = 0; b < boards; b += 1) {
    const y0 = b * bh;
    const tone = 0.9 + rnd() * 0.2;
    const grad = g.createLinearGradient(0, y0, 0, y0 + bh);
    grad.addColorStop(0, `rgba(${Math.round(48 * tone)},${Math.round(37 * tone)},${Math.round(30 * tone)},0.9)`);
    grad.addColorStop(0.5, `rgba(${Math.round(38 * tone)},${Math.round(29 * tone)},${Math.round(23 * tone)},0.9)`);
    grad.addColorStop(1, `rgba(${Math.round(31 * tone)},${Math.round(24 * tone)},${Math.round(19 * tone)},0.9)`);
    g.fillStyle = grad;
    g.fillRect(0, y0, W, bh);

    // long wavy grain lines
    for (let i = 0; i < 90; i += 1) {
      const gy = y0 + rnd() * bh;
      const amp = 2 + rnd() * 7;
      const phase = rnd() * TAU;
      const freq = 0.002 + rnd() * 0.004;
      const light = rnd() > 0.42;
      g.strokeStyle = light
        ? `rgba(112,84,64,${(0.03 + rnd() * 0.1).toFixed(3)})`
        : `rgba(8,5,4,${(0.05 + rnd() * 0.13).toFixed(3)})`;
      g.lineWidth = 0.7 + rnd() * 1.9;
      g.beginPath();
      for (let x = -10; x <= W + 10; x += 26) {
        const yy = gy + Math.sin(x * freq + phase) * amp + Math.sin(x * freq * 2.7 + phase * 1.7) * amp * 0.35;
        if (x === -10) g.moveTo(x, yy);
        else g.lineTo(x, yy);
      }
      g.stroke();
    }
    // cathedral arches
    for (let k = 0; k < 3; k += 1) {
      const acx = rnd() * W;
      const acy = y0 + bh * (0.3 + rnd() * 0.4);
      const rx = 90 + rnd() * 180;
      for (let ring = 0; ring < 7; ring += 1) {
        g.strokeStyle = `rgba(10,7,5,${(0.09 - ring * 0.008).toFixed(3)})`;
        g.lineWidth = 1.4;
        g.beginPath();
        g.ellipse(acx, acy, rx + ring * 26, (rx + ring * 26) * 0.3, 0.02, Math.PI * 0.05, Math.PI * 0.95);
        g.stroke();
      }
    }
    // pores
    speckle(g, 0, y0, W, bh, 1400, rnd, { light: 'rgba(150,112,84,', dark: 'rgba(0,0,0,', aMin: 0.02, aMax: 0.09, size: 1.5 });
    // board seam
    g.fillStyle = 'rgba(6,4,3,0.78)';
    g.fillRect(0, y0 + bh - 2.5, W, 2.5);
    g.fillStyle = 'rgba(118,92,72,0.14)';
    g.fillRect(0, y0 + bh - 5, W, 1.6);
  }

  // satin sheen bands
  for (let k = 0; k < 3; k += 1) {
    const gr = g.createLinearGradient(0, H * (0.15 + k * 0.3), W, H * (0.4 + k * 0.25));
    gr.addColorStop(0, 'rgba(255,236,214,0)');
    gr.addColorStop(0.5, 'rgba(255,236,214,0.035)');
    gr.addColorStop(1, 'rgba(255,236,214,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, W, H);
  }

  // light pool on the working area + dark edges
  const pool = g.createRadialGradient(W * 0.5, H * 0.5, 80, W * 0.5, H * 0.5, W * 0.62);
  pool.addColorStop(0, 'rgba(255,226,196,0.10)');
  pool.addColorStop(0.45, 'rgba(255,226,196,0.03)');
  pool.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = pool;
  g.fillRect(0, 0, W, H);
  const vig = g.createRadialGradient(W * 0.5, H * 0.5, H * 0.42, W * 0.5, H * 0.5, W * 0.72);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(5,3,2,0.62)');
  g.fillStyle = vig;
  g.fillRect(0, 0, W, H);

  // dust
  speckle(g, 0, 0, W, H, 420, rnd, { light: 'rgba(240,230,220,', dark: 'rgba(0,0,0,', aMin: 0.02, aMax: 0.07, size: 1.1 });
  return tex(c, { aniso: 8 });
}

/* ------------------------------------------------------------ 2. deck top */

export function drawDeckTop() {
  // plinth 6.6 × 4.55 world → 1584 × 1092 at 240 px per unit
  const W = 1584;
  const H = 1092;
  const S = 240;
  const { c, g } = cv(W, H);
  const rnd = rng(12000);
  const X = (wx) => (wx + 3.3) * S;
  const Y = (wz) => (wz + 2.275) * S;

  // base plate
  const base = g.createLinearGradient(0, 0, W, H);
  base.addColorStop(0, '#22262c');
  base.addColorStop(0.5, '#1b1e23');
  base.addColorStop(1, '#16181c');
  g.fillStyle = base;
  g.fillRect(0, 0, W, H);
  brushed(g, 0, 0, W, H, 520, rnd, { light: 'rgba(214,224,236,', dark: 'rgba(0,0,0,', aMin: 0.012, aMax: 0.05 });
  speckle(g, 0, 0, W, H, 500, rnd, { light: 'rgba(230,236,244,', aMin: 0.015, aMax: 0.05, size: 1.2 });

  // steel inlay border
  g.strokeStyle = 'rgba(154,161,168,0.42)';
  g.lineWidth = 3;
  rrect(g, 16, 16, W - 32, H - 32, 26);
  g.stroke();
  g.strokeStyle = 'rgba(154,161,168,0.14)';
  g.lineWidth = 1.5;
  rrect(g, 26, 26, W - 52, H - 52, 22);
  g.stroke();

  // brand block (top-left)
  g.fillStyle = C.cream;
  g.font = `600 66px ${FRAUNCES}`;
  spaced(g, 'KENZO SATO', X(-3.08), Y(-1.8), 4, 'left');
  g.fillStyle = C.steel;
  g.font = `500 24px ${MONO}`;
  spaced(g, 'KS-1200 · DIRECT DRIVE', X(-3.07), Y(-1.64), 3, 'left');
  g.fillStyle = C.amber;
  g.fillRect(X(-3.08), Y(-1.59), 54, 4);

  // strobe vernier ring around the platter
  const pc = { x: X(-0.86), y: Y(0.1) };
  g.save();
  g.strokeStyle = 'rgba(154,161,168,0.28)';
  g.lineWidth = 2;
  g.beginPath();
  g.arc(pc.x, pc.y, 1.84 * S, 0, TAU);
  g.stroke();
  for (let i = 0; i < 72; i += 1) {
    const a = (i / 72) * TAU;
    const r0 = 1.84 * S;
    const r1 = r0 + (i % 6 === 0 ? 26 : 13);
    g.strokeStyle = i % 6 === 0 ? 'rgba(234,237,240,0.55)' : 'rgba(154,161,168,0.36)';
    g.lineWidth = i % 6 === 0 ? 3 : 1.6;
    g.beginPath();
    g.moveTo(pc.x + Math.cos(a) * r0, pc.y + Math.sin(a) * r0);
    g.lineTo(pc.x + Math.cos(a) * r1, pc.y + Math.sin(a) * r1);
    g.stroke();
  }
  // platter well (hidden under platter, keeps edges clean)
  g.fillStyle = '#14161a';
  g.beginPath();
  g.arc(pc.x, pc.y, 1.7 * S, 0, TAU);
  g.fill();
  g.restore();

  // tonearm base inlay (top-right)
  const ac = { x: X(2.28), y: Y(-1.48) };
  g.fillStyle = 'rgba(154,161,168,0.16)';
  g.beginPath();
  g.arc(ac.x, ac.y, 0.66 * S, 0, TAU);
  g.fill();
  g.strokeStyle = 'rgba(154,161,168,0.5)';
  g.lineWidth = 2.5;
  g.beginPath();
  g.arc(ac.x, ac.y, 0.66 * S, 0, TAU);
  g.stroke();
  g.font = `500 15px ${MONO}`;
  g.fillStyle = 'rgba(198,205,212,0.7)';
  spaced(g, 'VTA · ANTI-SKATE', ac.x, ac.y - 0.78 * S, 2.4, 'center');

  // speed buttons legend (bottom-left)
  g.fillStyle = 'rgba(198,205,212,0.62)';
  g.font = `500 16px ${MONO}`;
  spaced(g, 'SPEED', X(-2.82), Y(1.56), 3, 'left');
  // the two round wells the 3D speed caps sit on
  g.fillStyle = '#101216';
  g.beginPath();
  g.arc(X(-2.68), Y(1.78), 0.16 * S, 0, TAU);
  g.fill();
  g.beginPath();
  g.arc(X(-2.14), Y(1.78), 0.16 * S, 0, TAU);
  g.fill();
  g.font = `500 17px ${MONO}`;
  g.fillStyle = C.steelHi;
  g.textAlign = 'center';
  g.fillText('33⅓', X(-2.68), Y(2.03));
  g.fillText('45', X(-2.14), Y(2.03));
  g.textAlign = 'left';

  // pitch scale (bottom-right)
  const pxc = X(2.32);
  g.fillStyle = '#101216';
  rrect(g, pxc - 9, Y(0.94), 18, 0.92 * S, 9);
  g.fill();
  g.strokeStyle = 'rgba(198,205,212,0.55)';
  g.lineWidth = 2;
  for (let i = 0; i <= 8; i += 1) {
    const yy = Y(0.94 + (i / 8) * 0.92);
    const long = i === 0 || i === 4 || i === 8;
    g.beginPath();
    g.moveTo(pxc + 18, yy);
    g.lineTo(pxc + 18 + (long ? 26 : 14), yy);
    g.stroke();
  }
  g.font = `500 15px ${MONO}`;
  g.fillStyle = 'rgba(198,205,212,0.66)';
  spaced(g, 'PITCH ±8%', pxc, Y(0.86), 2.2, 'center');

  // engraved nameplate (bottom centre)
  g.save();
  const np = g.createLinearGradient(0, Y(1.84), 0, Y(2.06));
  np.addColorStop(0, '#aab1b8');
  np.addColorStop(0.5, '#7f868d');
  np.addColorStop(1, '#a1a8af');
  g.fillStyle = np;
  rrect(g, X(-0.95), Y(1.88), 3.1 * S, 0.22 * S, 8);
  g.fill();
  g.strokeStyle = 'rgba(20,22,26,0.6)';
  g.lineWidth = 2;
  rrect(g, X(-0.95), Y(1.88), 3.1 * S, 0.22 * S, 8);
  g.stroke();
  g.fillStyle = '#1a1d21';
  g.font = `500 22px ${MONO}`;
  spaced(g, 'KOGANE MASTERING · TOKYO · KS-1200', X(0.6), Y(2.035), 2.6, 'center');
  g.restore();

  // small caution print near the arm rest
  g.save();
  g.translate(X(2.72), Y(1.5));
  g.rotate(-Math.PI / 2);
  g.font = `500 13px ${MONO}`;
  g.fillStyle = 'rgba(198,205,212,0.5)';
  spaced(g, 'ARM REST', 0, 0, 2.4, 'center');
  g.restore();

  // corner screws
  screw(g, 52, 52, 13);
  screw(g, W - 52, 52, 13);
  screw(g, 52, H - 52, 13);
  screw(g, W - 52, H - 52, 13);

  // edge shading
  const sh = g.createLinearGradient(0, 0, 0, H);
  sh.addColorStop(0, 'rgba(255,255,255,0.05)');
  sh.addColorStop(0.08, 'rgba(255,255,255,0)');
  sh.addColorStop(0.92, 'rgba(0,0,0,0)');
  sh.addColorStop(1, 'rgba(0,0,0,0.32)');
  g.fillStyle = sh;
  g.fillRect(0, 0, W, H);
  return tex(c, { aniso: 8 });
}

export function drawWalnutSide() {
  const { c, g } = cv(512, 96);
  const rnd = rng(4411);
  const gr = g.createLinearGradient(0, 0, 0, 96);
  gr.addColorStop(0, '#3a2b22');
  gr.addColorStop(0.5, '#241c18');
  gr.addColorStop(1, '#191310');
  g.fillStyle = gr;
  g.fillRect(0, 0, 512, 96);
  for (let i = 0; i < 60; i += 1) {
    const y = rnd() * 96;
    g.strokeStyle = rnd() > 0.5 ? 'rgba(120,90,68,0.14)' : 'rgba(0,0,0,0.2)';
    g.lineWidth = 0.8 + rnd() * 1.6;
    g.beginPath();
    for (let x = 0; x <= 512; x += 16) {
      const yy = y + Math.sin(x * 0.02 + i) * 3;
      if (x === 0) g.moveTo(x, yy);
      else g.lineTo(x, yy);
    }
    g.stroke();
  }
  return tex(c, { aniso: 4 });
}

/* ------------------------------------------------------- 3. platter rim */

export function drawPlatterRim() {
  const W = 1024;
  const H = 96;
  const { c, g } = cv(W, H);
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, '#c9d0d7');
  gr.addColorStop(0.18, '#9aa1a8');
  gr.addColorStop(0.55, '#7b828a');
  gr.addColorStop(0.82, '#9aa1a8');
  gr.addColorStop(1, '#5d646b');
  g.fillStyle = gr;
  g.fillRect(0, 0, W, H);
  brushed(g, 0, 0, W, H, 160, rng(77), { light: 'rgba(255,255,255,', dark: 'rgba(0,0,0,', aMin: 0.02, aMax: 0.08, maxLen: 0.25 });
  // two rows of strobe dots, 48 around
  const n = 48;
  for (let row = 0; row < 2; row += 1) {
    for (let i = 0; i < n; i += 1) {
      const cx = ((i + (row ? 0.5 : 0)) / n) * W;
      const cy = row === 0 ? H * 0.3 : H * 0.68;
      g.fillStyle = i % 12 === 0 ? C.amber : 'rgba(16,18,21,0.88)';
      g.beginPath();
      g.arc(cx, cy, 5.2, 0, TAU);
      g.fill();
    }
  }
  return tex(c, { aniso: 8 });
}

/* ------------------------------------------------------ 4. record grooves */

export function drawGrooves() {
  const S = 1024;
  const { c, g } = cv(S, S);
  const cx = S / 2;
  const cy = S / 2;
  const rnd = rng(9001);
  g.fillStyle = C.vinyl;
  g.fillRect(0, 0, S, S);
  const R = S / 2;

  // concentric grooves: a disc of 250 hairline rings from 39% to 98.5% radius
  for (let i = 0; i < 300; i += 1) {
    const t = i / 300;
    const r = R * (0.395 + t * 0.59);
    const light = i % 2 === 0;
    g.strokeStyle = light
      ? `rgba(190,200,212,${(0.035 + rnd() * 0.055).toFixed(3)})`
      : `rgba(0,0,0,${(0.18 + rnd() * 0.22).toFixed(3)})`;
    g.lineWidth = 0.9 + rnd() * 0.9;
    g.beginPath();
    g.arc(cx, cy, r, 0, TAU);
    g.stroke();
  }
  // smoothed track-gap bands
  [0.46, 0.58, 0.705, 0.83, 0.92].forEach((f) => {
    g.strokeStyle = 'rgba(30,33,38,0.85)';
    g.lineWidth = 9;
    g.beginPath();
    g.arc(cx, cy, R * f, 0, TAU);
    g.stroke();
    g.strokeStyle = 'rgba(180,190,202,0.10)';
    g.lineWidth = 1.6;
    g.beginPath();
    g.arc(cx, cy, R * f + 6, 0, TAU);
    g.stroke();
  });
  // lead-in / run-out rims
  g.strokeStyle = 'rgba(190,200,212,0.22)';
  g.lineWidth = 3;
  g.beginPath();
  g.arc(cx, cy, R * 0.982, 0, TAU);
  g.stroke();
  g.strokeStyle = 'rgba(0,0,0,0.85)';
  g.lineWidth = 8;
  g.beginPath();
  g.arc(cx, cy, R * 0.39, 0, TAU);
  g.stroke();
  // centre blank (label disc covers it)
  g.fillStyle = '#16181c';
  g.beginPath();
  g.arc(cx, cy, R * 0.375, 0, TAU);
  g.fill();
  // matrix etch in the run-out
  g.save();
  g.fillStyle = 'rgba(205,214,224,0.42)';
  g.font = `500 19px ${MONO}`;
  g.translate(cx, cy);
  g.rotate(0.5);
  spaced(g, 'KS-1200-A1  MASTERED AT KOGANE', 0, -R * 0.435, 3, 'center');
  g.restore();
  // a fine radial scribe across the grooves — makes the platter's spin readable from above
  g.save();
  g.translate(cx, cy);
  g.rotate(0.78);
  g.strokeStyle = 'rgba(226,234,242,0.5)';
  g.lineWidth = 2.4;
  g.beginPath();
  g.moveTo(R * 0.43, 0);
  g.lineTo(R * 0.955, 0);
  g.stroke();
  g.strokeStyle = 'rgba(226,234,242,0.22)';
  g.lineWidth = 1.6;
  g.beginPath();
  g.moveTo(R * 0.5, R * 0.14);
  g.lineTo(R * 0.93, R * 0.14);
  g.stroke();
  g.restore();
  // light sweep wedge across the disc
  const sweep = g.createLinearGradient(0, 0, S, S);
  sweep.addColorStop(0, 'rgba(255,255,255,0)');
  sweep.addColorStop(0.35, 'rgba(255,255,255,0.055)');
  sweep.addColorStop(0.5, 'rgba(255,255,255,0)');
  sweep.addColorStop(0.8, 'rgba(255,255,255,0.035)');
  sweep.addColorStop(1, 'rgba(255,255,255,0)');
  g.save();
  g.beginPath();
  g.arc(cx, cy, R * 0.99, 0, TAU);
  g.clip();
  g.fillStyle = sweep;
  g.fillRect(0, 0, S, S);
  g.restore();
  return tex(c, { aniso: 8 });
}

// One circular label per release (512 × 512). Tone, title, artist, tempo and key all change.
export function drawRecordLabel(rel, idx) {
  const S = 512;
  const { c, g } = cv(S, S);
  const cx = S / 2;
  const cy = S / 2;
  const rnd = rng(600 + idx * 13);
  const tone = rel.tone;
  g.fillStyle = tone.paper;
  g.fillRect(0, 0, S, S);

  // subtle paper/print grain
  speckle(g, 0, 0, S, S, 700, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(0,0,0,', aMin: 0.02, aMax: 0.07, size: 1.2 });
  // asymmetric wedge — makes the spin obvious
  g.save();
  g.fillStyle = tone.mark;
  g.beginPath();
  g.moveTo(cx, cy);
  g.arc(cx, cy, S * 0.5, -1.15, -0.72);
  g.closePath();
  g.fill();
  g.restore();
  // concentric print rings
  g.strokeStyle = tone.ink;
  g.globalAlpha = 0.8;
  g.lineWidth = 5;
  g.beginPath();
  g.arc(cx, cy, S * 0.455, 0, TAU);
  g.stroke();
  g.globalAlpha = 0.45;
  g.lineWidth = 2;
  g.beginPath();
  g.arc(cx, cy, S * 0.3, 0, TAU);
  g.stroke();
  g.globalAlpha = 1;

  arcTop(g, 'KOGANE MASTERING · TOKYO', cx, cy, S * 0.365, 0, { size: 21, weight: 600, family: MONO, color: tone.ink, spacing: 3 });
  arcBottom(g, `${rel.cat} · 33⅓ RPM · STEREO`, cx, cy, S * 0.36, { size: 19, weight: 500, family: MONO, color: tone.ink, spacing: 2.4 });

  // title above the spindle hole (one or two balanced lines), artist + side below it
  g.fillStyle = tone.ink;
  g.textAlign = 'center';
  g.font = `600 46px ${FRAUNCES}`;
  const words = rel.title.split(' ');
  if (g.measureText(rel.title).width > S * 0.62 && words.length > 1) {
    const half = Math.floor(words.length / 2);
    const l1 = words.slice(0, half).join(' ');
    const l2 = words.slice(half).join(' ');
    const sz = Math.min(
      fitFont(g, l1, S * 0.62, 600, 40, FRAUNCES, 24),
      fitFont(g, l2, S * 0.62, 600, 40, FRAUNCES, 24),
    );
    g.font = `600 ${sz}px ${FRAUNCES}`;
    g.fillText(l1, cx, cy - 66);
    g.fillText(l2, cx, cy - 66 + sz * 1.04);
  } else {
    const sz = fitFont(g, rel.title, S * 0.66, 600, 54, FRAUNCES, 26);
    g.font = `600 ${sz}px ${FRAUNCES}`;
    g.fillText(rel.title, cx, cy - 26);
  }
  g.font = `500 20px ${MONO}`;
  spaced(g, rel.artist.toUpperCase(), cx, cy + 46, 2.6, 'center');  // side + bpm (below the spindle hole)
  g.font = `600 22px ${MONO}`;
  const by = cy + 88;
  g.fillText(`SIDE ${rel.side}`, cx - 62, by);
  g.fillText(`${rel.bpm} BPM`, cx + 62, by);

  // index tick at the label edge (breaks the circle's symmetry so the spin reads at a glance)
  g.save();
  g.translate(cx, cy);
  g.rotate(-0.62);
  g.globalAlpha = 0.9;
  g.fillStyle = tone.ink;
  g.fillRect(S * 0.335, -7, S * 0.105, 14);
  g.fillStyle = tone.mark;
  g.fillRect(S * 0.395, -7, 7, 14);
  g.restore();

  // spindle hole
  g.fillStyle = '#0c0d10';
  g.beginPath();
  g.arc(cx, cy, 15, 0, TAU);
  g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.25)';
  g.lineWidth = 2;
  g.beginPath();
  g.arc(cx, cy, 17, 0, TAU);
  g.stroke();

  const t = tex(c, { aniso: 8 });
  return t;
}

export function drawSheen() {
  const S = 512;
  const { c, g } = cv(S, S);
  const cx = S / 2;
  const cy = S / 2;
  // two soft light wedges
  g.save();
  g.beginPath();
  g.arc(cx, cy, S * 0.495, 0, TAU);
  g.clip();
  const drawWedge = (a0, a1, alpha) => {
    const gr = g.createConicGradient ? g.createConicGradient(a0, cx, cy) : null;
    if (gr) {
      gr.addColorStop(0, `rgba(255,246,232,${alpha})`);
      gr.addColorStop(Math.max(0.001, (a1 - a0) / TAU), 'rgba(255,246,232,0)');
      gr.addColorStop(1, 'rgba(255,246,232,0)');
      g.fillStyle = gr;
      g.fillRect(0, 0, S, S);
    } else {
      g.fillStyle = `rgba(255,246,232,${alpha})`;
      g.beginPath();
      g.moveTo(cx, cy);
      g.arc(cx, cy, S, a0, a1);
      g.closePath();
      g.fill();
    }
  };
  drawWedge(-0.55, 0.35, 0.15);
  drawWedge(Math.PI - 0.4, Math.PI + 0.45, 0.11);
  g.restore();
  // fade toward the centre (label reads clean)
  g.globalCompositeOperation = 'destination-out';
  const inner = g.createRadialGradient(cx, cy, S * 0.2, cx, cy, S * 0.5);
  inner.addColorStop(0, 'rgba(0,0,0,1)');
  inner.addColorStop(0.72, 'rgba(0,0,0,0.55)');
  inner.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = inner;
  g.fillRect(0, 0, S, S);
  g.globalCompositeOperation = 'source-over';
  return tex(c, { aniso: 4 });
}

/* ------------------------------------------------------------- 5. EQ top */

export function drawEqTop() {
  // 2.6 × 3.2 world → 832 × 1024 at 320 px per unit
  const W = 832;
  const H = 1024;
  const S = 320;
  const { c, g } = cv(W, H);
  const rnd = rng(3303);
  const X = (wx) => (wx + 1.3) * S;
  const Y = (wz) => (wz + 1.6) * S;

  // brushed steel faceplate (kept a stop darker than raw steel so it does not blow out under the key light)
  const base = g.createLinearGradient(0, 0, W, H);
  base.addColorStop(0, '#6a7178');
  base.addColorStop(0.4, '#5c636a');
  base.addColorStop(0.75, '#646b72');
  base.addColorStop(1, '#50575e');
  g.fillStyle = base;
  g.fillRect(0, 0, W, H);
  brushed(g, 0, 0, W, H, 700, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(20,24,28,', aMin: 0.025, aMax: 0.09 });
  speckle(g, 0, 0, W, H, 260, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(0,0,0,', aMin: 0.02, aMax: 0.05, size: 1.1 });

  // bezel
  g.strokeStyle = 'rgba(24,28,32,0.55)';
  g.lineWidth = 5;
  rrect(g, 10, 10, W - 20, H - 20, 22);
  g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.3)';
  g.lineWidth = 2;
  rrect(g, 15, 15, W - 30, H - 30, 18);
  g.stroke();

  // VU window recess: local x −1.07..0.35, z −1.45..−0.59
  const vx0 = X(-1.07);
  const vy0 = Y(-1.45);
  const vw = 1.42 * S;
  const vh = 0.86 * S;
  g.fillStyle = '#111317';
  rrect(g, vx0, vy0, vw, vh, 16);
  g.fill();
  g.strokeStyle = 'rgba(18,21,25,0.8)';
  g.lineWidth = 3;
  rrect(g, vx0, vy0, vw, vh, 16);
  g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.35)';
  g.lineWidth = 1.6;
  rrect(g, vx0 + 3, vy0 + 3, vw - 6, vh - 6, 14);
  g.stroke();

  // voicing button wells (3D caps sit over these): local x 0.53..1.15
  for (let i = 0; i < 3; i += 1) {
    const bz = [-1.3, -0.98, -0.66][i];
    const bx0 = X(0.53);
    const by0 = Y(bz - 0.15);
    g.fillStyle = '#121418';
    rrect(g, bx0, by0, 0.62 * S, 0.3 * S, 12);
    g.fill();
    g.strokeStyle = 'rgba(24,28,32,0.7)';
    g.lineWidth = 2;
    rrect(g, bx0, by0, 0.62 * S, 0.3 * S, 12);
    g.stroke();
  }
  // (the voicing buttons carry their own labels)

  // fader slots
  const fx = [-0.82, -0.27, 0.28];
  const names = ['LOW', 'MID', 'HIGH'];
  const zTop = -0.18;
  const zBot = 1.08;
  fx.forEach((x, i) => {
    const cx = X(x);
    g.fillStyle = '#111317';
    rrect(g, cx - 10, Y(zTop) - 10, 20, (zBot - zTop) * S + 20, 10);
    g.fill();
    g.strokeStyle = 'rgba(24,28,32,0.65)';
    g.lineWidth = 2;
    rrect(g, cx - 10, Y(zTop) - 10, 20, (zBot - zTop) * S + 20, 10);
    g.stroke();
    // ticks either side
    for (let t = 0; t <= 10; t += 1) {
      const yy = Y(zTop + (t / 10) * (zBot - zTop));
      const major = t % 5 === 0;
      g.strokeStyle = major ? 'rgba(22,25,29,0.9)' : 'rgba(22,25,29,0.5)';
      g.lineWidth = major ? 2.4 : 1.4;
      g.beginPath();
      g.moveTo(cx - 18, yy);
      g.lineTo(cx - (major ? 30 : 24), yy);
      g.stroke();
      g.beginPath();
      g.moveTo(cx + 18, yy);
      g.lineTo(cx + (major ? 30 : 24), yy);
      g.stroke();
    }
    g.fillStyle = 'rgba(20,23,27,0.9)';
    g.font = `600 21px ${MONO}`;
    spaced(g, names[i], cx, Y(zTop) - 30, 3.2, 'center');
  });
  // dB legend
  g.fillStyle = 'rgba(20,23,27,0.8)';
  g.font = `500 15px ${MONO}`;
  spaced(g, '+6', X(-1.16), Y(zTop) + 5, 1.4, 'right');
  spaced(g, '0', X(-1.16), Y((zTop + zBot) / 2) + 5, 1.4, 'right');
  spaced(g, '−6', X(-1.16), Y(zBot) + 5, 1.4, 'right');

  // patchbay jacks (bottom row)
  g.fillStyle = 'rgba(20,23,27,0.82)';
  g.font = `500 14px ${MONO}`;
  spaced(g, 'PATCH 1 — 6', X(-1.16), Y(1.24), 2.2, 'left');
  for (let i = 0; i < 6; i += 1) {
    const jx = X(-0.9 + i * 0.36);
    const jy = Y(1.42);
    g.fillStyle = '#0f1114';
    g.beginPath();
    g.arc(jx, jy, 19, 0, TAU);
    g.fill();
    g.strokeStyle = '#5c636a';
    g.lineWidth = 4;
    g.beginPath();
    g.arc(jx, jy, 21, 0, TAU);
    g.stroke();
    g.fillStyle = i < 3 ? C.amber : C.teal;
    g.beginPath();
    g.arc(jx, jy, 4.5, 0, TAU);
    g.fill();
    g.fillStyle = '#0a0b0d';
    g.beginPath();
    g.arc(jx, jy, 8, 0, TAU);
    g.fill();
  }

  // engraving
  g.fillStyle = 'rgba(20,23,27,0.86)';
  g.font = `600 19px ${MONO}`;
  spaced(g, 'KOGANE · KS·EQ-3 · ANALOG', W / 2, H - 30, 3, 'center');

  screw(g, 34, 34, 11);
  screw(g, W - 34, 34, 11);
  screw(g, 34, H - 34, 11);
  screw(g, W - 34, H - 34, 11);

  // edge shading
  const sh = g.createLinearGradient(0, 0, 0, H);
  sh.addColorStop(0, 'rgba(255,255,255,0.12)');
  sh.addColorStop(0.06, 'rgba(255,255,255,0)');
  sh.addColorStop(0.94, 'rgba(0,0,0,0)');
  sh.addColorStop(1, 'rgba(0,0,0,0.28)');
  g.fillStyle = sh;
  g.fillRect(0, 0, W, H);
  return tex(c, { aniso: 8 });
}

// Small top-face labels for the three voicing buttons.
export function drawVoiceLabel(text, idx) {
  const W = 256;
  const H = 112;
  const { c, g } = cv(W, H);
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, '#3a4048');
  gr.addColorStop(0.5, '#262b31');
  gr.addColorStop(1, '#1b1f24');
  g.fillStyle = gr;
  g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(234,237,240,0.22)';
  g.lineWidth = 3;
  rrect(g, 4, 4, W - 8, H - 8, 14);
  g.stroke();
  // little LED window
  g.fillStyle = 'rgba(234,240,244,0.95)';
  g.beginPath();
  g.arc(38, H / 2, 11, 0, TAU);
  g.fill();
  g.fillStyle = '#EAEDF0';
  g.font = `700 34px ${SANS}`;
  spaced(g, text.toUpperCase(), 62, H / 2 + 12, 3, 'left');
  return tex(c, { aniso: 4 });
}

export function drawFaderCap(idx) {
  // top face of a fader cap: cream-silver grip with a dark groove and an amber index line
  const W = 128;
  const H = 160;
  const { c, g } = cv(W, H);
  const gr = g.createLinearGradient(0, 0, W, H);
  gr.addColorStop(0, '#f2f4f6');
  gr.addColorStop(0.5, '#c9cfd5');
  gr.addColorStop(1, '#9aa1a8');
  g.fillStyle = gr;
  g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(20,22,26,0.55)';
  g.lineWidth = 5;
  g.strokeRect(4, 4, W - 8, H - 8);
  // grip ribs
  for (let i = 0; i < 5; i += 1) {
    g.fillStyle = 'rgba(20,22,26,0.35)';
    g.fillRect(18, 26 + i * 16, W - 36, 3);
  }
  // index line
  g.fillStyle = C.amber;
  g.fillRect(14, H / 2 - 5, W - 28, 10);
  g.fillStyle = 'rgba(20,22,26,0.8)';
  g.fillRect(W / 2 - 2, 12, 4, H - 24);
  void idx;
  return tex(c, { aniso: 4 });
}

export function drawVoiceLabelWhite() {
  // emissive map: only the LED dot + text are bright
  const W = 256;
  const H = 112;
  const { c, g } = cv(W, H);
  g.fillStyle = '#000';
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.arc(38, H / 2, 11, 0, TAU);
  g.fill();
  g.font = `700 34px ${SANS}`;
  spaced(g, 'FLAT', 62, H / 2 + 12, 3, 'left');
  return tex(c, { aniso: 4 });
}

/* -------------------------------------------------------- 6. cassette labels */

export function drawCassette(rel, idx) {
  // 2.3 × 1.45 world → 782 × 493 (340 px per unit)
  const W = 782;
  const H = 493;
  const { c, g } = cv(W, H);
  const rnd = rng(840 + idx * 7);
  const tone = rel.tone;

  // shell
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, '#33383f');
  gr.addColorStop(0.45, '#23272c');
  gr.addColorStop(1, '#181b1f');
  g.fillStyle = gr;
  g.fillRect(0, 0, W, H);
  speckle(g, 0, 0, W, H, 600, rnd, { light: 'rgba(255,255,255,', aMin: 0.02, aMax: 0.06, size: 1.2 });

  // outer bevel
  g.strokeStyle = 'rgba(234,237,240,0.22)';
  g.lineWidth = 5;
  rrect(g, 8, 8, W - 16, H - 16, 26);
  g.stroke();
  g.strokeStyle = 'rgba(0,0,0,0.55)';
  g.lineWidth = 3;
  rrect(g, 16, 16, W - 32, H - 32, 20);
  g.stroke();

  // coloured edge stripe (spine colour)
  g.fillStyle = tone.paper;
  g.fillRect(34, 34, 26, H - 68);
  g.fillStyle = tone.mark;
  g.fillRect(34, 34, 26, 60);

  // label card (paper tone)
  const lx = 86;
  const ly = 34;
  const lw = W - 122;
  const lh = 206;
  g.fillStyle = tone.paper;
  rrect(g, lx, ly, lw, lh, 10);
  g.fill();
  if (tone.paper === '#1C1F24') {
    g.strokeStyle = 'rgba(234,237,240,0.35)';
    g.lineWidth = 3;
    rrect(g, lx, ly, lw, lh, 10);
    g.stroke();
  }
  g.fillStyle = tone.ink;
  g.font = `600 17px ${MONO}`;
  spaced(g, `${rel.cat} · ${rel.format.toUpperCase()}`, lx + 22, ly + 34, 2, 'left');
  g.textAlign = 'right';
  g.fillText(`SIDE ${rel.side}`, lx + lw - 22, ly + 34);
  g.textAlign = 'left';
  // title
  const tsize = fitFont(g, rel.title, lw - 44, 600, 58, FRAUNCES, 30);
  g.font = `600 ${tsize}px ${FRAUNCES}`;
  g.fillText(rel.title, lx + 22, ly + 48 + tsize);
  // artist
  g.font = `500 22px ${MONO}`;
  spaced(g, rel.artist.toUpperCase(), lx + 22, ly + lh - 20, 2.2, 'left');

  // reel window band
  const wy = 268;
  g.fillStyle = '#14171a';
  rrect(g, 86, wy, W - 122, 118, 16);
  g.fill();
  g.strokeStyle = 'rgba(234,237,240,0.16)';
  g.lineWidth = 3;
  rrect(g, 86, wy, W - 122, 118, 16);
  g.stroke();
  // two reels
  const reels = [244, 560];
  reels.forEach((rx, ri) => {
    const cy = wy + 59;
    g.fillStyle = '#2a2018';
    g.beginPath();
    g.arc(rx, cy, 46, 0, TAU);
    g.fill();
    g.strokeStyle = 'rgba(122,92,64,0.9)';
    g.lineWidth = 7;
    for (let k = 0; k < 4; k += 1) {
      g.beginPath();
      g.arc(rx, cy, 14 + k * 10, 0, TAU);
      g.stroke();
    }
    g.fillStyle = '#c9cfd5';
    g.beginPath();
    g.arc(rx, cy, 15, 0, TAU);
    g.fill();
    g.fillStyle = '#15181b';
    g.beginPath();
    g.arc(rx, cy, 7, 0, TAU);
    g.fill();
    for (let k = 0; k < 6; k += 1) {
      const a = (k / 6) * TAU;
      g.fillStyle = '#15181b';
      g.beginPath();
      g.arc(rx + Math.cos(a) * 11, cy + Math.sin(a) * 11, 2.2, 0, TAU);
      g.fill();
    }
    void ri;
  });
  // bridge text between reels
  g.fillStyle = C.cream;
  g.font = `500 21px ${MONO}`;
  g.textAlign = 'center';
  g.fillText(`${rel.bpm} BPM · ${rel.key}`, 402, wy + 50);
  g.fillStyle = tone.paper === '#1C1F24' ? C.tealHi : tone.paper;
  g.fillRect(304, wy + 62, 196, 3);
  g.fillStyle = 'rgba(234,237,240,0.75)';
  g.font = `500 16px ${MONO}`;
  g.fillText(`${rel.runtime} · ${rel.label.toUpperCase()}`, 402, wy + 90);
  g.textAlign = 'left';

  // bottom mould: trapezoid notches + screws
  g.fillStyle = '#111317';
  [150, 300, 482, 632].forEach((nx) => {
    rrect(g, nx - 26, H - 82, 52, 24, 6);
    g.fill();
  });
  screwSmall(g, 60, H - 62);
  screwSmall(g, W - 60, H - 62);
  return tex(c, { aniso: 8 });
}

function screwSmall(g, x, y) {
  g.fillStyle = '#0c0e10';
  g.beginPath();
  g.arc(x, y, 12, 0, TAU);
  g.fill();
  g.strokeStyle = 'rgba(196,204,212,0.55)';
  g.lineWidth = 2;
  g.beginPath();
  g.arc(x, y, 9, 0, TAU);
  g.stroke();
  g.beginPath();
  g.moveTo(x - 6, y - 4);
  g.lineTo(x + 6, y + 4);
  g.stroke();
}

export function drawCrateLid() {
  // 3.05 × 2.75 world → 976 × 880
  const W = 976;
  const H = 880;
  const { c, g } = cv(W, H);
  g.clearRect(0, 0, W, H);
  g.fillStyle = 'rgba(206,226,232,0.075)';
  rrect(g, 8, 8, W - 16, H - 16, 40);
  g.fill();
  // diagonal sheen
  const gr = g.createLinearGradient(0, 0, W, H);
  gr.addColorStop(0, 'rgba(255,255,255,0.10)');
  gr.addColorStop(0.28, 'rgba(255,255,255,0)');
  gr.addColorStop(0.55, 'rgba(255,255,255,0.06)');
  gr.addColorStop(0.8, 'rgba(255,255,255,0)');
  gr.addColorStop(1, 'rgba(255,255,255,0.07)');
  g.fillStyle = gr;
  rrect(g, 8, 8, W - 16, H - 16, 40);
  g.fill();
  // acrylic edge
  g.strokeStyle = 'rgba(206,232,238,0.7)';
  g.lineWidth = 7;
  rrect(g, 8, 8, W - 16, H - 16, 40);
  g.stroke();
  g.strokeStyle = 'rgba(206,232,238,0.25)';
  g.lineWidth = 3;
  rrect(g, 26, 26, W - 52, H - 52, 30);
  g.stroke();
  // etched corner marks
  g.strokeStyle = 'rgba(234,244,248,0.8)';
  g.lineWidth = 4;
  const m = 60;
  [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]].forEach(([x, y, sx, sy]) => {
    g.beginPath();
    g.moveTo(x, y + 34 * sy);
    g.lineTo(x, y);
    g.lineTo(x + 34 * sx, y);
    g.stroke();
  });
  // etched lettering — kept to the corners so the tape label under the lid stays readable
  g.fillStyle = 'rgba(234,246,250,0.9)';
  g.font = `600 22px ${MONO}`;
  spaced(g, 'KOGANE MASTERING', 96, 76, 3.6, 'left');
  g.textAlign = 'right';
  g.font = `500 19px ${MONO}`;
  g.fillText('SIX TAPES · ONE CRATE', W - 96, H - 96);
  g.textAlign = 'left';
  g.font = `600 26px ${FRAUNCES}`;
  g.fillStyle = 'rgba(234,246,250,0.86)';
  g.fillText('Releases · 06', 96, H - 92);
  // handle slot cut-out (transparent)
  g.globalCompositeOperation = 'destination-out';
  rrect(g, W / 2 - 130, H - 132, 260, 44, 22);
  g.fill();
  g.globalCompositeOperation = 'source-over';
  g.strokeStyle = 'rgba(234,246,250,0.75)';
  g.lineWidth = 4;
  rrect(g, W / 2 - 130, H - 132, 260, 44, 22);
  g.stroke();
  return tex(c, { aniso: 4 });
}

/* --------------------------------------------------------- 7. liner sleeve */

export function drawSleeve() {
  const S = 1024;
  const { c, g } = cv(S, S);
  const rnd = rng(7777);
  // paper stock
  const gr = g.createLinearGradient(0, 0, S, S);
  gr.addColorStop(0, '#f2f4f6');
  gr.addColorStop(0.45, '#e6eaed');
  gr.addColorStop(1, '#d6dbe0');
  g.fillStyle = gr;
  g.fillRect(0, 0, S, S);
  // paper fibre
  speckle(g, 0, 0, S, S, 2600, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(90,100,110,', aMin: 0.03, aMax: 0.1, size: 1.3 });
  for (let i = 0; i < 50; i += 1) {
    const x = rnd() * S;
    const y = rnd() * S;
    g.strokeStyle = `rgba(120,130,140,${(0.04 + rnd() * 0.05).toFixed(3)})`;
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (rnd() - 0.5) * 30, y + (rnd() - 0.5) * 30);
    g.stroke();
  }
  // pressing ring left by a record on the paper
  g.strokeStyle = 'rgba(40,46,52,0.07)';
  g.lineWidth = 38;
  g.beginPath();
  g.arc(S * 0.5, S * 0.47, S * 0.335, 0, TAU);
  g.stroke();
  g.strokeStyle = 'rgba(40,46,52,0.05)';
  g.lineWidth = 10;
  g.beginPath();
  g.arc(S * 0.5, S * 0.47, S * 0.27, 0, TAU);
  g.stroke();

  // top mono line
  g.fillStyle = 'rgba(26,32,38,0.72)';
  g.font = `500 18px ${MONO}`;
  spaced(g, 'KOGANE MASTERING · SHIMOKITAZAWA · TOKYO', 44, 62, 2.6, 'left');
  g.textAlign = 'right';
  g.fillText('LINER NO. 06', S - 44, 62);
  g.textAlign = 'left';

  // teal rubber stamp — ring + monogram, rotated a few degrees
  g.save();
  g.translate(S * 0.52, S * 0.42);
  g.rotate(-0.13);
  g.globalAlpha = 0.92;
  const ink = '#2AA198';
  g.strokeStyle = ink;
  g.lineWidth = 13;
  g.beginPath();
  g.arc(0, 0, 210, 0, TAU);
  g.stroke();
  g.lineWidth = 3.5;
  g.beginPath();
  g.arc(0, 0, 186, 0, TAU);
  g.stroke();
  arcTop(g, 'KOGANE MASTERING · TOKYO', 0, 0, 150, 0, { size: 25, weight: 600, family: MONO, color: ink, spacing: 3 });
  arcBottom(g, 'MASTERED & CUT BY HAND', 0, 0, 152, { size: 23, weight: 600, family: MONO, color: ink, spacing: 2.6 });
  g.fillStyle = ink;
  g.textAlign = 'center';
  g.font = `600 132px ${FRAUNCES}`;
  g.fillText('KS', 0, 34);
  g.font = `600 21px ${MONO}`;
  spaced(g, 'EST. 2014', 0, 82, 3.4, 'center');
  g.restore();
  // stamp ink speckle (uneven inking)
  g.save();
  g.globalCompositeOperation = 'source-over';
  speckle(g, 330, 180, 400, 390, 240, rnd, { light: 'rgba(242,244,246,', dark: 'rgba(242,244,246,', aMin: 0.04, aMax: 0.12, size: 1.3 });
  g.restore();

  // small "received" box top-right
  g.save();
  g.translate(S - 110, 170);
  g.rotate(0.06);
  g.strokeStyle = 'rgba(26,32,38,0.7)';
  g.lineWidth = 4;
  rrect(g, -84, -40, 168, 80, 8);
  g.stroke();
  g.fillStyle = 'rgba(26,32,38,0.78)';
  g.font = `600 21px ${MONO}`;
  spaced(g, 'KS-26', 0, -2, 4, 'center');
  g.font = `500 14px ${MONO}`;
  spaced(g, 'SESSION CARD', 0, 22, 2, 'center');
  g.restore();

  // headline
  g.fillStyle = '#161a1e';
  g.font = `600 118px ${FRAUNCES}`;
  g.fillText('Book a', 52, 720);
  g.font = `italic 600 118px ${FRAUNCES}`;
  g.fillStyle = '#1f5d5a';
  g.fillText('session.', 52, 838);

  // dark footer band
  g.fillStyle = '#181c20';
  g.fillRect(0, S - 128, S, 128);
  g.fillStyle = '#EAEDF0';
  g.font = `500 25px ${MONO}`;
  spaced(g, 'STUDIO@KENZOSATO.EXAMPLE', 44, S - 74, 2.6, 'left');
  g.fillStyle = 'rgba(234,237,240,0.62)';
  g.font = `500 19px ${MONO}`;
  spaced(g, 'RATES · GEAR LIST · BOOKING', 44, S - 38, 2.4, 'left');
  g.fillStyle = C.amber;
  g.textAlign = 'right';
  g.font = `600 30px ${MONO}`;
  g.fillText('KS·26', S - 44, S - 60);
  g.textAlign = 'left';

  // corner wear
  const wear = g.createLinearGradient(0, 0, 140, 140);
  wear.addColorStop(0, 'rgba(120,128,136,0.28)');
  wear.addColorStop(1, 'rgba(120,128,136,0)');
  g.fillStyle = wear;
  g.fillRect(0, 0, 140, 140);
  return tex(c, { aniso: 8 });
}

export function drawSleeveUnder() {
  const S = 512;
  const { c, g } = cv(S, S);
  g.fillStyle = '#dfe3e7';
  g.fillRect(0, 0, S, S);
  const rnd = rng(505);
  speckle(g, 0, 0, S, S, 800, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(90,100,110,', aMin: 0.03, aMax: 0.1, size: 1.2 });
  // printed form lines
  g.fillStyle = 'rgba(26,32,38,0.66)';
  g.font = `600 20px ${MONO}`;
  spaced(g, 'KOGANE MASTERING — RATE CARD', 32, 52, 2, 'left');
  for (let i = 0; i < 12; i += 1) {
    g.fillStyle = 'rgba(26,32,38,0.22)';
    g.fillRect(32, 88 + i * 32, S - 64, 2);
    g.fillStyle = 'rgba(26,32,38,0.5)';
    g.fillRect(32, 74 + i * 32, 120 + ((i * 53) % 190), 8);
  }
  return tex(c, { aniso: 4 });
}

/* ------------------------------------------------- 8. decorative sleeve stack */

export function drawStackTop() {
  const S = 1024;
  const { c, g } = cv(S, S);
  const rnd = rng(3141);
  const gr = g.createLinearGradient(0, 0, S, S);
  gr.addColorStop(0, '#1a4e4b');
  gr.addColorStop(0.55, '#123532');
  gr.addColorStop(1, '#0e2624');
  g.fillStyle = gr;
  g.fillRect(0, 0, S, S);
  // sun disc
  const sun = g.createRadialGradient(S * 0.62, S * 0.38, 10, S * 0.62, S * 0.38, S * 0.34);
  sun.addColorStop(0, '#FFC55E');
  sun.addColorStop(0.55, '#F5A623');
  sun.addColorStop(1, 'rgba(245,166,35,0)');
  g.fillStyle = sun;
  g.beginPath();
  g.arc(S * 0.62, S * 0.38, S * 0.34, 0, TAU);
  g.fill();
  // concentric groove lines
  for (let i = 0; i < 26; i += 1) {
    g.strokeStyle = `rgba(234,237,240,${(0.05 + (i % 3) * 0.03).toFixed(3)})`;
    g.lineWidth = 1.6;
    g.beginPath();
    g.arc(S * 0.5, S * 0.47, 120 + i * 17, 0, TAU);
    g.stroke();
  }
  speckle(g, 0, 0, S, S, 900, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(0,0,0,', aMin: 0.03, aMax: 0.09, size: 1.4 });
  g.fillStyle = C.cream;
  g.font = `600 84px ${FRAUNCES}`;
  g.fillText('Low Tide', 70, 878);
  g.font = `500 26px ${MONO}`;
  spaced(g, 'KOGANE EDITIONS · VOL. 3', 74, 928, 3, 'left');
  g.fillStyle = C.amber;
  g.fillRect(74, 950, 120, 5);
  return tex(c, { aniso: 8 });
}

export function drawStackTop2() {
  const S = 512;
  const { c, g } = cv(S, S);
  g.fillStyle = '#2b1f19';
  g.fillRect(0, 0, S, S);
  const rnd = rng(2020);
  g.strokeStyle = 'rgba(234,237,240,0.28)';
  g.lineWidth = 3;
  for (let i = 0; i < 7; i += 1) {
    g.beginPath();
    g.moveTo(40 + i * 24, 40);
    g.lineTo(40 + i * 24 + 180, S - 40);
    g.stroke();
  }
  speckle(g, 0, 0, S, S, 500, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(0,0,0,', aMin: 0.03, aMax: 0.08, size: 1.4 });
  g.fillStyle = C.tealHi;
  g.font = `600 56px ${FRAUNCES}`;
  g.fillText('Harbor', 40, 420);
  return tex(c, { aniso: 4 });
}

/* ------------------------------------------------------------- 9. splice block */

export function drawSpliceTop() {
  // 1.6 × 0.66 world → 640 × 264
  const W = 640;
  const H = 264;
  const { c, g } = cv(W, H);
  const rnd = rng(606);
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, '#38b3a9');
  gr.addColorStop(0.5, '#248c84');
  gr.addColorStop(1, '#17635d');
  g.fillStyle = gr;
  g.fillRect(0, 0, W, H);
  brushed(g, 0, 0, W, H, 240, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(0,40,40,', aMin: 0.02, aMax: 0.07 });
  g.strokeStyle = 'rgba(8,30,30,0.6)';
  g.lineWidth = 4;
  rrect(g, 6, 6, W - 12, H - 12, 16);
  g.stroke();
  // ruler ticks
  g.fillStyle = 'rgba(10,32,32,0.75)';
  for (let i = 0; i <= 22; i += 1) {
    const x = 40 + (i / 22) * (W - 80);
    const long = i % 5 === 0;
    g.fillRect(x, 26, 2, long ? 26 : 14);
  }
  // tape channel
  g.fillStyle = '#0d1f20';
  rrect(g, 40, 104, W - 80, 62, 8);
  g.fill();
  g.fillStyle = 'rgba(234,237,240,0.28)';
  g.fillRect(40, 133, W - 80, 2);
  // engraving
  g.fillStyle = 'rgba(234,246,248,0.9)';
  g.font = `600 21px ${MONO}`;
  spaced(g, 'SPLICE · 1/4"', 40, 214, 3, 'left');
  g.textAlign = 'right';
  g.font = `500 18px ${MONO}`;
  g.fillText('KOGANE', W - 40, 214);
  g.textAlign = 'left';
  return tex(c, { aniso: 4 });
}

/* ------------------------------------------------------------ 10. cue sheet */

export function drawCueSheet() {
  const W = 560;
  const H = 400;
  const { c, g } = cv(W, H);
  const rnd = rng(917);
  g.fillStyle = '#e8ebee';
  g.fillRect(0, 0, W, H);
  speckle(g, 0, 0, W, H, 500, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(90,100,110,', aMin: 0.03, aMax: 0.1, size: 1.2 });
  g.fillStyle = '#1c2126';
  g.font = `600 26px ${FRAUNCES}`;
  g.fillText('Cutting log', 26, 46);
  g.font = `500 13px ${MONO}`;
  spaced(g, 'KS-1200 · SIDE A · 33⅓', 26, 70, 2, 'left');
  for (let r = 0; r < 8; r += 1) {
    const y = 100 + r * 34;
    g.fillStyle = 'rgba(26,32,38,0.18)';
    g.fillRect(26, y + 14, W - 52, 1.5);
    g.fillStyle = 'rgba(26,32,38,0.62)';
    g.font = `500 14px ${MONO}`;
    g.fillText(['00:00', '01:12', '02:40', '03:58', '05:20', '06:44', '08:02', '09:15'][r], 26, y);
    if (r % 2 === 0) {
      g.strokeStyle = '#2AA198';
      g.lineWidth = 2.4;
      g.beginPath();
      g.moveTo(92, y - 4);
      g.lineTo(100, y + 3);
      g.lineTo(114, y - 12);
      g.stroke();
    }
    g.fillStyle = 'rgba(26,32,38,0.35)';
    g.fillRect(130, y - 8, 150 + ((r * 67) % 180), 7);
  }
  return tex(c, { aniso: 4 });
}

/* --------------------------------------------------------------- 11. radial glow */

export function drawGlow() {
  const S = 256;
  const { c, g } = cv(S, S);
  const gr = g.createRadialGradient(S / 2, S / 2, 2, S / 2, S / 2, S / 2);
  gr.addColorStop(0, 'rgba(255,255,255,0.9)');
  gr.addColorStop(0.35, 'rgba(255,255,255,0.42)');
  gr.addColorStop(0.7, 'rgba(255,255,255,0.1)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, S, S);
  return tex(c, { aniso: 1 });
}

export function drawStrobeRing() {
  // strobe dots + one bold amber arc on the slipmat ring around the record — spins with the platter
  const S = 512;
  const { c, g } = cv(S, S);
  g.clearRect(0, 0, S, S);
  const n = 48;
  for (let i = 0; i < n; i += 1) {
    const a = (i / n) * TAU;
    const x = S / 2 + Math.cos(a) * 246.8;
    const y = S / 2 + Math.sin(a) * 246.8;
    g.fillStyle = i % 4 === 0 ? 'rgba(234,237,240,0.8)' : 'rgba(154,161,168,0.5)';
    g.beginPath();
    g.arc(x, y, i % 4 === 0 ? 6 : 4, 0, TAU);
    g.fill();
  }
  // bold asymmetric arc (one per turn)
  g.strokeStyle = 'rgba(245,166,35,0.95)';
  g.lineWidth = 11;
  g.lineCap = 'round';
  g.beginPath();
  g.arc(S / 2, S / 2, 246.8, -0.9, -0.55);
  g.stroke();
  return tex(c, { aniso: 8 });
}

/* ----------------------------------------------------------------- build all */

export function buildTextures(releases) {
  const t0 = performance.now();
  const T = {};
  T.desk = drawDesk();
  T.deckTop = drawDeckTop();
  T.walnutSide = drawWalnutSide();
  T.platterRim = drawPlatterRim();
  T.strobeRing = drawStrobeRing();
  T.grooves = drawGrooves();
  T.sheen = drawSheen();
  T.eqTop = drawEqTop();
  T.voiceLabels = ['Flat', 'Warm', 'Club'].map((s, i) => drawVoiceLabel(s, i));
  T.faderCap = drawFaderCap(0);
  T.cassettes = releases.map((r, i) => drawCassette(r, i));
  T.crateLid = drawCrateLid();
  T.sleeve = drawSleeve();
  T.sleeveUnder = drawSleeveUnder();
  T.stackTop = drawStackTop();
  T.stackTop2 = drawStackTop2();
  T.spliceTop = drawSpliceTop();
  T.cueSheet = drawCueSheet();
  T.glow = drawGlow();
  T.labels = releases.map((r, i) => drawRecordLabel(r, i));
  T.buildMs = Math.round(performance.now() - t0);
  return T;
}
