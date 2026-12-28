// Brass recipe index tin: engraved lid, felt cavity, six recipe cards (front + back).
import { makeCanvas, rng, roundRect, clipRoundCorners, addGrain, addFibres, addBlotches, edgeShade, spacedText, wrapText, hexA } from './canvas.js';
import { PALETTE, RECIPES, PERSON } from '../data/content.js';

const F_DISPLAY = "'Fraunces', Georgia, serif";
const F_UI = "'Manrope', system-ui, sans-serif";
const F_MONO = "'JetBrains Mono', ui-monospace, monospace";
const F_HAND = "'Caveat', 'Segoe Script', cursive";

export const CARD_CANVAS = { W: 900, H: 1200 };

function fitText(g, text, maxW) {
  let t = String(text);
  if (g.measureText(t).width <= maxW) return t;
  while (t.length > 4 && g.measureText(t + '…').width > maxW) t = t.slice(0, -1);
  return t.trimEnd() + '…';
}

// ------------------------------------------------------------------- lid

export function buildLid() {
  const W = 1024;
  const H = 1312;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  // brushed brass field
  const base = g.createLinearGradient(0, 0, W, H);
  base.addColorStop(0, '#C49C5C');
  base.addColorStop(0.35, '#AD8646');
  base.addColorStop(0.65, '#C29A58');
  base.addColorStop(1, '#9C773B');
  g.fillStyle = base;
  g.fillRect(0, 0, W, H);
  const r = rng(190);
  for (let i = 0; i < 1400; i += 1) {
    const y = r() * H;
    g.strokeStyle = r() > 0.5 ? 'rgba(255,236,196,0.07)' : 'rgba(58,40,14,0.07)';
    g.lineWidth = 0.7 + r() * 1.2;
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(W, y + (r() - 0.5) * 5);
    g.stroke();
  }
  addBlotches(g, W, H, { count: 22, seed: 191, colors: ['rgba(36,24,8,0.08)', 'rgba(255,236,196,0.07)', 'rgba(200,117,74,0.08)'], rMin: 0.08, rMax: 0.3 });

  // engraved borders
  g.strokeStyle = 'rgba(54,38,14,0.66)';
  g.lineWidth = 6;
  roundRect(g, 42, 42, W - 84, H - 84, 36);
  g.stroke();
  g.lineWidth = 2;
  roundRect(g, 64, 64, W - 128, H - 128, 26);
  g.stroke();

  // rivets in the four corners
  const rivet = (x, y) => {
    const gr = g.createRadialGradient(x - 6, y - 6, 1, x, y, 22);
    gr.addColorStop(0, '#f0dca8');
    gr.addColorStop(0.45, '#b48c48');
    gr.addColorStop(1, '#5c4218');
    g.fillStyle = gr;
    g.beginPath();
    g.arc(x, y, 20, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(40,26,8,0.55)';
    g.lineWidth = 3;
    g.stroke();
  };
  rivet(108, 108);
  rivet(W - 108, 108);
  rivet(108, H - 108);
  rivet(W - 108, H - 108);

  // engraved wordmark (light offset first, then dark)
  const engrave = (text, x, y, font, spacing) => {
    g.font = font;
    g.textBaseline = 'alphabetic';
    g.fillStyle = 'rgba(255,236,196,0.34)';
    spacedText(g, text, x + 3, y + 4, spacing, 'center');
    g.fillStyle = 'rgba(46,32,10,0.84)';
    spacedText(g, text, x, y, spacing, 'center');
  };
  engrave('MATTEO FERRETTI', W / 2, 318, `600 82px ${F_DISPLAY}`, 4);
  g.strokeStyle = 'rgba(54,38,14,0.5)';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(150, 362);
  g.lineTo(W - 150, 362);
  g.stroke();
  engrave('RECIPES · MILANO', W / 2, 424, `600 40px ${F_MONO}`, 9);

  // hammered copper medallion
  const mx = W / 2;
  const my = 748;
  const med = g.createRadialGradient(mx - 60, my - 70, 20, mx, my, 200);
  med.addColorStop(0, '#E5A27C');
  med.addColorStop(0.45, PALETTE.copper);
  med.addColorStop(1, '#7C4024');
  g.fillStyle = med;
  g.beginPath();
  g.arc(mx, my, 188, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = 'rgba(46,30,10,0.62)';
  g.lineWidth = 8;
  g.stroke();
  g.strokeStyle = 'rgba(255,226,190,0.42)';
  g.lineWidth = 3;
  g.beginPath();
  g.arc(mx, my, 164, 0, Math.PI * 2);
  g.stroke();
  g.setLineDash([8, 9]);
  g.strokeStyle = 'rgba(255,236,210,0.55)';
  g.lineWidth = 2.5;
  g.beginPath();
  g.arc(mx, my, 146, 0, Math.PI * 2);
  g.stroke();
  g.setLineDash([]);
  g.fillStyle = '#F6EAE0';
  g.font = `600 150px ${F_DISPLAY}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('MF', mx, my - 12);
  g.font = `600 40px ${F_MONO}`;
  g.fillStyle = 'rgba(255,236,214,0.9)';
  g.fillText('· 26 ·', mx, my + 96);
  // hammer dots on the medallion
  const r2 = rng(193);
  for (let i = 0; i < 46; i += 1) {
    const a = r2() * Math.PI * 2;
    const rad = 40 + r2() * 128;
    g.fillStyle = r2() > 0.5 ? 'rgba(255,236,214,0.12)' : 'rgba(60,26,10,0.12)';
    g.beginPath();
    g.arc(mx + Math.cos(a) * rad, my + Math.sin(a) * rad, 5 + r2() * 9, 0, Math.PI * 2);
    g.fill();
  }
  g.textAlign = 'left';
  g.textBaseline = 'alphabetic';

  // engraved fennel frond under the medallion
  g.save();
  g.translate(W / 2, 1086);
  g.strokeStyle = 'rgba(46,32,10,0.62)';
  g.lineCap = 'round';
  g.lineWidth = 5;
  g.beginPath();
  g.moveTo(0, 24);
  g.lineTo(0, -96);
  g.stroke();
  for (let i = 0; i < 7; i += 1) {
    const t = i / 6;
    const y = -20 - t * 74;
    const len = 86 - t * 48;
    for (const s of [-1, 1]) {
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(0, y);
      g.quadraticCurveTo(s * len * 0.55, y - 22, s * len, y - 46 + t * 16);
      g.stroke();
      g.lineWidth = 2.4;
      g.beginPath();
      g.moveTo(s * len * 0.45, y - 14);
      g.lineTo(s * len * 0.62, y - 36);
      g.moveTo(s * len * 0.7, y - 26);
      g.lineTo(s * len * 0.86, y - 52);
      g.stroke();
    }
  }
  g.restore();

  engrave('CORTILE SALUMI · MILANO', W / 2, 1206, `600 30px ${F_MONO}`, 5);

  // fine scratches from years of service
  const r3 = rng(194);
  for (let i = 0; i < 36; i += 1) {
    const x = r3() * W;
    const y = r3() * H;
    const a = r3() * Math.PI;
    const l = 20 + r3() * 80;
    g.strokeStyle = `rgba(255,238,200,${0.05 + r3() * 0.07})`;
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
    g.stroke();
  }
  addGrain(g, W, H, 5, 195);
  clipRoundCorners(g, W, H, 34);
  edgeShade(g, W, H, 0.2, 0.03);
  return c;
}

// ---------------------------------------------------------------- cavity

export function buildCavity() {
  const W = 512;
  const H = 660;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#1C2420';
  g.fillRect(0, 0, W, H);
  addBlotches(g, W, H, { count: 16, seed: 210, colors: ['rgba(80,100,90,0.14)', 'rgba(0,0,0,0.3)'], rMin: 0.12, rMax: 0.4 });
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, 'rgba(0,0,0,0.5)');
  gr.addColorStop(0.25, 'rgba(0,0,0,0)');
  gr.addColorStop(1, 'rgba(0,0,0,0.22)');
  g.fillStyle = gr;
  g.fillRect(0, 0, W, H);
  addGrain(g, W, H, 7, 211);
  return c;
}

// ------------------------------------------------------------------ cards

export function buildCardFront(recipe) {
  const { W, H } = CARD_CANVAS;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  const accent = recipe.accent;

  // butcher-linen card stock
  g.fillStyle = PALETTE.linen;
  g.fillRect(0, 0, W, H);
  g.save();
  for (let y = 0; y < H; y += 14) {
    g.fillStyle = 'rgba(27,36,32,0.016)';
    g.fillRect(0, y, W, 1.5);
  }
  g.restore();
  addFibres(g, W, H, { count: 520, seed: 420 + Number(recipe.no), alpha: 0.05, len: 26, light: '#ffffff', dark: '#33433a' });

  // accent binding strip on the left edge
  g.fillStyle = accent;
  g.fillRect(0, 0, 20, H);
  g.fillStyle = 'rgba(27,36,32,0.22)';
  g.fillRect(20, 0, 2, H);

  // number plate
  roundRect(g, 56, 52, 112, 112, 24);
  g.fillStyle = '#1B2420';
  g.fill();
  g.fillStyle = PALETTE.linen;
  g.font = `600 58px ${F_DISPLAY}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(recipe.no, 112, 112);
  g.textAlign = 'left';
  g.textBaseline = 'alphabetic';

  // kind + season beside the plate
  g.font = `600 27px ${F_MONO}`;
  g.fillStyle = accent;
  g.fillText(recipe.kind, 194, 100);
  g.font = `600 23px ${F_UI}`;
  g.fillStyle = '#586A60';
  g.fillText(recipe.seasonShort !== recipe.season ? `${recipe.season} · ${recipe.seasonShort}` : recipe.season, 194, 140);

  // dish name
  let y = 214;
  g.font = `600 78px ${F_DISPLAY}`;
  g.fillStyle = '#16201B';
  y = wrapText(g, recipe.name, 56, y + 68, 790, 84, 2);
  y -= 12;

  // rule with an accent dash
  g.strokeStyle = 'rgba(27,36,32,0.2)';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(56, y + 18);
  g.lineTo(844, y + 18);
  g.stroke();
  g.strokeStyle = accent;
  g.lineWidth = 7;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(59, y + 18);
  g.lineTo(178, y + 18);
  g.stroke();
  y += 44;

  // the note, in Matteo's hand
  g.font = `600 43px ${F_HAND}`;
  g.fillStyle = accent === PALETTE.walnut ? '#5A3B27' : accent;
  y = wrapText(g, recipe.note, 56, y + 34, 780, 49, 2);
  y += 6;

  // yield + time
  g.font = `500 23px ${F_MONO}`;
  g.fillStyle = '#586A60';
  g.fillText(fitText(g, `${recipe.serves}  ·  ${recipe.prep}`, 788), 56, y + 30);
  y += 50;

  // the first five ingredients — enough to cook from the tin
  g.font = `500 28px ${F_UI}`;
  const items = recipe.ingredients.slice(0, 5);
  items.forEach((it, i) => {
    const ry = y + 46 + i * 58;
    g.strokeStyle = 'rgba(27,36,32,0.1)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(56, ry + 18);
    g.lineTo(844, ry + 18);
    g.stroke();
    g.font = `600 25px ${F_MONO}`;
    g.fillStyle = accent === PALETTE.walnut ? '#5A3B27' : accent;
    g.fillText(fitText(g, it.q, 138), 56, ry);
    g.font = `500 28px ${F_UI}`;
    g.fillStyle = '#24312B';
    g.fillText(fitText(g, it.t, 610), 216, ry);
  });

  // pairing line above the binding strip
  g.font = `600 34px ${F_HAND}`;
  g.fillStyle = '#43544A';
  g.fillText(fitText(g, `Pairs with — ${recipe.pairing}`, 620), 56, 1068);

  // copper index stamp
  const sx = 790;
  const sy = 1074;
  g.strokeStyle = PALETTE.copper;
  g.lineWidth = 7;
  g.beginPath();
  g.arc(sx, sy, 62, 0, Math.PI * 2);
  g.stroke();
  g.setLineDash([5, 6]);
  g.lineWidth = 2.5;
  g.beginPath();
  g.arc(sx, sy, 50, 0, Math.PI * 2);
  g.stroke();
  g.setLineDash([]);
  g.fillStyle = '#8E4A2A';
  g.font = `600 46px ${F_DISPLAY}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('MF', sx, sy - 4);
  g.font = `600 16px ${F_MONO}`;
  g.fillText('26', sx, sy + 32);
  g.textAlign = 'left';
  g.textBaseline = 'alphabetic';

  // binding strip with two copper eyelets
  g.fillStyle = 'rgba(27,36,32,0.07)';
  g.fillRect(0, H - 84, W, 84);
  g.fillStyle = 'rgba(27,36,32,0.18)';
  g.fillRect(0, H - 84, W, 2);
  for (const ex of [318, 582]) {
    g.beginPath();
    g.arc(ex, H - 42, 21, 0, Math.PI * 2);
    g.fillStyle = '#232B27';
    g.fill();
    g.strokeStyle = PALETTE.copper;
    g.lineWidth = 9;
    g.beginPath();
    g.arc(ex, H - 42, 20, 0, Math.PI * 2);
    g.stroke();
    g.strokeStyle = 'rgba(255,220,190,0.5)';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(ex, H - 42, 15, Math.PI * 1.05, Math.PI * 1.7);
    g.stroke();
  }

  addGrain(g, W, H, 5, 430 + Number(recipe.no));
  edgeShade(g, W, H, 0.1, 0.04);
  clipRoundCorners(g, W, H, 30);
  return c;
}

export function buildCardBack() {
  const W = 450;
  const H = 600;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#E2E9E4';
  g.fillRect(0, 0, W, H);
  g.save();
  for (let i = -H; i < W + H; i += 18) {
    g.strokeStyle = 'rgba(27,36,32,0.035)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(i, 0);
    g.lineTo(i + H * 0.5, H);
    g.stroke();
  }
  g.restore();
  addFibres(g, W, H, { count: 260, seed: 441, alpha: 0.05, len: 22 });
  g.strokeStyle = 'rgba(27,36,32,0.16)';
  g.lineWidth = 3;
  roundRect(g, 22, 22, W - 44, H - 44, 20);
  g.stroke();
  // copper stamp
  g.strokeStyle = PALETTE.copper;
  g.lineWidth = 7;
  g.beginPath();
  g.arc(W / 2, 264, 78, 0, Math.PI * 2);
  g.stroke();
  g.setLineDash([6, 7]);
  g.lineWidth = 2.5;
  g.beginPath();
  g.arc(W / 2, 264, 62, 0, Math.PI * 2);
  g.stroke();
  g.setLineDash([]);
  g.fillStyle = '#8E4A2A';
  g.font = `600 58px ${F_DISPLAY}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('MF', W / 2, 258);
  g.font = `600 18px ${F_MONO}`;
  g.fillText('· 26 ·', W / 2, 308);
  g.textBaseline = 'alphabetic';
  g.fillStyle = '#586A60';
  g.font = `600 17px ${F_MONO}`;
  spacedText(g, 'RECIPE INDEX', W / 2, 400, 5, 'center');
  g.font = `600 30px ${F_HAND}`;
  g.fillStyle = '#43544A';
  g.fillText(PERSON.name, W / 2, 446);
  // eyelets at the binding edge
  for (const ex of [159, 291]) {
    g.beginPath();
    g.arc(ex, H - 42, 16, 0, Math.PI * 2);
    g.fillStyle = '#232B27';
    g.fill();
    g.strokeStyle = PALETTE.copper;
    g.lineWidth = 7;
    g.beginPath();
    g.arc(ex, H - 42, 15, 0, Math.PI * 2);
    g.stroke();
  }
  addGrain(g, W, H, 5, 442);
  edgeShade(g, W, H, 0.12, 0.05);
  clipRoundCorners(g, W, H, 16);
  return c;
}

export { RECIPES };
