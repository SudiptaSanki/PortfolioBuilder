// Knife roll (rolled canvas + waxed mat with three knives) and the letterpress tasting ticket.
import { makeCanvas, rng, roundRect, clipRoundCorners, addGrain, addFibres, addBlotches, edgeShade, spacedText, wrapText, hexA } from './canvas.js';
import { PALETTE } from '../data/content.js';

const F_DISPLAY = "'Fraunces', Georgia, serif";
const F_UI = "'Manrope', system-ui, sans-serif";
const F_MONO = "'JetBrains Mono', ui-monospace, monospace";
const F_HAND = "'Caveat', 'Segoe Script', cursive";

const CANVAS_BASE = '#46533F';
const CANVAS_LIGHT = '#55654C';
const CANVAS_DARK = '#394534';

function weave(g, W, H, seed) {
  g.save();
  for (let y = 0; y < H; y += 5) {
    g.fillStyle = 'rgba(235,240,236,0.035)';
    g.fillRect(0, y, W, 1.5);
  }
  for (let x = 0; x < W; x += 5) {
    g.fillStyle = 'rgba(0,0,0,0.08)';
    g.fillRect(x, 0, 1.5, H);
  }
  g.restore();
  addBlotches(g, W, H, { count: 18, seed, colors: ['rgba(214,226,206,0.07)', 'rgba(0,0,0,0.16)', 'rgba(110,75,51,0.1)'], rMin: 0.08, rMax: 0.34 });
}

