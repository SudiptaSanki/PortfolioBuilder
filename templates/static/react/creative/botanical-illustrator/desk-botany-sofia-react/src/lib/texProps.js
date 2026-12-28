// Prop textures for the herbarium desk: oak grain, press plaque, seed-jar labels,
// linen notebook cover / lining / three page spreads, the etched brass tag, the label sheet
// in the mounting-paper stack and the magnifier lens tint.
import { makeCanvas, rng, roundRect, addGrain, addFibres, spacedText, wrapText } from './canvas.js';
import { EXPEDITIONS, NOTES } from '../data/profile.js';

/* --------------------------------------------------------------- oak grain */

export function makeOakTex() {
  const W = 512;
  const H = 256;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  const r = rng(4711);
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#a37c53');
  grad.addColorStop(0.5, '#8c6744');
  grad.addColorStop(1, '#9a734c');
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 110; i += 1) {
    const y = r() * H;
    const amp = 2 + r() * 5;
    const f = 0.008 + r() * 0.02;
    g.strokeStyle = r() > 0.45 ? `rgba(64, 42, 24, ${0.08 + r() * 0.16})` : `rgba(226, 196, 150, ${0.05 + r() * 0.1})`;
    g.lineWidth = 0.8 + r() * 2.2;
    g.beginPath();
    for (let x = 0; x <= W; x += 16) {
      const yy = y + Math.sin(x * f + i) * amp + Math.sin(x * f * 2.7 + i * 3) * 1.5;
      if (x === 0) g.moveTo(x, yy); else g.lineTo(x, yy);
    }
    g.stroke();
  }
  // a few knots
  for (let i = 0; i < 3; i += 1) {
    const x = 60 + r() * (W - 120);
    const y = 40 + r() * (H - 80);
    for (let k = 0; k < 5; k += 1) {
      g.strokeStyle = `rgba(60, 38, 20, ${0.25 - k * 0.04})`;
      g.lineWidth = 1.6;
      g.beginPath();
      g.ellipse(x, y, 6 + k * 5, 3 + k * 2.4, 0.2, 0, Math.PI * 2);
      g.stroke();
    }
  }
  addGrain(g, W, H, 6, 5);
  return c;
}

/* -------------------------------------------------------------- press plaque */

export function makePressPlaque() {
  const W = 640;
  const H = 200;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#d9bd7c');
  grad.addColorStop(0.35, '#b8964f');
  grad.addColorStop(0.7, '#cfb06a');
  grad.addColorStop(1, '#a48645');
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  // brushed lines
  const r = rng(99);
  for (let i = 0; i < 70; i += 1) {
    g.strokeStyle = r() > 0.5 ? 'rgba(255,244,210,0.12)' : 'rgba(60,44,14,0.1)';
    g.lineWidth = 1 + r() * 1.5;
    g.beginPath();
    const y = r() * H;
    g.moveTo(0, y);
    g.lineTo(W, y + (r() - 0.5) * 6);
    g.stroke();
  }
  g.strokeStyle = 'rgba(52, 38, 12, 0.8)';
  g.lineWidth = 4;
  roundRect(g, 14, 14, W - 28, H - 28, 10);
  g.stroke();
  g.lineWidth = 1.5;
  roundRect(g, 26, 26, W - 52, H - 52, 6);
  g.stroke();
  // etched text (dark + light emboss)
  const draw = (txt, x, y, font, spacing = 0) => {
    g.font = font;
    g.textBaseline = 'middle';
    g.fillStyle = 'rgba(255, 244, 208, 0.4)';
    spacedText(g, txt, x + 1.5, y + 1.5, spacing, 'center');
    g.fillStyle = 'rgba(48, 34, 10, 0.92)';
    spacedText(g, txt, x, y, spacing, 'center');
  };
  draw('LINDSTRÖM · PLANT PRESS', W / 2, 74, '700 29px "Space Mono", monospace', 4);
  draw('GÖTEBORG · No. 01 · SL-26', W / 2, 126, '400 21px "Space Mono", monospace', 4);
  // little sprig
  g.strokeStyle = 'rgba(48, 34, 10, 0.9)';
  g.lineWidth = 2.6;
  g.lineCap = 'round';
  for (const sx of [40, W - 40]) {
    g.beginPath();
    g.moveTo(sx, 150);
    g.lineTo(sx, 54);
    g.stroke();
    for (let k = 0; k < 3; k += 1) {
      const yy = 128 - k * 26;
      for (const s of [-1, 1]) {
        g.beginPath();
        g.ellipse(sx + s * 10, yy, 9, 4, s * -0.6, 0, Math.PI * 2);
        g.fillStyle = 'rgba(48, 34, 10, 0.85)';
        g.fill();
      }
    }
  }
  return c;
}

