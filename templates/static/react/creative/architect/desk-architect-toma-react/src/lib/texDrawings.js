// Architectural drawings drawn by hand in Canvas 2D for the three blueprint sheets:
//   0 · Site Plans  (A-101) — blueprint blue, white linework, ground floor & site
//   1 · Sections    (A-201) — vellum, ink section A–A with a vermilion redline cloud
//   2 · Elevations  (A-301) — vellum, north & south elevations
// Every drawing is original and drawn at 1440 × 1008 (sheet 6.0 × 4.2 world units).
import { makeCanvas, rng, addGrain } from './canvas.js';

const CW = 1440;
const CH = 1008;

const INK = '#1B2C3D';
const INK_SOFT = 'rgba(27,44,61,0.62)';
const INK_FAINT = 'rgba(27,44,61,0.3)';
const BLU = 'rgba(226,241,252,0.92)';
const BLU_SOFT = 'rgba(190,222,246,0.62)';
const BLU_FAINT = 'rgba(170,212,242,0.34)';
const VERM = '#E04A32';
const BRASS = '#B78A2E';

const mono = (px, w = 500) => `${w} ${px}px "JetBrains Mono", monospace`;
const serif = (px, w = 600) => `${w} ${px}px "Fraunces", Georgia, serif`;
const hand = (px, w = 600) => `${w} ${px}px "Caveat", cursive`;

