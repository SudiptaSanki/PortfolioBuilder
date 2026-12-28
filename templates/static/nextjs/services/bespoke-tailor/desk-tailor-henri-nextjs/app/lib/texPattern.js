// Procedural textures for the manila pattern card and the coiled yellow tape measure.
import { makeCanvas, addGrain, addFibres, edgeShade, hexA, rng, spacedText } from './canvas.js';
import { F_SERIF, F_UI, F_MONO, F_HAND, hexToRgb, weaveCanvas, tn } from './texTable.js';
import { PERSON } from '../data/content.js';

const clamp255 = (v) => Math.max(0, Math.min(255, v));

/* ---------------------------------------------------------- manila pattern card */

export function buildPatternCard() {
  const W = 820;
  const H = 1080;
  const cv = makeCanvas(W, H);
  const g = cv.getContext('2d');

  // manila card stock
  const bg = g.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#C8AD76');
  bg.addColorStop(0.5, '#BFA26A');
  bg.addColorStop(1, '#AD9059');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  // faint fibre
  addFibres(g, W, H, { count: 420, seed: 42, light: '#EFE0B8', dark: '#6E5730', alpha: 0.07, len: 34 });

  // printed measuring grid, very quiet
  g.save();
  g.strokeStyle = 'rgba(34, 36, 42, 0.07)';
  g.lineWidth = 1.2;
  for (let x = 20; x < W; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
  for (let y = 20; y < H; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  g.restore();

  const ink = '#22242A';
  g.strokeStyle = ink;
  g.fillStyle = ink;
  g.lineCap = 'round';
  g.lineJoin = 'round';

  // --- jacket front pattern piece (outline in ink)
  g.lineWidth = 4.5;
  g.beginPath();
  g.moveTo(150, 930);                                   // hem, left
  g.lineTo(150, 560);                                   // side seam up
  g.quadraticCurveTo(72, 548, 86, 500);                 // side body notch
  g.quadraticCurveTo(96, 400, 168, 322);                // up toward shoulder
  g.quadraticCurveTo(250, 240, 398, 186);               // shoulder line to neck point
  g.quadraticCurveTo(430, 214, 452, 262);               // neck curve
  g.quadraticCurveTo(566, 300, 560, 420);               // armhole
  g.quadraticCurveTo(558, 520, 604, 600);               // under-arm to side
  g.lineTo(624, 930);                                   // side seam down
  g.closePath();
  g.stroke();

  // pocket placement — a chalk rectangle drawn inside the outline
  g.save();
  g.setLineDash([12, 9]);
  g.lineWidth = 3;
  g.strokeRect(430, 690, 150, 168);
  g.restore();

  // notches across the seam line
  [[168, 322, 0.62], [398, 186, -0.5], [560, 420, 0.1]].forEach(([x, y, a]) => {
    g.save();
    g.translate(x, y);
    g.rotate(a);
    g.fillStyle = ink;
    g.fillRect(-4, -16, 18, 32);
    g.restore();
  });

  // punch holes
  [[152, 700], [622, 700], [152, 880], [622, 880]].forEach(([x, y]) => {
    g.fillStyle = '#8F7546';
    g.beginPath(); g.arc(x, y, 8, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(20,16,8,0.55)';
    g.beginPath(); g.arc(x + 1, y + 1, 5, 0, Math.PI * 2); g.fill();
  });

  // grainline arrow (double-headed)
  g.lineWidth = 3.2;
  g.beginPath(); g.moveTo(334, 400); g.lineTo(334, 850); g.stroke();
  g.beginPath(); g.moveTo(334, 400); g.lineTo(318, 436); g.lineTo(350, 436); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(334, 850); g.lineTo(318, 814); g.lineTo(350, 814); g.closePath(); g.fill();

  // labels
  g.fillStyle = ink;
  g.font = `600 27px ${F_MONO}`;
  g.fillText('DEVANT — 50', 168, 268);
  g.font = `500 18px ${F_MONO}`;
  g.fillText('TAILLE 50 · COUPE 2026', 168, 296);
  g.save();
  g.translate(360, 620);
  g.rotate(Math.PI / 2);
  g.font = `500 19px ${F_MONO}`;
  spacedText(g, 'DROIT FIL', 0, 0, 3, 'center');
  g.restore();
  g.font = `500 17px ${F_MONO}`;
  g.fillText('PLI', 80, 540);

  // title block, bottom
  g.fillStyle = ink;
  g.font = `600 44px ${F_SERIF}`;
  g.fillText('Patron N° 26', 150, 1002);
  g.font = `500 17px ${F_MONO}`;
  spacedText(g, 'ATELIER HENRI DELACROIX · LYON · MANILA 260 g', 150, 1034, 1.8, 'left');

  // a chalk note across the shoulder
  g.save();
  g.translate(210, 470);
  g.rotate(-0.06);
  g.fillStyle = hexA('#F0F3F7', 0.92);
  g.font = `400 54px ${F_HAND}`;
  g.fillText('épaule + 6 mm', 0, 0);
  g.restore();
  // a second chalk note, smaller
  g.save();
  g.translate(610, 640);
  g.rotate(0.1);
  g.fillStyle = hexA('#F0F3F7', 0.82);
  g.font = `400 44px ${F_HAND}`;
  g.fillText('manche 62', 0, 0);
  g.restore();

  // small house stamp
  g.save();
  g.translate(712, 180);
  g.rotate(-0.12);
  g.strokeStyle = hexA('#7A283B', 0.8);
  g.lineWidth = 4;
  g.beginPath(); g.ellipse(0, 0, 56, 40, 0, 0, Math.PI * 2); g.stroke();
  g.fillStyle = hexA('#7A283B', 0.85);
  g.textAlign = 'center';
  g.font = `600 31px ${F_SERIF}`;
  g.fillText('HD', 0, 7);
  g.font = `600 12px ${F_MONO}`;
  spacedText(g, PERSON.code, 0, 24, 2, 'center');
  g.restore();

  addGrain(g, W, H, 5, 55);
  edgeShade(g, W, H, 0.14, 0.05);
  return cv;
}

/* ------------------------------------------------------ yellow tape measure (1024×64) */

export function buildTape() {
  const W = 1024;
  const H = 64;
  const cv = makeCanvas(W, H);
  const g = cv.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#D4AE41');
  bg.addColorStop(0.18, '#F3D26A');
  bg.addColorStop(0.6, '#E0BC46');
  bg.addColorStop(1, '#B8942F');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  // woven edge lines
  g.fillStyle = 'rgba(40,32,12,0.5)';
  g.fillRect(0, 34, W, 2);
  g.fillStyle = 'rgba(255,245,200,0.35)';
  g.fillRect(0, 36, W, 2);

  // centimetre ticks: 100 cm across the strip
  const ppm = W / 100;
  g.strokeStyle = '#241C10';
  g.fillStyle = '#241C10';
  for (let i = 0; i <= 500; i += 1) {
    const x = Math.round((i / 5) * ppm) + 0.5;
    const half = i % 10 === 5;
    const len = half ? 14 : 22;
    g.lineWidth = half ? 2 : 2.6;
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, len); g.stroke();
    g.beginPath(); g.moveTo(x, H); g.lineTo(x, H - len * 0.62); g.stroke();
  }
  g.font = `600 19px ${F_MONO}`;
  g.textAlign = 'center';
  for (let cm = 10; cm < 100; cm += 10) {
    g.fillText(String(cm), cm * ppm, H - 26);
  }
  addGrain(g, W, H, 4, 9);
  return cv;
}

export { hexToRgb, weaveCanvas, tn, clamp255 };
