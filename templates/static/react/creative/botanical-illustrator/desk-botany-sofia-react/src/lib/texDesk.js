// The desk: Moss-Slate herbarium felt on a darker wooden table, with a stitched calico
// border, a faint circular herbarium stamp, ghostly pressed-leaf silhouettes and a scale
// bar along the front edge. One canvas texture.
import { makeCanvas, rng, roundRect, addFibres, addGrain, spacedText } from './canvas.js';
import { PALETTE, DESK_PLANE } from './layout.js';

const MAT = { w: 19.4, d: 11.9, r: 0.46 };

function leafPath(g, x, y, len, wid, ang) {
  const dx = Math.cos(ang);
  const dy = Math.sin(ang);
  const nx = -dy;
  const ny = dx;
  g.beginPath();
  g.moveTo(x, y);
  g.bezierCurveTo(x + dx * len * 0.25 + nx * wid, y + dy * len * 0.25 + ny * wid, x + dx * len * 0.7 + nx * wid * 0.7, y + dy * len * 0.7 + ny * wid * 0.7, x + dx * len, y + dy * len);
  g.bezierCurveTo(x + dx * len * 0.7 - nx * wid * 0.7, y + dy * len * 0.7 - ny * wid * 0.7, x + dx * len * 0.25 - nx * wid, y + dy * len * 0.25 - ny * wid, x, y);
  g.closePath();
  g.moveTo(x, y);
  g.lineTo(x + dx * len, y + dy * len);
}

function drawGhostSprig(g, x, y, ang, scale, r, color) {
  g.save();
  g.translate(x, y);
  g.rotate(ang);
  g.strokeStyle = color;
  g.fillStyle = color;
  g.lineCap = 'round';
  const len = 2.1 * scale;
  g.lineWidth = Math.max(2, 0.05 * scale * 91);
  g.beginPath();
  g.moveTo(0, 0);
  g.quadraticCurveTo(len * 0.45, -0.1 * scale * 91, len, 0);
  g.stroke();
  const n = 6;
  for (let i = 1; i <= n; i += 1) {
    const t = i / (n + 0.4);
    const px = len * t;
    const ll = (0.5 - t * 0.26) * scale * 91 * (0.85 + r() * 0.3);
    const lw = ll * 0.34;
    for (const side of [-1, 1]) {
      g.save();
      g.translate(px, 0);
      g.rotate(side * (0.85 + r() * 0.2));
      g.globalAlpha = 0.9;
      leafPath(g, 0, 0, ll, lw, 0);
      g.fill();
      g.restore();
    }
  }
  leafPath(g, 0, 0, 0.54 * scale * 91, 0.15 * scale * 91, -Math.PI / 2 + 0.05);
  g.fill();
  g.restore();
}

