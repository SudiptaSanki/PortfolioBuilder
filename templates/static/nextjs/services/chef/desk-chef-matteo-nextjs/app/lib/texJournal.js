// Linen-bound pantry journal: cloth cover, endpaper, and the two-page spread.
import { makeCanvas, rng, roundRect, clipRoundCorners, addGrain, addFibres, addBlotches, edgeShade, spacedText, wrapText, hexA } from './canvas.js';
import { PALETTE, JOURNAL, PERSON } from '../data/content.js';

const F_DISPLAY = "'Fraunces', Georgia, serif";
const F_UI = "'Manrope', system-ui, sans-serif";
const F_MONO = "'JetBrains Mono', ui-monospace, monospace";
const F_HAND = "'Caveat', 'Segoe Script', cursive";

const FOIL = '#E3A57F';

// Cloth cover: deep moss linen with copper foil stamping and a cloth spine band.
export function buildCover() {
  const W = 1024;
  const H = 790;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#3B4B41';
  g.fillRect(0, 0, W, H);
  // book cloth weave
  g.save();
  for (let y = 0; y < H; y += 5) {
    g.fillStyle = 'rgba(235,240,236,0.035)';
    g.fillRect(0, y, W, 1.5);
  }
  for (let x = 0; x < W; x += 5) {
    g.fillStyle = 'rgba(0,0,0,0.07)';
    g.fillRect(x, 0, 1.5, H);
  }
  g.restore();
  addFibres(g, W, H, { count: 500, seed: 611, alpha: 0.06, len: 22, light: '#cfe0d4', dark: '#101713' });
  addBlotches(g, W, H, { count: 14, seed: 612, colors: ['rgba(0,0,0,0.12)', 'rgba(160,190,170,0.07)'], rMin: 0.1, rMax: 0.34 });

  // spine cloth band
  g.fillStyle = '#2D3A33';
  g.fillRect(0, 0, 92, H);
  g.fillStyle = 'rgba(0,0,0,0.3)';
  g.fillRect(90, 0, 10, H);
  g.save();
  g.setLineDash([9, 7]);
  g.strokeStyle = hexA(PALETTE.copper, 0.75);
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(66, 16);
  g.lineTo(66, H - 16);
  g.stroke();
  g.restore();

  // foil border
  g.strokeStyle = hexA(FOIL, 0.85);
  g.lineWidth = 5;
  roundRect(g, 132, 52, W - 184, H - 104, 14);
  g.stroke();
  g.lineWidth = 2;
  roundRect(g, 150, 70, W - 220, H - 140, 9);
  g.stroke();

  const cx = 132 + (W - 184) / 2;
  // foil title with a faint dark emboss underneath
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  g.fillStyle = 'rgba(10,16,12,0.5)';
  g.font = `600 122px ${F_DISPLAY}`;
  g.fillText('Pantry Notes', cx + 3, 322 + 4);
  g.fillStyle = FOIL;
  g.fillText('Pantry Notes', cx, 322);

  g.font = `600 33px ${F_UI}`;
  g.fillStyle = 'rgba(235,240,236,0.9)';
  spacedText(g, 'FIRE & FERMENTATION', cx, 392, 9, 'center');

  g.strokeStyle = hexA(FOIL, 0.7);
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(cx - 120, 428);
  g.lineTo(cx + 120, 428);
  g.stroke();

  g.font = `italic 400 50px ${F_DISPLAY}`;
  g.fillStyle = 'rgba(235,240,236,0.92)';
  g.fillText('Matteo Ferretti', cx, 492);

  // foil fennel frond
  g.save();
  g.translate(cx, 660);
  g.strokeStyle = hexA(FOIL, 0.85);
  g.lineCap = 'round';
  g.lineWidth = 5;
  g.beginPath();
  g.moveTo(0, 6);
  g.lineTo(0, -88);
  g.stroke();
  for (let i = 0; i < 6; i += 1) {
    const t = i / 5;
    const y = -18 - t * 60;
    const len = 74 - t * 44;
    for (const s of [-1, 1]) {
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(0, y);
      g.quadraticCurveTo(s * len * 0.5, y - 18, s * len, y - 40 + t * 14);
      g.stroke();
    }
  }
  g.restore();

  g.font = `600 24px ${F_MONO}`;
  g.fillStyle = 'rgba(235,240,236,0.72)';
  spacedText(g, 'VOL. III · WINTER', cx, 722, 6, 'center');

  addGrain(g, W, H, 5, 613);
  clipRoundCorners(g, W, H, 26);
  edgeShade(g, W, H, 0.24, 0.035);
  return c;
}

