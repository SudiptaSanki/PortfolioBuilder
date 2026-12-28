// Smaller procedural textures: the tracing-paper sketch on the vellum stack, the redline
// contact card, the triangular scale ruler, the steel ruler, the plinth, the folded site
// sheet, brass / timber / foam surfaces.
import { makeCanvas, rng, addGrain, addFibres } from './canvas.js';

const mono = (px, w = 500) => `${w} ${px}px "JetBrains Mono", monospace`;
const serif = (px, w = 600) => `${w} ${px}px "Fraunces", Georgia, serif`;
const hand = (px, w = 600) => `${w} ${px}px "Caveat", cursive`;

/* ------------------------------------------------- tracing paper top sheet */
export function makeVellumSketch() {
  const W = 900, H = 1089;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#F4F5F1';
  g.fillRect(0, 0, W, H);
  // faint blue-grey tint pools like thin paper
  const r = rng(71);
  for (let i = 0; i < 14; i += 1) {
    const x = r() * W, y = r() * H, rad = 160 + r() * 300;
    const rg = g.createRadialGradient(x, y, 0, x, y, rad);
    rg.addColorStop(0, 'rgba(180,196,208,0.14)');
    rg.addColorStop(1, 'rgba(180,196,208,0)');
    g.fillStyle = rg;
    g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  addFibres(g, W, H, { count: 260, seed: 5, light: '#ffffff', dark: '#7a8a96', alpha: 0.08, len: 34 });

  const ink = 'rgba(38,58,80,0.62)';
  const faint = 'rgba(38,58,80,0.26)';

  // registration corners
  g.strokeStyle = faint;
  g.lineWidth = 1.4;
  const corner = (x, y, dx, dy) => {
    g.beginPath(); g.moveTo(x + dx * 34, y); g.lineTo(x, y); g.lineTo(x, y + dy * 34); g.stroke();
  };
  corner(44, 44, 1, 1); corner(W - 44, 44, -1, 1); corner(44, H - 44, 1, -1); corner(W - 44, H - 44, -1, -1);

  // header
  g.fillStyle = 'rgba(27,44,61,0.78)';
  g.font = serif(46, 600);
  g.textAlign = 'left';
  g.textBaseline = 'alphabetic';
  g.fillText('Practice & Awards', 70, 132);
  g.font = mono(16, 600);
  g.fillStyle = 'rgba(160,120,40,0.95)';
  g.fillText('KAGAWA ATELIER  ·  TRACE STUDY 03', 72, 168);
  g.strokeStyle = 'rgba(27,44,61,0.5)';
  g.lineWidth = 2;
  g.beginPath(); g.moveTo(70, 184); g.lineTo(W - 70, 184); g.stroke();

  // roof plan pencil sketch: pavilion roof with hip lines
  const cx = 450, cy = 470;
  g.strokeStyle = ink;
  g.lineWidth = 2.4;
  g.strokeRect(cx - 240, cy - 170, 480, 340);
  g.lineWidth = 2;
  g.strokeRect(cx - 170, cy - 110, 340, 220);
  g.lineWidth = 1.6;
  g.beginPath();
  g.moveTo(cx - 170, cy - 110); g.lineTo(cx, cy - 18); g.lineTo(cx + 170, cy - 110);
  g.moveTo(cx - 170, cy + 110); g.lineTo(cx, cy - 18); g.lineTo(cx + 170, cy + 110);
  g.stroke();
  g.beginPath();
  g.moveTo(cx - 240, cy - 170); g.lineTo(cx - 170, cy - 110);
  g.moveTo(cx + 240, cy - 170); g.lineTo(cx + 170, cy - 110);
  g.moveTo(cx - 240, cy + 170); g.lineTo(cx - 170, cy + 110);
  g.moveTo(cx + 240, cy + 170); g.lineTo(cx + 170, cy + 110);
  g.stroke();
  // dims
  g.lineWidth = 1.2;
  g.setLineDash([7, 5]);
  g.beginPath(); g.moveTo(cx - 240, cy + 205); g.lineTo(cx + 240, cy + 205); g.stroke();
  g.setLineDash([]);
  g.font = mono(17, 500);
  g.fillStyle = ink;
  g.textAlign = 'center';
  g.fillText('6 480', cx, cy + 232);
  g.save();
  g.translate(cx + 272, cy);
  g.rotate(-Math.PI / 2);
  g.fillText('4 200', 0, 0);
  g.restore();
  // grid ticks
  g.lineWidth = 1.4;
  for (let i = 0; i <= 5; i += 1) {
    const x = cx - 240 + (480 / 5) * i;
    g.beginPath(); g.moveTo(x, cy - 186); g.lineTo(x, cy - 170); g.stroke();
    g.beginPath(); g.moveTo(x, cy + 170); g.lineTo(x, cy + 186); g.stroke();
  }

  // small pencil section sketch lower left
  g.strokeStyle = ink;
  g.lineWidth = 1.8;
  g.beginPath();
  g.moveTo(80, 860); g.lineTo(80, 790); g.lineTo(170, 748); g.lineTo(260, 790); g.lineTo(260, 860);
  g.stroke();
  g.beginPath(); g.moveTo(120, 860); g.lineTo(120, 800); g.lineTo(170, 776); g.lineTo(220, 800); g.lineTo(220, 860); g.stroke();
  g.lineWidth = 1.2;
  g.beginPath(); g.moveTo(60, 860); g.lineTo(280, 860); g.stroke();

  // handwritten notes
  g.fillStyle = 'rgba(46,70,96,0.8)';
  g.font = hand(34, 600);
  g.textAlign = 'left';
  g.fillText('roof pitch 5.5 / 10', 560, 760);
  g.fillText('engawa +450', 560, 806);
  g.fillText('eaves 900 overhang', 560, 852);
  g.fillText('north light from above', 80, 940);
  // little arrow + underline
  g.strokeStyle = 'rgba(46,70,96,0.7)';
  g.lineWidth = 2.4;
  g.beginPath(); g.moveTo(540, 778); g.quadraticCurveTo(600, 770, 640, 790); g.stroke();
  g.beginPath(); g.moveTo(552, 748); g.quadraticCurveTo(640, 754, 746, 742); g.stroke();

  // brass stamp
  g.save();
  g.translate(W - 120, H - 120);
  g.rotate(-0.12);
  g.strokeStyle = 'rgba(212,168,75,0.85)';
  g.lineWidth = 3;
  g.beginPath(); g.arc(0, 0, 56, 0, Math.PI * 2); g.stroke();
  g.fillStyle = 'rgba(212,168,75,0.9)';
  g.font = mono(15, 700);
  g.textAlign = 'center';
  g.fillText('KA', 0, -2);
  g.fillText('165', 0, 16);
  g.restore();

  addGrain(g, W, H, 4, 71);
  return c;
}

/* ----------------------------------------------------------- redline card */
export function makeRedlineCard() {
  const W = 1088, H = 664;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#F5F6F8');
  grad.addColorStop(1, '#E9ECEF');
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  addFibres(g, W, H, { count: 240, seed: 12, light: '#ffffff', dark: '#8090a0', alpha: 0.07, len: 30 });

  const ink = '#162332';
  const soft = 'rgba(22,35,50,0.62)';
  const verm = '#E04A32';
  const brass = '#B58A33';

  // printed border + corner crop marks
  g.strokeStyle = 'rgba(22,35,50,0.75)';
  g.lineWidth = 3;
  g.strokeRect(26, 26, W - 52, H - 52);
  g.strokeStyle = verm;
  g.lineWidth = 2.4;
  g.strokeRect(38, 38, W - 76, H - 76);

  // header
  g.fillStyle = ink;
  g.font = serif(54, 600);
  g.textAlign = 'left';
  g.textBaseline = 'alphabetic';
  g.fillText('Kagawa Atelier', 74, 122);
  g.font = mono(19, 600);
  g.fillStyle = brass;
  g.fillText('RESIDENTIAL & CIVIC ARCHITECTURE  —  KYOTO / OSAKA', 76, 158);
  g.strokeStyle = 'rgba(22,35,50,0.4)';
  g.lineWidth = 1.6;
  g.beginPath(); g.moveTo(74, 180); g.lineTo(W - 74, 180); g.stroke();

  // the name
  g.fillStyle = ink;
  g.font = serif(104, 600);
  g.fillText('Toma', 70, 330);
  g.fillText('Kagawa', 70, 428);
  g.font = mono(22, 600);
  g.fillStyle = soft;
  g.fillText('ARCHITECT  ·  PRINCIPAL  ·  FIRST-CLASS REGISTERED 26-1650', 76, 470);

  // email line (printed)
  g.fillStyle = ink;
  g.font = mono(30, 600);
  g.fillText('desk@tomakagawa.example', 76, 556);
  g.font = mono(18, 500);
  g.fillStyle = soft;
  g.fillText('REPLIES WITHIN TWO WORKING DAYS  ·  STUDIO VISITS BY APPOINTMENT', 76, 594);

  // tiny printed plan on the right
  g.save();
  g.translate(760, 250);
  g.strokeStyle = 'rgba(22,35,50,0.72)';
  g.lineWidth = 2.6;
  g.strokeRect(0, 0, 250, 180);
  g.beginPath(); g.moveTo(0, 48); g.lineTo(250, 48); g.moveTo(0, 132); g.lineTo(250, 132); g.moveTo(48, 0); g.lineTo(48, 180); g.moveTo(202, 0); g.lineTo(202, 180); g.stroke();
  g.lineWidth = 1.2;
  g.strokeStyle = 'rgba(22,35,50,0.45)';
  g.strokeRect(68, 64, 114, 52);
  for (let i = 0; i < 5; i += 1) { g.beginPath(); g.arc(80 + i * 22, 90, 6, 0, Math.PI * 2); g.stroke(); }
  g.restore();
  g.save();
  g.translate(885, 470);
  g.fillStyle = soft;
  g.font = mono(16, 600);
  g.textAlign = 'center';
  g.fillText('KAMO TIMBER LIBRARY  ·  A-101', 0, 0);
  g.restore();

  // ---- redline pen marks ----
  g.save();
  g.strokeStyle = verm;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  // thick double circle around the email
  g.lineWidth = 5;
  g.beginPath(); g.ellipse(420, 546, 392, 44, -0.012, 0.05, Math.PI * 2 - 0.1); g.stroke();
  g.lineWidth = 3;
  g.beginPath(); g.ellipse(414, 554, 400, 48, 0.01, Math.PI * 0.1, Math.PI * 2 - 0.02); g.stroke();
  // arrow to the circle
  g.lineWidth = 4;
  g.beginPath(); g.moveTo(946, 624); g.quadraticCurveTo(880, 614, 822, 590); g.stroke();
  g.beginPath(); g.moveTo(846, 606); g.lineTo(820, 588); g.lineTo(850, 578); g.stroke();
  g.restore();
  g.save();
  g.fillStyle = verm;
  g.font = hand(42, 700);
  g.textAlign = 'left';
  g.fillText('REV C — email here, not the studio line', 566, 646);
  g.restore();
  // small check and strike
  g.save();
  g.strokeStyle = verm;
  g.lineWidth = 4.5;
  g.lineCap = 'round';
  g.beginPath(); g.moveTo(960, 122); g.lineTo(984, 148); g.lineTo(1030, 86); g.stroke();
  g.restore();
  // redline cloud around the tiny plan
  g.save();
  g.strokeStyle = verm;
  g.lineWidth = 2.6;
  g.setLineDash([]);
  const bx = 742, by = 226, bw = 286, bh = 228, rr = 10;
  g.beginPath();
  for (let x = bx + bw - rr; x > bx + 4; x -= 2 * rr) { g.moveTo(x + rr, by); g.arc(x, by, rr, 0, Math.PI, true); }
  for (let y = by + rr; y < by + bh - 4; y += 2 * rr) { g.moveTo(bx, y - rr); g.arc(bx, y, rr, Math.PI * 1.5, Math.PI * 0.5, false); }
  for (let x = bx + rr; x < bx + bw - 4; x += 2 * rr) { g.moveTo(x - rr, by + bh); g.arc(x, by + bh, rr, Math.PI, 0, false); }
  for (let y = by + bh - rr; y > by + 4; y -= 2 * rr) { g.moveTo(bx + bw, y + rr); g.arc(bx + bw, y, rr, Math.PI * 0.5, Math.PI * 1.5, false); }
  g.stroke();
  g.restore();
  // stamp bottom-right
  g.save();
  g.translate(972, 606);
  g.rotate(-0.07);
  g.strokeStyle = verm;
  g.lineWidth = 3.4;
  g.strokeRect(-96, -26, 192, 52);
  g.fillStyle = verm;
  g.font = mono(21, 800);
  g.textAlign = 'center';
  g.fillText('REDLINE · 165', 0, 8);
  g.restore();
  // underline flourish under name
  g.save();
  g.strokeStyle = verm;
  g.lineWidth = 3;
  g.beginPath(); g.moveTo(72, 448); g.quadraticCurveTo(300, 462, 520, 446); g.stroke();
  g.restore();

  addGrain(g, W, H, 4, 190);
  return c;
}

/* ------------------------------------------ back of a rolled blueprint sheet */
// The outside of a rolled sheet shows the paper's back. u = 0.70..1.0 is the outer wrap,
// so the printed title strip lives there, pre-mirrored so it reads correctly from outside.
export function makeRollBack(index, title, drawing, scale) {
  const W = 1024, H = 768;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  const blue = index === 0;
  g.fillStyle = blue ? '#1A3858' : '#ECEFF2';
  g.fillRect(0, 0, W, H);
  if (blue) {
    g.strokeStyle = 'rgba(140,196,235,0.07)';
    g.lineWidth = 1;
    g.beginPath();
    for (let x = 0; x <= W; x += 32) { g.moveTo(x, 0); g.lineTo(x, H); }
    for (let y = 0; y <= H; y += 32) { g.moveTo(0, y); g.lineTo(W, y); }
    g.stroke();
  } else {
    addFibres(g, W, H, { count: 220, seed: 40 + index, light: '#ffffff', dark: '#7c8c9c', alpha: 0.07, len: 30 });
    g.strokeStyle = 'rgba(40,64,90,0.08)';
    g.lineWidth = 1;
    g.beginPath();
    for (let x = 0; x <= W; x += 48) { g.moveTo(x, 0); g.lineTo(x, H); }
    for (let y = 0; y <= H; y += 48) { g.moveTo(0, y); g.lineTo(W, y); }
    g.stroke();
  }
  // title strip on the outer wrap
  const x0 = 0.755 * W, x1 = 0.885 * W;
  if (blue) {
    g.fillStyle = 'rgba(242,244,247,0.96)';
    g.fillRect(x0, 0, x1 - x0, H);
    g.fillStyle = '#1B3A5B';
    g.fillRect(x0, 54, x1 - x0, 4);
    g.fillRect(x0, H - 58, x1 - x0, 4);
  } else {
    g.strokeStyle = 'rgba(20,38,58,0.5)';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(x0 + 4, 20); g.lineTo(x0 + 4, H - 20);
    g.moveTo(x1 - 4, 20); g.lineTo(x1 - 4, H - 20);
    g.stroke();
  }
  // pre-mirrored label reading along the roll
  const cx = (x0 + x1) / 2;
  g.save();
  g.translate(cx, H / 2);
  g.rotate(-Math.PI / 2);
  g.scale(-1, 1);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#14263A';
  g.font = serif(38, 600);
  g.fillText(title, 0, -40);
  g.font = mono(19, 700);
  g.fillStyle = blue ? '#9A7223' : '#C33C25';
  g.fillText(`${drawing}  ·  ${scale}  ·  TK-26-165`, 0, 4);
  g.font = mono(15, 500);
  g.fillStyle = 'rgba(20,38,58,0.66)';
  g.fillText('KAGAWA ATELIER — KAMO TIMBER LIBRARY', 0, 44);
  g.restore();
  return c;
}

/* ------------------------------------------- triangular scale ruler strip */
// 3 columns (one per face) × v = along the ruler length
export function makeScaleRulerStrip() {
  const W = 1536, H = 128;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#F2F4F6';
  g.fillRect(0, 0, W, H);
  const labels = ['1:100', '1:200', '1:50'];
  for (let f = 0; f < 3; f += 1) {
    const x0 = f * 512;
    g.save();
    g.beginPath(); g.rect(x0, 0, 512, H); g.clip();
    g.fillStyle = '#F4F6F8';
    g.fillRect(x0, 0, 512, H);
    // centre groove
    g.fillStyle = 'rgba(22,35,50,0.22)';
    g.fillRect(x0 + 190, 0, 5, H);
    g.fillRect(x0 + 318, 0, 5, H);
    // ticks along H (length)
    g.strokeStyle = '#16233A';
    for (let y = 12; y <= H - 12; y += 4) {
      const major = (y - 12) % 40 === 0;
      const mid = (y - 12) % 20 === 0;
      const len = major ? 44 : mid ? 30 : 18;
      g.lineWidth = major ? 2.6 : 1.4;
      g.beginPath(); g.moveTo(x0 + 58, y); g.lineTo(x0 + 58 + len, y); g.stroke();
      g.beginPath(); g.moveTo(x0 + 512 - 58, y); g.lineTo(x0 + 512 - 58 - len, y); g.stroke();
    }
    g.fillStyle = '#16233A';
    g.font = mono(21, 700);
    g.textAlign = 'center';
    for (let y = 12; y <= H - 12; y += 40) {
      const n = (y - 12) / 40;
      g.save();
      g.translate(x0 + 128, y + 16);
      g.rotate(-Math.PI / 2);
      g.fillText(String(n), 0, 0);
      g.restore();
      g.save();
      g.translate(x0 + 512 - 128, y + 16);
      g.rotate(-Math.PI / 2);
      g.fillText(String(n), 0, 0);
      g.restore();
    }
    g.font = mono(17, 700);
    g.fillStyle = 'rgba(224,74,50,0.9)';
    g.save();
    g.translate(x0 + 256, 30);
    g.rotate(-Math.PI / 2);
    g.fillText(labels[f], 0, 0);
    g.restore();
    g.restore();
  }
  return c;
}

/* ------------------------------------------------------------ steel ruler */
export function makeSteelRuler() {
  const W = 1024, H = 104;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#D7DDE3');
  grad.addColorStop(0.35, '#F2F5F8');
  grad.addColorStop(0.65, '#C9D1D9');
  grad.addColorStop(1, '#AEB8C2');
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  const r = rng(55);
  for (let i = 0; i < 220; i += 1) {
    g.strokeStyle = r() > 0.5 ? 'rgba(255,255,255,0.14)' : 'rgba(40,60,80,0.08)';
    g.lineWidth = 1;
    const y = r() * H;
    g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + (r() - 0.5) * 2); g.stroke();
  }
  g.fillStyle = '#16233A';
  g.font = mono(20, 700);
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  for (let i = 0; i <= 270; i += 1) {
    const x = 22 + (i / 270) * (W - 44);
    const major = i % 10 === 0;
    const mid = i % 5 === 0;
    g.strokeStyle = '#16233A';
    g.lineWidth = major ? 2.4 : 1.3;
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, major ? 40 : mid ? 28 : 18); g.stroke();
    if (major) g.fillText(String(i / 10), x, 62);
  }
  g.fillStyle = 'rgba(22,35,50,0.5)';
  g.font = mono(15, 600);
  g.textAlign = 'right';
  g.fillText('STAINLESS · mm', W - 12, H - 10);
  return c;
}

