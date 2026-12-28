// Paper-world textures: the sky-periwinkle PORT / FOLIO folder, its tabs, sticky notes,
// the lined Personal File index card (with the paper-clipped Polaroid) and the four
// coloured sheets that fan out of the folder. Every pixel is drawn procedurally.
import {
  makeCanvas, rng, roundRect, clipRoundCorners, addGrain, addFibres, addBlotches,
  edgeShade, spacedText, wrapText, squiggle,
} from './canvas.js';
import { SHEETS } from '../data/portfolio.js';

const INK = '#1B2A55';

/* ------------------------------------------------------------------ folder */

function drawStencilWord(ctx, word, cx, baseline, size, { color = '#1D2C56', tracking = size * 0.03, seed = 1 } = {}) {
  const r = rng(seed);
  ctx.save();
  ctx.font = `800 ${size}px "Plus Jakarta Sans", sans-serif`;
  // measure with tracking
  let tw = 0;
  for (const ch of word) tw += ctx.measureText(ch).width + tracking;
  tw -= tracking;

  const pad = 40;
  const mw = Math.ceil(tw + pad * 2);
  const mh = Math.ceil(size * 1.25);
  const mask = makeCanvas(mw, mh);
  const m = mask.getContext('2d');
  m.font = `800 ${size}px "Plus Jakarta Sans", sans-serif`;
  m.fillStyle = '#000';
  m.textBaseline = 'alphabetic';
  spacedText(m, word, mw / 2, mh * 0.83, tracking, 'center');

  // stencil bridges: horizontal slit + vertical slits leaving an island at each crossing
  m.globalCompositeOperation = 'destination-out';
  const capTop = mh * 0.83 - size * 0.72;
  const capBot = mh * 0.83;
  const slitH = Math.max(8, size * 0.034);
  const slitMid = capTop + (capBot - capTop) * 0.52;
  m.fillRect(0, slitMid - slitH / 2, mw, slitH);
  const vCount = Math.max(3, Math.round(word.length * 0.9));
  for (let i = 0; i < vCount; i += 1) {
    const vx = pad + (tw / vCount) * (i + 0.5) + (r() - 0.5) * 14;
    const vw = Math.max(7, size * 0.026);
    m.fillRect(vx - vw / 2, capTop - 10, vw, slitMid - slitH / 2 - (capTop - 10) - 12);
    m.fillRect(vx - vw / 2, slitMid + slitH / 2 + 12, vw, capBot - slitMid + 10);
  }
  // speckle erosion: little pinholes and edge nicks, like a worn stencil print
  const specks = Math.round(mw * mh * 0.00042);
  for (let i = 0; i < specks; i += 1) {
    const s = 4 + r() * 13;
    m.fillRect(r() * mw, capTop + r() * (capBot - capTop), s, s * (0.6 + r()));
  }

  // tint the mask
  const tint = makeCanvas(mw, mh);
  const t = tint.getContext('2d');
  t.drawImage(mask, 0, 0);
  t.globalCompositeOperation = 'source-in';
  t.fillStyle = color;
  t.fillRect(0, 0, mw, mh);

  // printed twice: faint ghost offset then the crisp pass
  ctx.globalAlpha = 0.16;
  ctx.drawImage(tint, cx - mw / 2 + size * 0.018, baseline - mh * 0.83 + size * 0.014);
  ctx.globalAlpha = 1;
  ctx.drawImage(tint, cx - mw / 2, baseline - mh * 0.83);
  ctx.restore();
}