// Side wrap of the rolled knife roll (wraps around the cylinder).
export function buildRollSide() {
  const W = 1024;
  const H = 512;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = CANVAS_BASE;
  g.fillRect(0, 0, W, H);
  weave(g, W, H, 701);
  addFibres(g, W, H, { count: 520, seed: 702, alpha: 0.06, len: 24, light: '#cbd8c6', dark: '#0f1510' });
  // hem stitching along both rims
  g.setLineDash([14, 10]);
  g.strokeStyle = 'rgba(235,240,236,0.42)';
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(0, 44);
  g.lineTo(W, 44);
  g.moveTo(0, H - 44);
  g.lineTo(W, H - 44);
  g.stroke();
  g.setLineDash([]);
  // debossed maker stamp
  g.save();
  g.translate(W * 0.5, H * 0.5);
  roundRect(g, -170, -56, 340, 112, 16);
  g.strokeStyle = 'rgba(16,22,16,0.62)';
  g.lineWidth = 5;
  g.stroke();
  g.fillStyle = 'rgba(16,22,16,0.66)';
  g.font = `600 46px ${F_DISPLAY}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('Ferretti', 0, -8);
  g.font = `600 19px ${F_MONO}`;
  spacedText(g, 'KNIFE ROLL · MILANO', 0, 32, 4, 'center');
  g.textAlign = 'left';
  g.textBaseline = 'alphabetic';
  g.restore();
  addGrain(g, W, H, 5, 703);
  return c;
}

// Spiral end of the rolled canvas.
export function buildRollEnd() {
  const S = 256;
  const c = makeCanvas(S, S);
  const g = c.getContext('2d');
  g.fillStyle = '#2B3428';
  g.fillRect(0, 0, S, S);
  const cx = S / 2;
  const cy = S / 2;
  g.lineCap = 'round';
  for (let k = 0; k < 6; k += 1) {
    g.beginPath();
    for (let a = 0; a <= Math.PI * 5.4; a += 0.06) {
      const rad = 7 + k * 17 + a * 2.9;
      const x = cx + Math.cos(a + k * 0.8) * rad;
      const y = cy + Math.sin(a + k * 0.8) * rad;
      if (a === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.strokeStyle = k % 2 ? 'rgba(120,136,108,0.75)' : 'rgba(14,19,13,0.8)';
    g.lineWidth = 5;
    g.stroke();
    g.strokeStyle = 'rgba(214,226,206,0.24)';
    g.lineWidth = 1.5;
    g.stroke();
  }
  g.beginPath();
  g.arc(cx, cy, 11, 0, Math.PI * 2);
  g.fillStyle = '#0f140f';
  g.fill();
  addGrain(g, S, S, 6, 712);
  return c;
}

// The unrolled waxed-canvas mat: three knife pockets with walnut-handled knives.
export function buildMat() {
  const W = 1120;
  const H = 800;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = CANVAS_BASE;
  g.fillRect(0, 0, W, H);
  weave(g, W, H, 721);
  addFibres(g, W, H, { count: 700, seed: 722, alpha: 0.06, len: 26, light: '#cbd8c6', dark: '#0f1510' });

  // hem
  g.setLineDash([14, 10]);
  g.strokeStyle = 'rgba(235,240,236,0.4)';
  g.lineWidth = 4;
  roundRect(g, 22, 22, W - 44, H - 44, 22);
  g.stroke();
  g.setLineDash([]);

  const rows = [190, 400, 610];
  rows.forEach((ry, i) => {
    // pocket flap (blade side)
    g.save();
    roundRect(g, 96, ry - 74, 520, 148, 18);
    g.fillStyle = CANVAS_LIGHT;
    g.fill();
    g.strokeStyle = 'rgba(16,22,16,0.5)';
    g.lineWidth = 4;
    g.stroke();
    g.setLineDash([10, 8]);
    g.strokeStyle = 'rgba(235,240,236,0.5)';
    g.lineWidth = 3;
    roundRect(g, 112, ry - 60, 488, 120, 12);
    g.stroke();
    g.setLineDash([]);
    // pocket centre crease + copper snap
    g.fillStyle = 'rgba(16,22,16,0.16)';
    g.fillRect(100, ry - 2, 512, 4);
    g.beginPath();
    g.arc(566, ry, 15, 0, Math.PI * 2);
    g.fillStyle = PALETTE.copper;
    g.fill();
    g.strokeStyle = 'rgba(255,220,190,0.5)';
    g.lineWidth = 2.5;
    g.beginPath();
    g.arc(566, ry, 9, Math.PI * 1.05, Math.PI * 1.7);
    g.stroke();
    // blade tip peeking between the folds
    g.beginPath();
    g.moveTo(612, ry - 22);
    g.lineTo(668, ry);
    g.lineTo(612, ry + 22);
    g.closePath();
    g.fillStyle = '#C9CEC8';
    g.fill();
    g.strokeStyle = 'rgba(40,48,44,0.5)';
    g.lineWidth = 3;
    g.stroke();
    // bolster
    const bg = g.createLinearGradient(668, 0, 716, 0);
    bg.addColorStop(0, '#8E4A2A');
    bg.addColorStop(0.5, '#E5A27C');
    bg.addColorStop(1, '#A85B36');
    g.fillStyle = bg;
    roundRect(g, 664, ry - 24, 54, 48, 8);
    g.fill();
    // walnut handle
    const hg = g.createLinearGradient(0, ry - 30, 0, ry + 30);
    hg.addColorStop(0, '#7E5A3E');
    hg.addColorStop(0.45, '#6E4B33');
    hg.addColorStop(1, '#4F3423');
    g.fillStyle = hg;
    roundRect(g, 716, ry - 30, 270 + i * 14, 60, 28);
    g.fill();
    g.strokeStyle = 'rgba(24,14,8,0.55)';
    g.lineWidth = 3.5;
    g.stroke();
    // wood grain
    const r = rng(730 + i);
    for (let k = 0; k < 12; k += 1) {
      const gy = ry - 22 + r() * 44;
      g.strokeStyle = r() > 0.5 ? 'rgba(30,16,8,0.3)' : 'rgba(210,170,130,0.2)';
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(730 + r() * 30, gy);
      g.bezierCurveTo(800, gy + (r() - 0.5) * 12, 880, gy + (r() - 0.5) * 12, 978 + i * 14 - r() * 20, gy);
      g.stroke();
    }
    // copper rivets
    for (const rx of [752, 846, 942 + i * 14]) {
      g.beginPath();
      g.arc(rx, ry, 8, 0, Math.PI * 2);
      g.fillStyle = PALETTE.copper;
      g.fill();
      g.strokeStyle = 'rgba(60,30,12,0.6)';
      g.lineWidth = 2;
      g.stroke();
    }
    // hanging loop at the butt
    g.strokeStyle = 'rgba(235,240,236,0.6)';
    g.lineWidth = 4;
    g.beginPath();
    g.arc(992 + i * 14, ry, 11, 0, Math.PI * 2);
    g.stroke();
    g.restore();
  });

  // maker's label stitched to the mat
  g.save();
  g.translate(92, 728);
  roundRect(g, 0, 0, 330, 44, 8);
  g.fillStyle = '#E8EDE8';
  g.fill();
  g.strokeStyle = 'rgba(27,36,32,0.4)';
  g.lineWidth = 2;
  g.stroke();
  g.fillStyle = '#26332C';
  g.font = `600 19px ${F_MONO}`;
  g.textBaseline = 'middle';
  g.fillText('FERRETTI · CARBON STEEL', 18, 23);
  g.textBaseline = 'alphabetic';
  g.restore();
  g.font = `600 30px ${F_HAND}`;
  g.fillStyle = 'rgba(235,240,236,0.78)';
  g.fillText('dry after use', 800, 752);

  addGrain(g, W, H, 5, 725);
  clipRoundCorners(g, W, H, 22);
  edgeShade(g, W, H, 0.2, 0.04);
  return c;
}

// Letterpress tasting ticket tucked beside the roll.
export function buildTicket() {
  const W = 640;
  const H = 320;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = PALETTE.linen;
  g.fillRect(0, 0, W, H);
  addFibres(g, W, H, { count: 280, seed: 741, alpha: 0.05, len: 22 });
  // copper frame
  g.strokeStyle = hexA(PALETTE.copper, 0.9);
  g.lineWidth = 4;
  roundRect(g, 16, 16, W - 32, H - 32, 14);
  g.stroke();
  // perforated stub
  g.setLineDash([9, 8]);
  g.strokeStyle = 'rgba(27,36,32,0.5)';
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(150, 16);
  g.lineTo(150, H - 16);
  g.stroke();
  g.setLineDash([]);
  for (const ny of [16, H - 16]) {
    g.beginPath();
    g.arc(150, ny, 11, 0, Math.PI * 2);
    g.fillStyle = '#20281F';
    g.fill();
  }
  g.save();
  g.translate(84, 160);
  g.rotate(-Math.PI / 2);
  g.font = `600 30px ${F_MONO}`;
  g.fillStyle = '#8E4A2A';
  g.textAlign = 'center';
  g.fillText('MF-26 · 0417', 0, 2);
  g.restore();
  g.textAlign = 'left';
  // main body
  g.fillStyle = '#16201B';
  g.font = `italic 600 62px ${F_DISPLAY}`;
  g.fillText('Tasting ticket', 186, 112);
  g.font = `600 25px ${F_UI}`;
  g.fillStyle = '#24312B';
  g.fillText('Six courses at the counter', 186, 158);
  g.font = `500 21px ${F_MONO}`;
  g.fillStyle = '#586A60';
  g.fillText('Cortile Salumi · Milano', 186, 196);
  g.font = `600 38px ${F_HAND}`;
  g.fillStyle = '#9C5531';
  g.fillText('Admit two · Winter 2027', 186, 252);
  addGrain(g, W, H, 5, 742);
  clipRoundCorners(g, W, H, 14);
  edgeShade(g, W, H, 0.1, 0.05);
  return c;
}