/* ----------------------------------------------------------- seed jar labels */

export function makeJarLabel(index) {
  const ex = EXPEDITIONS[index];
  const S = 320;
  const c = makeCanvas(S, S);
  const g = c.getContext('2d');
  g.clearRect(0, 0, S, S);
  g.fillStyle = '#eef2ee';
  g.beginPath();
  g.arc(S / 2, S / 2, 150, 0, Math.PI * 2);
  g.fill();
  // ring
  g.strokeStyle = '#5d7a61';
  g.lineWidth = 7;
  g.beginPath();
  g.arc(S / 2, S / 2, 140, 0, Math.PI * 2);
  g.stroke();
  g.lineWidth = 2;
  g.beginPath();
  g.arc(S / 2, S / 2, 126, 0, Math.PI * 2);
  g.stroke();
  // ring text
  const ring = `SEED COLLECTION · ${ex.year} · LINDSTRÖM · `;
  g.font = '700 17px "Space Mono", monospace';
  g.fillStyle = '#4c6a50';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  Array.from(ring).forEach((ch, i) => {
    const a = (i / ring.length) * Math.PI * 2 - Math.PI / 2;
    g.save();
    g.rotate(a + Math.PI / 2 + 0.0);
    g.fillText(ch, 0, -106);
    g.restore();
  });
  // centre: latin genus + petite swedish
  const parts = ex.jarLabel.split(' · ');
  g.save();
  g.translate(S / 2, S / 2);
  g.fillStyle = '#2b302c';
  g.font = 'italic 600 46px "Cormorant Garamond", Georgia, serif';
  g.fillText(parts[0], 0, -22);
  g.font = '500 17px "Space Mono", monospace';
  g.fillStyle = '#8a6d31';
  g.fillText(parts[1] || '', 0, 18);
  g.fillStyle = 'rgba(43,48,44,0.65)';
  g.font = '400 26px "Kalam", cursive';
  g.fillText('SL-26-' + String(index + 1).padStart(3, '0'), 0, 54);
  g.restore();
  g.strokeStyle = 'rgba(43,48,44,0.18)';
  g.lineWidth = 2;
  g.beginPath();
  g.arc(S / 2, S / 2, 150, 0, Math.PI * 2);
  g.stroke();
  return c;
}

export function makeSeedTex() {
  const S = 256;
  const c = makeCanvas(S, S);
  const g = c.getContext('2d');
  const r = rng(2024);
  g.fillStyle = '#5a4b34';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 420; i += 1) {
    const x = r() * S;
    const y = r() * S;
    const rad = 3 + r() * 7;
    const tone = Math.floor(90 + r() * 120);
    g.fillStyle = `rgb(${tone + 30}, ${tone + 4}, ${Math.max(20, tone - 40)})`;
    g.beginPath();
    g.ellipse(x, y, rad, rad * (0.55 + r() * 0.4), r() * Math.PI, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(20,16,10,0.5)';
    g.lineWidth = 1.2;
    g.stroke();
  }
  return c;
}

/* ------------------------------------------------------------- field notebook */

