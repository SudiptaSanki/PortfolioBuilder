// Countertop, end-grain board, linen towel and small material maps for the chef's desk.
import { makeCanvas, rng, roundRect, clipRoundCorners, addGrain, addFibres, addBlotches, edgeShade, spacedText, hexA } from './canvas.js';
import { PALETTE } from '../data/content.js';

// Soapstone in olive-slate with soft mineral veining — tiled over the whole counter.
export function buildCounter() {
  const W = 1024;
  const c = makeCanvas(W, W);
  const g = c.getContext('2d');
  g.fillStyle = PALETTE.counter;
  g.fillRect(0, 0, W, W);

  // broad tonal patches so the stone never reads as a flat fill
  addBlotches(g, W, W, { count: 26, seed: 51, colors: ['rgba(72,92,82,0.16)', 'rgba(14,20,17,0.22)', 'rgba(52,70,60,0.12)'], rMin: 0.1, rMax: 0.36 });

  // soft pale veins (drawn on their own layer and blurred)
  const vein = makeCanvas(W, W);
  const vg = vein.getContext('2d');
  const r = rng(77);
  for (let i = 0; i < 22; i += 1) {
    let x = r() * W;
    let y = r() * W;
    const ang = (r() - 0.5) * 1.2 + (i % 2 ? 0.5 : -0.4);
    vg.beginPath();
    vg.moveTo(x, y);
    const steps = 5 + Math.floor(r() * 4);
    for (let s = 0; s < steps; s += 1) {
      const len = 40 + r() * 90;
      const nx = x + Math.cos(ang + (r() - 0.5) * 0.5) * len;
      const ny = y + Math.sin(ang + (r() - 0.5) * 0.5) * len;
      vg.quadraticCurveTo(x + (r() - 0.5) * 40, y + (r() - 0.5) * 40, nx, ny);
      x = nx;
      y = ny;
    }
    vg.strokeStyle = i % 3 === 0 ? 'rgba(150,176,162,0.11)' : 'rgba(92,116,104,0.13)';
    vg.lineWidth = 1 + r() * 2.6;
    vg.lineCap = 'round';
    vg.stroke();
  }
  g.save();
  g.filter = 'blur(3px)';
  g.drawImage(vein, 0, 0);
  g.restore();

  // mineral specks
  for (let i = 0; i < 2200; i += 1) {
    const x = r() * W;
    const y = r() * W;
    const rad = 0.4 + r() * 1.5;
    g.fillStyle = r() > 0.55 ? 'rgba(176,196,184,0.10)' : 'rgba(8,12,10,0.2)';
    g.beginPath();
    g.arc(x, y, rad, 0, Math.PI * 2);
    g.fill();
  }
  addGrain(g, W, W, 5, 9);
  return c;
}

// End-grain walnut board: little checker blocks of alternating browns with ring arcs.
export function buildBoard() {
  const W = 640;
  const H = 1224;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  const r = rng(301);
  const tones = ['#5E3E2A', '#6A4831', '#543523', '#73503A', '#4E3220', '#644330', '#5A3B28', '#6E4B33'];
  const cols = 20;
  const rows = 39;
  const cw = W / cols;
  const ch = H / rows;
  for (let j = 0; j < rows; j += 1) {
    for (let i = 0; i < cols; i += 1) {
      const x = i * cw;
      const y = j * ch;
      g.fillStyle = tones[Math.floor(r() * tones.length)];
      g.fillRect(x, y, cw + 1, ch + 1);
      // concentric growth rings inside the block
      const cx = x + cw * (0.2 + r() * 0.6);
      const cy = y + ch * (0.2 + r() * 0.6);
      for (let k = 0; k < 4; k += 1) {
        g.beginPath();
        g.arc(cx, cy, 5 + k * 7 + r() * 4, 0, Math.PI * 2);
        g.strokeStyle = k % 2 ? 'rgba(30,16,9,0.22)' : 'rgba(196,150,110,0.16)';
        g.lineWidth = 1.2 + r() * 1.6;
        g.stroke();
      }
      g.strokeStyle = 'rgba(26,14,8,0.34)';
      g.lineWidth = 1.4;
      g.strokeRect(x + 0.5, y + 0.5, cw, ch);
    }
  }
  // satin oil sheen streaks along the grain
  addBlotches(g, W, H, { count: 22, seed: 302, colors: ['rgba(255,226,196,0.06)', 'rgba(18,9,5,0.12)'], rMin: 0.08, rMax: 0.3 });
  addGrain(g, W, H, 5, 303);
  // rounded ends + soft falloff
  clipRoundCorners(g, W, H, 58);
  edgeShade(g, W, H, 0.2, 0.035);
  return c;
}