/* --------------------------------------------------------- plinth & plaque */
export function makePlinthTop() {
  const W = 1024, H = 788;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#2E2823';
  g.fillRect(0, 0, W, H);
  const r = rng(88);
  // smoked oak grain
  for (let i = 0; i < 190; i += 1) {
    const y = r() * H;
    g.strokeStyle = r() > 0.45 ? 'rgba(120,96,72,0.18)' : 'rgba(10,8,6,0.28)';
    g.lineWidth = 1 + r() * 2.6;
    g.beginPath();
    g.moveTo(0, y);
    for (let x = 0; x <= W; x += 80) g.lineTo(x, y + Math.sin(x * 0.006 + i) * 5 + (r() - 0.5) * 3);
    g.stroke();
  }
  // darken edges
  const gx = g.createLinearGradient(0, 0, W, 0);
  gx.addColorStop(0, 'rgba(0,0,0,0.4)'); gx.addColorStop(0.08, 'rgba(0,0,0,0)'); gx.addColorStop(0.92, 'rgba(0,0,0,0)'); gx.addColorStop(1, 'rgba(0,0,0,0.4)');
  g.fillStyle = gx; g.fillRect(0, 0, W, H);
  // brass inlay frame
  g.strokeStyle = 'rgba(212,168,75,0.85)';
  g.lineWidth = 5;
  g.strokeRect(18, 18, W - 36, H - 36);
  addGrain(g, W, H, 5, 88);
  return c;
}

