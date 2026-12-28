// VU meter painter — a cream-faced analog meter with two needles, a warm backlight and a
// printed scale. The static face is drawn once; paint(levelL, levelR, color) redraws the
// needles + backlight whenever the stage reports a changed deflection.
import { cv, TAU, clamp, lerp, rng } from './util.js';

const W = 512;
const H = 288;
const PIVOT = { x: 256, y: 296 };
const ARC_R = 248;
const NEEDLE_LEN = 262;
const A_MIN = (-50 * Math.PI) / 180;
const A_MAX = (47 * Math.PI) / 180;

const MARKS = [
  [0.0, '−20'],
  [0.18, '−10'],
  [0.3, '−7'],
  [0.4, '−5'],
  [0.52, '−3'],
  [0.62, '−2'],
  [0.72, '−1'],
  [0.81, '0'],
  [0.89, '+1'],
  [0.95, '+2'],
  [1.0, '+3'],
];

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function createVuPainter() {
  const { c, g } = cv(W, H);
  const bg = cv(W, H);
  const b = bg.g;

  // ---- static face --------------------------------------------------------
  const base = b.createLinearGradient(0, 0, 0, H);
  base.addColorStop(0, '#f1f3f5');
  base.addColorStop(0.55, '#e7eaed');
  base.addColorStop(1, '#cfd5da');
  b.fillStyle = base;
  b.fillRect(0, 0, W, H);
  const rnd = rng(5150);
  for (let i = 0; i < 900; i += 1) {
    b.fillStyle = rnd() > 0.5 ? `rgba(255,255,255,${(0.03 + rnd() * 0.06).toFixed(3)})` : `rgba(40,46,52,${(0.02 + rnd() * 0.05).toFixed(3)})`;
    b.fillRect(rnd() * W, rnd() * H, 1.5, 1.5);
  }
  // inner frame
  b.strokeStyle = 'rgba(28,32,36,0.55)';
  b.lineWidth = 5;
  b.strokeRect(5, 5, W - 10, H - 10);
  b.strokeStyle = 'rgba(28,32,36,0.16)';
  b.lineWidth = 2;
  b.strokeRect(14, 14, W - 28, H - 28);

  // scale arc
  b.strokeStyle = '#1c2024';
  b.lineWidth = 3.5;
  b.beginPath();
  b.arc(PIVOT.x, PIVOT.y, ARC_R, -Math.PI / 2 + A_MIN, -Math.PI / 2 + A_MAX);
  b.stroke();
  // amber zone 0 → +3
  b.strokeStyle = '#F5A623';
  b.lineWidth = 8;
  b.beginPath();
  b.arc(PIVOT.x, PIVOT.y, ARC_R, -Math.PI / 2 + lerp(A_MIN, A_MAX, 0.81), -Math.PI / 2 + A_MAX);
  b.stroke();
  // ticks + numbers
  MARKS.forEach(([v, label], i) => {
    const a = -Math.PI / 2 + lerp(A_MIN, A_MAX, v);
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    const r0 = ARC_R - (i % 1 === 0 ? 20 : 12);
    b.strokeStyle = v >= 0.81 ? '#b9740b' : '#1c2024';
    b.lineWidth = 3;
    b.beginPath();
    b.moveTo(PIVOT.x + cos * ARC_R, PIVOT.y + sin * ARC_R);
    b.lineTo(PIVOT.x + cos * r0, PIVOT.y + sin * r0);
    b.stroke();
    b.fillStyle = v >= 0.81 ? '#9a5e00' : '#1c2024';
    b.font = '600 19px "IBM Plex Mono", monospace';
    b.textAlign = 'center';
    b.textBaseline = 'middle';
    b.fillText(label, PIVOT.x + cos * (ARC_R - 42), PIVOT.y + sin * (ARC_R - 42));
  });
  // minor ticks between marks
  for (let k = 0; k <= 40; k += 1) {
    const v = k / 40;
    const a = -Math.PI / 2 + lerp(A_MIN, A_MAX, v);
    b.strokeStyle = 'rgba(28,32,36,0.35)';
    b.lineWidth = 1.4;
    b.beginPath();
    b.moveTo(PIVOT.x + Math.cos(a) * ARC_R, PIVOT.y + Math.sin(a) * ARC_R);
    b.lineTo(PIVOT.x + Math.cos(a) * (ARC_R - 8), PIVOT.y + Math.sin(a) * (ARC_R - 8));
    b.stroke();
  }

  // lettering
  b.fillStyle = '#1c2024';
  b.textAlign = 'center';
  b.font = 'italic 600 62px "Fraunces", Georgia, serif';
  b.fillText('VU', 256, 196);
  b.font = '600 13px "IBM Plex Mono", monospace';
  b.fillStyle = 'rgba(28,32,36,0.7)';
  b.fillText('K O G A N E   ·   K S · E Q - 3', 256, 240);
  b.font = '600 18px "IBM Plex Mono", monospace';
  b.fillStyle = '#1c2024';
  b.fillText('L', 70, 228);
  b.fillText('R', 442, 228);
  b.font = '500 12px "IBM Plex Mono", monospace';
  b.fillStyle = 'rgba(28,32,36,0.55)';
  b.fillText('dB', 256, 256);

  function paint(levelL, levelR, colorHex) {
    const lL = clamp(levelL, 0, 1);
    const lR = clamp(levelR, 0, 1);
    g.clearRect(0, 0, W, H);
    g.drawImage(bg.c, 0, 0);

    // backlight
    const [r, gg, bb] = hexToRgb(colorHex || '#F5A623');
    const glow = g.createRadialGradient(256, 150, 10, 256, 150, 300);
    glow.addColorStop(0, `rgba(${r},${gg},${bb},0.34)`);
    glow.addColorStop(0.55, `rgba(${r},${gg},${bb},0.16)`);
    glow.addColorStop(1, `rgba(${r},${gg},${bb},0)`);
    g.save();
    g.globalCompositeOperation = 'multiply';
    g.fillStyle = glow;
    g.fillRect(0, 0, W, H);
    g.restore();

    // needles
    const needle = (level, color, width, scale) => {
      const a = -Math.PI / 2 + lerp(A_MIN, A_MAX, level);
      const len = NEEDLE_LEN * scale;
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      // shadow
      g.strokeStyle = 'rgba(0,0,0,0.22)';
      g.lineWidth = width + 2;
      g.beginPath();
      g.moveTo(PIVOT.x + 2 + cos * 70, PIVOT.y + 4 + sin * 70);
      g.lineTo(PIVOT.x + 2 + cos * len, PIVOT.y + 4 + sin * len);
      g.stroke();
      g.strokeStyle = color;
      g.lineWidth = width;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(PIVOT.x + cos * 36, PIVOT.y + sin * 36);
      g.lineTo(PIVOT.x + cos * len, PIVOT.y + sin * len);
      g.stroke();
      g.fillStyle = color;
      g.beginPath();
      g.arc(PIVOT.x + cos * len, PIVOT.y + sin * len, width * 0.72, 0, TAU);
      g.fill();
    };
    needle(lR, '#4a5158', 4.2, 1.0);
    needle(lL, '#15181b', 5.4, 1.0);
    // pivot cap
    g.fillStyle = '#15181b';
    g.beginPath();
    g.arc(PIVOT.x, PIVOT.y, 15, 0, TAU);
    g.fill();
    g.fillStyle = '#5d646b';
    g.beginPath();
    g.arc(PIVOT.x, PIVOT.y, 5, 0, TAU);
    g.fill();

    // glass sheen
    const sheen = g.createLinearGradient(0, 0, W, H);
    sheen.addColorStop(0, 'rgba(255,255,255,0.20)');
    sheen.addColorStop(0.32, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.7, 'rgba(255,255,255,0)');
    sheen.addColorStop(1, 'rgba(255,255,255,0.07)');
    g.fillStyle = sheen;
    g.fillRect(0, 0, W, H);
  }

  paint(0, 0, '#F5A623');
  return { canvas: c, paint };
}