// Folded butcher-linen tea towel with a basil stripe and a copper woven label.
export function buildTowel() {
  const W = 1024;
  const H = 320;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = PALETTE.linen;
  g.fillRect(0, 0, W, H);
  // basket weave
  g.save();
  for (let y = 0; y < H; y += 4) {
    g.fillStyle = `rgba(27,36,32,${y % 8 === 0 ? 0.035 : 0.012})`;
    g.fillRect(0, y, W, 2);
  }
  for (let x = 0; x < W; x += 4) {
    g.fillStyle = `rgba(27,36,32,${x % 8 === 0 ? 0.028 : 0.01})`;
    g.fillRect(x, 0, 2, H);
  }
  g.restore();
  addFibres(g, W, H, { count: 520, seed: 21, alpha: 0.06, len: 30, light: '#ffffff', dark: '#3c4d43' });
  // stripes near the two short ends
  const stripe = (x0, color, w) => {
    g.fillStyle = color;
    g.fillRect(x0, 0, w, H);
  };
  stripe(70, hexA(PALETTE.basil, 0.85), 26);
  stripe(104, hexA(PALETTE.basil, 0.85), 8);
  stripe(W - 96, hexA(PALETTE.basil, 0.85), 26);
  stripe(W - 122, hexA(PALETTE.basil, 0.85), 8);
  stripe(150, hexA(PALETTE.copper, 0.8), 5);
  stripe(W - 155, hexA(PALETTE.copper, 0.8), 5);
  // stitched woven label
  g.save();
  g.translate(W - 210, 92);
  roundRect(g, 0, 0, 126, 62, 9);
  g.fillStyle = '#1E2A24';
  g.fill();
  g.strokeStyle = 'rgba(235,240,236,0.6)';
  g.setLineDash([5, 4]);
  g.lineWidth = 2;
  roundRect(g, 7, 7, 112, 48, 6);
  g.stroke();
  g.setLineDash([]);
  g.fillStyle = PALETTE.linen;
  g.font = "600 30px 'Fraunces', Georgia, serif";
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('MF · 26', 63, 32);
  g.restore();
  addGrain(g, W, H, 4, 22);
  edgeShade(g, W, H, 0.1, 0.05);
  return c;
}

// Hammered-metal bump map: soft dimples on a mid-grey field.
export function buildHammer(size = 256, seed = 41) {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d');
  g.fillStyle = '#808080';
  g.fillRect(0, 0, size, size);
  const r = rng(seed);
  for (let i = 0; i < 190; i += 1) {
    const x = r() * size;
    const y = r() * size;
    const rad = 6 + r() * 10;
    const gr = g.createRadialGradient(x - rad * 0.3, y - rad * 0.3, 0, x, y, rad);
    const up = r() > 0.5;
    gr.addColorStop(0, up ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.35)');
    gr.addColorStop(0.7, 'rgba(128,128,128,0.08)');
    gr.addColorStop(1, 'rgba(128,128,128,0)');
    g.fillStyle = gr;
    g.beginPath();
    g.arc(x, y, rad, 0, Math.PI * 2);
    g.fill();
  }
  return c;
}

// Pored citrus skin — bergamot / lemon peel.
export function buildCitrus() {
  const S = 256;
  const c = makeCanvas(S, S);
  const g = c.getContext('2d');
  g.fillStyle = PALETTE.zest;
  g.fillRect(0, 0, S, S);
  addBlotches(g, S, S, { count: 22, seed: 66, colors: ['rgba(255,236,170,0.4)', 'rgba(120,120,30,0.25)', 'rgba(84,140,87,0.18)'], rMin: 0.08, rMax: 0.3 });
  const r = rng(67);
  for (let i = 0; i < 900; i += 1) {
    const x = r() * S;
    const y = r() * S;
    g.fillStyle = `rgba(120,84,20,${0.1 + r() * 0.16})`;
    g.beginPath();
    g.arc(x, y, 0.8 + r() * 1.5, 0, Math.PI * 2);
    g.fill();
  }
  addGrain(g, S, S, 6, 68);
  return c;
}

// Crema surface inside the espresso cup.
export function buildCrema() {
  const S = 256;
  const c = makeCanvas(S, S);
  const g = c.getContext('2d');
  g.fillStyle = '#2a170d';
  g.fillRect(0, 0, S, S);
  const r = rng(88);
  for (let i = 0; i < 26; i += 1) {
    const a = r() * Math.PI * 2;
    const rad = 14 + r() * 100;
    g.beginPath();
    g.arc(S / 2 + Math.cos(a) * rad * 0.4, S / 2 + Math.sin(a) * rad * 0.4, 12 + r() * 34, a, a + 1.6 + r());
    g.strokeStyle = i % 3 === 0 ? 'rgba(214,164,106,0.55)' : 'rgba(146,94,52,0.5)';
    g.lineWidth = 2 + r() * 5;
    g.lineCap = 'round';
    g.stroke();
  }
  const gr = g.createRadialGradient(S / 2, S / 2, 10, S / 2, S / 2, S / 2);
  gr.addColorStop(0, 'rgba(196,140,84,0.5)');
  gr.addColorStop(0.72, 'rgba(90,52,26,0.25)');
  gr.addColorStop(1, 'rgba(26,14,8,0.7)');
  g.fillStyle = gr;
  g.fillRect(0, 0, S, S);
  return c;
}