function linenWeave(g, W, H, base = '#6f8f72', seed = 7) {
  g.fillStyle = base;
  g.fillRect(0, 0, W, H);
  const r = rng(seed);
  // woven crosshatch
  for (let y = 0; y < H; y += 4) {
    g.fillStyle = `rgba(255,255,255,${0.03 + r() * 0.035})`;
    g.fillRect(0, y, W, 1.5);
  }
  for (let x = 0; x < W; x += 4) {
    g.fillStyle = `rgba(20,30,22,${0.05 + r() * 0.05})`;
    g.fillRect(x, 0, 1.5, H);
  }
  // mottled dye
  for (let i = 0; i < 14; i += 1) {
    const x = r() * W;
    const y = r() * H;
    const rr = 60 + r() * 140;
    const rg = g.createRadialGradient(x, y, 0, x, y, rr);
    rg.addColorStop(0, r() > 0.5 ? 'rgba(210, 228, 210, 0.10)' : 'rgba(20, 34, 24, 0.14)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg;
    g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
  }
  addFibres(g, W, H, { count: 340, seed: seed + 2, light: '#d9e6d9', dark: '#22301f', alpha: 0.07, len: 14 });
}

export function makeNotebookCover() {
  const W = 640;
  const H = 832;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  linenWeave(g, W, H, '#6a8a6e', 41);
  // spine strip on the left
  const sp = g.createLinearGradient(0, 0, 46, 0);
  sp.addColorStop(0, 'rgba(26, 40, 28, 0.55)');
  sp.addColorStop(0.7, 'rgba(26, 40, 28, 0.22)');
  sp.addColorStop(1, 'rgba(26, 40, 28, 0)');
  g.fillStyle = sp;
  g.fillRect(0, 0, 46, H);
  // stitched border
  g.strokeStyle = 'rgba(226, 236, 222, 0.55)';
  g.lineWidth = 2.4;
  g.setLineDash([12, 9]);
  roundRect(g, 22, 20, W - 44, H - 40, 10);
  g.stroke();
  g.setLineDash([]);
  // corner leather triangles
  g.fillStyle = '#4a3a2a';
  for (const [x, y, sx, sy] of [[0, 0, 1, 1], [W, 0, -1, 1], [0, H, 1, -1], [W, H, -1, -1]]) {
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + sx * 62, y);
    g.lineTo(x, y + sy * 62);
    g.closePath();
    g.fill();
  }
  // paper title label
  g.save();
  g.shadowColor = 'rgba(10, 16, 12, 0.35)';
  g.shadowBlur = 10;
  g.shadowOffsetY = 3;
  g.fillStyle = '#eef2ed';
  roundRect(g, 96, 150, W - 192, 300, 6);
  g.fill();
  g.restore();
  g.strokeStyle = 'rgba(43, 48, 44, 0.4)';
  g.lineWidth = 2;
  g.stroke();
  g.fillStyle = '#2b302c';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '600 64px "Cormorant Garamond", Georgia, serif';
  g.fillText('Field Notes', W / 2, 226);
  g.fillStyle = '#8a6d31';
  g.font = '700 15px "Space Mono", monospace';
  spacedText(g, 'HERBARIUM · GOTHENBURG', W / 2, 282, 3, 'center');
  g.fillStyle = 'rgba(43, 48, 44, 0.24)';
  g.fillRect(150, 306, W - 300, 1.5);
  g.font = '400 38px "Kalam", cursive';
  g.fillStyle = '#2b302c';
  g.fillText('S. Lindström', W / 2, 352);
  g.font = '400 26px "Kalam", cursive';
  g.fillStyle = 'rgba(43, 48, 44, 0.7)';
  g.fillText('2024 — 2026', W / 2, 406);
  // pressed-leaf emblem embossed at the bottom
  g.save();
  g.translate(W / 2, 650);
  g.fillStyle = 'rgba(28, 44, 30, 0.55)';
  g.strokeStyle = 'rgba(210, 228, 206, 0.55)';
  g.lineWidth = 5;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(0, 86);
  g.quadraticCurveTo(4, 0, 0, -92);
  g.stroke();
  for (let i = 0; i < 4; i += 1) {
    const yy = 48 - i * 34;
    const ll = 66 - i * 9;
    for (const s of [-1, 1]) {
      g.save();
      g.translate(0, yy);
      g.rotate(s * 0.95);
      g.beginPath();
      g.moveTo(0, 0);
      g.quadraticCurveTo(ll * 0.5, -ll * 0.34, ll, 0);
      g.quadraticCurveTo(ll * 0.5, ll * 0.34, 0, 0);
      g.fill();
      g.stroke();
      g.restore();
    }
  }
  g.restore();
  addGrain(g, W, H, 5, 9);
  return c;
}

