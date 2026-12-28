// Copper mechanical kitchen timer: enamel dial face and knurled knob wrap.
import { makeCanvas, addGrain, addBlotches } from './canvas.js';
import { PALETTE } from '../data/content.js';

const F_UI = "'Manrope', system-ui, sans-serif";
const F_MONO = "'JetBrains Mono', ui-monospace, monospace";

export const DIAL_ANGLES = { prep: -38, service: 38 };

// Square canvas mapped onto the circular dial face (CircleGeometry UVs cover the bounding square).
export function buildDial() {
  const S = 1024;
  const cx = S / 2;
  const cy = S / 2;
  const c = makeCanvas(S, S);
  const g = c.getContext('2d');

  // deep green-black enamel
  const bg = g.createRadialGradient(cx - 120, cy - 140, 40, cx, cy, 512);
  bg.addColorStop(0, '#2A3630');
  bg.addColorStop(0.55, '#1C2621');
  bg.addColorStop(1, '#121916');
  g.fillStyle = bg;
  g.fillRect(0, 0, S, S);
  addBlotches(g, S, S, { count: 14, seed: 520, colors: ['rgba(120,150,132,0.05)', 'rgba(0,0,0,0.16)'], rMin: 0.1, rMax: 0.4 });

  // faint concentric machining rings
  for (let i = 0; i < 26; i += 1) {
    g.beginPath();
    g.arc(cx, cy, 90 + i * 16.5, 0, Math.PI * 2);
    g.strokeStyle = `rgba(235,240,236,${0.012 + (i % 3) * 0.006})`;
    g.lineWidth = 1.4;
    g.stroke();
  }

  // minute track
  for (let i = 0; i < 60; i += 1) {
    const a = (i / 60) * Math.PI * 2;
    const major = i % 5 === 0;
    const r0 = (major ? 0.842 : 0.878) * 512;
    const r1 = (major ? 0.93 : 0.915) * 512;
    g.strokeStyle = major ? 'rgba(235,240,236,0.9)' : 'rgba(235,240,236,0.5)';
    g.lineWidth = major ? 7 : 3;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(cx + Math.sin(a) * r0, cy - Math.cos(a) * r0);
    g.lineTo(cx + Math.sin(a) * r1, cy - Math.cos(a) * r1);
    g.stroke();
  }

  // numerals every five minutes
  g.font = `700 42px ${F_UI}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    const rad = 0.742 * 512;
    const x = cx + Math.sin(a) * rad;
    const y = cy - Math.cos(a) * rad;
    g.fillStyle = i % 3 === 0 ? PALETTE.zest : 'rgba(235,240,236,0.9)';
    g.fillText(String(i * 5), x, y + 2);
  }

  // the sweep track the copper pointer travels along
  const tr0 = 0.552 * 512;
  const tr1 = 0.612 * 512;
  g.strokeStyle = 'rgba(235,240,236,0.13)';
  g.lineWidth = tr1 - tr0;
  g.beginPath();
  g.arc(cx, cy, (tr0 + tr1) / 2, Math.PI / 2 - 0.86, Math.PI / 2 + 0.86);
  g.stroke();

  // end stops on the track
  for (const deg of [DIAL_ANGLES.prep, DIAL_ANGLES.service]) {
    const a = (deg * Math.PI) / 180;
    const rad = ((tr0 + tr1) / 2) * 1.0;
    g.fillStyle = deg < 0 ? PALETTE.basil : PALETTE.copper;
    g.beginPath();
    g.arc(cx + Math.sin(a) * rad, cy - Math.cos(a) * rad, 18, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.35)';
    g.lineWidth = 2.5;
    g.beginPath();
    g.arc(cx + Math.sin(a) * rad, cy - Math.cos(a) * rad, 11, Math.PI * 1.1, Math.PI * 1.8);
    g.stroke();
  }

  // Prep / Service labels set tangentially just outside the track
  const label = (text, deg, color) => {
    const a = (deg * Math.PI) / 180;
    const rad = 0.667 * 512;
    g.save();
    g.translate(cx + Math.sin(a) * rad, cy - Math.cos(a) * rad);
    g.rotate(a);
    g.fillStyle = color;
    g.font = `800 27px ${F_UI}`;
    g.fillText(text, 0, 0);
    g.restore();
  };
  label('Prep', DIAL_ANGLES.prep, '#8FC199');
  label('Service', DIAL_ANGLES.service, '#E9A982');

  // slim inner ring
  g.strokeStyle = 'rgba(235,240,236,0.1)';
  g.lineWidth = 2;
  g.beginPath();
  g.arc(cx, cy, 0.44 * 512, 0, Math.PI * 2);
  g.stroke();

  // glass sheen
  const sheen = g.createLinearGradient(120, 80, 520, 520);
  sheen.addColorStop(0, 'rgba(255,255,255,0.10)');
  sheen.addColorStop(0.45, 'rgba(255,255,255,0.015)');
  sheen.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = sheen;
  g.beginPath();
  g.ellipse(380, 330, 300, 200, -0.6, 0, Math.PI * 2);
  g.fill();

  addGrain(g, S, S, 4, 521);
  return c;
}

// Knurled copper knob side wall.
export function buildKnurl() {
  const W = 512;
  const H = 128;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  const ridges = 40;
  const rw = W / ridges;
  for (let i = 0; i < ridges; i += 1) {
    const x = i * rw;
    const gr = g.createLinearGradient(x, 0, x + rw, 0);
    gr.addColorStop(0, '#6E3A20');
    gr.addColorStop(0.28, '#D68B60');
    gr.addColorStop(0.5, '#F0B48E');
    gr.addColorStop(0.75, '#B5653D');
    gr.addColorStop(1, '#6E3A20');
    g.fillStyle = gr;
    g.fillRect(x, 0, rw + 0.6, H);
  }
  const vu = g.createLinearGradient(0, 0, 0, H);
  vu.addColorStop(0, 'rgba(30,14,6,0.55)');
  vu.addColorStop(0.15, 'rgba(0,0,0,0)');
  vu.addColorStop(0.82, 'rgba(0,0,0,0)');
  vu.addColorStop(1, 'rgba(30,14,6,0.5)');
  g.fillStyle = vu;
  g.fillRect(0, 0, W, H);
  addGrain(g, W, H, 6, 531);
  return c;
}

// Copper face cap of the knob: concentric turned rings + MF stamp.
export function buildKnobCap() {
  const S = 256;
  const c = makeCanvas(S, S);
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(100, 90, 10, 128, 128, 128);
  gr.addColorStop(0, '#F0B48E');
  gr.addColorStop(0.5, PALETTE.copper);
  gr.addColorStop(1, '#7C4024');
  g.fillStyle = gr;
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 10; i += 1) {
    g.beginPath();
    g.arc(128, 128, 26 + i * 11, 0, Math.PI * 2);
    g.strokeStyle = i % 2 ? 'rgba(46,22,10,0.2)' : 'rgba(255,232,208,0.2)';
    g.lineWidth = 2;
    g.stroke();
  }
  g.fillStyle = 'rgba(46,22,10,0.66)';
  g.font = `600 56px 'Fraunces', Georgia, serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('MF', 128, 128);
  return c;
}