// Inner cover / endpaper seen once the cover swings open.
export function buildEndpaper() {
  const W = 512;
  const H = 396;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#DCE6DF';
  g.fillRect(0, 0, W, H);
  // tiny diamond print
  g.fillStyle = 'rgba(45,90,56,0.12)';
  for (let y = 10; y < H; y += 22) {
    for (let x = (Math.round(y / 22) % 2) * 11 + 8; x < W; x += 22) {
      g.beginPath();
      g.moveTo(x, y - 4);
      g.lineTo(x + 4, y);
      g.lineTo(x, y + 4);
      g.lineTo(x - 4, y);
      g.closePath();
      g.fill();
    }
  }
  addFibres(g, W, H, { count: 200, seed: 621, alpha: 0.05, len: 16 });

  // bookplate
  g.save();
  g.translate(96, 38);
  roundRect(g, 0, 0, 262, 150, 8);
  g.fillStyle = '#F3F6F3';
  g.fill();
  g.strokeStyle = 'rgba(27,36,32,0.6)';
  g.lineWidth = 3;
  g.stroke();
  g.strokeStyle = 'rgba(27,36,32,0.3)';
  g.lineWidth = 1.5;
  roundRect(g, 7, 7, 248, 136, 5);
  g.stroke();
  g.fillStyle = '#586A60';
  g.font = `italic 400 22px ${F_DISPLAY}`;
  g.textAlign = 'center';
  g.fillText('Ex Libris', 131, 38);
  g.fillStyle = '#16201b';
  g.font = `600 31px ${F_DISPLAY}`;
  g.fillText('Matteo Ferretti', 131, 78);
  g.strokeStyle = hexA(PALETTE.copper, 0.8);
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(71, 92);
  g.lineTo(191, 92);
  g.stroke();
  g.fillStyle = '#43544A';
  g.font = `600 25px ${F_HAND}`;
  g.fillText('If lost, bring it back to the kitchen.', 131, 122);
  g.restore();

  // pocket with recipe slips peeking out
  g.save();
  g.translate(310, 214);
  // slips
  const slips = [
    { x: 14, c: PALETTE.zest, r: -0.07 },
    { x: 54, c: PALETTE.basil, r: 0.04 },
    { x: 96, c: PALETTE.copper, r: -0.02 },
  ];
  for (const s of slips) {
    g.save();
    g.translate(s.x + 34, 44);
    g.rotate(s.r);
    roundRect(g, -36, -76, 72, 112, 5);
    g.fillStyle = '#F1F5F1';
    g.fill();
    g.strokeStyle = 'rgba(27,36,32,0.28)';
    g.lineWidth = 1.5;
    g.stroke();
    g.fillStyle = s.c;
    g.fillRect(-36, -76, 72, 14);
    g.fillStyle = 'rgba(27,36,32,0.28)';
    for (let k = 0; k < 4; k += 1) g.fillRect(-24, -44 + k * 13, 46 - k * 5, 3);
    g.restore();
  }
  // pocket body
  g.beginPath();
  g.moveTo(0, 44);
  g.lineTo(170, 44);
  g.lineTo(162, 160);
  g.lineTo(8, 160);
  g.closePath();
  g.fillStyle = '#C6D2C9';
  g.fill();
  g.strokeStyle = 'rgba(27,36,32,0.3)';
  g.lineWidth = 2;
  g.stroke();
  g.setLineDash([6, 5]);
  g.strokeStyle = 'rgba(45,90,56,0.5)';
  g.beginPath();
  g.moveTo(9, 52);
  g.lineTo(161, 52);
  g.stroke();
  g.setLineDash([]);
  g.fillStyle = '#3B4B41';
  g.font = `600 22px ${F_HAND}`;
  g.textAlign = 'center';
  g.fillText('to try', 85, 118);
  g.restore();
  g.textAlign = 'left';

  addGrain(g, W, H, 5, 622);
  // gutter shadow on the spine edge (right side of the opened cover)
  const gs = g.createLinearGradient(W - 54, 0, W, 0);
  gs.addColorStop(0, 'rgba(10,16,12,0)');
  gs.addColorStop(1, 'rgba(10,16,12,0.42)');
  g.fillStyle = gs;
  g.fillRect(W - 54, 0, 54, H);
  g.fillStyle = '#2D3A33';
  g.fillRect(W - 12, 0, 12, H);
  clipRoundCorners(g, W, H, 16);
  return c;
}