export function makeNotebookInside() {
  const W = 640;
  const H = 832;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  // endpaper: soft sage marbled paper
  g.fillStyle = '#dfe7dd';
  g.fillRect(0, 0, W, H);
  const r = rng(88);
  for (let i = 0; i < 46; i += 1) {
    const x = r() * W;
    const y = r() * H;
    const rr = 30 + r() * 110;
    const rg = g.createRadialGradient(x, y, 0, x, y, rr);
    rg.addColorStop(0, r() > 0.5 ? 'rgba(111, 143, 114, 0.22)' : 'rgba(194, 162, 95, 0.16)');
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = rg;
    g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
  }
  addFibres(g, W, H, { count: 220, seed: 5, light: '#ffffff', dark: '#5d7a61', alpha: 0.06, len: 20 });
  // paper pocket at the bottom right, holding a pressed leaf and a seed packet
  g.save();
  g.shadowColor = 'rgba(20, 28, 22, 0.3)';
  g.shadowBlur = 10;
  g.shadowOffsetY = 3;
  g.fillStyle = '#eef2ed';
  g.beginPath();
  g.moveTo(210, H - 60);
  g.lineTo(210, H - 250);
  g.lineTo(W - 44, H - 290);
  g.lineTo(W - 44, H - 60);
  g.closePath();
  g.fill();
  g.restore();
  g.strokeStyle = 'rgba(43, 48, 44, 0.3)';
  g.lineWidth = 2;
  g.stroke();
  // pressed leaf tucked in the pocket
  g.save();
  g.translate(430, H - 300);
  g.rotate(0.5);
  g.fillStyle = '#8a9a62';
  g.beginPath();
  g.moveTo(0, 0);
  g.bezierCurveTo(70, -50, 150, -40, 190, 0);
  g.bezierCurveTo(150, 44, 70, 50, 0, 0);
  g.fill();
  g.strokeStyle = 'rgba(43, 48, 44, 0.6)';
  g.lineWidth = 2.4;
  g.stroke();
  g.beginPath();
  g.moveTo(4, 0);
  g.lineTo(186, 0);
  g.stroke();
  g.restore();
  // seed packet
  g.save();
  g.translate(250, H - 250);
  g.rotate(-0.08);
  g.fillStyle = '#d9c79a';
  roundRect(g, 0, 0, 128, 152, 5);
  g.fill();
  g.strokeStyle = 'rgba(43, 48, 44, 0.55)';
  g.lineWidth = 2;
  g.stroke();
  g.fillStyle = '#2b302c';
  g.font = '700 12px "Space Mono", monospace';
  g.textAlign = 'center';
  g.fillText('SEED', 64, 36);
  g.fillText('No. 24', 64, 54);
  g.font = '400 26px "Kalam", cursive';
  g.fillText('Aconitum', 64, 96);
  g.font = '400 17px "Kalam", cursive';
  g.fillText('Jonsered', 64, 124);
  g.restore();
  // ex libris plate at top-left
  g.fillStyle = '#f1f4f0';
  roundRect(g, 48, 56, 250, 104, 4);
  g.fill();
  g.strokeStyle = 'rgba(43, 48, 44, 0.4)';
  g.lineWidth = 1.8;
  g.stroke();
  g.fillStyle = '#2b302c';
  g.font = 'italic 600 34px "Cormorant Garamond", Georgia, serif';
  g.textAlign = 'left';
  g.fillText('Ex libris', 64, 96);
  g.font = '400 21px "Kalam", cursive';
  g.fillStyle = 'rgba(43, 48, 44, 0.8)';
  g.fillText('Sofia Lindström · SL-26', 64, 132);
  return c;
}

