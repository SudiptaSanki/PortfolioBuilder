// Procedural Canvas 2D textures for Dr. Priya Nair's lab bench. Everything is drawn here —
// no photographs, no external images. Seeded with mulberry32 so every load is identical.
import { cv, tex, rng, rrect, speckle, brushed, spacedText, TAU, clamp } from './util.js';
import { SAMPLES } from '../data/lab.js';

const SERIF = '"Spectral", Georgia, serif';
const SANS = '"IBM Plex Sans", system-ui, sans-serif';
const MONO = '"IBM Plex Mono", ui-monospace, monospace';

const TEAL = '#14b8a6';
const TEAL_HI = '#5eead4';
const LIME = '#84cc16';
const LIME_HI = '#bef264';
const ICE = '#d8ecef';
const SLATE = '#1c242b';
const ALU = '#8a99a8';
const WHITE = '#f0f6f7';

function mk(w, h, draw) {
  const { c, g } = cv(w, h);
  draw(g, w, h);
  return c;
}

// Soft multi-stop gradient helper
function lin(g, x0, y0, x1, y1, stops) {
  const gr = g.createLinearGradient(x0, y0, x1, y1);
  stops.forEach(([o, col]) => gr.addColorStop(o, col));
  return gr;
}
function rad(g, x0, y0, r0, x1, y1, r1, stops) {
  const gr = g.createRadialGradient(x0, y0, r0, x1, y1, r1);
  stops.forEach(([o, col]) => gr.addColorStop(o, col));
  return gr;
}

/* ------------------------------------------------------------------ bench (epoxy slate) */