// The open spread: philosophy on the left, fermentation ledger on the right.
export function buildSpread() {
  const W = 1680;
  const H = 1280;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');

  // paper
  const bg = g.createLinearGradient(0, 0, W, 0);
  bg.addColorStop(0, '#E9EEEA');
  bg.addColorStop(0.5, '#F0F3EF');
  bg.addColorStop(1, '#E9EEEA');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  g.save();
  for (let y = 0; y < H; y += 16) {
    g.fillStyle = 'rgba(27,36,32,0.012)';
    g.fillRect(0, y, W, 1.5);
  }
  g.restore();
  addFibres(g, W, H, { count: 900, seed: 631, alpha: 0.04, len: 30, light: '#ffffff', dark: '#33433a' });

  const mid = W / 2;
  const L = JOURNAL.left;
  const R = JOURNAL.right;

  /* ------------------------------------------------ left page */
  const lx = 78;
  const lw = 690;
  g.textAlign = 'left';
  g.textBaseline = 'alphabetic';
  g.font = `600 25px ${F_MONO}`;
  g.fillStyle = '#2D5A38';
  g.fillText(L.kicker, lx, 100);

  g.font = `600 66px ${F_DISPLAY}`;
  g.fillStyle = '#16201B';
  g.fillText('Start with the jar.', lx, 182);
  g.fillText('End at the fire.', lx, 254);

  g.strokeStyle = PALETTE.copper;
  g.lineWidth = 6;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(lx + 2, 292);
  g.lineTo(lx + 108, 292);
  g.stroke();

  g.fillStyle = '#24312B';
  g.font = `500 31px ${F_DISPLAY}`;
  // drop cap
  const p1 = L.paragraphs[0];
  g.font = `600 96px ${F_DISPLAY}`;
  g.fillStyle = '#2D5A38';
  g.fillText(p1[0], lx - 3, 394);
  g.font = `500 31px ${F_DISPLAY}`;
  g.fillStyle = '#24312B';
  let y = wrapText(g, p1.slice(1), lx + 88, 366, lw - 88, 46, 6);
  y += 24;
  for (let i = 1; i < L.paragraphs.length; i += 1) {
    y = wrapText(g, L.paragraphs[i], lx, y, lw, 46, 6) + 24;
  }

  // handwritten margin note + arrow
  g.save();
  g.translate(lx + 34, y + 96);
  g.rotate(-0.025);
  g.font = `600 40px ${F_HAND}`;
  g.fillStyle = '#9C5531';
  const ny = wrapText(g, L.margin, 0, 0, 600, 46, 3);
  g.strokeStyle = 'rgba(156,85,49,0.7)';
  g.lineWidth = 4;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(20, ny + 6);
  g.bezierCurveTo(90, ny + 46, 200, ny + 30, 250, ny + 2);
  g.stroke();
  g.beginPath();
  g.moveTo(250, ny + 2);
  g.lineTo(228, ny + 4);
  g.moveTo(250, ny + 2);
  g.lineTo(238, ny + 22);
  g.stroke();
  g.restore();

  // signature
  g.font = `700 50px ${F_HAND}`;
  g.fillStyle = '#1B2420';
  g.fillText(L.sign, lx + 410, 1140);
  g.fillStyle = PALETTE.copper;
  g.beginPath();
  g.arc(lx + 404, 1126, 7, 0, Math.PI * 2);
  g.fill();

  g.font = `600 22px ${F_MONO}`;
  g.fillStyle = '#7B8C82';
  g.textAlign = 'center';
  g.fillText('24', mid / 2, 1232);
  g.textAlign = 'left';

  /* ------------------------------------------------ right page */
  const rx = mid + 78;
  const rw = 690;
  const rr = mid + W / 2 - 78;

  g.font = `600 25px ${F_MONO}`;
  g.fillStyle = '#8E4A2A';
  g.fillText(R.kicker, rx, 100);
  g.font = `600 62px ${F_DISPLAY}`;
  g.fillStyle = '#16201B';
  g.fillText(R.title, rx, 180);
  g.strokeStyle = 'rgba(27,36,32,0.2)';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(rx, 212);
  g.lineTo(rr, 212);
  g.stroke();

  let ry = 286;
  R.rows.forEach((row, i) => {
    g.font = `600 37px ${F_DISPLAY}`;
    g.fillStyle = '#16201B';
    g.fillText(row.name, rx, ry);
    g.font = `500 25px ${F_MONO}`;
    g.fillStyle = '#586A60';
    g.fillText(row.detail, rx, ry + 42);
    g.font = `600 24px ${F_MONO}`;
    g.fillStyle = i === 0 ? '#8E4A2A' : '#2D5A38';
    g.textAlign = 'right';
    g.fillText(row.ready, rr, ry);
    g.textAlign = 'left';
    // progress track
    const tx = rx;
    const tw = rw;
    const ty = ry + 62;
    roundRect(g, tx, ty, tw, 12, 6);
    g.fillStyle = 'rgba(27,36,32,0.1)';
    g.fill();
    const fw = Math.max(12, tw * (row.pct || 0.5));
    roundRect(g, tx, ty, fw, 12, 6);
    g.fillStyle = i === 0 ? PALETTE.copper : PALETTE.basil;
    g.fill();
    g.beginPath();
    g.arc(tx + fw, ty + 6, 10, 0, Math.PI * 2);
    g.fillStyle = '#F0F3EF';
    g.fill();
    g.lineWidth = 4;
    g.strokeStyle = i === 0 ? PALETTE.copper : PALETTE.basil;
    g.stroke();
    // divider
    g.strokeStyle = 'rgba(27,36,32,0.12)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(rx, ry + 100);
    g.lineTo(rr, ry + 100);
    g.stroke();
    ry += 132;
  });

  // handwritten note
  g.save();
  g.translate(rx + 10, ry + 38);
  g.rotate(-0.02);
  g.font = `600 41px ${F_HAND}`;
  g.fillStyle = '#9C5531';
  wrapText(g, R.note, 0, 0, 430, 47, 3);
  g.restore();

  // ink sketch of the plum jar
  g.save();
  g.translate(rr - 150, ry + 86);
  g.strokeStyle = '#24312B';
  g.fillStyle = 'rgba(200,117,74,0.22)';
  g.lineWidth = 5;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  // jar body
  roundRect(g, -74, 20, 148, 190, 26);
  g.fill();
  g.stroke();
  // brine line
  g.strokeStyle = 'rgba(36,49,43,0.55)';
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(-68, 84);
  g.quadraticCurveTo(0, 92, 68, 84);
  g.stroke();
  // plums
  g.strokeStyle = '#24312B';
  g.lineWidth = 4;
  for (const p of [[-26, 130, 23], [24, 146, 21], [-2, 182, 22]]) {
    g.beginPath();
    g.arc(p[0], p[1], p[2], 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.moveTo(p[0], p[1] - p[2]);
    g.lineTo(p[0] + 5, p[1] - p[2] - 10);
    g.stroke();
  }
  // bubbles
  g.lineWidth = 3;
  for (const b of [[-44, 104, 6], [40, 112, 5], [8, 108, 4], [52, 190, 5]]) {
    g.beginPath();
    g.arc(b[0], b[1], b[2], 0, Math.PI * 2);
    g.stroke();
  }
  // lid + clamp
  g.lineWidth = 5;
  roundRect(g, -82, -6, 164, 26, 10);
  g.stroke();
  g.beginPath();
  g.arc(0, -6, 62, Math.PI, 0);
  g.stroke();
  g.beginPath();
  g.moveTo(-84, 8);
  g.quadraticCurveTo(-110, 26, -84, 40);
  g.moveTo(84, 8);
  g.quadraticCurveTo(110, 26, 84, 40);
  g.stroke();
  g.restore();

  g.font = `600 22px ${F_MONO}`;
  g.fillStyle = '#7B8C82';
  g.textAlign = 'center';
  g.fillText('25', mid + W / 4, 1232);
  g.textAlign = 'left';

  /* ------------------------------------------------ gutter & edges */
  // centre gutter shadow
  const gut = g.createLinearGradient(mid - 110, 0, mid + 110, 0);
  gut.addColorStop(0, 'rgba(16,24,20,0)');
  gut.addColorStop(0.42, 'rgba(16,24,20,0.1)');
  gut.addColorStop(0.5, 'rgba(12,18,15,0.34)');
  gut.addColorStop(0.58, 'rgba(16,24,20,0.1)');
  gut.addColorStop(1, 'rgba(16,24,20,0)');
  g.fillStyle = gut;
  g.fillRect(mid - 110, 0, 220, H);

  addGrain(g, W, H, 4, 632);
  edgeShade(g, W, H, 0.14, 0.03);
  // stacking of page edges on the outer rim
  g.fillStyle = 'rgba(27,36,32,0.16)';
  g.fillRect(0, 0, 6, H);
  g.fillRect(W - 6, 0, 6, H);
  clipRoundCorners(g, W, H, 18);
  return c;
}

