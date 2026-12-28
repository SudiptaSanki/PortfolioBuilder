// Procedural textures for the brass spool tray: wound silk thread barrels, turned wood
// flanges, and the burgundy silk lining cloth (used on the tray, in the smoke jacket and
// as the book's ribbon accent).
import { makeCanvas, addGrain, addFibres, edgeShade, hexA, rng } from './canvas.js';
import { hexToRgb, weaveCanvas, tn } from './texTable.js';

const clamp255 = (v) => Math.max(0, Math.min(255, v));
const mix = (a, b, t) => a + (b - a) * t;

/* ------------------------------------------------- wound thread barrel (256×256) */

export function buildThread(colHex, darkHex) {
  const c = hexToRgb(colHex);
  const d = hexToRgb(darkHex);
  const S = 256;
  const cv = weaveCanvas(S, S, (x, y) => {
    // helical windings: thread ridges with a slight slant
    const u = (y + x * 0.14) % 5.2;
    const ridge = u < 2.6 ? 1.1 - 0.14 * (u / 2.6) : 0.74 + 0.16 * ((u - 2.6) / 2.6);
    // highlight around the barrel (light from the upper left)
    const sheen = 0.5 + 0.5 * Math.cos(((x / S) - 0.3) * Math.PI * 2);
    const k = ridge * (0.86 + 0.34 * sheen);
    const strand = ((x * 3 + y) % 7 < 2) ? 0.94 : 1.03;
    const n = (tn(x, y) - 0.5) * 8;
    return [
      clamp255(mix(d[0], c[0], 0.55 + 0.45 * sheen) * k * strand + n),
      clamp255(mix(d[1], c[1], 0.55 + 0.45 * sheen) * k * strand + n),
      clamp255(mix(d[2], c[2], 0.55 + 0.45 * sheen) * k * strand + n),
    ];
  });
  const g = cv.getContext('2d');
  addGrain(g, S, S, 5, 12);
  return cv;
}

/* ------------------------------------------------------ turned wood (256×256) */

export function buildWood() {
  const S = 256;
  const cv = makeCanvas(S, S);
  const g = cv.getContext('2d');
  g.fillStyle = '#9C7C4F';
  g.fillRect(0, 0, S, S);
  const r = rng(88);
  for (let i = 0; i < 46; i += 1) {
    const y = r() * S;
    g.strokeStyle = r() > 0.5 ? 'rgba(60,40,18,0.28)' : 'rgba(226,200,150,0.2)';
    g.lineWidth = 0.8 + r() * 1.8;
    g.beginPath();
    g.moveTo(0, y);
    for (let x = 0; x <= S; x += 32) g.lineTo(x, y + Math.sin(x * 0.03 + i) * 4);
    g.stroke();
  }
  addGrain(g, S, S, 7, 21);
  return cv;
}

/* ------------------------------------------------------------ burgundy silk (512×512) */

export function buildSilk() {
  const S = 512;
  const dark = hexToRgb('#43111F');
  const light = hexToRgb('#86293F');
  const cv = weaveCanvas(S, S, (x, y) => {
    const fold = Math.sin(y * 0.022 + Math.sin(x * 0.007) * 1.6) * 0.5 + 0.5;
    const v = 0.22 + 0.56 * fold;
    // tone-on-tone jacquard lattice
    const ax = Math.abs(((x + y) % 64) - 32);
    const ay = Math.abs(((x - y + 512) % 64) - 32);
    const jacq = ax + ay < 13 ? 12 : ax + ay < 16 ? 5 : 0;
    const thread = ((x + 2 * y) & 3) < 2 ? 1.03 : 0.97;
    const n = (tn(x, y) - 0.5) * 6;
    const c = [mix(dark[0], light[0], v) + jacq, mix(dark[1], light[1], v) + jacq, mix(dark[2], light[2], v) + jacq];
    return [clamp255(c[0] * thread + n), clamp255(c[1] * thread + n), clamp255(c[2] * thread + n)];
  });
  const g = cv.getContext('2d');
  const sheen = g.createLinearGradient(0, 0, S, S);
  sheen.addColorStop(0, 'rgba(255,220,230,0.1)');
  sheen.addColorStop(0.5, 'rgba(255,220,230,0)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.2)');
  g.fillStyle = sheen;
  g.fillRect(0, 0, S, S);
  addGrain(g, S, S, 4, 33);
  return cv;
}

/* ------------------------------------------- hemmed silk edge for the lining square */

export function buildSilkHem() {
  const S = 512;
  const cv = buildSilk();
  const g = cv.getContext('2d');
  g.strokeStyle = 'rgba(238, 222, 196, 0.5)';
  g.lineWidth = 3;
  g.setLineDash([7, 5]);
  g.strokeRect(12, 12, S - 24, S - 24);
  return cv;
}

export { hexA, addFibres, edgeShade };
