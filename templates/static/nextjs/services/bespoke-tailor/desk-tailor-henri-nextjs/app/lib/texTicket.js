// Procedural textures for the letterpress fitting ticket (chalk-ice stock, burgundy stamp).
import { makeCanvas, addGrain, addFibres, edgeShade, hexA, spacedText, roundRect } from './canvas.js';
import { F_SERIF, F_UI, F_MONO } from './texTable.js';
import { PERSON } from '../data/content.js';

export function buildTicket() {
  const W = 820;
  const H = 480;
  const cv = makeCanvas(W, H);
  const g = cv.getContext('2d');

  // chalk-ice card stock
  const bg = g.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#F4F6F9');
  bg.addColorStop(0.55, '#EDEFF3');
  bg.addColorStop(1, '#E0E5EC');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  addFibres(g, W, H, { count: 240, seed: 17, light: '#FFFFFF', dark: '#6F7784', alpha: 0.06, len: 30 });

  const ink = '#1B1D22';
  const burg = '#7A283B';
  const muted = '#5C636F';

  // ---- left stub
  g.fillStyle = 'rgba(31, 33, 38, 0.055)';
  g.fillRect(0, 0, 138, H);
  // perforation
  g.save();
  g.strokeStyle = 'rgba(27,29,34,0.55)';
  g.lineWidth = 3;
  g.setLineDash([9, 8]);
  g.beginPath(); g.moveTo(138, 0); g.lineTo(138, H); g.stroke();
  g.restore();
  // edge notches
  [0, 1].forEach((top) => {
    g.fillStyle = '#101216';
    g.beginPath();
    const cy = top ? 0 : H;
    g.moveTo(138 - 11, cy);
    g.lineTo(138 + 11, cy);
    g.lineTo(138, cy + (top ? 15 : -15));
    g.closePath();
    g.fill();
  });
  g.save();
  g.translate(64, H - 40);
  g.rotate(-Math.PI / 2);
  g.fillStyle = burg;
  g.font = `600 20px ${F_MONO}`;
  spacedText(g, 'HENRI DELACROIX · LYON', 0, 0, 3.4, 'left');
  g.restore();
  g.save();
  g.translate(118, H - 42);
  g.rotate(-Math.PI / 2);
  g.fillStyle = muted;
  g.font = `500 17px ${F_MONO}`;
  spacedText(g, 'N° 26 — SÉRIE A', 0, 0, 2.4, 'left');
  g.restore();

  // ---- main panel
  g.strokeStyle = 'rgba(27,29,34,0.85)';
  g.lineWidth = 2.5;
  roundRect(g, 164, 26, W - 190, H - 52, 6);
  g.stroke();
  g.lineWidth = 1;
  roundRect(g, 174, 36, W - 210, H - 72, 4);
  g.stroke();

  g.textAlign = 'left';
  g.fillStyle = burg;
  g.font = `600 17px ${F_MONO}`;
  spacedText(g, 'ATELIER HENRI DELACROIX · 14 RUE DU GARET · LYON', 198, 78, 1.9, 'left');

  g.fillStyle = ink;
  g.font = `600 70px ${F_SERIF}`;
  g.fillText('Fitting ticket', 194, 156);
  g.fillStyle = muted;
  g.font = `italic 500 28px ${F_SERIF}`;
  g.fillText('bon de rendez-vous', 196, 194);

  // ruled fields
  const fields = [
    ['NAME', 198, 258, 230],
    ['CLOTH / COMMISSION', 462, 258, 300],
    ['DATE', 198, 334, 230],
    ['ATELIER · HOME', 462, 334, 300],
  ];
  fields.forEach(([label, x, y, w]) => {
    g.fillStyle = muted;
    g.font = `600 14px ${F_MONO}`;
    spacedText(g, label, x, y, 1.8, 'left');
    g.strokeStyle = 'rgba(27,29,34,0.55)';
    g.lineWidth = 2;
    g.beginPath(); g.moveTo(x, y + 36); g.lineTo(x + w, y + 36); g.stroke();
  });

  g.fillStyle = muted;
  g.font = `500 19px ${F_UI}`;
  g.fillText('one visit · 90 minutes · by appointment', 198, 424);

  // serial, bottom right
  g.fillStyle = ink;
  g.font = `600 24px ${F_MONO}`;
  g.textAlign = 'right';
  g.fillText(`${PERSON.code}-____`, W - 50, 430);
  g.textAlign = 'left';

  // burgundy oval rubber stamp, off-square
  g.save();
  g.translate(698, 368);
  g.rotate(-0.16);
  g.strokeStyle = hexA(burg, 0.78);
  g.lineWidth = 6;
  g.beginPath(); g.ellipse(0, 0, 104, 52, 0, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 2.5;
  g.beginPath(); g.ellipse(0, 0, 92, 41, 0, 0, Math.PI * 2); g.stroke();
  g.fillStyle = hexA(burg, 0.84);
  g.textAlign = 'center';
  g.font = `600 22px ${F_MONO}`;
  spacedText(g, 'ATELIER · HD · LYON', 0, 2, 2.6, 'center');
  g.font = `600 16px ${F_MONO}`;
  spacedText(g, 'SUR RENDEZ-VOUS', 0, 26, 2.2, 'center');
  g.restore();

  addGrain(g, W, H, 4, 64);
  edgeShade(g, W, H, 0.12, 0.05);
  return cv;
}