export function buildFolderFront() {
  const W = 1680, H = 1220;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#A2B7EA';
  ctx.fillRect(0, 0, W, H);
  addBlotches(ctx, W, H, { count: 22, seed: 21, colors: ['rgba(255,255,255,0.08)', 'rgba(29,44,86,0.055)'], rMin: 0.08, rMax: 0.36 });
  addFibres(ctx, W, H, { count: 900, seed: 5, light: '#ffffff', dark: '#1D2C56', alpha: 0.055, len: 36 });
  // gentle fold crease down the middle
  const crease = ctx.createLinearGradient(0, H * 0.49, 0, H * 0.53);
  crease.addColorStop(0, 'rgba(29,44,86,0)');
  crease.addColorStop(0.45, 'rgba(29,44,86,0.09)');
  crease.addColorStop(0.55, 'rgba(255,255,255,0.16)');
  crease.addColorStop(1, 'rgba(29,44,86,0)');
  ctx.fillStyle = crease;
  ctx.fillRect(0, H * 0.47, W, H * 0.06);
  addGrain(ctx, W, H, 7.5, 9);

  drawStencilWord(ctx, 'PORT', W / 2 + 6, 480, 400, { seed: 12 });
  drawStencilWord(ctx, 'FOLIO', W / 2 + 6, 1010, 400, { seed: 31 });

  // small printed stamp bottom-right
  ctx.save();
  ctx.font = '500 30px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(29,44,86,0.78)';
  ctx.textAlign = 'right';
  ctx.fillText('MINA PARK · PERSONAL FILE · 2026', W - 74, H - 56);
  ctx.restore();
  // coral star stamp bottom-left
  ctx.save();
  ctx.translate(96, H - 78);
  ctx.rotate(-0.2);
  drawStar(ctx, 0, 0, 30, 13, 5, '#D95C4A');
  ctx.restore();

  edgeShade(ctx, W, H, 0.13, 0.05);
  clipRoundCorners(ctx, W, H, 42);
  return c;
}

function drawStar(ctx, cx, cy, outer, inner, points, fill) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const rr = i % 2 === 0 ? outer : inner;
    const a = (i * Math.PI) / points - Math.PI / 2;
    const x = cx + Math.cos(a) * rr;
    const y = cy + Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function buildFolderInner() {
  const W = 1680, H = 1220;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#8EA3D8';
  ctx.fillRect(0, 0, W, H);
  addBlotches(ctx, W, H, { count: 18, seed: 41, colors: ['rgba(255,255,255,0.06)', 'rgba(20,32,70,0.07)'], rMin: 0.1, rMax: 0.4 });
  addFibres(ctx, W, H, { count: 800, seed: 15, light: '#ffffff', dark: '#14204A', alpha: 0.05, len: 34 });
  addGrain(ctx, W, H, 7, 19);

  // inner pocket along the bottom
  const py = H * 0.73;
  ctx.fillStyle = 'rgba(22,36,84,0.13)';
  ctx.fillRect(0, py, W, H - py);
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(0, py, W, 5);
  ctx.strokeStyle = 'rgba(27,42,85,0.45)';
  ctx.lineWidth = 5;
  ctx.setLineDash([26, 20]);
  ctx.beginPath();
  ctx.moveTo(40, py + 34);
  ctx.lineTo(W - 40, py + 34);
  ctx.stroke();
  ctx.setLineDash([]);
  // pocket notch
  ctx.fillStyle = '#8EA3D8';
  ctx.beginPath();
  ctx.arc(W / 2, py, 54, 0, Math.PI);
  ctx.fill();

  // printed file label, top-left
  ctx.save();
  ctx.font = '600 34px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(20,32,70,0.72)';
  ctx.fillText('MINA PARK — PORT / FOLIO 161', 70, 92);
  ctx.font = '500 30px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(20,32,70,0.5)';
  ctx.textAlign = 'right';
  ctx.fillText('OPEN FILE', W - 70, 92);
  ctx.restore();

  // four little photo-corner brackets around the content area
  ctx.save();
  ctx.strokeStyle = 'rgba(20,32,70,0.28)';
  ctx.lineWidth = 6;
  const bx0 = 226, bx1 = W - 232, by0 = 190, by1 = H - 232, bl = 54;
  [[bx0, by0, 1, 1], [bx1, by0, -1, 1], [bx0, by1, 1, -1], [bx1, by1, -1, -1]].forEach(([x, y, sx, sy]) => {
    ctx.beginPath();
    ctx.moveTo(x + bl * sx, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + bl * sy);
    ctx.stroke();
  });
  ctx.restore();

  edgeShade(ctx, W, H, 0.16, 0.05);
  clipRoundCorners(ctx, W, H, 42);
  return c;
}