export function makeNotebookPage(tab) {
  const W = 760;
  const H = 1000;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  const r = rng(tab === 'method' ? 11 : tab === 'plates' ? 23 : 37);
  // paper
  g.fillStyle = '#eef2ed';
  g.fillRect(0, 0, W, H);
  addFibres(g, W, H, { count: 180, seed: 7, light: '#ffffff', dark: '#4c5a4e', alpha: 0.05, len: 22 });
  // page ruling
  g.strokeStyle = 'rgba(111, 143, 114, 0.28)';
  g.lineWidth = 1.4;
  for (let y = 120; y < H - 40; y += 34) {
    g.beginPath();
    g.moveTo(36, y);
    g.lineTo(W - 36, y);
    g.stroke();
  }
  // gutter shadow in the middle
  const gut = g.createLinearGradient(W / 2 - 46, 0, W / 2 + 46, 0);
  gut.addColorStop(0, 'rgba(30, 40, 32, 0)');
  gut.addColorStop(0.5, 'rgba(30, 40, 32, 0.22)');
  gut.addColorStop(1, 'rgba(30, 40, 32, 0)');
  g.fillStyle = gut;
  g.fillRect(W / 2 - 46, 0, 92, H);
  // margin rule
  g.strokeStyle = 'rgba(200, 125, 40, 0.4)';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(W / 2, 24);
  g.lineTo(W / 2, H - 24);
  g.stroke();

  const L = 44;
  const Lw = W / 2 - 74;
  const Rt = W / 2 + 40;
  const Rw = W / 2 - 84;

  if (tab === 'method') {
    g.fillStyle = '#2b302c';
    g.textAlign = 'left';
    g.textBaseline = 'top';
    g.font = 'italic 600 44px "Cormorant Garamond", Georgia, serif';
    g.fillText('Method', L, 42);
    g.fillStyle = '#8a6d31';
    g.font = '700 13px "Space Mono", monospace';
    g.fillText('FOUR STEPS · EVERY SHEET', L, 96);
    const notes = NOTES.find((n) => n.key === 'method');
    let y = 140;
    notes.steps.forEach((st) => {
      g.fillStyle = '#c87d28';
      g.font = '700 26px "Space Mono", monospace';
      g.fillText(st.k, L, y);
      g.fillStyle = '#2b302c';
      g.font = '400 26px "Kalam", cursive';
      g.fillText(st.name, L + 34, y - 4);
      g.font = '400 19px "Kalam", cursive';
      g.fillStyle = 'rgba(43, 48, 44, 0.8)';
      y = wrapText(g, st.text, L, y + 30, Lw, 24, 4) + 18;
    });
    // right page: pressed-leaf sketch + note
    g.font = 'italic 600 34px "Cormorant Garamond", Georgia, serif';
    g.fillStyle = '#2b302c';
    g.fillText('the press', Rt, 46);
    g.save();
    g.translate(Rt + Rw / 2, 400);
    g.rotate(-0.1);
    g.strokeStyle = 'rgba(43, 48, 44, 0.75)';
    g.lineWidth = 3.4;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, 190);
    g.quadraticCurveTo(10, 20, -6, -190);
    g.stroke();
    for (let i = 0; i < 7; i += 1) {
      const yy = 140 - i * 52;
      const ll = 120 - i * 9;
      for (const s of [-1, 1]) {
        g.save();
        g.translate(-4, yy);
        g.rotate(s * (0.95 + r() * 0.14));
        g.beginPath();
        g.moveTo(0, 0);
        g.quadraticCurveTo(ll * 0.5, -ll * 0.32, ll, 0);
        g.quadraticCurveTo(ll * 0.5, ll * 0.32, 0, 0);
        g.strokeStyle = 'rgba(85, 108, 82, 0.85)';
        g.lineWidth = 2.6;
        g.stroke();
        g.beginPath();
        g.moveTo(4, 0);
        g.lineTo(ll * 0.92, 0);
        g.stroke();
        g.restore();
      }
    }
    g.restore();
    g.fillStyle = 'rgba(43, 48, 44, 0.82)';
    g.font = '400 24px "Kalam", cursive';
    wrapText(g, '“Snug the brass wingnuts twice a day, change the blotter until the stem is dry.”', Rt, 720, Rw, 32, 5);
  } else if (tab === 'plates') {
    g.fillStyle = '#2b302c';
    g.textAlign = 'left';
    g.textBaseline = 'top';
    g.font = 'italic 600 42px "Cormorant Garamond", Georgia, serif';
    g.fillText('Sketch Plates', L, 46);
    g.fillStyle = '#8a6d31';
    g.font = '700 13px "Space Mono", monospace';
    g.fillText('INK · GOUACHE · VELLUM', L, 98);
    const plates = NOTES.find((n) => n.key === 'plates').plates;
    // four sketches spread over both pages (2 × 2)
    const cells = [
      [L, 150, Lw, 250], [Rt, 150, Rw, 250], [L, 480, Lw, 250], [Rt, 480, Rw, 250],
    ];
    plates.forEach((pl, i) => {
      const [x, y, w, h] = cells[i];
      g.strokeStyle = 'rgba(43, 48, 44, 0.5)';
      g.lineWidth = 2;
      roundRect(g, x, y, w, h, 4);
      g.stroke();
      g.save();
      g.beginPath();
      roundRect(g, x, y, w, h, 4);
      g.clip();
      const cx = x + w / 2;
      const cy = y + h / 2;
      g.strokeStyle = 'rgba(43, 48, 44, 0.7)';
      g.lineWidth = 2.6;
      g.lineCap = 'round';
      if (i === 0) {
        // bell flower
        g.beginPath();
        g.moveTo(cx, cy + 78);
        g.lineTo(cx, cy - 10);
        g.stroke();
        g.fillStyle = 'rgba(138, 112, 168, 0.65)';
        g.beginPath();
        g.moveTo(cx - 34, cy - 10);
        g.bezierCurveTo(cx - 48, cy - 70, cx + 48, cy - 70, cx + 34, cy - 10);
        g.bezierCurveTo(cx + 20, cy + 18, cx - 20, cy + 18, cx - 34, cy - 10);
        g.fill();
        g.stroke();
      } else if (i === 1) {
        // twin bells
        for (const s of [-1, 1]) {
          g.beginPath();
          g.moveTo(cx, cy + 40);
          g.quadraticCurveTo(cx, cy, cx + s * 46, cy - 22);
          g.stroke();
          g.fillStyle = 'rgba(210, 154, 169, 0.7)';
          g.beginPath();
          g.ellipse(cx + s * 46, cy - 8, 18, 34, 0, 0, Math.PI * 2);
          g.fill();
          g.stroke();
        }
      } else if (i === 2) {
        // water lily
        g.fillStyle = 'rgba(110, 141, 98, 0.55)';
        g.beginPath();
        g.ellipse(cx, cy + 44, 86, 44, 0, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        for (let k = 0; k < 9; k += 1) {
          const a = -Math.PI / 2 + (k - 4) * 0.34;
          g.fillStyle = 'rgba(246, 248, 246, 0.9)';
          g.beginPath();
          g.ellipse(cx + Math.cos(a) * 44, cy - 20 + Math.sin(a) * 44, 15, 42, a + Math.PI / 2, 0, Math.PI * 2);
          g.fill();
          g.stroke();
        }
      } else {
        // slipper orchid
        g.fillStyle = 'rgba(214, 178, 80, 0.8)';
        g.beginPath();
        g.ellipse(cx, cy + 20, 36, 44, 0, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        g.fillStyle = 'rgba(108, 44, 44, 0.8)';
        for (const s of [-1, 1]) {
          g.beginPath();
          g.ellipse(cx + s * 62, cy - 8, 40, 11, s * 0.5, 0, Math.PI * 2);
          g.fill();
          g.stroke();
        }
        g.beginPath();
        g.ellipse(cx, cy - 58, 15, 44, 0, 0, Math.PI * 2);
        g.fill();
        g.stroke();
      }
      g.restore();
      g.fillStyle = '#2b302c';
      g.font = '700 12px "Space Mono", monospace';
      g.fillText(pl.no, x + 2, y + h + 8);
      g.font = '400 20px "Kalam", cursive';
      wrapText(g, pl.title.split(' — ')[0], x + 78, y + h + 4, w - 78, 22, 1);
    });
    g.fillStyle = 'rgba(43, 48, 44, 0.78)';
    g.font = '400 21px "Kalam", cursive';
    g.fillText('drawn twice: once at the plant, once clean at the desk.', L, H - 74);
  } else {
    g.fillStyle = '#2b302c';
    g.textAlign = 'left';
    g.textBaseline = 'top';
    g.font = 'italic 600 42px "Cormorant Garamond", Georgia, serif';
    g.fillText('Publications', L, 46);
    g.fillStyle = '#8a6d31';
    g.font = '700 13px "Space Mono", monospace';
    g.fillText('FIELD NOTES & PAPERS', L, 98);
    const pubs = NOTES.find((n) => n.key === 'publications').pubs;
    let y = 150;
    pubs.forEach((p, i) => {
      const x = i < 3 ? L : Rt;
      const w = i < 3 ? Lw : Rw - 40;
      if (i === 3) y = 150;
      g.fillStyle = '#c87d28';
      g.font = '700 20px "Space Mono", monospace';
      g.fillText(p.year, x, y);
      g.fillStyle = '#2b302c';
      g.font = '400 24px "Kalam", cursive';
      y = wrapText(g, p.title, x, y + 28, w, 26, 3);
      g.fillStyle = 'rgba(67, 115, 108, 0.95)';
      g.font = '400 19px "Kalam", cursive';
      y = wrapText(g, p.where, x, y + 2, w, 22, 2);
      g.fillStyle = 'rgba(43, 48, 44, 0.62)';
      g.font = '400 18px "Kalam", cursive';
      y = wrapText(g, p.note, x, y + 2, w, 21, 2);
      y += 22;
    });
    // stamp + note at the bottom
    g.fillStyle = 'rgba(43, 48, 44, 0.8)';
    g.font = '400 22px "Kalam", cursive';
    g.fillText('offprints in the back pocket — ask at the desk', L, H - 76);
    g.strokeStyle = 'rgba(93, 122, 97, 0.65)';
    g.lineWidth = 5;
    g.beginPath();
    g.arc(Rt + Rw - 80, H - 170, 56, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = 'rgba(93, 122, 97, 0.65)';
    g.font = '700 16px "Space Mono", monospace';
    g.textAlign = 'center';
    g.fillText('SL-26', Rt + Rw - 80, H - 166);
    g.textAlign = 'left';
  }
  addGrain(g, W, H, 4, 3);
  return c;
}

/* ------------------------------------------------------------ brass herbarium tag */

export function makeBrassTag() {
  const W = 1120;
  const H = 760;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  // brushed brass
  const grad = g.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#d9bf82');
  grad.addColorStop(0.3, '#b99752');
  grad.addColorStop(0.55, '#d5b772');
  grad.addColorStop(0.8, '#b3914a');
  grad.addColorStop(1, '#cdae67');
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  const r = rng(169);
  for (let i = 0; i < 160; i += 1) {
    g.strokeStyle = r() > 0.5 ? 'rgba(255,246,214,0.10)' : 'rgba(64,46,14,0.09)';
    g.lineWidth = 1 + r() * 1.6;
    g.beginPath();
    const y = r() * H;
    g.moveTo(0, y);
    g.lineTo(W, y + (r() - 0.5) * 8);
    g.stroke();
  }
  // patina blotches
  for (let i = 0; i < 18; i += 1) {
    const x = r() * W;
    const y = r() * H;
    const rr = 40 + r() * 120;
    const rg = g.createRadialGradient(x, y, 0, x, y, rr);
    rg.addColorStop(0, r() > 0.5 ? 'rgba(72, 96, 70, 0.14)' : 'rgba(64, 44, 12, 0.12)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg;
    g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
  }
  // border
  g.strokeStyle = 'rgba(48, 34, 10, 0.82)';
  g.lineWidth = 6;
  roundRect(g, 26, 26, W - 52, H - 52, 22);
  g.stroke();
  g.lineWidth = 2;
  roundRect(g, 46, 46, W - 92, H - 92, 14);
  g.stroke();
  // corner sprigs
  for (const [cx, cy, sx, sy] of [[86, 86, 1, 1], [W - 86, 86, -1, 1], [86, H - 86, 1, -1], [W - 86, H - 86, -1, -1]]) {
    g.save();
    g.translate(cx, cy);
    g.scale(sx, sy);
    g.strokeStyle = 'rgba(48, 34, 10, 0.75)';
    g.lineWidth = 4;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, 34);
    g.lineTo(0, -34);
    g.stroke();
    for (let k = 0; k < 3; k += 1) {
      for (const s of [-1, 1]) {
        g.beginPath();
        g.ellipse(s * 15, 16 - k * 18, 14, 6, s * -0.6, 0, Math.PI * 2);
        g.fillStyle = 'rgba(48, 34, 10, 0.75)';
        g.fill();
      }
    }
    g.restore();
  }
  // etched type
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const etch = (txt, x, y, font, spacing = 0, alpha = 0.92) => {
    g.font = font;
    g.fillStyle = 'rgba(255, 244, 210, 0.45)';
    spacedText(g, txt, x + 2, y + 2, spacing, 'center');
    g.fillStyle = `rgba(46, 32, 10, ${alpha})`;
    spacedText(g, txt, x, y, spacing, 'center');
  };
  etch('HERBARIUM · SL-26-169', W / 2, 132, '700 24px "Space Mono", monospace', 6);
  etch('Sofia Lindström', W / 2, 232, '600 100px "Cormorant Garamond", Georgia, serif', 1);
  etch('Field Botanist & Botanical Illustrator', W / 2, 328, 'italic 500 36px "Cormorant Garamond", Georgia, serif', 1);
  g.strokeStyle = 'rgba(48, 34, 10, 0.6)';
  g.lineWidth = 2.4;
  g.beginPath();
  g.moveTo(W / 2 - 220, 376);
  g.lineTo(W / 2 + 220, 376);
  g.stroke();
  etch('COLLABORATIONS & COMMISSIONS', W / 2, 424, '700 22px "Space Mono", monospace', 5);
  etch('herbarium@sofialindstrom.example', W / 2, 494, '400 36px "Space Mono", monospace', 0);
  etch('Göteborg, Sverige · 57.7° N', W / 2, 562, '400 21px "Space Mono", monospace', 4, 0.78);
  etch('Printed field labels · surveys · illustrated plates · workshops', W / 2, 634, '400 30px "Kalam", cursive', 0, 0.86);
  g.fillStyle = 'rgba(46, 32, 10, 0.72)';
  g.font = '400 24px "Space Mono", monospace';
  g.fillText('No. 169', W / 2, 700);
  return c;
}

export function makeSmallTag() {
  const W = 360;
  const H = 240;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#eef2ed';
  roundRect(g, 4, 4, W - 8, H - 8, 14);
  g.fill();
  g.strokeStyle = 'rgba(43, 48, 44, 0.5)';
  g.lineWidth = 4;
  g.stroke();
  g.fillStyle = '#2b302c';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = 'italic 600 44px "Cormorant Garamond", Georgia, serif';
  g.fillText('Sofia Lindström', W / 2, 78);
  g.font = '400 30px "Kalam", cursive';
  g.fillStyle = 'rgba(43, 48, 44, 0.8)';
  g.fillText('Herbarium · SL-26', W / 2, 136);
  g.font = '700 20px "Space Mono", monospace';
  g.fillStyle = '#8a6d31';
  g.fillText('GÖTEBORG', W / 2, 186);
  return c;
}

/* --------------------------------------------------- mounting-paper label sheet */

export function makePaperSheetTop() {
  const W = 640;
  const H = 860;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#e9eee9';
  g.fillRect(0, 0, W, H);
  addFibres(g, W, H, { count: 200, seed: 3, light: '#ffffff', dark: '#4c5a4e', alpha: 0.045, len: 24 });
  // six printed label blanks, 2 × 3
  for (let i = 0; i < 6; i += 1) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 26 + col * 302;
    const y = 26 + row * 274;
    g.strokeStyle = 'rgba(43, 48, 44, 0.4)';
    g.lineWidth = 2;
    roundRect(g, x, y, 284, 256, 4);
    g.stroke();
    g.fillStyle = '#5d7a61';
    g.fillRect(x, y, 284, 24);
    g.fillStyle = '#eef2ee';
    g.font = '700 11px "Space Mono", monospace';
    g.textBaseline = 'middle';
    g.textAlign = 'left';
    g.fillText('HERBARIUM · LINDSTRÖM FIELD HERBARIUM', x + 8, y + 13);
    g.fillStyle = '#2b302c';
    g.font = 'italic 600 28px "Cormorant Garamond", Georgia, serif';
    g.textBaseline = 'top';
    g.fillText('Species', x + 12, y + 40);
    g.fillStyle = 'rgba(43, 48, 44, 0.4)';
    g.fillRect(x + 12, y + 82, 260, 1.4);
    g.font = '700 11px "Space Mono", monospace';
    g.fillStyle = '#8a6d31';
    let yy = y + 96;
    for (const k of ['Loc.', 'Alt.', 'Dat.', 'Leg.', 'Det.']) {
      g.fillText(k, x + 12, yy);
      g.fillStyle = 'rgba(43, 48, 44, 0.26)';
      g.fillRect(x + 50, yy + 13, 220, 1.2);
      g.fillStyle = '#8a6d31';
      yy += 29;
    }
  }
  addGrain(g, W, H, 5, 4);
  return c;
}

/* --------------------------------------------------------------- lens tint */

export function makeLensTex() {
  const S = 512;
  const c = makeCanvas(S, S);
  const g = c.getContext('2d');
  g.clearRect(0, 0, S, S);
  const grad = g.createRadialGradient(S / 2, S / 2, 20, S / 2, S / 2, S / 2);
  grad.addColorStop(0, 'rgba(226, 240, 232, 0.10)');
  grad.addColorStop(0.72, 'rgba(206, 228, 214, 0.18)');
  grad.addColorStop(0.92, 'rgba(120, 150, 128, 0.45)');
  grad.addColorStop(1, 'rgba(60, 84, 66, 0.6)');
  g.fillStyle = grad;
  g.beginPath();
  g.arc(S / 2, S / 2, S / 2, 0, Math.PI * 2);
  g.fill();
  // highlight crescent
  g.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  g.lineWidth = 22;
  g.lineCap = 'round';
  g.beginPath();
  g.arc(S / 2, S / 2, S * 0.34, Math.PI * 1.08, Math.PI * 1.42);
  g.stroke();
  g.strokeStyle = 'rgba(255, 255, 255, 0.3)';
  g.lineWidth = 10;
  g.beginPath();
  g.arc(S / 2, S / 2, S * 0.36, Math.PI * 0.15, Math.PI * 0.3);
  g.stroke();
  return c;
}

// notebook cover as a data URL for the notes panel (small)
export function coverSwatch() {
  const c = makeNotebookCover();
  const small = makeCanvas(96, 125);
  small.getContext('2d').drawImage(c, 0, 0, 96, 125);
  return small.toDataURL('image/jpeg', 0.84);
}

/* --------------------------------------------------- magnified lens labels */

export function makeMagnifiedLabel(index) {
  const S = 512;
  const c = makeCanvas(S, S);
  const g = c.getContext('2d');
  const lab = makeJarLabel(index);
  // paper field seen through the glass: enlarged label crop
  g.fillStyle = '#e9eee9';
  g.fillRect(0, 0, S, S);
  const scale = 1.85;
  const drawW = S * scale;
  g.drawImage(lab, (S - drawW) / 2, (S - drawW) / 2, drawW, drawW);
  // glass tint, edge vignette and highlight
  const grad = g.createRadialGradient(S / 2, S / 2, S * 0.12, S / 2, S / 2, S / 2);
  grad.addColorStop(0, 'rgba(226, 242, 230, 0.05)');
  grad.addColorStop(0.74, 'rgba(196, 222, 204, 0.16)');
  grad.addColorStop(0.9, 'rgba(96, 128, 104, 0.5)');
  grad.addColorStop(1, 'rgba(52, 76, 58, 0.72)');
  g.fillStyle = grad;
  g.beginPath();
  g.arc(S / 2, S / 2, S / 2, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = 'rgba(255, 255, 255, 0.65)';
  g.lineWidth = 20;
  g.lineCap = 'round';
  g.beginPath();
  g.arc(S / 2, S / 2, S * 0.35, Math.PI * 1.06, Math.PI * 1.4);
  g.stroke();
  g.strokeStyle = 'rgba(255, 255, 255, 0.32)';
  g.lineWidth = 10;
  g.beginPath();
  g.arc(S / 2, S / 2, S * 0.37, Math.PI * 0.12, Math.PI * 0.3);
  g.stroke();
  return c;
}