function drawGhostFern(g, x, y, ang, scale, r, color) {
  g.save();
  g.translate(x, y);
  g.rotate(ang);
  g.strokeStyle = color;
  g.fillStyle = color;
  g.lineCap = 'round';
  const len = 2.4 * scale * 91;
  g.lineWidth = Math.max(2, 0.045 * scale * 91);
  g.beginPath();
  g.moveTo(0, 0);
  g.quadraticCurveTo(len * 0.5, -0.16 * len, len, 0.06 * len);
  g.stroke();
  for (let i = 1; i <= 12; i += 1) {
    const t = i / 13;
    const px = len * t;
    const py = -0.16 * len * (2 * t * (1 - t)) + 0.06 * len * t * t;
    const ll = (0.46 - 0.33 * t) * len * 0.46;
    for (const side of [-1, 1]) {
      g.save();
      g.translate(px, py);
      g.rotate(side * 1.12);
      g.beginPath();
      g.ellipse(ll * 0.55, 0, ll * 0.55, ll * 0.15, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
  }
  g.restore();
}

export function makeDeskTexture() {
  const CW = 2048;
  const k = CW / DESK_PLANE.w; // px per world unit
  const CH = Math.round(DESK_PLANE.d * k);
  const c = makeCanvas(CW, CH);
  const g = c.getContext('2d');
  const r = rng(1690);

  const toX = (wx) => (wx + DESK_PLANE.w / 2) * k;
  const toY = (wz) => (wz + DESK_PLANE.d / 2) * k;

  /* ---- outer wooden table: deep moss with long grain ---- */
  g.fillStyle = '#121813';
  g.fillRect(0, 0, CW, CH);
  for (let i = 0; i < 170; i += 1) {
    const y = r() * CH;
    g.strokeStyle = r() > 0.52 ? 'rgba(96,124,100,0.035)' : 'rgba(0,0,0,0.14)';
    g.lineWidth = 1 + r() * 2.6;
    g.beginPath();
    g.moveTo(0, y);
    for (let x = 0; x <= CW; x += 150) g.lineTo(x, y + (r() - 0.5) * 5);
    g.stroke();
  }
  const lg = g.createRadialGradient(CW * 0.46, CH * 0.42, 70, CW * 0.5, CH * 0.5, CW * 0.62);
  lg.addColorStop(0, 'rgba(86,112,90,0.18)');
  lg.addColorStop(1, 'rgba(4,9,6,0.5)');
  g.fillStyle = lg;
  g.fillRect(0, 0, CW, CH);

  /* ---- the felt work mat ---- */
  const mx = toX(-MAT.w / 2);
  const my = toY(-MAT.d / 2);
  const mw = MAT.w * k;
  const mh = MAT.d * k;
  const rad = MAT.r * k;

  g.save();
  g.shadowColor = 'rgba(0,0,0,0.6)';
  g.shadowBlur = 30;
  g.shadowOffsetY = 10;
  roundRect(g, mx, my, mw, mh, rad);
  g.fillStyle = PALETTE.desk;
  g.fill();
  g.restore();

  g.save();
  roundRect(g, mx, my, mw, mh, rad);
  g.clip();

  g.fillStyle = PALETTE.desk;
  g.fillRect(mx, my, mw, mh);

  // soft mottling
  for (let i = 0; i < 54; i += 1) {
    const x = mx + r() * mw;
    const y = my + r() * mh;
    const rr = (0.07 + r() * 0.22) * mw;
    const rg = g.createRadialGradient(x, y, 0, x, y, rr);
    rg.addColorStop(0, r() > 0.48 ? 'rgba(84,116,92,0.09)' : 'rgba(4,10,6,0.2)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg;
    g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
  }

  // felt fibres
  addFibres(g, CW, CH, { count: 1900, seed: 19, light: '#a9c2ab', dark: '#04100a', alpha: 0.04, len: 16 });

  // faint watermark stamp, top centre
  {
    const sx = toX(0.1);
    const sy = toY(-4.42);
    const rr = 0.8 * k;
    g.save();
    g.translate(sx, sy);
    g.globalAlpha = 0.14;
    g.strokeStyle = PALETTE.sage;
    g.fillStyle = PALETTE.sage;
    g.lineWidth = 3;
    g.beginPath();
    g.arc(0, 0, rr, 0, Math.PI * 2);
    g.stroke();
    g.lineWidth = 1.5;
    g.beginPath();
    g.arc(0, 0, rr - 14, 0, Math.PI * 2);
    g.stroke();
    // ring lettering
    const txt = 'HERBARIUM GOTHENBURGENSE · SL · HERBARIUM GOTHENBURGENSE · SL · ';
    const chars = txt.split('');
    g.font = '700 19px "Space Mono", monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const rad2 = rr - 34;
    chars.forEach((ch, i) => {
      const a = (i / chars.length) * Math.PI * 2 - Math.PI / 2;
      g.save();
      g.rotate(a + Math.PI / 2);
      g.fillText(ch, 0, -rad2);
      g.restore();
    });
    // sprig emblem
    g.lineWidth = 4;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, 44);
    g.quadraticCurveTo(4, 0, 0, -46);
    g.stroke();
    for (let i = 0; i < 4; i += 1) {
      const yy = 26 - i * 20;
      const ll = 32 - i * 4;
      for (const side of [-1, 1]) {
        g.save();
        g.translate(0, yy);
        g.rotate(side * 0.95);
        leafPath(g, 0, 0, ll, ll * 0.32, 0);
        g.fill();
        g.restore();
      }
    }
    g.restore();
  }

  // ghost pressed leaves and ferns around the edges of the mat
  g.save();
  g.globalAlpha = 0.07;
  drawGhostFern(g, toX(-7.85), toY(3.95), -0.5, 1.15, r, '#7f9c83');
  drawGhostSprig(g, toX(-7.6), toY(-1.5), -0.28, 1.0, r, '#7f9c83');
  drawGhostSprig(g, toX(7.45), toY(0.45), 2.85, 0.95, r, '#0a130c');
  drawGhostFern(g, toX(3.55), toY(-3.35), 2.55, 0.82, r, '#7f9c83');
  drawGhostSprig(g, toX(-2.75), toY(4.2), 0.16, 0.85, r, '#0a130c');
  drawGhostSprig(g, toX(-3.15), toY(-4.15), -0.65, 0.9, r, '#7f9c83');
  drawGhostFern(g, toX(7.7), toY(4.1), 3.6, 0.92, r, '#7f9c83');
  drawGhostSprig(g, toX(2.0), toY(4.35), -0.1, 0.72, r, '#7f9c83');
  g.restore();

  // small seed specks & scuffs
  for (let i = 0; i < 70; i += 1) {
    const x = mx + r() * mw;
    const y = my + r() * mh;
    g.fillStyle = r() > 0.5 ? 'rgba(190,205,185,0.16)' : 'rgba(6,12,8,0.4)';
    g.beginPath();
    g.arc(x, y, 0.7 + r() * 1.6, 0, Math.PI * 2);
    g.fill();
  }
  g.restore(); // clip

  /* ---- stitched calico border ---- */
  g.save();
  roundRect(g, mx + 22, my + 22, mw - 44, mh - 44, rad - 16);
  g.setLineDash([13, 11]);
  g.lineWidth = 2.6;
  g.strokeStyle = 'rgba(148,176,150,0.8)';
  g.stroke();
  g.setLineDash([]);
  roundRect(g, mx + 40, my + 40, mw - 80, mh - 80, rad - 28);
  g.lineWidth = 1.4;
  g.strokeStyle = 'rgba(111,143,114,0.32)';
  g.stroke();
  g.restore();

  /* ---- scale bar along the front edge ---- */
  {
    const bx0 = toX(-2.6);
    const bx1 = toX(2.2);
    const by = toY(5.36);
    g.save();
    g.strokeStyle = 'rgba(186,204,188,0.5)';
    g.fillStyle = 'rgba(186,204,188,0.5)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(bx0, by);
    g.lineTo(bx1, by);
    g.stroke();
    const n = 12;
    for (let i = 0; i <= n; i += 1) {
      const px = bx0 + ((bx1 - bx0) * i) / n;
      const h = i % 2 === 0 ? 14 : 8;
      g.beginPath();
      g.moveTo(px, by);
      g.lineTo(px, by - h);
      g.stroke();
    }
    g.font = '400 17px "Space Mono", monospace';
    g.textBaseline = 'top';
    g.textAlign = 'center';
    for (let i = 0; i <= 6; i += 1) {
      const px = bx0 + ((bx1 - bx0) * (i * 2)) / n;
      g.fillText(String(i * 5), px, by + 8);
    }
    g.font = '700 34px "Kalam", cursive';
    g.textAlign = 'left';
    g.fillText('Skala 1:1 — mätt i Göteborg', bx1 + 26, by - 22);
    g.font = '400 17px "Space Mono", monospace';
    g.textAlign = 'right';
    g.fillText('ARBETSBORD · LINDSTRÖM FIELD HERBARIUM', bx0 - 26, by - 12);
    g.restore();
  }

  addGrain(g, CW, CH, 7, 11);

  return c;
}