export function buildTab(label, color, ink = INK) {
  const W = 512, H = 152;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, W, H);
  addGrain(ctx, W, H, 7, 23);
  addFibres(ctx, W, H, { count: 160, seed: 13, light: '#ffffff', dark: '#101820', alpha: 0.07, len: 22 });
  // soft top light + bottom fold shade
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(255,255,255,0.22)');
  g.addColorStop(0.18, 'rgba(255,255,255,0)');
  g.addColorStop(0.86, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.18)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // label
  ctx.save();
  ctx.font = '700 96px "Caveat", cursive';
  ctx.fillStyle = ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.translate(W / 2, H / 2 + 4);
  ctx.rotate(-0.018);
  ctx.fillText(label, 0, 0);
  ctx.restore();
  // round only the top corners — the bottom tucks into the folder
  ctx.save();
  ctx.globalCompositeOperation = 'destination-in';
  ctx.beginPath();
  const r = 30;
  ctx.moveTo(0, H);
  ctx.lineTo(0, r);
  ctx.arcTo(0, 0, r, 0, r);
  ctx.lineTo(W - r, 0);
  ctx.arcTo(W, 0, W, r, r);
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fillStyle = '#000';
  ctx.fill();
  ctx.restore();
  return c;
}

/* ------------------------------------------------------------ sticky notes */

export function buildStickyHeart() {
  const S = 520;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  // heart silhouette
  const cx = S / 2, top = 70;
  const heart = (g, x, y, s) => {
    g.beginPath();
    g.moveTo(x, y + s * 0.30);
    g.bezierCurveTo(x, y - s * 0.08, x - s * 0.5, y - s * 0.1, x - s * 0.5, y + s * 0.22);
    g.bezierCurveTo(x - s * 0.5, y + s * 0.52, x - s * 0.12, y + s * 0.68, x, y + s * 0.92);
    g.bezierCurveTo(x + s * 0.12, y + s * 0.68, x + s * 0.5, y + s * 0.52, x + s * 0.5, y + s * 0.22);
    g.bezierCurveTo(x + s * 0.5, y - s * 0.1, x, y - s * 0.08, x, y + s * 0.30);
    g.closePath();
  };
  heart(ctx, cx, top, 452);
  const g = ctx.createLinearGradient(0, 0, S, S);
  g.addColorStop(0, '#E06A57');
  g.addColorStop(1, '#CC4F3E');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.save();
  heart(ctx, cx, top, 452);
  ctx.clip();
  addBlotches(ctx, S, S, { count: 10, seed: 7, colors: ['rgba(255,255,255,0.12)', 'rgba(60,10,0,0.12)'], rMin: 0.08, rMax: 0.3 });
  addGrain(ctx, S, S, 8, 77);
  edgeShade(ctx, S, S, 0.22, 0.08);
  // handwritten message
  ctx.translate(cx, 0);
  ctx.rotate(-0.07);
  ctx.font = '700 112px "Caveat", cursive';
  ctx.fillStyle = '#FFF1E3';
  ctx.textAlign = 'center';
  ctx.fillText('KEEP', 0, 250);
  ctx.fillText('GOING.', 4, 352);
  squiggle(ctx, -108, 384, 216, { color: '#FFF1E3', width: 8, seed: 4, amp: 3 });
  ctx.font = '700 54px "Caveat", cursive';
  ctx.fillText('✦', 150, 168);
  ctx.restore();
  return c;
}