export function makePlaque() {
  const W = 768, H = 128;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#E2BC66');
  grad.addColorStop(0.45, '#C99A3F');
  grad.addColorStop(1, '#A87C2B');
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  const r = rng(9);
  for (let i = 0; i < 70; i += 1) {
    g.strokeStyle = r() > 0.5 ? 'rgba(255,240,200,0.14)' : 'rgba(60,40,10,0.12)';
    g.lineWidth = 1;
    const y = r() * H;
    g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + (r() - 0.5) * 3); g.stroke();
  }
  g.strokeStyle = 'rgba(60,42,12,0.7)';
  g.lineWidth = 5;
  g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = 'rgba(46,32,10,0.9)';
  g.font = mono(34, 700);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('KAGAWA ATELIER', W / 2, 46);
  g.font = mono(22, 600);
  g.fillText('MASSING MODEL  ·  1:200  ·  TK-26-165', W / 2, 92);
  return c;
}

/* --------------------------------------------------- folded site-paper mat */
export function makeSiteSheet() {
  const W = 896, H = 672;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#EFF1F3';
  g.fillRect(0, 0, W, H);
  // soft fold shading: 3 vertical + 2 horizontal creases
  const fold = (x0, x1) => {
    const gr = g.createLinearGradient(x0, 0, x1, 0);
    gr.addColorStop(0, 'rgba(40,60,80,0)');
    gr.addColorStop(0.46, 'rgba(40,60,80,0.16)');
    gr.addColorStop(0.5, 'rgba(255,255,255,0.85)');
    gr.addColorStop(0.54, 'rgba(40,60,80,0.16)');
    gr.addColorStop(1, 'rgba(40,60,80,0)');
    g.fillStyle = gr;
    g.fillRect(x0, 0, x1 - x0, H);
  };
  fold(W / 3 - 16, W / 3 + 16);
  fold((2 * W) / 3 - 16, (2 * W) / 3 + 16);
  const foldH = (y0, y1) => {
    const gr = g.createLinearGradient(0, y0, 0, y1);
    gr.addColorStop(0, 'rgba(40,60,80,0)');
    gr.addColorStop(0.46, 'rgba(40,60,80,0.13)');
    gr.addColorStop(0.5, 'rgba(255,255,255,0.8)');
    gr.addColorStop(0.54, 'rgba(40,60,80,0.13)');
    gr.addColorStop(1, 'rgba(40,60,80,0)');
    g.fillStyle = gr;
    g.fillRect(0, y0, W, y1 - y0);
  };
  foldH(H / 2 - 16, H / 2 + 16);
  addFibres(g, W, H, { count: 300, seed: 33, light: '#ffffff', dark: '#708090', alpha: 0.07, len: 26 });

  // faint printed site
  const ink = 'rgba(38,60,84,0.5)';
  const faint = 'rgba(38,60,84,0.24)';
  g.strokeStyle = faint;
  g.lineWidth = 1.4;
  g.setLineDash([10, 7]);
  g.strokeRect(46, 46, W - 92, H - 92);
  g.setLineDash([]);
  // river band top right
  g.fillStyle = 'rgba(120,170,210,0.16)';
  g.beginPath();
  g.moveTo(520, 40); g.bezierCurveTo(600, 120, 700, 90, 760, 190); g.lineTo(860, 250); g.lineTo(860, 40); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(90,140,185,0.45)';
  g.lineWidth = 1.6;
  for (let k = 0; k < 4; k += 1) {
    g.beginPath();
    for (let i = 0; i <= 20; i += 1) {
      const t = i / 20;
      g.lineTo(528 + t * 320 - k * 12, 44 + t * 200 + Math.sin(t * 14 + k) * 4 + k * 9);
    }
    g.stroke();
  }
  // contours
  g.strokeStyle = faint;
  g.lineWidth = 1.3;
  for (let k = 0; k < 5; k += 1) {
    g.beginPath();
    for (let i = 0; i <= 22; i += 1) {
      const t = i / 22;
      g.lineTo(60 + k * 12 + t * 150 + Math.sin(t * 8 + k) * 12, 110 + t * 420);
    }
    g.stroke();
  }
  // paths & courtyard
  g.strokeStyle = ink;
  g.lineWidth = 2;
  g.beginPath(); g.moveTo(640, 470); g.lineTo(760, 470); g.lineTo(760, 560); g.lineTo(640, 560); g.stroke();
  g.beginPath(); g.moveTo(640, 515); g.lineTo(740, 515); g.stroke();
  // footprint dashed
  g.setLineDash([9, 5]);
  g.strokeStyle = 'rgba(224,74,50,0.55)';
  g.lineWidth = 2.2;
  g.strokeRect(220, 200, 360, 260);
  g.strokeRect(280, 250, 240, 52);
  g.strokeRect(280, 356, 240, 52);
  g.setLineDash([]);
  // trees
  const r = rng(21);
  for (let i = 0; i < 12; i += 1) {
    const x = 90 + r() * 700, y = 90 + r() * 470;
    if (x > 200 && x < 600 && y > 180 && y < 480) continue;
    g.strokeStyle = 'rgba(38,60,84,0.36)';
    g.lineWidth = 1.4;
    g.beginPath(); g.arc(x, y, 10 + r() * 8, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(x, y, 3, 0, Math.PI * 2); g.stroke();
  }
  // north arrow
  g.save();
  g.translate(84, 600);
  g.strokeStyle = ink; g.lineWidth = 1.6;
  g.beginPath(); g.arc(0, 0, 20, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.moveTo(0, -16); g.lineTo(6, 8); g.lineTo(0, 3); g.lineTo(-6, 8); g.closePath(); g.fillStyle = ink; g.fill();
  g.restore();
  g.fillStyle = 'rgba(38,60,84,0.7)';
  g.font = mono(15, 600);
  g.textAlign = 'right';
  g.textBaseline = 'alphabetic';
  g.fillText('KAMO TIMBER LIBRARY  ·  SITE 1:200', W - 56, H - 56);

  addGrain(g, W, H, 4, 33);
  return c;
}

/* --------------------------------------------------- material base maps */
export function makeTimberTex() {
  const W = 256, H = 256;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#BE9160';
  g.fillRect(0, 0, W, H);
  const r = rng(45);
  for (let i = 0; i < 90; i += 1) {
    const x = r() * W;
    g.strokeStyle = r() > 0.5 ? 'rgba(230,190,140,0.28)' : 'rgba(96,62,30,0.24)';
    g.lineWidth = 0.8 + r() * 2.2;
    g.beginPath();
    g.moveTo(x, 0);
    for (let y = 0; y <= H; y += 32) g.lineTo(x + Math.sin(y * 0.04 + i) * 4 + (r() - 0.5) * 2, y);
    g.stroke();
  }
  // a few knots
  for (let i = 0; i < 3; i += 1) {
    const x = r() * W, y = r() * H;
    g.strokeStyle = 'rgba(90,56,28,0.4)';
    g.lineWidth = 1.4;
    for (let k = 1; k <= 3; k += 1) { g.beginPath(); g.ellipse(x, y, k * 4, k * 7, 0.2, 0, Math.PI * 2); g.stroke(); }
  }
  addGrain(g, W, H, 5, 45);
  return c;
}

export function makeFoamTex() {
  const W = 128, H = 128;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#F1F3F5';
  g.fillRect(0, 0, W, H);
  addGrain(g, W, H, 7, 7);
  // tiny foam pores
  const r = rng(3);
  g.fillStyle = 'rgba(120,140,158,0.22)';
  for (let i = 0; i < 260; i += 1) {
    g.beginPath();
    g.arc(r() * W, r() * H, 0.6 + r() * 0.9, 0, Math.PI * 2);
    g.fill();
  }
  return c;
}

export function makeBrassTex() {
  const W = 128, H = 128;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#C99A3F';
  g.fillRect(0, 0, W, H);
  const r = rng(19);
  for (let i = 0; i < 70; i += 1) {
    g.strokeStyle = r() > 0.5 ? 'rgba(255,235,180,0.22)' : 'rgba(80,54,12,0.18)';
    g.lineWidth = 1;
    const y = r() * H;
    g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + (r() - 0.5) * 2); g.stroke();
  }
  return c;
}

// Dark drafting table under the blueprint reading stage (far behind the desk).
export function makeStageTable() {
  const W = 1024, H = 768;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#0F1B29';
  g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(46,92,134,0.42)';
  g.lineWidth = 1.5;
  g.beginPath();
  for (let x = 0; x <= W; x += 64) { g.moveTo(x, 0); g.lineTo(x, H); }
  for (let y = 0; y <= H; y += 64) { g.moveTo(0, y); g.lineTo(W, y); }
  g.stroke();
  g.strokeStyle = 'rgba(64,120,168,0.55)';
  g.lineWidth = 2.4;
  g.beginPath();
  for (let x = 0; x <= W; x += 256) { g.moveTo(x, 0); g.lineTo(x, H); }
  for (let y = 0; y <= H; y += 256) { g.moveTo(0, y); g.lineTo(W, y); }
  g.stroke();
  const vg = g.createRadialGradient(W / 2, H / 2, 120, W / 2, H / 2, W * 0.7);
  vg.addColorStop(0, 'rgba(40,80,120,0.18)');
  vg.addColorStop(1, 'rgba(2,8,16,0.62)');
  g.fillStyle = vg;
  g.fillRect(0, 0, W, H);
  addGrain(g, W, H, 5, 61);
  return c;
}

// Dark slate backdrop behind the WebGL canvas while it warms up (also tints mobile browser chrome).
export function makeWoodDesk() {
  const W = 256, H = 256;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#0F1A26';
  g.fillRect(0, 0, W, H);
  addGrain(g, W, H, 5, 13);
  return c;
}