function setup(g, W, H, mode) {
  if (mode === 'blue') {
    const grd = g.createLinearGradient(0, 0, W, H);
    grd.addColorStop(0, '#1B3A5B');
    grd.addColorStop(0.55, '#17314E');
    grd.addColorStop(1, '#122A44');
    g.fillStyle = grd;
    g.fillRect(0, 0, W, H);
    // cyan print grid
    g.strokeStyle = 'rgba(140,196,235,0.055)';
    g.lineWidth = 1;
    g.beginPath();
    for (let x = 0; x <= W; x += 36) { g.moveTo(x, 0); g.lineTo(x, H); }
    for (let y = 0; y <= H; y += 36) { g.moveTo(0, y); g.lineTo(W, y); }
    g.stroke();
    // print mottling
    const r = rng(101);
    for (let i = 0; i < 40; i += 1) {
      const x = r() * W, y = r() * H, rr = 100 + r() * 260;
      const rg = g.createRadialGradient(x, y, 0, x, y, rr);
      rg.addColorStop(0, r() > 0.5 ? 'rgba(120,180,225,0.07)' : 'rgba(5,16,30,0.16)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = rg;
      g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
    }
  } else {
    const grd = g.createLinearGradient(0, 0, W * 0.7, H);
    grd.addColorStop(0, '#F4F6F8');
    grd.addColorStop(1, '#E9EDF1');
    g.fillStyle = grd;
    g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(60,90,120,0.055)';
    g.lineWidth = 1;
    g.beginPath();
    for (let x = 0; x <= W; x += 48) { g.moveTo(x, 0); g.lineTo(x, H); }
    for (let y = 0; y <= H; y += 48) { g.moveTo(0, y); g.lineTo(W, y); }
    g.stroke();
  }
}

function frame(g, mode) {
  const c = mode === 'blue' ? BLU_SOFT : 'rgba(27,44,61,0.7)';
  g.strokeStyle = c;
  g.lineWidth = 2.4;
  g.strokeRect(26, 26, CW - 52, CH - 52);
  g.lineWidth = 1;
  g.strokeRect(36, 36, CW - 72, CH - 72);
  // centre fold marks
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(CW / 2, 26); g.lineTo(CW / 2, 44);
  g.moveTo(CW / 2, CH - 44); g.lineTo(CW / 2, CH - 26);
  g.moveTo(26, CH / 2); g.lineTo(44, CH / 2);
  g.moveTo(CW - 44, CH / 2); g.lineTo(CW - 26, CH / 2);
  g.stroke();
}

function titleBlock(g, mode, o) {
  const x = CW - 36 - 404;
  const y = CH - 36 - 148;
  const w = 404, h = 148;
  const line = mode === 'blue' ? BLU_SOFT : 'rgba(27,44,61,0.75)';
  const text = mode === 'blue' ? BLU : INK;
  const soft = mode === 'blue' ? BLU_SOFT : INK_SOFT;
  g.save();
  g.fillStyle = mode === 'blue' ? 'rgba(9,26,45,0.72)' : 'rgba(244,246,248,0.92)';
  g.fillRect(x, y, w, h);
  g.strokeStyle = line;
  g.lineWidth = 2;
  g.strokeRect(x, y, w, h);
  g.lineWidth = 1.2;
  g.beginPath();
  g.moveTo(x, y + 30); g.lineTo(x + w, y + 30);
  g.moveTo(x, y + 96); g.lineTo(x + w, y + 96);
  g.moveTo(x + 210, y + 96); g.lineTo(x + 210, y + h);
  g.moveTo(x + 310, y + 96); g.lineTo(x + 310, y + h);
  g.stroke();
  g.fillStyle = text;
  g.textBaseline = 'middle';
  g.textAlign = 'left';
  g.font = serif(19, 600);
  g.fillText('Kagawa Atelier', x + 14, y + 16);
  g.textAlign = 'right';
  g.font = mono(13, 500);
  g.fillStyle = soft;
  g.fillText('KYOTO / OSAKA', x + w - 14, y + 16);
  g.textAlign = 'left';
  g.fillStyle = text;
  g.font = serif(31, 600);
  g.fillText(o.title, x + 14, y + 50);
  g.font = mono(13, 500);
  g.fillStyle = soft;
  g.fillText(o.sub, x + 14, y + 80);
  const cell = (cx, label, val) => {
    g.fillStyle = soft;
    g.font = mono(10, 600);
    g.textAlign = 'left';
    g.fillText(label, cx + 8, y + 108);
    g.fillStyle = text;
    g.font = mono(16, 600);
    g.fillText(val, cx + 8, y + 130);
  };
  cell(x, 'SHEET', o.no);
  cell(x + 210, 'SCALE', o.scale);
  cell(x + 310, 'REV', o.rev || 'C');
  g.restore();
}

function txt(g, s, x, y, font, fill, align = 'left', baseline = 'middle') {
  g.save();
  g.font = font;
  g.fillStyle = fill;
  g.textAlign = align;
  g.textBaseline = baseline;
  g.fillText(s, x, y);
  g.restore();
}

function spaced(g, s, x, y, font, fill, spacing = 2, align = 'left') {
  g.save();
  g.font = font;
  g.fillStyle = fill;
  g.textBaseline = 'middle';
  let total = 0;
  const ws = [];
  for (const ch of s) { const w = g.measureText(ch).width + spacing; ws.push(w); total += w; }
  total -= spacing;
  let cx = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
  g.textAlign = 'left';
  let i = 0;
  for (const ch of s) { g.fillText(ch, cx, y); cx += ws[i]; i += 1; }
  g.restore();
}

function hatch(g, x, y, w, h, spacing, stroke, lw = 1, deg = -45) {
  g.save();
  g.beginPath();
  g.rect(x, y, w, h);
  g.clip();
  g.strokeStyle = stroke;
  g.lineWidth = lw;
  const a = (deg * Math.PI) / 180;
  const tan = Math.tan(a);
  const span = w + h * Math.abs(tan) + spacing * 2;
  g.beginPath();
  for (let d = -span; d < span; d += spacing) {
    g.moveTo(x + d, y);
    g.lineTo(x + d + h * tan, y + h);
  }
  g.stroke();
  g.restore();
}

function tickMarks(g, x, y, color, size = 5) {
  g.save();
  g.strokeStyle = color;
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(x - size, y + size);
  g.lineTo(x + size, y - size);
  g.stroke();
  g.restore();
}

// horizontal dimension chain: y is the dimension line, ext lines drawn from yFrom
function dimH(g, x0, x1, y, label, color, soft, yFrom = null) {
  g.save();
  g.strokeStyle = soft;
  g.lineWidth = 1;
  if (yFrom != null) {
    g.beginPath();
    g.moveTo(x0, yFrom); g.lineTo(x0, y + 8);
    g.moveTo(x1, yFrom); g.lineTo(x1, y + 8);
    g.stroke();
  }
  g.strokeStyle = color;
  g.lineWidth = 1.4;
  g.beginPath();
  g.moveTo(x0, y); g.lineTo(x1, y);
  g.stroke();
  tickMarks(g, x0, y, color);
  tickMarks(g, x1, y, color);
  g.fillStyle = color;
  const wpx = g.measureText(label).width;
  g.fillStyle = soft;
  g.fillRect((x0 + x1) / 2 - wpx / 2 - 8, y - 11, wpx + 16, 22);
  g.fillStyle = color;
  g.font = mono(15, 500);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(label, (x0 + x1) / 2, y + 1);
  g.restore();
}

function dimV(g, y0, y1, x, label, color, soft, xFrom = null) {
  g.save();
  g.strokeStyle = soft;
  g.lineWidth = 1;
  if (xFrom != null) {
    g.beginPath();
    g.moveTo(xFrom, y0); g.lineTo(x + 8, y0);
    g.moveTo(xFrom, y1); g.lineTo(x + 8, y1);
    g.stroke();
  }
  g.strokeStyle = color;
  g.lineWidth = 1.4;
  g.beginPath();
  g.moveTo(x, y0); g.lineTo(x, y1);
  g.stroke();
  tickMarks(g, x, y0, color);
  tickMarks(g, x, y1, color);
  g.save();
  g.translate(x - 4, (y0 + y1) / 2);
  g.rotate(-Math.PI / 2);
  const wpx = g.measureText(label).width;
  g.fillStyle = soft;
  g.fillRect(-wpx / 2 - 8, -11, wpx + 16, 22);
  g.fillStyle = color;
  g.font = mono(15, 500);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(label, 0, 1);
  g.restore();
  g.restore();
}

function levelMark(g, x, y, label, color, soft, dir = -1) {
  // level triangle sitting on the line y
  g.save();
  g.strokeStyle = color;
  g.fillStyle = color;
  g.lineWidth = 1.4;
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(x + dir * 14, y - 14);
  g.lineTo(x + dir * 28, y);
  g.closePath();
  g.stroke();
  g.beginPath();
  g.moveTo(x + dir * 14, y);
  g.lineTo(x + dir * 14, y - 46);
  g.stroke();
  g.fillStyle = soft;
  g.fillRect(x + (dir > 0 ? 20 : -110), y - 56, 90, 22);
  g.fillStyle = color;
  g.font = mono(14, 600);
  g.textAlign = dir > 0 ? 'left' : 'right';
  g.textBaseline = 'middle';
  g.fillText(label, x + (dir > 0 ? 24 : -24), y - 45);
  g.restore();
}

function bubble(g, x, y, label, color, r = 15) {
  g.save();
  g.strokeStyle = color;
  g.fillStyle = color;
  g.lineWidth = 1.6;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.stroke();
  g.font = mono(15, 600);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(label, x, y + 1);
  g.restore();
}

function planTree(g, x, y, r, color, seed = 1) {
  const rr = rng(seed);
  g.save();
  g.strokeStyle = color;
  g.lineWidth = 1.7;
  // three wobbly rings
  for (let k = 0; k < 3; k += 1) {
    g.beginPath();
    const rad = r * (1 - k * 0.28);
    for (let i = 0; i <= 16; i += 1) {
      const a = (i / 16) * Math.PI * 2;
      const wob = rad * (0.86 + rr() * 0.26);
      const px = x + Math.cos(a) * wob;
      const py = y + Math.sin(a) * wob;
      if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.closePath();
    g.stroke();
  }
  g.beginPath();
  g.arc(x, y, 2.4, 0, Math.PI * 2);
  g.fillStyle = color;
  g.fill();
  g.restore();
}

function elevTree(g, x, baseY, h, color) {
  g.save();
  g.strokeStyle = color;
  g.lineWidth = 2.2;
  g.beginPath();
  g.moveTo(x, baseY);
  g.lineTo(x, baseY - h * 0.48);
  g.stroke();
  g.lineWidth = 1.8;
  g.beginPath();
  const rr = rng(Math.round(x + h));
  const cy = baseY - h * 0.62;
  const rx = h * 0.34;
  const ry = h * 0.36;
  for (let i = 0; i <= 30; i += 1) {
    const a = (i / 30) * Math.PI * 2;
    const wob = 0.8 + rr() * 0.34;
    const px = x + Math.cos(a) * rx * wob;
    const py = cy + Math.sin(a) * ry * wob;
    if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
  }
  g.closePath();
  g.stroke();
  // branches
  g.lineWidth = 1.3;
  g.beginPath();
  g.moveTo(x, baseY - h * 0.42); g.lineTo(x - rx * 0.5, cy + 4);
  g.moveTo(x, baseY - h * 0.48); g.lineTo(x + rx * 0.55, cy - 6);
  g.stroke();
  g.restore();
}

function scaleFigure(g, x, baseY, h, color) {
  g.save();
  g.fillStyle = color;
  g.beginPath();
  g.arc(x, baseY - h + h * 0.09, h * 0.085, 0, Math.PI * 2);
  g.fill();
  g.beginPath();
  g.moveTo(x - h * 0.1, baseY - h + h * 0.2);
  g.lineTo(x + h * 0.1, baseY - h + h * 0.2);
  g.lineTo(x + h * 0.085, baseY - h * 0.34);
  g.lineTo(x + h * 0.07, baseY);
  g.lineTo(x + h * 0.015, baseY);
  g.lineTo(x, baseY - h * 0.32);
  g.lineTo(x - h * 0.015, baseY);
  g.lineTo(x - h * 0.07, baseY);
  g.lineTo(x - h * 0.085, baseY - h * 0.34);
  g.closePath();
  g.fill();
  g.restore();
}

function northArrow(g, x, y, r, color) {
  g.save();
  g.strokeStyle = color;
  g.fillStyle = color;
  g.lineWidth = 1.6;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.stroke();
  g.beginPath();
  g.moveTo(x, y - r * 0.86);
  g.lineTo(x + r * 0.3, y + r * 0.5);
  g.lineTo(x, y + r * 0.24);
  g.lineTo(x - r * 0.3, y + r * 0.5);
  g.closePath();
  g.fill();
  g.font = mono(13, 700);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('N', x, y - r - 12);
  g.restore();
}

function scaleBar(g, x, y, color, soft) {
  g.save();
  const seg = 44;
  for (let i = 0; i < 5; i += 1) {
    g.fillStyle = i % 2 === 0 ? color : 'rgba(0,0,0,0)';
    g.fillRect(x + i * seg, y, seg, 8);
    g.strokeStyle = color;
    g.lineWidth = 1.2;
    g.strokeRect(x + i * seg, y, seg, 8);
  }
  g.fillStyle = soft;
  g.font = mono(12, 500);
  g.textAlign = 'center';
  g.textBaseline = 'top';
  ['0', '5', '10', '15', '20', '25 m'].forEach((s, i) => g.fillText(s, x + i * seg, y + 12));
  g.restore();
}

function revCloud(g, x, y, w, h, color, r = 10, lw = 2.2) {
  g.save();
  g.strokeStyle = color;
  g.lineWidth = lw;
  g.lineJoin = 'round';
  g.beginPath();
  // top edge (right → left)
  for (let cx = x + w - r; cx > x + r * 0.5; cx -= 2 * r) {
    g.moveTo(cx + r, y);
    g.arc(cx, y, r, 0, Math.PI, true);
  }
  // left edge (top → bottom)
  for (let cy = y + r; cy < y + h - r * 0.5; cy += 2 * r) {
    g.moveTo(x, cy - r);
    g.arc(x, cy, r, Math.PI * 1.5, Math.PI * 0.5, false);
  }
  // bottom edge (left → right)
  for (let cx = x + r; cx < x + w - r * 0.5; cx += 2 * r) {
    g.moveTo(cx - r, y + h);
    g.arc(cx, y + h, r, Math.PI, 0, false);
  }
  // right edge (bottom → top)
  for (let cy = y + h - r; cy > y + r * 0.5; cy -= 2 * r) {
    g.moveTo(x + w, cy + r);
    g.arc(x + w, cy, r, Math.PI * 0.5, Math.PI * 1.5, false);
  }
  g.stroke();
  g.restore();
}

function note(g, s, x, y, color = VERM, size = 27) {
  txt(g, s, x, y, hand(size, 600), color, 'left', 'middle');
}

/* =====================================================================
   SHEET 0 — SITE PLANS (A-101) · blueprint blue
   ===================================================================== */
export function drawSitePlan() {
  const c = makeCanvas(CW, CH);
  const g = c.getContext('2d');
  setup(g, CW, CH, 'blue');
  frame(g, 'blue');

  // sheet header
  spaced(g, 'KAMO TIMBER LIBRARY', 60, 68, mono(15, 600), BLU_SOFT, 3);
  spaced(g, 'GROUND FLOOR & SITE PLAN', 60, 92, mono(12, 500), BLU_FAINT, 2.4);
  txt(g, 'A-101', CW - 62, 74, serif(40, 600), BLU, 'right');

  /* --- river along the north-east --- */
  g.save();
  g.beginPath();
  g.moveTo(760, 36);
  g.bezierCurveTo(820, 130, 880, 120, 930, 200);
  g.bezierCurveTo(975, 272, 1080, 258, 1140, 330);
  g.lineTo(1260, 380);
  g.lineTo(1404, 380);
  g.lineTo(1404, 36);
  g.closePath();
  g.fillStyle = 'rgba(126,190,232,0.13)';
  g.fill();
  g.strokeStyle = BLU_SOFT;
  g.lineWidth = 2.2;
  g.beginPath();
  g.moveTo(760, 36);
  g.bezierCurveTo(820, 130, 880, 120, 930, 200);
  g.bezierCurveTo(975, 272, 1080, 258, 1140, 330);
  g.lineTo(1260, 380);
  g.stroke();
  g.strokeStyle = 'rgba(170,218,248,0.4)';
  g.lineWidth = 1.4;
  for (let k = 1; k <= 7; k += 1) {
    g.beginPath();
    for (let i = 0; i <= 46; i += 1) {
      const t = i / 46;
      const px = 760 + t * 520 - k * 16;
      const py = 36 + t * 300 + k * 13 + Math.sin(t * 24 + k * 1.3) * 5;
      if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.stroke();
  }
  g.restore();
  g.save();
  g.translate(1065, 150);
  g.rotate(-0.62);
  spaced(g, 'KAMO RIVER', 0, 0, mono(15, 600), BLU_SOFT, 4);
  g.restore();

  /* --- site boundary --- */
  const site = [[150, 150], [700, 118], [905, 300], [965, 610], [850, 890], [300, 902], [118, 700], [104, 380]];
  g.save();
  g.strokeStyle = BLU;
  g.lineWidth = 2.4;
  g.setLineDash([22, 6, 4, 6]);
  g.beginPath();
  site.forEach(([x, y], i) => (i === 0 ? g.moveTo(x, y) : g.lineTo(x, y)));
  g.closePath();
  g.stroke();
  g.setLineDash([]);
  g.restore();
  txt(g, 'SITE BOUNDARY  ·  3 200 m²', 190, 138, mono(13, 500), BLU_SOFT);

  /* --- contour lines on the west & south slope --- */
  const rr = rng(44);
  g.save();
  g.strokeStyle = 'rgba(178,220,248,0.36)';
  g.lineWidth = 1.5;
  for (let k = 0; k < 6; k += 1) {
    g.beginPath();
    for (let i = 0; i <= 26; i += 1) {
      const t = i / 26;
      const px = 120 + t * 190 + Math.sin(t * 9 + k) * 14;
      const py = 190 + k * 32 + t * 470 + Math.sin(t * 7 + k * 1.7) * 16;
      if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.stroke();
    txt(g, `${(64.6 - k * 0.8).toFixed(1)}`, 92, 268 + k * 56, mono(11, 500), BLU_FAINT);
  }
  g.restore();

  /* --- approach road, parking, drop-off to the east --- */
  g.save();
  g.strokeStyle = BLU_SOFT;
  g.lineWidth = 2;
  g.beginPath(); g.moveTo(960, 470); g.lineTo(1090, 470); g.lineTo(1090, 590); g.lineTo(965, 590); g.stroke();
  g.beginPath(); g.moveTo(960, 520); g.lineTo(1070, 520); g.stroke();
  g.strokeStyle = 'rgba(178,220,248,0.5)';
  g.lineWidth = 1.4;
  for (let i = 0; i < 7; i += 1) {
    const px = 1008 + (i % 4) * 0; const py = 600 + i * 0;
    void px; void py;
  }
  // parking bays south-east
  for (let i = 0; i < 4; i += 1) {
    g.strokeRect(800 + i * 46, 800, 40, 78);
  }
  g.strokeRect(796, 796, 190, 86);
  txt(g, 'PARKING', 892, 786, mono(12, 600), BLU_SOFT, 'center');
  g.restore();
  txt(g, 'DROP-OFF', 1108, 530, mono(12, 600), BLU_SOFT);
  txt(g, 'ENTRY COURT', 1010, 690, mono(12, 500), BLU_SOFT);

  /* --- the library: two halls + west link around a courtyard --- */
  const wall = 7;
  // roof overhang dashed outline
  g.save();
  g.strokeStyle = 'rgba(190,225,250,0.5)';
  g.setLineDash([10, 7]);
  g.lineWidth = 1.4;
  g.strokeRect(312, 282, 402, 138);
  g.strokeRect(312, 548, 402, 138);
  g.restore();

  const hall = (x, y, w, h, label) => {
    g.save();
    g.fillStyle = 'rgba(10,28,48,0.55)';
    g.fillRect(x, y, w, h);
    g.strokeStyle = BLU;
    g.lineWidth = 4.4;
    g.strokeRect(x, y, w, h);
    // wall poché
    g.fillStyle = 'rgba(226,241,252,0.85)';
    g.fillRect(x, y, w, wall);
    g.fillRect(x, y + h - wall, w, wall);
    g.fillRect(x, y, wall, h);
    g.fillRect(x + w - wall, y, wall, h);
    // timber columns along the long walls
    g.fillStyle = BLU;
    for (let i = 1; i < 8; i += 1) {
      const px = x + (w / 8) * i;
      g.beginPath(); g.arc(px, y + wall / 2, 3.2, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(px, y + h - wall / 2, 3.2, 0, Math.PI * 2); g.fill();
    }
    // windows: thin double ticks along the top wall
    g.strokeStyle = 'rgba(190,225,250,0.85)';
    g.lineWidth = 1.4;
    for (let i = 0; i < 7; i += 1) {
      const px = x + 28 + i * 52;
      g.beginPath(); g.moveTo(px, y - 6); g.lineTo(px + 34, y - 6); g.stroke();
      g.beginPath(); g.moveTo(px, y + h + 6); g.lineTo(px + 34, y + h + 6); g.stroke();
    }
    g.restore();
    if (label) txt(g, label, x + w / 2, y + h / 2, mono(14, 600), BLU, 'center');
  };
  hall(322, 300, 380, 102, 'READING HALL  ·  SOUTH');
  hall(322, 566, 380, 102, 'READING HALL  ·  NORTH');
  // west link / archive stair core
  g.save();
  g.fillStyle = 'rgba(10,28,48,0.55)';
  g.fillRect(240, 300, 82, 368);
  g.strokeStyle = BLU;
  g.lineWidth = 4.4;
  g.strokeRect(240, 300, 82, 368);
  g.fillStyle = 'rgba(226,241,252,0.85)';
  g.fillRect(240, 300, 82, wall);
  g.fillRect(240, 300, wall, 368);
  g.fillRect(240, 661, 82, wall);
  // stair lines
  g.strokeStyle = BLU_SOFT;
  g.lineWidth = 1.4;
  for (let i = 0; i < 9; i += 1) {
    g.beginPath(); g.moveTo(262, 560 + i * 10); g.lineTo(302, 560 + i * 10); g.stroke();
  }
  g.beginPath(); g.moveTo(282, 560); g.lineTo(282, 644); g.stroke();
  g.restore();
  g.save();
  g.translate(270, 420);
  g.rotate(-Math.PI / 2);
  txt(g, 'ARCHIVE & STAIR', 0, 0, mono(13, 600), BLU, 'center');
  g.restore();

  // courtyard between the halls
  g.save();
  g.fillStyle = 'rgba(126,190,232,0.16)';
  g.fillRect(322, 402, 380, 164);
  g.strokeStyle = BLU_SOFT;
  g.lineWidth = 1.6;
  g.setLineDash([7, 5]);
  g.strokeRect(322, 402, 380, 164);
  g.setLineDash([]);
  planTree(g, 380, 452, 26, BLU_SOFT, 7);
  planTree(g, 470, 520, 30, BLU_SOFT, 9);
  planTree(g, 590, 436, 24, BLU_SOFT, 11);
  planTree(g, 652, 520, 22, BLU_SOFT, 13);
  // stepping stones across the courtyard
  for (let i = 0; i < 6; i += 1) {
    g.beginPath();
    g.ellipse(512 + i * 24, 478 + Math.sin(i) * 8, 8, 5, 0.3, 0, Math.PI * 2);
    g.strokeStyle = BLU_FAINT; g.lineWidth = 1.4; g.stroke();
  }
  g.restore();
  txt(g, 'COURTYARD', 512, 444, mono(13, 600), BLU, 'center');
  txt(g, '42.0 m²', 512, 562, mono(12, 500), BLU_SOFT, 'center');

  // entrance steps at the south-east of hall north
  g.save();
  g.strokeStyle = BLU;
  g.lineWidth = 1.8;
  for (let i = 0; i < 4; i += 1) {
    g.beginPath(); g.moveTo(702, 600 - i * 1 + i * 9); g.lineTo(702 + 26 + i * 8, 600 + i * 9 - i * 9);
    g.stroke();
  }
  g.strokeRect(702, 600, 44, 32);
  g.strokeStyle = BLU_SOFT;
  g.beginPath(); g.moveTo(746, 616); g.lineTo(880, 616); g.stroke();
  g.restore();
  txt(g, 'ENTRY', 760, 648, mono(12, 600), BLU_SOFT);

  // trees around the site
  [[210, 250, 24], [560, 190, 20], [810, 250, 23], [880, 700, 26], [230, 800, 28], [160, 560, 22], [700, 756, 18], [430, 852, 20]].forEach(([x, y, r2], i) => planTree(g, x, y, r2, 'rgba(186,224,248,0.62)', 30 + i));

  /* --- grid bubbles --- */
  g.save();
  g.strokeStyle = BLU_FAINT;
  g.lineWidth = 1.1;
  ['A', 'B', 'C', 'D', 'E'].forEach((lab, i) => {
    const px = 240 + i * 115.5;
    g.beginPath(); g.moveTo(px, 254); g.lineTo(px, 704); g.stroke();
    bubble(g, px, 232, lab, BLU_SOFT, 15);
  });
  ['1', '2', '3', '4'].forEach((lab, i) => {
    const py = 300 + i * 122.6;
    g.beginPath(); g.moveTo(196, py); g.lineTo(724, py); g.stroke();
    bubble(g, 174, py, lab, BLU_SOFT, 15);
  });
  g.restore();

  /* --- section cut A–A --- */
  g.save();
  g.strokeStyle = VERM;
  g.lineWidth = 3;
  g.setLineDash([26, 8, 5, 8]);
  g.beginPath(); g.moveTo(516, 196); g.lineTo(516, 752); g.stroke();
  g.setLineDash([]);
  g.beginPath(); g.moveTo(516, 196); g.lineTo(500, 224); g.lineTo(532, 224); g.closePath();
  g.fillStyle = VERM; g.fill();
  g.beginPath(); g.moveTo(516, 752); g.lineTo(500, 724); g.lineTo(532, 724); g.closePath(); g.fill();
  g.restore();
  txt(g, 'A', 540, 200, serif(24, 700), VERM);
  txt(g, 'A', 540, 748, serif(24, 700), VERM);

  /* --- dimension chain below the plan --- */
  dimH(g, 240, 322, 726, '8 200', BLU, 'rgba(11,28,48,0.9)', 704);
  dimH(g, 322, 702, 726, '38 000', BLU, 'rgba(11,28,48,0.9)', 700);
  dimH(g, 240, 702, 766, '46 200', BLU, 'rgba(11,28,48,0.9)', null);
  dimV(g, 300, 668, 208, '36 800', BLU, 'rgba(11,28,48,0.9)', 240);

  /* --- north arrow & scale bar --- */
  northArrow(g, 112, 112, 30, BLU);
  scaleBar(g, 64, 902, BLU, BLU_SOFT);
  txt(g, 'SCALE 1:200  @  A1', 64, 880, mono(12, 500), BLU_SOFT);

  // small hand revision note
  note(g, 'rev C — entry canopy +900, clear over doors', 742, 474, '#FF7A61', 25);

  titleBlock(g, 'blue', {
    title: 'Site Plan & Ground Floor',
    sub: 'Kamo Timber Library  ·  Kamo, Kyoto',
    no: 'A-101', scale: '1:200', rev: 'C',
  });

  addGrain(g, CW, CH, 4, 3101);
  return c;
}

/* =====================================================================
   SHEET 1 — SECTIONS (A-201) · vellum + ink
   ===================================================================== */
export function drawSections() {
  const c = makeCanvas(CW, CH);
  const g = c.getContext('2d');
  setup(g, CW, CH, 'paper');
  frame(g, 'paper');

  spaced(g, 'KAMO TIMBER LIBRARY', 60, 68, mono(14, 600), INK_SOFT, 3);
  spaced(g, 'LONGITUDINAL SECTION  ·  A–A', 60, 92, mono(12, 500), INK_FAINT, 2.4);
  txt(g, 'A-201', CW - 62, 74, serif(40, 600), INK, 'right');

  const GL = 760;
  const FFL = 742;
  const EAVE = 424;

  /* --- earth under the ground line --- */
  hatch(g, 50, GL + 12, 1010, 118, 15, 'rgba(27,44,61,0.4)', 1.2, 45);
  g.save();
  g.strokeStyle = INK;
  g.lineWidth = 4.5;
  g.beginPath(); g.moveTo(50, GL); g.lineTo(1066, GL); g.stroke();
  g.restore();

  /* --- foundation, plinth & floor slab --- */
  const hatchBlock = (x, y, w, h) => {
    g.save();
    g.fillStyle = 'rgba(48,70,92,0.14)';
    g.fillRect(x, y, w, h);
    hatch(g, x, y, w, h, 9, 'rgba(27,44,61,0.55)', 1.3, -45);
    g.strokeStyle = INK;
    g.lineWidth = 2.6;
    g.strokeRect(x, y, w, h);
    g.restore();
  };
  hatchBlock(128, FFL, 900, 18); // floor slab / plinth
  hatchBlock(148, FFL + 18, 22, GL - FFL - 18);
  hatchBlock(540, FFL + 18, 18, GL - FFL - 18);
  hatchBlock(608, FFL + 18, 18, GL - FFL - 18);
  hatchBlock(986, FFL + 18, 22, GL - FFL - 18);

  /* --- hall 1 (south) x 170..548 --- */
  const drawHall = (x0, x1, ridgeX, label) => {
    const rY = 280;
    // cut walls
    hatchBlock(x0 - 11, EAVE, 22, FFL - EAVE);
    hatchBlock(x1 - 11, EAVE, 22, FFL - EAVE);
    // roof: two thick slopes
    g.save();
    g.strokeStyle = INK;
    g.lineCap = 'round';
    g.lineWidth = 7;
    g.beginPath();
    g.moveTo(x0 - 34, EAVE + 4); g.lineTo(ridgeX, rY);
    g.lineTo(x1 + 34, EAVE + 4);
    g.stroke();
    // roof build-up (inner line)
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(x0 - 34, EAVE + 14); g.lineTo(ridgeX, rY + 14); g.lineTo(x1 + 34, EAVE + 14);
    g.stroke();
    // glulam truss
    g.lineWidth = 3.2;
    g.beginPath();
    g.moveTo(x0, EAVE); g.lineTo(x1, EAVE); // bottom chord
    g.stroke();
    g.lineWidth = 2.4;
    const bays = 6;
    for (let i = 0; i <= bays; i += 1) {
      const bx = x0 + ((x1 - x0) / bays) * i;
      const ty = rY + 14 + Math.abs(bx - ridgeX) * ((EAVE + 14 - (rY + 14)) / ((x1 - x0) / 2));
      g.beginPath();
      g.moveTo(bx, EAVE); g.lineTo(bx, ty);
      g.stroke();
      if (i < bays) {
        const nx = x0 + ((x1 - x0) / bays) * (i + 1);
        const nty = rY + 14 + Math.abs(nx - ridgeX) * ((EAVE + 14 - (rY + 14)) / ((x1 - x0) / 2));
        g.beginPath();
        g.moveTo(bx, EAVE);
        g.lineTo(nx, nty);
        g.stroke();
      }
    }
    g.restore();
    // bookshelves in elevation along the back wall
    g.save();
    g.strokeStyle = INK_SOFT;
    g.lineWidth = 1.5;
    const shX0 = x0 + 28, shX1 = x1 - 28;
    for (let s = 0; s < 5; s += 1) {
      const sy = EAVE + 44 + s * 54;
      g.beginPath(); g.moveTo(shX0, sy); g.lineTo(shX1, sy); g.stroke();
      // books: uneven vertical ticks
      const rr2 = rng(100 + s * 7);
      for (let bx = shX0 + 6; bx < shX1 - 8; bx += 5 + rr2() * 6) {
        if (rr2() > 0.82) continue;
        const bh = 20 + rr2() * 22;
        g.beginPath(); g.moveTo(bx, sy); g.lineTo(bx, sy - bh); g.stroke();
      }
    }
    g.restore();
    txt(g, label, (x0 + x1) / 2, 447, mono(14, 600), INK, 'center');
    // section cut bubbles at eaves
    // windows in far wall (clerestory strip)
    g.save();
    g.strokeStyle = INK_SOFT;
    g.lineWidth = 1.4;
    const stripY = EAVE + 20;
    g.strokeRect(x0 + 30, stripY, x1 - x0 - 60, 12);
    for (let i = 1; i < 10; i += 1) {
      const px = x0 + 30 + ((x1 - x0 - 60) / 10) * i;
      g.beginPath(); g.moveTo(px, stripY); g.lineTo(px, stripY + 12); g.stroke();
    }
    g.restore();
  };

  drawHall(170, 548, 359, 'READING HALL  ·  SOUTH');
  drawHall(620, 976, 812, 'READING HALL  ·  NORTH');

  /* --- courtyard between the halls, glazed link --- */
  g.save();
  g.strokeStyle = INK;
  g.lineWidth = 4;
  g.beginPath(); g.moveTo(559, 512); g.lineTo(609, 512); g.stroke();
  g.lineWidth = 1.8;
  g.beginPath();
  g.moveTo(559, 512); g.lineTo(559, 548); g.moveTo(609, 512); g.lineTo(609, 548);
  g.moveTo(566, 512); g.lineTo(566, 530); g.moveTo(582, 512); g.lineTo(582, 530); g.moveTo(598, 512); g.lineTo(598, 530);
  g.stroke();
  g.restore();
  elevTree(g, 584, FFL, 210, INK_SOFT);
  scaleFigure(g, 282, FFL, 88, INK);
  scaleFigure(g, 428, FFL, 82, INK_SOFT);
  scaleFigure(g, 760, FFL, 86, INK);
  scaleFigure(g, 905, FFL, 80, INK_SOFT);

  /* --- floor surface line --- */
  g.save();
  g.strokeStyle = INK;
  g.lineWidth = 3.4;
  g.beginPath(); g.moveTo(137, FFL); g.lineTo(1010, FFL); g.stroke();
  g.restore();

  /* --- levels --- */
  levelMark(g, 1024, GL, 'GL ±0.000', INK, 'rgba(244,246,248,0.92)', 1);
  levelMark(g, 1024, FFL, '+0.450 FFL', INK, 'rgba(244,246,248,0.92)', 1);
  levelMark(g, 1024, EAVE, '+4.200', INK, 'rgba(244,246,248,0.92)', 1);
  g.save();
  g.strokeStyle = INK_FAINT;
  g.lineWidth = 1.3;
  g.setLineDash([9, 6]);
  g.beginPath(); g.moveTo(120, EAVE); g.lineTo(1000, EAVE); g.stroke();
  g.setLineDash([]);
  g.restore();
  txt(g, '+7.100 RIDGE', 836, 262, mono(13, 600), INK);

  /* --- dimensions over the roofs --- */
  dimH(g, 148, 559, 210, '26 400', INK, 'rgba(244,246,248,0.9)', 410);
  dimH(g, 559, 609, 210, '3 200', INK, 'rgba(244,246,248,0.9)', 500);
  dimH(g, 609, 998, 210, '24 800', INK, 'rgba(244,246,248,0.9)', 410);
  dimH(g, 148, 998, 174, '54 400', INK, 'rgba(244,246,248,0.9)', null);
  dimV(g, 280, GL, 88, '7 100', INK, 'rgba(244,246,248,0.9)', 128);

  /* --- detail callouts --- */
  g.save();
  g.strokeStyle = INK;
  g.lineWidth = 1.6;
  g.beginPath(); g.arc(337, 428, 24, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.moveTo(337, 404); g.lineTo(337, 392); g.lineTo(400, 356); g.stroke();
  g.restore();
  txt(g, '3', 337, 429, serif(22, 700), INK, 'center');
  txt(g, 'A-501', 406, 350, mono(12, 600), INK_SOFT);
  g.save();
  g.strokeStyle = INK;
  g.lineWidth = 1.6;
  g.beginPath(); g.arc(790, 434, 24, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.moveTo(790, 410); g.lineTo(790, 392); g.lineTo(716, 356); g.stroke();
  g.restore();
  txt(g, '4', 790, 435, serif(22, 700), INK, 'center');
  txt(g, 'A-502', 648, 350, mono(12, 600), INK_SOFT);

  /* --- redline: clerestory monitor on hall north, clouded in vermilion --- */
  g.save();
  // monitor box
  g.fillStyle = 'rgba(244,246,248,0.9)';
  g.fillRect(770, 344, 104, 40);
  g.strokeStyle = INK;
  g.lineWidth = 3.6;
  g.strokeRect(770, 344, 104, 40);
  g.lineWidth = 1.4;
  g.beginPath();
  g.moveTo(770, 356); g.lineTo(874, 356);
  for (let i = 1; i < 5; i += 1) { g.moveTo(770 + i * 20.8, 344); g.lineTo(770 + i * 20.8, 356); }
  g.stroke();
  g.restore();
  revCloud(g, 752, 326, 140, 76, VERM, 10, 2.4);
  g.save();
  g.strokeStyle = VERM;
  g.lineWidth = 1.8;
  g.beginPath(); g.moveTo(892, 352); g.lineTo(946, 322); g.lineTo(984, 322); g.stroke();
  g.restore();
  note(g, 'rev C — clerestory +300', 880, 300, VERM, 27);
  note(g, 'owner 04/12  ·  TK', 900, 322, VERM, 22);

  // revision underline under north hall label
  g.save();
  g.strokeStyle = VERM;
  g.lineWidth = 2.4;
  g.beginPath();
  g.moveTo(668, 458); g.quadraticCurveTo(762, 464, 874, 457);
  g.stroke();
  g.restore();

  titleBlock(g, 'paper', {
    title: 'Section A–A',
    sub: 'Kamo Timber Library  ·  long section',
    no: 'A-201', scale: '1:100', rev: 'C',
  });

  addGrain(g, CW, CH, 5, 3202);
  return c;
}

/* =====================================================================
   SHEET 2 — ELEVATIONS (A-301) · vellum + ink
   ===================================================================== */
export function drawElevations() {
  const c = makeCanvas(CW, CH);
  const g = c.getContext('2d');
  setup(g, CW, CH, 'paper');
  frame(g, 'paper');

  spaced(g, 'KAMO TIMBER LIBRARY', 60, 68, mono(14, 600), INK_SOFT, 3);
  spaced(g, 'NORTH & SOUTH ELEVATIONS', 60, 92, mono(12, 500), INK_FAINT, 2.4);
  txt(g, 'A-301', CW - 62, 74, serif(40, 600), INK, 'right');

  /* ---- one elevation generator ---- */
  const elevation = (o) => {
    const { x0, x1, gY, variant } = o;
    const eaveY = gY - 178;
    const ridgeY = gY - 300;
    const gap0 = x0 + (variant === 'north' ? 382 : 398);
    const gap1 = gap0 + 54;
    const h1r = (x0 + gap0) / 2;
    const h2r = (gap1 + x1) / 2;

    // ground line + hatch ticks
    g.save();
    g.strokeStyle = INK;
    g.lineWidth = 3.6;
    g.beginPath(); g.moveTo(x0 - 66, gY); g.lineTo(x1 + 76, gY); g.stroke();
    g.lineWidth = 1.3;
    g.strokeStyle = 'rgba(27,44,61,0.5)';
    for (let px = x0 - 60; px <= x1 + 70; px += 14) {
      g.beginPath(); g.moveTo(px, gY); g.lineTo(px - 9, gY + 13); g.stroke();
    }
    g.restore();

    // stone plinth band
    g.save();
    g.fillStyle = 'rgba(50,74,98,0.16)';
    g.fillRect(x0, gY - 34, gap0 - x0, 34);
    g.fillRect(gap1, gY - 34, x1 - gap1, 34);
    g.strokeStyle = INK;
    g.lineWidth = 2.2;
    g.strokeRect(x0, gY - 34, gap0 - x0, 34);
    g.strokeRect(gap1, gY - 34, x1 - gap1, 34);
    g.lineWidth = 1;
    g.strokeStyle = 'rgba(27,44,61,0.45)';
    for (let px = x0 + 34; px < gap0; px += 34) { g.beginPath(); g.moveTo(px, gY - 34); g.lineTo(px, gY); g.stroke(); }
    for (let px = gap1 + 34; px < x1; px += 34) { g.beginPath(); g.moveTo(px, gY - 34); g.lineTo(px, gY); g.stroke(); }
    g.restore();

    // wall field: plaster + timber fins
    const wallRect = (a, b) => {
      g.save();
      g.fillStyle = variant === 'south' ? 'rgba(184,140,92,0.22)' : 'rgba(210,220,230,0.5)';
      g.fillRect(a, eaveY + 30, b - a, gY - 34 - eaveY - 30);
      g.strokeStyle = INK;
      g.lineWidth = 2.4;
      g.strokeRect(a, eaveY + 30, b - a, gY - 34 - eaveY - 30);
      // horizontal timber boards or vertical fins
      if (variant === 'north') {
        g.strokeStyle = 'rgba(27,44,61,0.5)';
        g.lineWidth = 1.2;
        for (let py = eaveY + 42; py < gY - 36; py += 11) { g.beginPath(); g.moveTo(a, py); g.lineTo(b, py); g.stroke(); }
      } else {
        g.strokeStyle = 'rgba(27,44,61,0.62)';
        g.lineWidth = 2;
        for (let px = a + 12; px < b - 6; px += 16) { g.beginPath(); g.moveTo(px, eaveY + 32); g.lineTo(px, gY - 36); g.stroke(); }
      }
      g.restore();
    };

    // clerestory glazing band just under eaves
    const clerestory = (a, b) => {
      g.save();
      g.fillStyle = 'rgba(126,170,205,0.32)';
      g.fillRect(a, eaveY + 4, b - a, 26);
      g.strokeStyle = INK;
      g.lineWidth = 2;
      g.strokeRect(a, eaveY + 4, b - a, 26);
      g.lineWidth = 1.2;
      for (let px = a + 28; px < b; px += 28) { g.beginPath(); g.moveTo(px, eaveY + 4); g.lineTo(px, eaveY + 30); g.stroke(); }
      g.restore();
    };

    clerestory(x0 + 16, gap0 - 16);
    clerestory(gap1 + 16, x1 - 16);
    wallRect(x0 + 16, gap0 - 16);
    wallRect(gap1 + 16, x1 - 16);

    // openings
    const door = (dx) => {
      g.save();
      g.fillStyle = 'rgba(22,40,58,0.5)';
      g.fillRect(dx, gY - 34 - 64, 42, 64);
      g.strokeStyle = INK; g.lineWidth = 2.2; g.strokeRect(dx, gY - 34 - 64, 42, 64);
      g.restore();
    };
    const win = (wx, ww) => {
      g.save();
      g.fillStyle = 'rgba(126,170,205,0.4)';
      g.fillRect(wx, gY - 34 - 92, ww, 54);
      g.strokeStyle = INK; g.lineWidth = 2.2; g.strokeRect(wx, gY - 34 - 92, ww, 54);
      g.lineWidth = 1.2;
      for (let i = 1; i < 4; i += 1) { g.beginPath(); g.moveTo(wx + (ww / 4) * i, gY - 34 - 92); g.lineTo(wx + (ww / 4) * i, gY - 34 - 38); g.stroke(); }
      g.restore();
    };
    if (variant === 'north') {
      win(x0 + 60, 76); win(x0 + 180, 76); win(x0 + 286, 62);
      win(gap1 + 44, 76); win(gap1 + 170, 76); win(gap1 + 280, 54);
      door(gap1 + 128 - 20);
    } else {
      // south: big sliding doors to courtyard + fins
      g.save();
      g.fillStyle = 'rgba(20,38,56,0.55)';
      g.fillRect(x0 + 60, gY - 34 - 108, 112, 108);
      g.strokeStyle = INK; g.lineWidth = 2.4; g.strokeRect(x0 + 60, gY - 34 - 108, 112, 108);
      g.lineWidth = 1.3;
      for (let i = 1; i < 4; i += 1) { g.beginPath(); g.moveTo(x0 + 60 + i * 28, gY - 34 - 108); g.lineTo(x0 + 60 + i * 28, gY - 34); g.stroke(); }
      g.fillRect(gap1 + 40, gY - 34 - 108, 96, 108);
      g.strokeRect(gap1 + 40, gY - 34 - 108, 96, 108);
      for (let i = 1; i < 3; i += 1) { g.beginPath(); g.moveTo(gap1 + 40 + i * 32, gY - 34 - 108); g.lineTo(gap1 + 40 + i * 32, gY - 34); g.stroke(); }
      g.restore();
      // entry steps & canopy at far east
      g.save();
      g.strokeStyle = INK; g.lineWidth = 2;
      g.strokeRect(x1 - 90, gY - 70, 78, 8);
      g.beginPath(); g.moveTo(x1 - 84, gY - 62); g.lineTo(x1 - 84, gY - 40); g.moveTo(x1 - 18, gY - 62); g.lineTo(x1 - 18, gY - 40); g.stroke();
      g.strokeRect(x1 - 110, gY - 8, 116, 8); g.strokeRect(x1 - 122, gY, 140, 8);
      g.restore();
    }

    // roof: two pitched roofs + low glazed link
    g.save();
    g.strokeStyle = INK;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.lineWidth = 7;
    // hall 1
    g.beginPath(); g.moveTo(x0 - 32, eaveY + 8); g.lineTo(h1r, ridgeY); g.lineTo(gap0 + 10, eaveY + 8); g.stroke();
    // hall 2
    g.beginPath(); g.moveTo(gap1 - 10, eaveY + 8); g.lineTo(h2r, ridgeY); g.lineTo(x1 + 32, eaveY + 8); g.stroke();
    // link roof
    g.lineWidth = 6;
    g.beginPath(); g.moveTo(gap0 - 8, eaveY + 56); g.lineTo(gap1 + 8, eaveY + 56); g.stroke();
    // standing seam ticks
    g.lineWidth = 1.2;
    g.strokeStyle = 'rgba(27,44,61,0.5)';
    for (let px = x0; px < gap0; px += 20) {
      const t = Math.min(1, Math.abs(px - h1r) / (h1r - x0 + 32));
      const py = ridgeY + t * (eaveY + 8 - ridgeY);
      g.beginPath(); g.moveTo(px, py + 4); g.lineTo(px, py + 12); g.stroke();
    }
    for (let px = gap1; px < x1; px += 20) {
      const t = Math.min(1, Math.abs(px - h2r) / (x1 + 32 - h2r));
      const py = ridgeY + t * (eaveY + 8 - ridgeY);
      g.beginPath(); g.moveTo(px, py + 4); g.lineTo(px, py + 12); g.stroke();
    }
    g.restore();

    // courtyard opening between halls: showing a tree behind
    g.save();
    g.fillStyle = 'rgba(244,246,248,0.75)';
    g.fillRect(gap0, eaveY + 56, gap1 - gap0, gY - eaveY - 56);
    g.restore();
    elevTree(g, (gap0 + gap1) / 2, gY - 4, 168, INK_SOFT);

    // edge trees + figures
    elevTree(g, x0 - 46, gY, 200, INK_SOFT);
    elevTree(g, x1 + 52, gY, 176, INK_SOFT);
    scaleFigure(g, x0 + 44, gY, 44, INK);
    scaleFigure(g, gap1 + 110, gY, 42, INK_SOFT);
    scaleFigure(g, x1 - 150, gY, 44, INK);

    // dimension line above
    dimH(g, x0, x1, ridgeY - 42, '46 200', INK, 'rgba(244,246,248,0.9)', ridgeY - 16);
    // level marks right
    levelMark(g, x1 + 86, gY, '±0.000', INK, 'rgba(244,246,248,0.92)', 1);
    levelMark(g, x1 + 86, ridgeY, '+7.100', INK, 'rgba(244,246,248,0.92)', 1);
    return { eaveY, ridgeY, gap0, gap1, h1r, h2r };
  };

  /* ---- north elevation (top) ---- */
  const n = elevation({ x0: 152, x1: 762, gY: 456, variant: 'north' });
  txt(g, 'NORTH ELEVATION', 152, 486, mono(14, 700), INK);
  txt(g, '1:150', 344, 486, mono(13, 500), INK_SOFT);
  // material leaders
  g.save();
  g.strokeStyle = INK_SOFT; g.lineWidth = 1.2;
  g.beginPath(); g.moveTo(230, 232); g.lineTo(206, 200); g.lineTo(150, 200); g.stroke();
  g.beginPath(); g.moveTo(700, 250); g.lineTo(760, 210); g.lineTo(804, 210); g.stroke();
  g.restore();
  txt(g, 'zinc standing seam', 152, 186, mono(12, 500), INK_SOFT);
  txt(g, 'hinoki slats 30×60', 806, 210, mono(12, 500), INK_SOFT);
  txt(g, 'lime plaster  ·  sugi boarding', 430, 500, mono(11, 500), INK_SOFT);

  /* ---- south elevation (bottom) ---- */
  const s = elevation({ x0: 152, x1: 762, gY: 892, variant: 'south' });
  txt(g, 'SOUTH ELEVATION', 152, 922, mono(14, 700), INK);
  txt(g, '1:150', 344, 922, mono(13, 500), INK_SOFT);

  /* ---- redline note on the south fins ---- */
  revCloud(g, 560, 600, 128, 200, VERM, 10, 2.4);
  note(g, 'rev B — fins 300 c/c', 790, 604, VERM, 27);
  note(g, 'was 400  ·  TK 02/12', 796, 630, VERM, 22);
  g.save();
  g.strokeStyle = VERM; g.lineWidth = 1.8;
  g.beginPath(); g.moveTo(788, 616); g.lineTo(694, 660); g.stroke();
  g.restore();

  // key notes left column
  txt(g, 'Scale figures 1 700 mm', 64, 168, mono(11, 500), INK_FAINT);
  txt(g, 'Sheet 3 of 3', 64, 956, mono(12, 600), INK_SOFT);
  // small north arrow (orientation of view)
  g.save();
  g.translate(64, 520);
  g.strokeStyle = INK_SOFT; g.lineWidth = 1.4;
  g.beginPath(); g.arc(0, 0, 20, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.moveTo(0, -14); g.lineTo(6, 8); g.lineTo(0, 3); g.lineTo(-6, 8); g.closePath(); g.fillStyle = INK_SOFT; g.fill();
  g.restore();
  txt(g, 'N', 64, 490, mono(11, 700), INK_SOFT, 'center');

  titleBlock(g, 'paper', {
    title: 'North & South Elevations',
    sub: 'Kamo Timber Library  ·  Kamo, Kyoto',
    no: 'A-301', scale: '1:150', rev: 'B',
  });

  addGrain(g, CW, CH, 5, 3303);
  return c;
}