// Brushed-metal roughness variation used on the brass tin walls.
export function buildBrushed(size = 256, seed = 12) {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d');
  g.fillStyle = '#b4b4b4';
  g.fillRect(0, 0, size, size);
  const r = rng(seed);
  for (let i = 0; i < 700; i += 1) {
    const y = r() * size;
    g.strokeStyle = r() > 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)';
    g.lineWidth = 0.6 + r() * 1.1;
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(size, y + (r() - 0.5) * 3);
    g.stroke();
  }
  return c;
}

export { spacedText };


// Brine surface seen from above through the jar glass: plums, bay leaf, bubbles.
export function buildJarTop() {
  const S = 512;
  const c = makeCanvas(S, S);
  const g = c.getContext('2d');
  g.fillStyle = '#232B27';
  g.fillRect(0, 0, S, S);
  const bg = g.createRadialGradient(S * 0.42, S * 0.4, 20, S / 2, S / 2, S * 0.48);
  bg.addColorStop(0, '#8A4630');
  bg.addColorStop(0.55, '#6E3324');
  bg.addColorStop(1, '#4C2118');
  g.fillStyle = bg;
  g.beginPath();
  g.arc(S / 2, S / 2, S * 0.46, 0, Math.PI * 2);
  g.fill();
  const r = rng(834);
  // plums pressed under the brine
  const plums = [[0.38, 0.42, 0.15], [0.62, 0.5, 0.14], [0.47, 0.65, 0.13], [0.6, 0.3, 0.1]];
  for (const [px, py, pr] of plums) {
    const x = px * S, y = py * S, rad = pr * S;
    const pg = g.createRadialGradient(x - rad * 0.35, y - rad * 0.35, 2, x, y, rad);
    pg.addColorStop(0, '#A45468');
    pg.addColorStop(0.5, '#70303F');
    pg.addColorStop(1, '#3F1720');
    g.fillStyle = pg;
    g.beginPath();
    g.arc(x, y, rad, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(20,8,8,0.5)';
    g.lineWidth = 3;
    g.stroke();
    g.strokeStyle = 'rgba(255,220,220,0.25)';
    g.lineWidth = 4;
    g.beginPath();
    g.arc(x, y, rad * 0.72, Math.PI * 1.05, Math.PI * 1.5);
    g.stroke();
  }
  // bay leaf
  g.save();
  g.translate(S * 0.5, S * 0.46);
  g.rotate(0.6);
  g.beginPath();
  g.ellipse(0, 0, S * 0.15, S * 0.045, 0, 0, Math.PI * 2);
  g.fillStyle = '#3F5A36';
  g.fill();
  g.strokeStyle = 'rgba(20,32,18,0.7)';
  g.lineWidth = 2.5;
  g.stroke();
  g.beginPath();
  g.moveTo(-S * 0.15, 0);
  g.lineTo(S * 0.15, 0);
  g.stroke();
  g.restore();
  // bubbles and peppercorn flecks
  for (let i = 0; i < 16; i += 1) {
    const a = r() * Math.PI * 2;
    const rad = r() * S * 0.4;
    g.strokeStyle = 'rgba(255,230,210,0.4)';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(S / 2 + Math.cos(a) * rad, S / 2 + Math.sin(a) * rad, 3 + r() * 6, 0, Math.PI * 2);
    g.stroke();
  }
  for (let i = 0; i < 20; i += 1) {
    const a = r() * Math.PI * 2;
    const rad = r() * S * 0.42;
    g.fillStyle = 'rgba(20,12,10,0.55)';
    g.beginPath();
    g.arc(S / 2 + Math.cos(a) * rad, S / 2 + Math.sin(a) * rad, 1.5 + r() * 2.5, 0, Math.PI * 2);
    g.fill();
  }
  // glass rim sheen
  const rim = g.createRadialGradient(S / 2, S / 2, S * 0.36, S / 2, S / 2, S * 0.5);
  rim.addColorStop(0, 'rgba(255,255,255,0)');
  rim.addColorStop(0.8, 'rgba(255,255,255,0.14)');
  rim.addColorStop(1, 'rgba(255,255,255,0.02)');
  g.fillStyle = rim;
  g.beginPath();
  g.arc(S / 2, S / 2, S * 0.5, 0, Math.PI * 2);
  g.fill();
  return c;
}