function makeBench() {
  return mk(2048, 1280, (g, W, H) => {
    g.fillStyle = '#1c242b';
    g.fillRect(0, 0, W, H);
    const rnd = rng(4101);
    // broad resin mottling
    for (let i = 0; i < 46; i += 1) {
      const x = rnd() * W;
      const y = rnd() * H;
      const r = 140 + rnd() * 320;
      const dark = rnd() > 0.5;
      g.fillStyle = rad(g, x, y, 0, x, y, r, [
        [0, dark ? 'rgba(14,19,24,0.30)' : 'rgba(44,58,68,0.26)'],
        [1, 'rgba(0,0,0,0)'],
      ]);
      g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // fine mineral flake speckle (white/ice + teal + lime, very low alpha)
    for (let i = 0; i < 9000; i += 1) {
      const x = rnd() * W;
      const y = rnd() * H;
      const s = 0.8 + rnd() * rnd() * 2.6;
      const k = rnd();
      const col = k < 0.55 ? '216,236,239' : k < 0.82 ? '138,153,168' : k < 0.94 ? '94,234,212' : '190,242,100';
      g.fillStyle = `rgba(${col},${(0.02 + rnd() * 0.09).toFixed(3)})`;
      g.beginPath();
      g.arc(x, y, s, 0, TAU);
      g.fill();
    }
    // bigger chips
    for (let i = 0; i < 260; i += 1) {
      const x = rnd() * W;
      const y = rnd() * H;
      g.fillStyle = `rgba(216,236,239,${(0.05 + rnd() * 0.07).toFixed(3)})`;
      g.save();
      g.translate(x, y);
      g.rotate(rnd() * TAU);
      g.fillRect(-2.5, -1, 5 + rnd() * 3, 2 + rnd() * 2);
      g.restore();
    }
    // faint polish streaks
    brushed(g, 0, 0, W, H, 600, rnd, { light: 'rgba(200,230,235,', dark: 'rgba(5,8,11,', aMin: 0.008, aMax: 0.03, maxLen: 0.25 });
    // a few old beaker rings
    for (let i = 0; i < 7; i += 1) {
      const x = 200 + rnd() * (W - 400);
      const y = 180 + rnd() * (H - 360);
      const r = 70 + rnd() * 70;
      g.strokeStyle = `rgba(210,235,240,${(0.035 + rnd() * 0.03).toFixed(3)})`;
      g.lineWidth = 6 + rnd() * 5;
      g.beginPath();
      g.ellipse(x, y, r, r * (0.86 + rnd() * 0.1), rnd(), 0, TAU);
      g.stroke();
    }
    // edge vignette
    g.fillStyle = rad(g, W / 2, H / 2, H * 0.32, W / 2, H / 2, H * 0.82, [
      [0, 'rgba(0,0,0,0)'],
      [1, 'rgba(6,10,14,0.55)'],
    ]);
    g.fillRect(0, 0, W, H);
  });
}

/* ------------------------------------------------------------------ bench mat (crisp white liner) */

function makeMat() {
  // 8.4 × 6.1 world → 1428 × 1037
  return mk(1428, 1037, (g, W, H) => {
    g.fillStyle = lin(g, 0, 0, W, H, [[0, '#f3f9fa'], [0.5, '#ecf4f6'], [1, '#e2eef0']]);
    g.fillRect(0, 0, W, H);
    const rnd = rng(4102);
    speckle(g, 0, 0, W, H, 5000, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(70,100,110,', aMin: 0.015, aMax: 0.05, size: 1.3 });
    // soft vinyl bands
    for (let i = 0; i < 7; i += 1) {
      const y = rnd() * H;
      g.fillStyle = `rgba(190,216,222,${(0.05 + rnd() * 0.05).toFixed(3)})`;
      g.fillRect(0, y, W, 2 + rnd() * 8);
    }
    // printed border
    const M = 34;
    g.strokeStyle = 'rgba(20,184,166,0.55)';
    g.lineWidth = 4;
    rrect(g, M, M, W - M * 2, H - M * 2, 22);
    g.stroke();
    g.strokeStyle = 'rgba(20,184,166,0.22)';
    g.lineWidth = 2;
    rrect(g, M + 12, M + 12, W - (M + 12) * 2, H - (M + 12) * 2, 16);
    g.stroke();

    // metric grid: 1 world unit = 170 px; dots every 0.25 world inside the border
    const cell = 170;
    const ox = W / 2 - 4.2 * cell;
    const oy = H / 2 - 3.05 * cell;
    g.fillStyle = 'rgba(70,130,140,0.28)';
    for (let i = 1; i <= 33; i += 1) {
      for (let j = 1; j <= 23; j += 1) {
        const x = ox + (i * cell) / 4;
        const y = oy + (j * cell) / 4;
        if (x < M + 26 || x > W - M - 26 || y < M + 26 || y > H - M - 26) continue;
        g.beginPath();
        g.arc(x, y, 1.8, 0, TAU);
        g.fill();
      }
    }
    // ruler along the top border
    g.strokeStyle = 'rgba(28,60,68,0.62)';
    g.lineWidth = 3;
    for (let k = 0; k <= 16; k += 1) {
      const x = ox + k * cell * 0.5;
      const len = k % 4 === 0 ? 26 : k % 2 === 0 ? 18 : 11;
      g.beginPath();
      g.moveTo(x, M + 14);
      g.lineTo(x, M + 14 + len);
      g.stroke();
    }
    // printed legends (read upright from the viewer at the south edge)
    g.fillStyle = 'rgba(22,52,60,0.8)';
    g.font = `600 27px ${MONO}`;
    spacedText(g, 'NAIR LAB · BENCH 04', W - M - 30, H - M - 24, 3, 'right');
    g.font = `400 19px ${MONO}`;
    g.fillStyle = 'rgba(22,52,60,0.55)';
    spacedText(g, 'EPOXY BENCH LINER · KEEP LIDS CLOSED · 70% EtOH WIPE-DOWN', W - M - 30, H - M - 66, 1.5, 'right');
    g.font = `600 24px ${MONO}`;
    g.fillStyle = 'rgba(20,150,138,0.85)';
    spacedText(g, 'INSTITUTE OF CELL PHYSIOLOGY', M + 30, M + 62, 3, 'left');
    g.font = `400 20px ${MONO}`;
    g.fillStyle = 'rgba(22,52,60,0.5)';
    spacedText(g, 'ORGANELLE DYNAMICS · LIVE-CELL IMAGING · 24–26 °C', M + 30, M + 92, 1.6, 'left');
    // registration crosses in the corners
    const cross = (x, y) => {
      g.strokeStyle = 'rgba(20,150,138,0.6)';
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(x - 14, y); g.lineTo(x + 14, y);
      g.moveTo(x, y - 14); g.lineTo(x, y + 14);
      g.stroke();
      g.beginPath(); g.arc(x, y, 8, 0, TAU); g.stroke();
    };
    cross(M + 52, H - M - 52);
    cross(W - M - 52, M + 52);
    // small teal corner wedge on the south-left
    g.fillStyle = 'rgba(20,184,166,0.9)';
    g.beginPath();
    g.moveTo(M, H - M);
    g.lineTo(M + 110, H - M);
    g.lineTo(M, H - M - 110);
    g.closePath();
    g.fill();
    // faint liquid ring marks (kept subtle — the lab does wipe down)
    for (let i = 0; i < 5; i += 1) {
      const x = 200 + rnd() * (W - 400);
      const y = 200 + rnd() * (H - 400);
      const r = 40 + rnd() * 46;
      g.strokeStyle = `rgba(120,160,168,${(0.05 + rnd() * 0.04).toFixed(3)})`;
      g.lineWidth = 3;
      g.beginPath();
      g.ellipse(x, y, r, r * 0.9, rnd(), 0, TAU);
      g.stroke();
    }
    // soft edge shadow so the liner reads as a sheet sitting on the epoxy
    g.strokeStyle = 'rgba(10,18,22,0.25)';
    g.lineWidth = 6;
    rrect(g, 3, 3, W - 6, H - 6, 14);
    g.stroke();
  });
}

/* ------------------------------------------------------------------ microscope: base top */

function makeMicroBase() {
  // 3.8 × 3.9 → 1000 × 1026
  return mk(1000, 1026, (g, W, H) => {
    g.fillStyle = lin(g, 0, 0, W, H, [[0, '#f7fbfb'], [0.55, '#ecf4f5'], [1, '#dbe8ea']]);
    g.fillRect(0, 0, W, H);
    const rnd = rng(4110);
    speckle(g, 0, 0, W, H, 2400, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(80,110,118,', aMin: 0.02, aMax: 0.05, size: 1.2 });
    // teal sweep band along the south edge
    g.fillStyle = lin(g, 0, H - 172, W, H - 40, [[0, '#14b8a6'], [1, '#0e9a8c']]);
    g.beginPath();
    g.moveTo(0, H - 150);
    g.quadraticCurveTo(W * 0.5, H - 122, W, H - 150);
    g.lineTo(W, H);
    g.lineTo(0, H);
    g.closePath();
    g.fill();
    g.fillStyle = 'rgba(240,246,247,0.95)';
    g.font = `600 28px ${MONO}`;
    spacedText(g, 'NAIR LAB · BENCH 04', 46, H - 22, 3.5, 'left');
    g.font = `500 22px ${MONO}`;
    spacedText(g, 'AXIOM FL-6 · SERIAL PN-06-0417', W - 46, H - 22, 2.4, 'right');
    // brand, north-west
    g.fillStyle = '#17323a';
    g.font = `italic 400 74px ${SERIF}`;
    g.fillText('Axiom', 52, 108);
    g.font = `600 25px ${MONO}`;
    g.fillStyle = '#0f8f84';
    spacedText(g, 'FL-6 · EPI-FLUOR', 56, 146, 3, 'left');
    // lime accent stripe (left edge)
    g.fillStyle = LIME;
    rrect(g, 40, 176, 14, 250, 7);
    g.fill();
    // right-side legend ticks
    g.fillStyle = 'rgba(24,52,60,0.62)';
    g.font = `500 21px ${MONO}`;
    ['FIELD DIAPHRAGM', 'APERTURE · KÖHLER', 'COARSE / FINE FOCUS', 'BRIGHTFIELD ↔ UV'].forEach((t, i) => {
      const y = 150 + i * 36;
      const tw = spacedText(g, t, W - 40, y, 1.6, 'right');
      g.strokeStyle = 'rgba(20,150,138,0.55)';
      g.lineWidth = 2.2;
      g.beginPath();
      g.arc(W - 40 - tw - 26, y - 7, 6, 0, TAU);
      g.stroke();
      g.beginPath();
      g.moveTo(W - 40 - tw - 14, y - 7);
      g.lineTo(W - 40, y - 7);
      g.globalAlpha = 0.16;
      g.stroke();
      g.globalAlpha = 1;
    });
  });
}

/* ------------------------------------------------------------------ microscope: stage top */

function makeStageTop() {
  // 2.6 × 2.6 → 1040 × 1040
  const W = 1040;
  const H = 1040;
  return mk(W, H, (g) => {
    g.fillStyle = lin(g, 0, 0, W, H, [[0, '#333d46'], [0.5, '#272f37'], [1, '#1d242a']]);
    g.fillRect(0, 0, W, H);
    const rnd = rng(4111);
    brushed(g, 0, 0, W, H, 1800, rnd, { light: 'rgba(200,225,230,', dark: 'rgba(0,0,0,', aMin: 0.012, aMax: 0.05, maxLen: 0.5 });
    // circular aperture surround — disc centre local z 0.95 in a block centred z 0.58 (z_min -0.72)
    const cx = 520;
    const cy = ((0.84 + 0.82) / 2.6) * H; // 664
    g.fillStyle = '#0a0f12';
    g.beginPath(); g.arc(cx, cy, 344, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(138,153,168,0.8)';
    g.lineWidth = 3;
    g.beginPath(); g.arc(cx, cy, 352, 0, TAU); g.stroke();
    g.strokeStyle = 'rgba(20,184,166,0.85)';
    g.lineWidth = 2;
    g.beginPath(); g.arc(cx, cy, 364, 0, TAU); g.stroke();
    // protractor ticks around the aperture
    for (let k = 0; k < 72; k += 1) {
      const a = (k / 72) * TAU;
      const long = k % 6 === 0;
      g.strokeStyle = long ? 'rgba(216,236,239,0.85)' : 'rgba(216,236,239,0.4)';
      g.lineWidth = long ? 3 : 2;
      const r0 = 368;
      const r1 = long ? 390 : 378;
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      g.stroke();
    }
    // lime index wedge at north
    g.fillStyle = LIME;
    g.beginPath();
    g.moveTo(cx, cy - 364);
    g.lineTo(cx - 11, cy - 384);
    g.lineTo(cx + 11, cy - 384);
    g.closePath();
    g.fill();
    // printed labels (north band)
    g.fillStyle = 'rgba(216,236,239,0.85)';
    g.font = `600 24px ${MONO}`;
    spacedText(g, 'SPECIMEN STAGE · 76 mm', 30, 42, 2.4, 'left');
    spacedText(g, 'PLAN-APO · 0.17 mm', W - 30, 42, 2.2, 'right');
    g.fillStyle = 'rgba(216,236,239,0.5)';
    g.font = `400 19px ${MONO}`;
    spacedText(g, 'X–Y TRAVEL 40 mm · Ø 0.8 FIELD', 30, 72, 1.6, 'left');
    spacedText(g, 'NAIR LAB · PN-06', W - 30, 72, 1.8, 'right');
    g.fillStyle = 'rgba(132,204,22,0.9)';
    g.font = `600 20px ${MONO}`;
    spacedText(g, 'UV SHIELD CLOSED BEFORE EXPOSURE', 30, 102, 1.8, 'left');
  });
}

/* ------------------------------------------------------------------ microscope: arm-head top */

function makeArmTop() {
  // 1.15 × 1.35 → 640 × 750
  return mk(640, 750, (g, W, H) => {
    g.fillStyle = lin(g, 0, 0, W, H, [[0, '#f8fbfc'], [0.6, '#eaf3f4'], [1, '#d6e4e7']]);
    g.fillRect(0, 0, W, H);
    const rnd = rng(4112);
    speckle(g, 0, 0, W, H, 1400, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(80,110,118,', aMin: 0.02, aMax: 0.05, size: 1.2 });
    // teal spine band along the north edge
    g.fillStyle = TEAL;
    g.fillRect(0, 0, W, 54);
    g.fillStyle = 'rgba(240,246,247,0.95)';
    g.font = `600 25px ${MONO}`;
    spacedText(g, 'EPI-FLUORESCENCE · FL-6', 26, 36, 2.6, 'left');
    // big brand
    g.fillStyle = '#17323a';
    g.font = `italic 400 84px ${SERIF}`;
    g.fillText('Axiom', 30, 156);
    g.font = `600 24px ${MONO}`;
    g.fillStyle = '#0f8f84';
    spacedText(g, 'PLAN APO 63× / 1.40 OIL', 34, 196, 2.4, 'left');
    // printed ring around the UV lamp port (lamp centre local x 0.36 → canvas 520; z -0.72 → y 496)
    const lx = ((0.36 + 0.575) / 1.15) * W;
    const ly = ((-0.72 + 1.625) / 1.35) * H;
    g.strokeStyle = 'rgba(20,184,166,0.8)';
    g.lineWidth = 4;
    g.beginPath(); g.arc(lx, ly, 138, 0, TAU); g.stroke();
    g.setLineDash([10, 10]);
    g.strokeStyle = 'rgba(28,60,68,0.45)';
    g.lineWidth = 2.5;
    g.beginPath(); g.arc(lx, ly, 152, 0, TAU); g.stroke();
    g.setLineDash([]);
    g.fillStyle = 'rgba(24,52,60,0.78)';
    g.font = `600 24px ${MONO}`;
    spacedText(g, 'UV 365 nm', lx - 138, ly + 178, 2.4, 'left');
    g.fillStyle = 'rgba(24,52,60,0.55)';
    g.font = `400 19px ${MONO}`;
    spacedText(g, 'tap to toggle', lx + 6, ly + 178, 1.2, 'left');
    // small serial
    g.fillStyle = 'rgba(24,52,60,0.5)';
    g.font = `400 19px ${MONO}`;
    spacedText(g, 'NOSE PIECE · 4-POSITION · CLICK-STOP', 34, H - 28, 1.4, 'left');
  });
}

/* ------------------------------------------------------------------ slide rack top */

function makeRackTop() {
  // 3.5 × 3.9 → 1024 × 1141
  const W = 1024;
  const H = 1141;
  return mk(W, H, (g) => {
    g.fillStyle = lin(g, 0, 0, 0, H, [[0, '#0f7f76'], [0.5, '#12897f'], [1, '#0c6a63']]);
    g.fillRect(0, 0, W, H);
    const rnd = rng(4120);
    brushed(g, 0, 0, W, H, 2400, rnd, { light: 'rgba(220,250,245,', dark: 'rgba(0,20,18,', aMin: 0.015, aMax: 0.06, maxLen: 0.4 });
    speckle(g, 0, 0, W, H, 1200, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(0,30,28,', aMin: 0.02, aMax: 0.05, size: 1.2 });
    // title
    g.fillStyle = 'rgba(240,246,247,0.95)';
    g.font = `600 26px ${MONO}`;
    spacedText(g, 'SLIDE RACK · 6 × 76 mm', 40, 58, 2.8, 'left');
    g.font = `400 21px ${MONO}`;
    g.fillStyle = 'rgba(240,246,247,0.62)';
    spacedText(g, 'NAIR LAB · BENCH 04', W - 40, 58, 2.2, 'right');
    g.fillStyle = LIME_HI;
    g.fillRect(40, 80, 110, 5);
    // six channels: slot centres z = -1.4 + i * 0.56 in a 3.9-deep rack
    for (let i = 0; i < 6; i += 1) {
      const zc = -1.4 + i * 0.56;
      const yc = ((zc + 1.95) / 3.9) * H;
      const chH = (0.5 / 3.9) * H;
      const chX = 102;
      const chW = W - 102 - 76;
      g.fillStyle = 'rgba(4,34,32,0.72)';
      rrect(g, chX, yc - chH / 2, chW, chH, 18);
      g.fill();
      g.strokeStyle = 'rgba(220,250,245,0.18)';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(chX + 10, yc + chH / 2 + 5);
      g.lineTo(chX + chW - 10, yc + chH / 2 + 5);
      g.stroke();
      // slot number on the left margin
      g.fillStyle = 'rgba(240,250,250,0.95)';
      g.font = `600 30px ${MONO}`;
      g.textBaseline = 'middle';
      g.fillText(String(i + 1).padStart(2, '0'), 30, yc - 2);
      g.textBaseline = 'alphabetic';
      g.fillStyle = i % 2 ? LIME_HI : 'rgba(240,246,247,0.85)';
      g.beginPath(); g.arc(W - 40, yc, 7, 0, TAU); g.fill();
    }
    // foot legend
    g.fillStyle = 'rgba(240,246,247,0.55)';
    g.font = `400 20px ${MONO}`;
    spacedText(g, 'SCROLL TO STEP · CLICK A SLIDE FOR ITS DOSSIER', 40, H - 24, 1.6, 'left');
  });
}

/* ------------------------------------------------------------------ slide labels (6) */

function makeSlideLabel(s, i) {
  // 2.85 × 0.58 → 912 × 186
  const cap = s.signal === 'lime' ? LIME : TEAL;
  const capDeep = s.signal === 'lime' ? '#5a9410' : '#0d9386';
  return mk(912, 186, (g, W, H) => {
    g.fillStyle = lin(g, 0, 0, W, H, [[0, '#eef7f8'], [0.5, '#e0f0f2'], [1, '#d2e8ec']]);
    g.fillRect(0, 0, W, H);
    const rnd = rng(4130 + i * 17);
    speckle(g, 0, 0, W, H, 500, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(60,100,110,', aMin: 0.02, aMax: 0.06, size: 1.3 });
    // frosted top/bottom edges
    g.fillStyle = 'rgba(255,255,255,0.55)';
    g.fillRect(0, 0, W, 5);
    g.fillStyle = 'rgba(40,80,90,0.22)';
    g.fillRect(0, H - 6, W, 6);
    // colour cap
    g.fillStyle = lin(g, 0, 0, 0, H, [[0, cap], [1, capDeep]]);
    g.fillRect(0, 0, 168, H);
    g.fillStyle = 'rgba(255,255,255,0.95)';
    g.font = `600 74px ${MONO}`;
    g.textAlign = 'center';
    g.fillText(s.n, 84, 118);
    g.textAlign = 'left';
    g.font = `600 17px ${MONO}`;
    spacedText(g, s.slideCode, 84, 152, 2, 'center');
    // small lime/teal pip
    g.fillStyle = 'rgba(255,255,255,0.85)';
    g.beginPath(); g.arc(84, 30, 7, 0, TAU); g.fill();
    // title
    g.fillStyle = '#16262c';
    g.font = `600 52px ${MONO}`;
    g.fillText(s.slideLabel, 196, 84);
    g.font = `400 25px ${MONO}`;
    g.fillStyle = 'rgba(22,38,44,0.68)';
    g.fillText(`${s.short} · ${s.objective}`, 198, 124);
    // hand-written marker scribble
    g.strokeStyle = s.signal === 'lime' ? 'rgba(70,120,10,0.7)' : 'rgba(10,110,100,0.7)';
    g.lineWidth = 4.5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(198, 152);
    for (let k = 0; k < 5; k += 1) {
      g.quadraticCurveTo(210 + k * 24, 142 + (k % 2) * 14, 222 + k * 24, 152);
    }
    g.stroke();
    // right: barcode + notch
    g.fillStyle = 'rgba(22,38,44,0.78)';
    for (let k = 0; k < 16; k += 1) {
      const w = 2 + Math.floor(rnd() * 4);
      g.fillRect(W - 150 + k * 8, 44, w, 66);
    }
    g.font = `400 19px ${MONO}`;
    spacedText(g, s.slideCode, W - 22, 132, 2.4, 'right');
    // the frosted cover-slip edge
    g.strokeStyle = 'rgba(20,120,130,0.35)';
    g.lineWidth = 2;
    rrect(g, 180, 12, W - 196, H - 24, 10);
    g.stroke();
  });
}

/* ------------------------------------------------------------------ 96-well plate top */

function makePlateTop() {
  // 3.1 × 2.15 → 1054 × 731
  return mk(1054, 731, (g, W, H) => {
    g.fillStyle = lin(g, 0, 0, W, H, [[0, '#dcebed'], [0.5, '#cbdde1'], [1, '#b9cfd4']]);
    g.fillRect(0, 0, W, H);
    const rnd = rng(4140);
    speckle(g, 0, 0, W, H, 1600, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(40,70,80,', aMin: 0.02, aMax: 0.05, size: 1.2 });
    g.strokeStyle = 'rgba(20,184,166,0.7)';
    g.lineWidth = 5;
    rrect(g, 18, 18, W - 36, H - 36, 26);
    g.stroke();
    // row letters / column numbers
    g.fillStyle = '#16414a';
    g.font = `600 26px ${MONO}`;
    g.textAlign = 'center';
    for (let r = 0; r < 8; r += 1) {
      const z = -0.7 + r * 0.2;
      const y = ((z + 1.075) / 2.15) * H;
      g.fillText('ABCDEFGH'[r], 62, y + 10);
    }
    for (let c = 0; c < 12; c += 1) {
      const x = -1.1 + c * 0.2;
      const cx = ((x + 1.55) / 3.1) * W;
      g.fillText(String(c + 1), cx, 56);
      g.fillText(String(c + 1), cx, H - 30);
    }
    g.font = `500 18px ${MONO}`;
    g.fillStyle = '#125e6a';
    spacedText(g, 'NAIR LAB · 96-WELL CLEAR FLAT · PN-26-A7 · LOT 0417 · 48 h', 104, 88, 1.6, 'left');
    g.fillStyle = LIME;
    g.fillRect(102, 40, 46, 4);
  });
}

/* ------------------------------------------------------------------ protocol binder */

function makeBinderCover() {
  // 2.95 × 3.85 → 1024 × 1336
  return mk(1024, 1336, (g, W, H) => {
    g.fillStyle = lin(g, 0, 0, W, H, [[0, '#12776f'], [0.45, '#0f6b64'], [1, '#0a544e']]);
    g.fillRect(0, 0, W, H);
    const rnd = rng(4150);
    // woven cloth weave
    for (let i = 0; i < 14000; i += 1) {
      const x = rnd() * W;
      const y = rnd() * H;
      g.fillStyle = rnd() > 0.5 ? `rgba(255,255,255,${(0.02 + rnd() * 0.035).toFixed(3)})` : `rgba(0,20,18,${(0.04 + rnd() * 0.06).toFixed(3)})`;
      g.fillRect(x, y, 3, 1);
    }
    // spine groove on the left
    g.fillStyle = 'rgba(0,20,18,0.5)';
    g.fillRect(0, 0, 84, H);
    g.fillStyle = 'rgba(255,255,255,0.08)';
    g.fillRect(84, 0, 8, H);
    g.fillRect(0, 0, 14, H);
    // embossed double border
    g.strokeStyle = 'rgba(0,20,18,0.55)';
    g.lineWidth = 8;
    rrect(g, 120, 60, W - 180, H - 120, 16);
    g.stroke();
    g.strokeStyle = 'rgba(220,250,245,0.28)';
    g.lineWidth = 3;
    rrect(g, 128, 68, W - 196, H - 136, 12);
    g.stroke();
    // white label block
    g.fillStyle = lin(g, 0, 180, 0, 600, [[0, '#f6fbfb'], [1, '#e4eff1']]);
    rrect(g, 190, 190, W - 300, 380, 14);
    g.fill();
    g.fillStyle = '#12343a';
    g.font = `400 105px ${SERIF}`;
    g.textAlign = 'center';
    g.fillText('Lab', W / 2 - 105, 300);
    g.fillText('Protocols', W / 2, 404);
    g.fillStyle = TEAL;
    g.font = `italic 400 58px ${SERIF}`;
    g.fillText('Volume IV', W / 2, 478);
    g.fillStyle = 'rgba(18,52,58,0.75)';
    g.font = `600 26px ${MONO}`;
    spacedText(g, 'NAIR LAB · 2024 — 2026', W / 2, 532, 3, 'center');
    g.textAlign = 'left';
    // lime tab stripe
    g.fillStyle = LIME;
    g.fillRect(190, 604, 170, 18);
    // lower label
    g.fillStyle = 'rgba(220,250,245,0.85)';
    g.font = `600 28px ${MONO}`;
    spacedText(g, 'ORGANELLE DYNAMICS', W / 2 + 20, H - 210, 4, 'center');
    g.fillStyle = 'rgba(220,250,245,0.55)';
    g.font = `400 22px ${MONO}`;
    spacedText(g, 'PN-26 · BENCH 04 · 6 PROTOCOLS', W / 2 + 20, H - 168, 2, 'center');
    // corner protectors
    g.fillStyle = '#18323a';
    [[104, 44], [W - 44 - 96, 44], [104, H - 44 - 96], [W - 44 - 96, H - 44 - 96]].forEach(([x, y]) => {
      g.beginPath();
      g.arc(x + 48, y + 48, 40, 0, TAU);
      g.globalAlpha = 0.0;
      g.fill();
      g.globalAlpha = 1;
      g.fillStyle = '#c9d6d9';
      g.beginPath(); g.arc(x + 40, y + 40, 13, 0, TAU); g.fill();
      g.fillStyle = 'rgba(0,0,0,0.35)';
      g.beginPath(); g.arc(x + 40, y + 40, 5, 0, TAU); g.fill();
      g.fillStyle = '#18323a';
    });
  });
}

function makeBinderInside() {
  return mk(1024, 1336, (g, W, H) => {
    g.fillStyle = lin(g, 0, 0, W, H, [[0, '#f1f7f8'], [1, '#e2eef0']]);
    g.fillRect(0, 0, W, H);
    const rnd = rng(4151);
    speckle(g, 0, 0, W, H, 2600, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(70,100,110,', aMin: 0.02, aMax: 0.05, size: 1.3 });
    g.fillStyle = 'rgba(16,90,84,0.9)';
    g.font = `600 26px ${MONO}`;
    spacedText(g, 'QUICK INDEX', 70, 100, 4, 'left');
    g.fillStyle = '#14262c';
    g.font = `400 58px ${SERIF}`;
    g.fillText('Bench rules', 70, 178);
    g.strokeStyle = 'rgba(20,184,166,0.6)';
    g.lineWidth = 4;
    g.beginPath(); g.moveTo(70, 202); g.lineTo(420, 202); g.stroke();
    g.fillStyle = 'rgba(20,38,44,0.85)';
    g.font = `400 31px ${SANS}`;
    const rules = [
      'Label every slide before it leaves the rack.',
      'Log the lot number, not just the date.',
      'Close the UV shield before exposure.',
      'Back up the raw stacks the same day.',
      'Wipe the liner with 70% ethanol, then dry.',
    ];
    rules.forEach((r, i) => {
      g.fillStyle = i % 2 ? '#0f8f84' : '#5f8a12';
      g.font = `600 30px ${MONO}`;
      g.fillText(`0${i + 1}`, 70, 274 + i * 62);
      g.fillStyle = 'rgba(20,38,44,0.88)';
      g.font = `400 31px ${SANS}`;
      g.fillText(r, 140, 274 + i * 62);
    });
    // who to ask
    g.fillStyle = 'rgba(16,90,84,0.9)';
    g.font = `600 26px ${MONO}`;
    spacedText(g, 'WHO TO ASK', 70, 660, 4, 'left');
    g.fillStyle = 'rgba(20,38,44,0.8)';
    g.font = `400 29px ${SANS}`;
    [['Culture & lines', 'Anika Bose'], ['Imaging rota', 'Dr. Daniel Okafor'], ['Analysis & code', 'Meera Raghavan'], ['After-hours door', 'Dr. Priya Nair · badge PN-26-0417']].forEach(([k, v], i) => {
      g.fillStyle = 'rgba(20,38,44,0.55)';
      g.font = `400 24px ${MONO}`;
      g.fillText(k, 70, 718 + i * 54);
      g.fillStyle = 'rgba(20,38,44,0.9)';
      g.font = `500 28px ${SANS}`;
      g.fillText(v, 340, 718 + i * 54);
    });
    // stamp
    g.save();
    g.translate(W - 190, H - 200);
    g.rotate(-0.18);
    g.strokeStyle = 'rgba(15,143,132,0.55)';
    g.lineWidth = 5;
    g.beginPath(); g.arc(0, 0, 92, 0, TAU); g.stroke();
    g.beginPath(); g.arc(0, 0, 76, 0, TAU); g.stroke();
    g.fillStyle = 'rgba(15,143,132,0.65)';
    g.font = `600 25px ${MONO}`;
    g.textAlign = 'center';
    g.fillText('NAIR LAB', 0, -10);
    g.fillText('APPROVED', 0, 22);
    g.font = `400 19px ${MONO}`;
    g.fillText('2026', 0, 50);
    g.restore();
    g.textAlign = 'left';
    g.fillStyle = 'rgba(20,38,44,0.45)';
    g.font = `400 21px ${MONO}`;
    spacedText(g, 'INSTITUTE OF CELL PHYSIOLOGY · VOL. IV', 70, H - 70, 2, 'left');
  });
}

function makeBinderPages() {
  return mk(1024, 1336, (g, W, H) => {
    g.fillStyle = '#f4f9fa';
    g.fillRect(0, 0, W, H);
    const rnd = rng(4152);
    speckle(g, 0, 0, W, H, 3200, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(80,110,120,', aMin: 0.02, aMax: 0.05, size: 1.2 });
    // header
    g.fillStyle = 'rgba(16,90,84,0.9)';
    g.font = `600 25px ${MONO}`;
    spacedText(g, 'PROTOCOL LOG · VOL. IV', 70, 96, 3.4, 'left');
    g.fillStyle = '#14262c';
    g.font = `400 64px ${SERIF}`;
    g.fillText('This week on bench 04', 70, 178);
    g.strokeStyle = 'rgba(20,184,166,0.55)';
    g.lineWidth = 4;
    g.beginPath(); g.moveTo(70, 202); g.lineTo(W - 70, 202); g.stroke();
    // table rows
    const cols = [70, 300, 640, 860];
    g.fillStyle = 'rgba(20,38,44,0.55)';
    g.font = `500 23px ${MONO}`;
    ['DATE', 'PROTOCOL', 'SLIDE', 'DONE'].forEach((t, i) => g.fillText(t, cols[i], 250));
    const rows = [
      ['23 Nov', 'P-01 · fission scoring', '01 · MITO', '✓'],
      ['24 Nov', 'P-02 · Ca²⁺ sparks', '02 · Ca²⁺', '✓'],
      ['24 Nov', 'P-03 · HDR knock-in', '03 · ACTIN', '—'],
      ['25 Nov', 'P-04 · split-GFP contact', '06 · ER–M', '✓'],
      ['26 Nov', 'P-05 · BODIPY droplets', '05 · LIPID', '✓'],
      ['26 Nov', 'P-06 · bench wipe-down', '—', '✓'],
    ];
    rows.forEach((r, i) => {
      const y = 312 + i * 66;
      g.strokeStyle = 'rgba(40,70,80,0.18)';
      g.lineWidth = 2;
      g.beginPath(); g.moveTo(70, y + 18); g.lineTo(W - 70, y + 18); g.stroke();
      g.fillStyle = 'rgba(20,38,44,0.85)';
      g.font = `500 28px ${MONO}`;
      g.fillText(r[0], cols[0], y);
      g.font = `400 30px ${SANS}`;
      g.fillText(r[1], cols[1], y);
      g.font = `400 28px ${MONO}`;
      g.fillStyle = 'rgba(15,130,120,0.9)';
      g.fillText(r[2], cols[2], y);
      g.fillStyle = r[3] === '✓' ? '#4f8a10' : 'rgba(20,38,44,0.4)';
      g.fillText(r[3], cols[3], y);
    });
    // handwritten note
    g.save();
    g.translate(120, 830);
    g.rotate(-0.035);
    g.fillStyle = 'rgba(20,70,140,0.75)';
    g.font = `italic 400 46px ${SERIF}`;
    g.fillText('Meera — the 14 s window holds. Re-run the', 0, 0);
    g.fillText('COND-A plate before Friday, please.', 0, 58);
    g.restore();
    g.fillStyle = 'rgba(20,38,44,0.45)';
    g.font = `400 21px ${MONO}`;
    spacedText(g, 'PAGES · 118 / 120', W - 70, H - 54, 2, 'right');
  });
}

function makePageEdge() {
  // strip for the page-block sides
  return mk(64, 256, (g, W, H) => {
    g.fillStyle = '#dbe7ea';
    g.fillRect(0, 0, W, H);
    const rnd = rng(4153);
    for (let y = 0; y < H; y += 3) {
      g.fillStyle = `rgba(60,90,100,${(0.05 + rnd() * 0.16).toFixed(3)})`;
      g.fillRect(0, y, W, 1);
    }
    g.fillStyle = 'rgba(255,255,255,0.4)';
    g.fillRect(0, 0, 8, H);
  });
}

/* ------------------------------------------------------------------ laminated badge */

function makeBadge() {
  // 2.55 × 3.55 → 768 × 1068
  return mk(768, 1068, (g, W, H) => {
    g.fillStyle = lin(g, 0, 0, W, H, [[0, '#f7fbfb'], [0.55, '#e9f3f4'], [1, '#d7e7ea']]);
    g.fillRect(0, 0, W, H);
    const rnd = rng(4160);
    speckle(g, 0, 0, W, H, 2000, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(60,95,105,', aMin: 0.02, aMax: 0.05, size: 1.2 });
    // guilloche waves
    g.strokeStyle = 'rgba(20,184,166,0.11)';
    g.lineWidth = 2;
    for (let k = 0; k < 16; k += 1) {
      g.beginPath();
      for (let x = 0; x <= W; x += 8) {
        const y = H - 240 + k * 14 + Math.sin(x / 46 + k * 0.7) * 12;
        if (x === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.stroke();
    }
    // header band
    g.fillStyle = lin(g, 0, 0, W, 0, [[0, '#0f9a8d'], [0.55, '#14b8a6'], [1, '#0e8a7e']]);
    g.fillRect(0, 0, W, 232);
    g.fillStyle = 'rgba(255,255,255,0.96)';
    g.font = `600 44px ${MONO}`;
    spacedText(g, 'NAIR LAB', 46, 96, 6, 'left');
    g.font = `400 24px ${MONO}`;
    g.fillStyle = 'rgba(240,255,252,0.85)';
    spacedText(g, 'ORGANELLE DYNAMICS · BENCH 04', 48, 144, 2.4, 'left');
    g.fillStyle = 'rgba(240,255,252,0.6)';
    spacedText(g, 'INSTITUTE OF CELL PHYSIOLOGY', 48, 188, 2.2, 'left');
    // logo mark: concentric ring + lime dot
    g.strokeStyle = 'rgba(255,255,255,0.95)';
    g.lineWidth = 7;
    g.beginPath(); g.arc(W - 104, 112, 46, 0, TAU); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.55)';
    g.lineWidth = 3;
    g.beginPath(); g.arc(W - 104, 112, 26, 0, TAU); g.stroke();
    g.fillStyle = LIME_HI;
    g.beginPath(); g.arc(W - 104, 112, 11, 0, TAU); g.fill();

    // avatar disc
    g.fillStyle = '#0e3d44';
    g.beginPath(); g.arc(160, 384, 96, 0, TAU); g.fill();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 8;
    g.beginPath(); g.arc(160, 384, 102, 0, TAU); g.stroke();
    g.strokeStyle = THE_RING;
    g.lineWidth = 3;
    g.beginPath(); g.arc(160, 384, 114, 0, TAU); g.stroke();
    g.fillStyle = '#f0f6f7';
    g.font = `400 104px ${SERIF}`;
    g.textAlign = 'center';
    g.fillText('PN', 160, 422);
    g.textAlign = 'left';
    // role chip
    g.fillStyle = LIME;
    rrect(g, 296, 318, 150, 44, 22);
    g.fill();
    g.fillStyle = '#1b2b0a';
    g.font = `600 24px ${MONO}`;
    g.textAlign = 'center';
    g.fillText('PI · LAB', 371, 348);
    g.textAlign = 'left';
    g.fillStyle = 'rgba(20,38,44,0.62)';
    g.font = `500 25px ${MONO}`;
    spacedText(g, 'ACCESS 2026 – 27', 300, 404, 2.4, 'left');
    // name
    g.fillStyle = '#12262c';
    g.font = `400 84px ${SERIF}`;
    g.fillText('Dr. Priya', 46, 586);
    g.fillText('Nair', 46, 668);
    g.fillStyle = '#0f766e';
    g.font = `500 30px ${SANS}`;
    g.fillText('Principal Investigator', 48, 722);
    g.fillStyle = 'rgba(18,38,44,0.72)';
    g.font = `400 27px ${SANS}`;
    g.fillText('Cellular biophysics · Nair Lab', 48, 760);

    // rule
    g.strokeStyle = 'rgba(20,150,138,0.45)';
    g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(46, 792); g.lineTo(W - 46, 792); g.stroke();

    g.fillStyle = '#125e6a';
    g.font = `500 30px ${MONO}`;
    g.fillText('lab@priyanair.example', 48, 842);

    // barcode
    g.fillStyle = '#14232a';
    let bx = 48;
    while (bx < W - 190) {
      const w = 2 + Math.floor(rnd() * 5);
      g.fillRect(bx, 888, w, 84);
      bx += w + 3 + Math.floor(rnd() * 5);
    }
    g.font = `600 32px ${MONO}`;
    g.fillStyle = '#14232a';
    spacedText(g, 'PN-26-0417', 48, 1012, 4, 'left');
    g.font = `400 22px ${MONO}`;
    g.fillStyle = 'rgba(18,38,44,0.6)';
    spacedText(g, 'PRINCIPAL INVESTIGATOR', W - 46, 1012, 2, 'right');
    // footer band
    g.fillStyle = lin(g, 0, 0, W, 0, [[0, '#0f8f84'], [0.5, '#84cc16'], [1, '#14b8a6']]);
    g.fillRect(0, H - 18, W, 18);
    // laminate glare
    g.save();
    g.globalCompositeOperation = 'lighter';
    g.fillStyle = lin(g, 0, 0, W, H, [[0, 'rgba(255,255,255,0)'], [0.22, 'rgba(255,255,255,0.13)'], [0.3, 'rgba(255,255,255,0)'], [0.6, 'rgba(255,255,255,0)'], [0.7, 'rgba(255,255,255,0.08)'], [0.78, 'rgba(255,255,255,0)']]);
    g.fillRect(0, 0, W, H);
    g.restore();
    // rounded edge shading
    g.strokeStyle = 'rgba(20,60,66,0.35)';
    g.lineWidth = 10;
    rrect(g, 5, 5, W - 10, H - 10, 44);
    g.stroke();
  });
}
const THE_RING = 'rgba(20,184,166,0.85)';

/* ------------------------------------------------------------------ glow helpers */

function makeGlowSpill() {
  return mk(512, 512, (g, W, H) => {
    g.fillStyle = rad(g, W / 2, H / 2, 10, W / 2, H / 2, W / 2, [
      [0, 'rgba(94,234,212,0.85)'],
      [0.35, 'rgba(20,184,166,0.4)'],
      [0.7, 'rgba(20,184,166,0.12)'],
      [1, 'rgba(20,184,166,0)'],
    ]);
    g.fillRect(0, 0, W, H);
  });
}

function makeHalo() {
  return mk(512, 512, (g, W, H) => {
    g.fillStyle = rad(g, W / 2, H / 2, 0, W / 2, H / 2, W / 2, [
      [0, 'rgba(20,184,166,0)'],
      [0.5, 'rgba(20,184,166,0)'],
      [0.62, 'rgba(94,234,212,0.55)'],
      [0.76, 'rgba(20,184,166,0.2)'],
      [1, 'rgba(20,184,166,0)'],
    ]);
    g.fillRect(0, 0, W, H);
  });
}

function makeKnurl() {
  return mk(128, 32, (g, W, H) => {
    g.fillStyle = '#7d8b99';
    g.fillRect(0, 0, W, H);
    for (let i = 0; i < W; i += 8) {
      g.fillStyle = 'rgba(255,255,255,0.25)';
      g.fillRect(i, 0, 3, H);
      g.fillStyle = 'rgba(0,0,0,0.32)';
      g.fillRect(i + 4, 0, 3, H);
    }
  });
}

function makeUvCap() {
  return mk(128, 128, (g, W, H) => {
    g.fillStyle = rad(g, W / 2, H / 2, 4, W / 2, H / 2, W / 2, [
      [0, '#f4fffb'],
      [0.35, '#a7f3e4'],
      [0.7, '#2dd4bf'],
      [1, '#0f766e'],
    ]);
    g.beginPath(); g.arc(W / 2, H / 2, W / 2 - 2, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(10,70,66,0.6)';
    g.lineWidth = 4;
    for (let r = 14; r < W / 2; r += 14) {
      g.beginPath(); g.arc(W / 2, H / 2, r, 0, TAU); g.stroke();
    }
  });
}

// A small paper "bench note" with the sample list, lying under the rack side.
function makeStickyNote() {
  return mk(256, 256, (g, W, H) => {
    g.fillStyle = '#e6f6d2';
    g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(0,0,0,0.06)';
    g.fillRect(0, H - 14, W, 14);
    g.fillStyle = 'rgba(30,60,30,0.85)';
    g.font = `italic 400 34px ${SERIF}`;
    g.fillText('slides 01–06', 22, 52);
    g.font = `400 26px ${SERIF}`;
    g.fillText('→ dossier on click', 22, 94);
    g.fillText('→ wheel steps', 22, 132);
    g.fillText('→ ask Meera re: 14 s', 22, 170);
    g.strokeStyle = 'rgba(60,110,40,0.6)';
    g.lineWidth = 3;
    g.beginPath(); g.moveTo(22, 192); g.lineTo(206, 186); g.stroke();
  });
}

/* ------------------------------------------------------------------ builder */

export function buildTextures() {
  const t0 = performance.now();
  const T = {};
  T.bench = tex(makeBench(), { aniso: 8 });
  T.mat = tex(makeMat(), { aniso: 8 });
  T.microBase = tex(makeMicroBase(), { aniso: 8 });
  T.stageTop = tex(makeStageTop(), { aniso: 8 });
  T.armTop = tex(makeArmTop(), { aniso: 8 });
  T.rackTop = tex(makeRackTop(), { aniso: 8 });
  T.plateTop = tex(makePlateTop(), { aniso: 8 });
  T.binderCover = tex(makeBinderCover(), { aniso: 8 });
  T.binderInside = tex(makeBinderInside(), { aniso: 8 });
  T.binderPages = tex(makeBinderPages(), { aniso: 8 });
  T.pageEdge = tex(makePageEdge(), { aniso: 4 });
  T.badge = tex(makeBadge(), { aniso: 8 });
  T.glowSpill = tex(makeGlowSpill(), { aniso: 2, mip: false });
  T.halo = tex(makeHalo(), { aniso: 2, mip: false });
  T.knurl = tex(makeKnurl(), { aniso: 4, repeat: [6, 1] });
  T.uvCap = tex(makeUvCap(), { aniso: 4 });
  T.sticky = tex(makeStickyNote(), { aniso: 4 });
  T.slideLabels = SAMPLES.map((s, i) => tex(makeSlideLabel(s, i), { aniso: 8 }));
  T.buildMs = Math.round(performance.now() - t0);
  return T;
}