export function buildStickyLemon() {
  const S = 440;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  roundRect(ctx, 0, 0, S, S, 10);
  ctx.fillStyle = '#F0DF95';
  ctx.fill();
  ctx.save();
  roundRect(ctx, 0, 0, S, S, 10);
  ctx.clip();
  addBlotches(ctx, S, S, { count: 8, seed: 17, colors: ['rgba(255,255,255,0.25)', 'rgba(120,100,20,0.08)'], rMin: 0.1, rMax: 0.32 });
  addGrain(ctx, S, S, 7, 33);
  // adhesive strip shade at the top
  const g = ctx.createLinearGradient(0, 0, 0, 90);
  g.addColorStop(0, 'rgba(0,0,0,0.13)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, 90);
  ctx.translate(S / 2, 0);
  ctx.rotate(0.035);
  ctx.font = '700 92px "Caveat", cursive';
  ctx.fillStyle = '#3B3315';
  ctx.textAlign = 'center';
  ctx.fillText('one commit', 0, 190);
  ctx.fillText('at a time', -4, 282);
  squiggle(ctx, -84, 318, 168, { color: '#3B3315', width: 7, seed: 8, amp: 3 });
  ctx.font = '700 70px "Caveat", cursive';
  ctx.fillText('♡', 128, 356);
  ctx.restore();
  edgeShade(ctx, S, S, 0.1, 0.07);
  return c;
}

export function buildPickPhoneNote() {
  const W = 760, H = 236;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  roundRect(ctx, 0, 0, W, H, 12);
  ctx.fillStyle = '#BEDFD3';
  ctx.fill();
  ctx.save();
  roundRect(ctx, 0, 0, W, H, 12);
  ctx.clip();
  addGrain(ctx, W, H, 7, 55);
  addBlotches(ctx, W, H, { count: 6, seed: 3, colors: ['rgba(255,255,255,0.22)', 'rgba(10,50,40,0.07)'], rMin: 0.12, rMax: 0.4 });
  const g = ctx.createLinearGradient(0, 0, 0, 60);
  g.addColorStop(0, 'rgba(0,0,0,0.1)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 60);
  ctx.font = '700 98px "Caveat", cursive';
  ctx.fillStyle = '#0E3027';
  ctx.textBaseline = 'middle';
  ctx.translate(44, H / 2 + 4);
  ctx.rotate(-0.012);
  ctx.fillText('pick up my phone', 0, 0);
  const tw = ctx.measureText('pick up my phone').width;
  // arrow
  ctx.strokeStyle = '#0E3027';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(tw + 26, 0);
  ctx.lineTo(tw + 84, 0);
  ctx.moveTo(tw + 62, -20);
  ctx.lineTo(tw + 86, 0);
  ctx.lineTo(tw + 62, 20);
  ctx.stroke();
  ctx.restore();
  edgeShade(ctx, W, H, 0.1, 0.08);
  return c;
}

/* ------------------------------------------------------- personal file card */

function roundedPath(ctx, x, y, w, h, r) {
  roundRect(ctx, x, y, w, h, r);
}

export function buildCard(portraitImg) {
  const W = 1920, H = 1270;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');

  // paper
  ctx.fillStyle = '#F8F5ED';
  ctx.fillRect(0, 0, W, H);
  addBlotches(ctx, W, H, { count: 12, seed: 9, colors: ['rgba(255,255,255,0.5)', 'rgba(120,110,80,0.05)'], rMin: 0.1, rMax: 0.4 });

  // ruled lines
  ctx.strokeStyle = 'rgba(96,126,196,0.30)';
  ctx.lineWidth = 3;
  for (let y = 176; y < H - 30; y += 94) {
    ctx.beginPath();
    ctx.moveTo(26, y);
    ctx.lineTo(W - 26, y);
    ctx.stroke();
  }
  // header rule (thicker)
  ctx.strokeStyle = 'rgba(96,126,196,0.55)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(26, 176);
  ctx.lineTo(W - 26, 176);
  ctx.stroke();
  // margin line
  ctx.strokeStyle = 'rgba(214,110,98,0.55)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(178, 26);
  ctx.lineTo(178, H - 26);
  ctx.stroke();

  // punch holes
  [330, 650, 970].forEach((yy) => {
    ctx.beginPath();
    ctx.arc(86, yy, 27, 0, Math.PI * 2);
    ctx.fillStyle = '#232C42';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.stroke();
  });

  // "personal file"
  ctx.font = '700 52px "Kalam", cursive';
  ctx.fillStyle = '#5D6C92';
  ctx.fillText('personal file', 228, 150);

  // "hi, i'm Mina" with a coral highlighter swipe under the name
  const titleY = 404;
  ctx.font = '700 196px "Caveat", cursive';
  const lead = "hi, i'm ";
  const leadW = ctx.measureText(lead).width;
  const nameW = ctx.measureText('Mina').width;
  ctx.save();
  ctx.translate(236 + leadW + nameW * 0.5, titleY - 62);
  ctx.rotate(-0.012);
  ctx.fillStyle = 'rgba(240,150,128,0.55)';
  roundRect(ctx, -nameW * 0.56, -68, nameW * 1.14, 120, 26);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = INK;
  ctx.fillText(lead, 228, titleY);
  ctx.fillStyle = '#16244D';
  ctx.fillText('Mina', 228 + leadW, titleY);

  // paragraph
  ctx.fillStyle = '#26304C';
  ctx.font = '400 50px "Kalam", cursive';
  const bio =
    'I study computer science & interactive systems, and I like the whole climb: raw data, a model that holds up, and an interface people actually enjoy using. On the research side I take models apart to see why they work. I plan the projects as well as build them. And when I look up, I wonder what machine learning could do in orbit.';
  const endY = wrapText(ctx, bio, 232, 505, 1130, 76, 8);

  // highlighted chips: résumé / contact me
  const chipY = 1116;
  const drawChip = (label, x, bandColor, id) => {
    ctx.font = '700 76px "Caveat", cursive';
    const w = ctx.measureText(label).width;
    ctx.save();
    ctx.translate(x + w / 2, chipY - 26);
    ctx.rotate(-0.014);
    ctx.fillStyle = bandColor;
    roundRect(ctx, -w / 2 - 26, -44, w + 104, 88, 20);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = INK;
    ctx.fillText(label, x, chipY);
    // arrow
    ctx.save();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const ax = x + w + 22, ay = chipY - 24;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(ax + 52, ay);
    ctx.moveTo(ax + 32, ay - 17);
    ctx.lineTo(ax + 54, ay);
    ctx.lineTo(ax + 32, ay + 17);
    ctx.stroke();
    ctx.restore();
    return { id, x: x - 30, y: chipY - 100, w: w + 150, h: 146, W, H };
  };
  const hits = [];
  hits.push(drawChip('résumé', 240, 'rgba(240,150,128,0.55)', 'chip:resume'));
  hits.push(drawChip('contact me', 700, 'rgba(169,188,235,0.75)', 'chip:contact'));

  // orbit doodle (bottom-right of the writing area)
  ctx.save();
  ctx.translate(1400, 1096);
  ctx.rotate(-0.42);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, 0, 40, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, 0, 92, 26, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.fillStyle = INK;
  ctx.font = '700 46px "Caveat", cursive';
  ctx.fillText('+', 1290, 1040);
  ctx.fillText('+', 1492, 1006);
  ctx.fillText('✦', 1520, 1150);
  ctx.restore();

  // polaroid with paper clip
  ctx.save();
  ctx.translate(1648, 406);
  ctx.rotate(0.045);
  // shadow
  ctx.shadowColor = 'rgba(30,20,10,0.30)';
  ctx.shadowBlur = 26;
  ctx.shadowOffsetX = 8;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#FCFBF7';
  roundRect(ctx, -224, -296, 448, 592, 6);
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
  // photo window 408 × 432
  ctx.save();
  roundRect(ctx, -204, -276, 408, 432, 3);
  ctx.clip();
  if (portraitImg) {
    ctx.drawImage(portraitImg, -204, -276, 408, 432);
  } else {
    ctx.fillStyle = '#C9D4EA';
    ctx.fillRect(-204, -276, 408, 432);
  }
  // gentle print tone + inset edge
  const ph = ctx.createLinearGradient(0, -276, 0, 156);
  ph.addColorStop(0, 'rgba(255,255,255,0.08)');
  ph.addColorStop(1, 'rgba(20,20,30,0.10)');
  ctx.fillStyle = ph;
  ctx.fillRect(-204, -276, 408, 432);
  ctx.strokeStyle = 'rgba(0,0,0,0.14)';
  ctx.lineWidth = 3;
  ctx.strokeRect(-203, -275, 406, 430);
  ctx.restore();
  // caption
  ctx.fillStyle = '#28324E';
  ctx.font = '700 66px "Caveat", cursive';
  ctx.textAlign = 'center';
  ctx.fillText('@minapark.dev', 0, 250);
  ctx.restore();

  // paper clip (drawn in card space, sitting over the polaroid top edge)
  ctx.save();
  ctx.translate(1548, 150);
  ctx.rotate(-0.08);
  ctx.lineCap = 'round';
  const clipStroke = (lw, col) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(-20, 112);
    ctx.lineTo(-20, -44);
    ctx.arc(-4, -44, 16, Math.PI, 0, false);
    ctx.lineTo(12, 64);
    ctx.arc(-2, 64, 14, 0, Math.PI, true);
    ctx.lineTo(-8, -18);
    ctx.arc(2, -18, 10, Math.PI, 0, false);
    ctx.lineTo(12, 86);
    ctx.stroke();
  };
  ctx.shadowColor = 'rgba(0,0,0,0.3)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetX = 3;
  ctx.shadowOffsetY = 4;
  clipStroke(17, '#B9C0CC');
  ctx.shadowColor = 'transparent';
  clipStroke(9, '#EEF1F6');
  ctx.restore();

  addGrain(ctx, W, H, 5.5, 61);
  edgeShade(ctx, W, H, 0.11, 0.035);
  clipRoundCorners(ctx, W, H, 30);
  return { canvas: c, hits, extra: endY };
}

/* ----------------------------------------------------------- coloured sheets */

export function buildSheet(sheet) {
  const W = 960, H = 1320;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const ink = sheet.ink;

  ctx.fillStyle = sheet.paper;
  ctx.fillRect(0, 0, W, H);
  addBlotches(ctx, W, H, { count: 14, seed: sheet.key.length * 7, colors: ['rgba(255,255,255,0.10)', 'rgba(0,0,0,0.07)'], rMin: 0.1, rMax: 0.4 });
  addFibres(ctx, W, H, { count: 420, seed: sheet.key.length * 11, light: '#ffffff', dark: '#000000', alpha: 0.06, len: 26 });
  addGrain(ctx, W, H, 7, sheet.key.length * 3);

  // washi tape strip at the top
  ctx.save();
  ctx.translate(W / 2, 26);
  ctx.rotate(-0.02);
  ctx.fillStyle = 'rgba(255,255,255,0.38)';
  ctx.fillRect(-110, -24, 220, 52);
  ctx.fillStyle = 'rgba(29,44,86,0.16)';
  for (let i = -90; i < 100; i += 30) ctx.fillRect(i, -12, 12, 28);
  ctx.restore();

  // heading
  ctx.fillStyle = ink;
  ctx.font = '700 140px "Caveat", cursive';
  ctx.fillText(sheet.heading, 58, 196);
  const hw = ctx.measureText(sheet.heading).width;
  squiggle(ctx, 64, 222, Math.min(hw * 0.92, 560), { color: ink, width: 7, seed: sheet.key.length + 3, amp: 4 });
  ctx.font = '400 42px "Kalam", cursive';
  ctx.globalAlpha = 0.82;
  ctx.fillText('— ' + sheet.note, 62, 286);
  ctx.globalAlpha = 1;

  // Auto-fit: try full size first, shrink step by step until every entry fits above the signature.
  const startY = 366;
  const endLimit = H - 78;
  const avail = endLimit - startY;
  const textX = 96;
  const wrapW = 832;
  const gapMin = 16, gapMax = 46;
  let layout = null;
  for (const k of [1, 0.96, 0.92, 0.88, 0.84, 0.8, 0.76, 0.72]) {
    const T = Math.round(56 * k), TLH = Math.round(62 * k);
    const O = Math.round(40 * k), OLH = Math.round(46 * k);
    const L = Math.round(48 * k), LLH = Math.round(62 * k);
    const blocks = sheet.entries.map((e) => {
      ctx.font = `700 ${T}px "Kalam", cursive`;
      const tl = wrapLines(ctx, e.title, textX, wrapW);
      ctx.font = `400 ${L}px "Kalam", cursive`;
      const lines = e.lines.flatMap((ln) => wrapLines(ctx, ln, textX, wrapW));
      return { e, tl, lines, h: tl.length * TLH + OLH + lines.length * LLH };
    });
    const sum = blocks.reduce((s, b) => s + b.h, 0);
    const n = blocks.length;
    if (sum + (n - 1) * gapMin <= avail) {
      const gap = n > 1 ? Math.min(gapMax, (avail - sum) / (n - 1)) : 0;
      layout = { T, TLH, O, OLH, L, LLH, blocks, gap };
      break;
    }
  }
  if (!layout) {
    // extreme fallback (never expected): pack at minimum size and accept the tightest gap
    const k = 0.7;
    const T = Math.round(56 * k), TLH = Math.round(62 * k), O = Math.round(40 * k), OLH = Math.round(46 * k), L = Math.round(48 * k), LLH = Math.round(62 * k);
    const blocks = sheet.entries.map((e) => {
      ctx.font = `700 ${T}px "Kalam", cursive`;
      const tl = wrapLines(ctx, e.title, textX, wrapW);
      ctx.font = `400 ${L}px "Kalam", cursive`;
      const lines = e.lines.flatMap((ln) => wrapLines(ctx, ln, textX, wrapW));
      return { e, tl, lines, h: tl.length * TLH + OLH + lines.length * LLH };
    });
    layout = { T, TLH, O, OLH, L, LLH, blocks, gap: 8 };
  }

  let y = startY;
  layout.blocks.forEach((b) => {
    // bullet
    ctx.fillStyle = ink;
    ctx.save();
    ctx.translate(58, y - 22);
    ctx.rotate(0.2);
    ctx.fillRect(-8, -8, 16, 16);
    ctx.restore();
    // title
    ctx.fillStyle = ink;
    ctx.font = `700 ${layout.T}px "Kalam", cursive`;
    b.tl.forEach((ln) => {
      ctx.fillText(ln, textX, y);
      y += layout.TLH;
    });
    // org ... when
    ctx.font = `400 ${layout.O}px "Kalam", cursive`;
    ctx.globalAlpha = 0.85;
    ctx.fillText(b.e.org, textX, y - 4);
    if (b.e.when) {
      ctx.textAlign = 'right';
      ctx.fillText(b.e.when, W - 46, y - 4);
      ctx.textAlign = 'left';
    }
    ctx.globalAlpha = 1;
    y += layout.OLH - 4;
    // lines
    ctx.font = `400 ${layout.L}px "Kalam", cursive`;
    b.lines.forEach((ln) => {
      ctx.fillText(ln, textX, y);
      y += layout.LLH;
    });
    y += layout.gap;
  });

  // little signature bottom-right
  ctx.fillStyle = ink;
  ctx.globalAlpha = 0.6;
  ctx.font = '700 54px "Caveat", cursive';
  ctx.textAlign = 'right';
  ctx.fillText('— mina', W - 50, H - 34);
  ctx.textAlign = 'left';
  ctx.globalAlpha = 1;

  edgeShade(ctx, W, H, 0.13, 0.045);
  clipRoundCorners(ctx, W, H, 20);
  return c;
}

// Wrap helper that returns the array of lines (used for measuring).
export function wrapLines(ctx, text, x, maxWidth) {
  const words = String(text).split(/\s+/);
  const out = [];
  let line = '';
  for (let i = 0; i < words.length; i += 1) {
    const test = line ? line + ' ' + words[i] : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      out.push(line);
      line = words[i];
    } else {
      line = test;
    }
  }
  if (line) out.push(line);
  return out;
}

export function buildAllSheets() {
  return SHEETS.map((s) => buildSheet(s));
}
