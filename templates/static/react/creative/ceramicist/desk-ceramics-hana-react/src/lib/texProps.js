// Procedural canvas textures for every prop on the glaze workbench:
// walnut + wheel head, the glaze test-tile board (reduction & oxidation versions),
// the cloth-bound firing notebook (cover, endpaper, three pages), the stamped packing tag,
// wax seal stamp, vessel glaze wraps and the small price-card stack.
import { makeCanvas, rng, roundRect, addGrain, addFibres, spacedText, wrapText, clipRoundCorners } from './canvas.js';
import { PALETTE, TILEBOARD } from './layout.js';
import { GLAZES, NOTEBOOK, VESSELS, FIRING_TIMETABLE } from '../data/profile.js';

const SANS = '"Archivo", "Helvetica Neue", Arial, sans-serif';
const SERIF = '"Gowun Batang", Georgia, serif';
const MONO = '"Spline Sans Mono", ui-monospace, monospace';
const HAND = '"Nanum Pen Script", "Segoe Print", cursive';

/* ------------------------------------------------------------------ walnut */

export function makeWalnutTex() {
  const W = 512;
  const H = 512;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  const r = rng(551);
  g.fillStyle = '#6E5A48';
  g.fillRect(0, 0, W, H);
  // long wavy grain
  for (let i = 0; i < 120; i += 1) {
    const y = r() * H;
    const dark = r() > 0.45;
    g.strokeStyle = dark ? `rgba(30,22,14,${0.1 + r() * 0.22})` : `rgba(168,144,118,${0.06 + r() * 0.12})`;
    g.lineWidth = 0.6 + r() * 2.4;
    g.beginPath();
    g.moveTo(0, y);
    for (let x = 0; x <= W; x += 32) g.lineTo(x, y + Math.sin((x / W) * 7 + i) * 4 + (r() - 0.5) * 3);
    g.stroke();
  }
  for (let i = 0; i < 5; i += 1) {
    const x = 40 + r() * (W - 80);
    const y = 60 + r() * (H - 120);
    for (let k = 0; k < 5; k += 1) {
      g.strokeStyle = `rgba(34,24,15,${0.22 - k * 0.035})`;
      g.lineWidth = 1.4;
      g.beginPath();
      g.ellipse(x, y, 10 + k * 9, 4 + k * 4, 0.3, 0, Math.PI * 2);
      g.stroke();
    }
  }
  addGrain(g, W, H, 8, 4);
  return c;
}

// Top face of the walnut banding wheel: concentric lathe rings + throwing rings + a slip ring.
export function makeWheelTopTex() {
  const S = 512;
  const c = makeCanvas(S, S);
  const g = c.getContext('2d');
  const r = rng(882);
  g.fillStyle = '#7A6551';
  g.fillRect(0, 0, S, S);
  const cx = S / 2;
  const cy = S / 2;
  // radial wood tone
  for (let i = 0; i < 90; i += 1) {
    const rad = (i / 90) * (S * 0.72);
    g.strokeStyle = i % 3 === 0 ? 'rgba(46,34,22,0.16)' : 'rgba(170,146,120,0.08)';
    g.lineWidth = 1 + r() * 2.2;
    g.beginPath();
    g.arc(cx, cy, rad + r() * 2, 0, Math.PI * 2);
    g.stroke();
  }
  // fine throwing rings (gyre marks)
  for (let i = 0; i < 22; i += 1) {
    const rad = 36 + i * 9.2 + r() * 2;
    g.strokeStyle = `rgba(33,24,16,${0.1 + r() * 0.1})`;
    g.lineWidth = 1;
    g.beginPath();
    g.arc(cx, cy, rad, 0, Math.PI * 2);
    g.stroke();
  }
  // dried celadon slip ring
  const rg = g.createRadialGradient(cx, cy, S * 0.2, cx, cy, S * 0.5);
  rg.addColorStop(0, 'rgba(125,155,145,0)');
  rg.addColorStop(0.72, 'rgba(125,155,145,0.22)');
  rg.addColorStop(0.86, 'rgba(125,155,145,0.1)');
  rg.addColorStop(1, 'rgba(125,155,145,0)');
  g.fillStyle = rg;
  g.fillRect(0, 0, S, S);
  addGrain(g, S, S, 8, 9);
  return c;
}

/* --------------------------------------------------------- glaze test tiles */

export function makeTileBoard(mood) {
  const W = 1024;
  const H = Math.round(W / (TILEBOARD.w / TILEBOARD.d)); // 787
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  const r = rng(mood === 'ox' ? 4401 : 4400);
  const k = W / TILEBOARD.w;
  const px = (x) => (x + TILEBOARD.w / 2) * k;
  const py = (z) => (z + TILEBOARD.d / 2) * k;

  // board ground: clay-slate board with a fine linen weave
  g.fillStyle = '#332E29';
  g.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 4) {
    g.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.018)' : 'rgba(0,0,0,0.05)';
    g.fillRect(0, y, W, 2);
  }
  for (let x = 0; x < W; x += 4) {
    g.fillStyle = x % 8 === 0 ? 'rgba(255,255,255,0.014)' : 'rgba(0,0,0,0.04)';
    g.fillRect(x, 0, 2, H);
  }
  // inner edge line
  g.strokeStyle = 'rgba(203,189,169,0.18)';
  g.lineWidth = 3;
  roundRect(g, 18, 18, W - 36, H - 36, 26);
  g.stroke();

  // header line
  g.fillStyle = 'rgba(203,189,169,0.85)';
  g.font = `600 21px ${MONO}`;
  g.textBaseline = 'middle';
  g.textAlign = 'left';
  spacedText(g, 'GLAZE TEST TILES · G-01 — G-12', 46, 48, 1.6, 'left');
  g.textAlign = 'right';
  g.fillStyle = mood === 'ox' ? '#E0B07A' : '#9FC0B4';
  spacedText(g, mood === 'ox' ? 'FIRING · OXIDATION' : 'FIRING · REDUCTION', W - 46, 48, 1.6, 'right');
  g.fillStyle = mood === 'ox' ? '#E0B07A' : '#9FC0B4';
  g.beginPath();
  g.arc(W - 300, 48, 7, 0, Math.PI * 2);
  g.fill();

  const TW = 244;
  const TH = 96;
  GLAZES.forEach((gz, i) => {
    const tc = TILEBOARD.cols;
    const col = i % tc;
    const row = Math.floor(i / tc);
    const cx = px(TILEBOARD.grid.x0 + col * TILEBOARD.grid.dx);
    const cy = py(TILEBOARD.grid.z0 + row * TILEBOARD.grid.dz) - 14;
    const x = cx - TW / 2;
    const y = cy - TH / 2;
    const colr = mood === 'ox' ? gz.colorOx : gz.colorRed;

    // shadow + tile body
    g.save();
    g.shadowColor = 'rgba(0,0,0,0.5)';
    g.shadowBlur = 12;
    g.shadowOffsetY = 5;
    roundRect(g, x, y, TW, TH, 16);
    g.fillStyle = colr;
    g.fill();
    g.restore();

    // glaze depth: top-lighter gradient + mottling + gloss
    g.save();
    roundRect(g, x, y, TW, TH, 16);
    g.clip();
    const gr = g.createLinearGradient(0, y, 0, y + TH);
    gr.addColorStop(0, 'rgba(255,255,255,0.2)');
    gr.addColorStop(0.45, 'rgba(255,255,255,0)');
    gr.addColorStop(1, 'rgba(0,0,0,0.3)');
    g.fillStyle = gr;
    g.fillRect(x, y, TW, TH);
    for (let m = 0; m < 7; m += 1) {
      const mx = x + r() * TW;
      const my = y + r() * TH;
      const mr = 14 + r() * 40;
      const rg = g.createRadialGradient(mx, my, 0, mx, my, mr);
      rg.addColorStop(0, r() > 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.16)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = rg;
      g.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
    }
    // glaze runs / speckle
    if (gz.id === 'tenmoku' || gz.id === 'nuka' || gz.id === 'oxblood') {
      for (let s = 0; s < 12; s += 1) {
        const sx = x + 12 + r() * (TW - 24);
        g.strokeStyle = gz.id === 'oxblood' ? 'rgba(74,110,84,0.22)' : 'rgba(255,232,200,0.16)';
        g.lineWidth = 2 + r() * 3;
        g.beginPath();
        g.moveTo(sx, y + 4);
        g.lineTo(sx + (r() - 0.5) * 8, y + 26 + r() * 30);
        g.stroke();
      }
    }
    if (gz.id === 'celadon' || gz.id === 'cobalt-wash' || gz.id === 'ash-matt') {
      for (let s = 0; s < 10; s += 1) {
        g.strokeStyle = 'rgba(24,20,18,0.22)';
        g.lineWidth = 1;
        g.beginPath();
        let lx = x + r() * TW;
        let ly = y + r() * TH;
        g.moveTo(lx, ly);
        for (let q = 0; q < 4; q += 1) {
          lx += (r() - 0.5) * 40;
          ly += (r() - 0.5) * 22;
          g.lineTo(lx, ly);
        }
        g.stroke();
      }
    }
    if (gz.id === 'bisque' || gz.id === 'jeju-clay') {
      for (let s = 0; s < 70; s += 1) {
        g.fillStyle = s % 3 === 0 ? 'rgba(240,228,210,0.42)' : 'rgba(40,28,20,0.45)';
        g.beginPath();
        g.arc(x + r() * TW, y + r() * TH, 0.8 + r() * 1.6, 0, Math.PI * 2);
        g.fill();
      }
    }
    // gloss streak
    if (gz.id !== 'bisque' && gz.id !== 'jeju-clay' && gz.id !== 'ash-matt') {
      g.save();
      g.globalAlpha = 0.16;
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.ellipse(x + TW * 0.3, y + TH * 0.24, TW * 0.28, 7, -0.12, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
    g.restore();

    // tile rim
    roundRect(g, x + 0.5, y + 0.5, TW - 1, TH - 1, 16);
    g.strokeStyle = 'rgba(15,12,10,0.55)';
    g.lineWidth = 2;
    g.stroke();

    // label under the tile
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillStyle = 'rgba(236,238,235,0.94)';
    g.font = `600 18px ${MONO}`;
    g.fillText(gz.code, x + 4, y + TH + 22);
    g.fillStyle = 'rgba(203,189,169,0.72)';
    g.font = `400 16px ${SANS}`;
    const short = gz.name.length > 20 ? gz.name.slice(0, 19) + '…' : gz.name;
    g.fillText(short, x + 74, y + TH + 22);
  });

  addGrain(g, W, H, 5, 21);
  return c;
}

/* --------------------------------------------------- vessel glaze wrap maps */
// Order matches VESSELS: 0 celadon, 1 shino, 2 tenmoku, 3 oxblood, 4 cobalt, 5 bisque.
// Canvas top = lip (v=1), canvas bottom = foot (v=0).

export function makeVesselGlaze(index) {
  const S = 512;
  const c = makeCanvas(S, S);
  const g = c.getContext('2d');
  const r = rng(900 + index * 37);
  const CLAY = ['#6E5C4E', '#8A6E58', '#5A4A40', '#9C8A7A', '#B0A490', '#8E7A66'][index] || '#7A6A58';

  const base = ['#8FA79B', '#D9A078', '#3D2418', '#7C322E', '#2B4B7E', '#A08A70'][index];
  g.fillStyle = base;
  g.fillRect(0, 0, S, S);

  if (index === 0) {
    // Celadon crackle: jade wash, pale rim, fine crackle network
    const gr = g.createLinearGradient(0, 0, 0, S);
    gr.addColorStop(0, 'rgba(222,236,228,0.55)');
    gr.addColorStop(0.16, 'rgba(190,214,204,0.2)');
    gr.addColorStop(0.55, 'rgba(125,155,145,0.0)');
    gr.addColorStop(1, 'rgba(40,58,52,0.32)');
    g.fillStyle = gr;
    g.fillRect(0, 0, S, S);
    // pooled bands (pouring lines)
    for (let i = 0; i < 5; i += 1) {
      g.fillStyle = `rgba(60,92,82,${0.06 + r() * 0.06})`;
      g.fillRect(0, 120 + i * 62 + r() * 14, S, 16 + r() * 18);
    }
    // crackle
    g.save();
    g.lineCap = 'round';
    for (let i = 0; i < 120; i += 1) {
      let x = r() * S;
      let y = r() * S;
      g.strokeStyle = `rgba(28,44,38,${0.16 + r() * 0.26})`;
      g.lineWidth = 0.7 + r() * 1.1;
      g.beginPath();
      g.moveTo(x, y);
      for (let q = 0; q < 3; q += 1) {
        x += (r() - 0.5) * 70;
        y += (r() - 0.5) * 70;
        g.lineTo(x, y);
      }
      g.stroke();
    }
    g.restore();
    // iron pin dots
    for (let i = 0; i < 26; i += 1) {
      g.fillStyle = 'rgba(50,40,32,0.4)';
      g.beginPath();
      g.arc(r() * S, r() * S, 0.8 + r() * 1.4, 0, Math.PI * 2);
      g.fill();
    }
  } else if (index === 1) {
    // Ash shino: straw → peach blush cloud
    const gr = g.createLinearGradient(0, 0, 0, S);
    gr.addColorStop(0, 'rgba(243,226,204,0.85)');
    gr.addColorStop(0.18, 'rgba(233,196,160,0.35)');
    gr.addColorStop(0.6, 'rgba(205,140,96,0.1)');
    gr.addColorStop(1, 'rgba(110,72,44,0.34)');
    g.fillStyle = gr;
    g.fillRect(0, 0, S, S);
    for (let i = 0; i < 9; i += 1) {
      const x = r() * S;
      const y = 60 + r() * 260;
      const rad = 60 + r() * 110;
      const rg = g.createRadialGradient(x, y, 0, x, y, rad);
      rg.addColorStop(0, `rgba(214,112,70,${0.28 + r() * 0.2})`);
      rg.addColorStop(0.6, 'rgba(214,132,90,0.1)');
      rg.addColorStop(1, 'rgba(214,132,90,0)');
      g.fillStyle = rg;
      g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    // orange-peel pinholes
    for (let i = 0; i < 90; i += 1) {
      g.fillStyle = 'rgba(88,52,30,0.26)';
      g.beginPath();
      g.arc(r() * S, r() * S, 0.7 + r() * 1.2, 0, Math.PI * 2);
      g.fill();
    }
  } else if (index === 2) {
    // Iron tenmoku: near-black body, rust breaks, amber runs from the lip
    const gr = g.createLinearGradient(0, 0, 0, S);
    gr.addColorStop(0, 'rgba(160,98,45,0.75)');
    gr.addColorStop(0.1, 'rgba(96,54,26,0.5)');
    gr.addColorStop(0.32, 'rgba(58,33,22,0.0)');
    gr.addColorStop(1, 'rgba(20,12,8,0.4)');
    g.fillStyle = gr;
    g.fillRect(0, 0, S, S);
    for (let i = 0; i < 46; i += 1) {
      const x = r() * S;
      const len = 19 + r() * 80;
      const w = 2 + r() * 6;
      const gr2 = g.createLinearGradient(0, 0, 0, len);
      gr2.addColorStop(0, `rgba(178,109,50,${0.5 + r() * 0.3})`);
      gr2.addColorStop(1, 'rgba(160,96,40,0)');
      g.fillStyle = gr2;
      g.beginPath();
      g.moveTo(x - w / 2, 0);
      g.lineTo(x + w / 2, 0);
      g.lineTo(x + w * 0.3, len);
      g.lineTo(x - w * 0.3, len);
      g.closePath();
      g.fill();
    }
    // amber beads in the lower third
    for (let i = 0; i < 22; i += 1) {
      const x = r() * S;
      const y = 340 + r() * 90;
      const rad = 4 + r() * 10;
      const rg = g.createRadialGradient(x, y, 0, x, y, rad);
      rg.addColorStop(0, 'rgba(190,120,54,0.6)');
      rg.addColorStop(1, 'rgba(120,70,30,0)');
      g.fillStyle = rg;
      g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
  } else if (index === 3) {
    // Copper oxblood: liver red, darker mottles, green flashing at the lip
    const gr = g.createLinearGradient(0, 0, 0, S);
    gr.addColorStop(0, 'rgba(92,138,104,0.72)');
    gr.addColorStop(0.07, 'rgba(124,50,46,0.1)');
    gr.addColorStop(0.7, 'rgba(124,50,46,0)');
    gr.addColorStop(1, 'rgba(40,16,14,0.45)');
    g.fillStyle = gr;
    g.fillRect(0, 0, S, S);
    for (let i = 0; i < 16; i += 1) {
      const x = r() * S;
      const y = 80 + r() * 340;
      const rad = 40 + r() * 90;
      const rg = g.createRadialGradient(x, y, 0, x, y, rad);
      rg.addColorStop(0, r() > 0.5 ? 'rgba(48,18,16,0.4)' : 'rgba(168,74,60,0.34)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = rg;
      g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    // green drips at the lip
    for (let i = 0; i < 16; i += 1) {
      const x = r() * S;
      const len = 12 + r() * 40;
      g.strokeStyle = `rgba(120,164,124,${0.3 + r() * 0.3})`;
      g.lineWidth = 2 + r() * 4;
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x + (r() - 0.5) * 6, len);
      g.stroke();
    }
  } else if (index === 4) {
    // Cobalt slip plate: deep blue brush band, pale slip ground at the rim
    const gr = g.createLinearGradient(0, 0, 0, S);
    gr.addColorStop(0, 'rgba(232,236,232,0.9)');
    gr.addColorStop(0.09, 'rgba(214,222,220,0.4)');
    gr.addColorStop(0.16, 'rgba(43,75,126,0)');
    gr.addColorStop(0.5, 'rgba(43,75,126,0)');
    gr.addColorStop(1, 'rgba(14,26,48,0.45)');
    g.fillStyle = gr;
    g.fillRect(0, 0, S, S);
    // brush band in the well (lower half)
    g.save();
    for (let i = 0; i < 26; i += 1) {
      const y = 290 + r() * 150;
      g.strokeStyle = r() > 0.5 ? `rgba(96,132,190,${0.16 + r() * 0.2})` : `rgba(16,30,58,${0.2 + r() * 0.2})`;
      g.lineWidth = 2 + r() * 5;
      g.beginPath();
      g.moveTo(-10, y);
      for (let x = 0; x <= S + 20; x += 36) g.lineTo(x, y + Math.sin(x / 42 + i) * 5);
      g.stroke();
    }
    g.restore();
    for (let i = 0; i < 20; i += 1) {
      g.fillStyle = 'rgba(220,230,236,0.3)';
      g.beginPath();
      g.arc(r() * S, r() * S, 1 + r() * 2, 0, Math.PI * 2);
      g.fill();
    }
  } else {
    // Raw bisque: grogged stoneware, throwing lines, speckle
    const gr = g.createLinearGradient(0, 0, 0, S);
    gr.addColorStop(0, 'rgba(214,196,170,0.5)');
    gr.addColorStop(0.2, 'rgba(160,138,112,0)');
    gr.addColorStop(1, 'rgba(52,42,32,0.34)');
    g.fillStyle = gr;
    g.fillRect(0, 0, S, S);
    for (let i = 0; i < 26; i += 1) {
      const y = r() * S;
      g.strokeStyle = `rgba(58,44,32,${0.12 + r() * 0.14})`;
      g.lineWidth = 1 + r() * 1.6;
      g.beginPath();
      g.moveTo(0, y);
      for (let x = 0; x <= S; x += 40) g.lineTo(x, y + Math.sin(x / 60 + i) * 2.5);
      g.stroke();
    }
    for (let i = 0; i < 200; i += 1) {
      g.fillStyle = i % 3 === 0 ? 'rgba(236,222,200,0.5)' : i % 3 === 1 ? 'rgba(64,46,32,0.5)' : 'rgba(120,96,70,0.5)';
      g.beginPath();
      g.arc(r() * S, r() * S, 0.8 + r() * 2.1, 0, Math.PI * 2);
      g.fill();
    }
  }

  // unglazed foot at the bottom of the wrap + a thin glaze break line
  const footH = 46;
  g.fillStyle = CLAY;
  g.fillRect(0, S - footH, S, footH);
  g.fillStyle = 'rgba(0,0,0,0.22)';
  g.fillRect(0, S - footH - 4, S, 4);
  for (let i = 0; i < 90; i += 1) {
    g.fillStyle = i % 2 ? 'rgba(30,22,16,0.4)' : 'rgba(240,230,214,0.3)';
    g.beginPath();
    g.arc(r() * S, S - r() * footH, 0.7 + r() * 1.6, 0, Math.PI * 2);
    g.fill();
  }
  addGrain(g, S, S, 5, 30 + index);
  return c;
}

/* ------------------------------------------------- firing notebook (cloth) */

function clothWeave(g, W, H, base, seed) {
  const r = rng(seed);
  g.fillStyle = base;
  g.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 3) {
    g.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.1)';
    g.fillRect(0, y, W, 1.5);
  }
  for (let x = 0; x < W; x += 3) {
    g.fillStyle = x % 6 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.08)';
    g.fillRect(x, 0, 1.5, H);
  }
  addFibres(g, W, H, { count: 520, seed: seed + 5, light: '#e8c0b0', dark: '#140807', alpha: 0.07, len: 18 });
  for (let i = 0; i < 14; i += 1) {
    const x = r() * W;
    const y = r() * H;
    const rad = 40 + r() * 120;
    const rg = g.createRadialGradient(x, y, 0, x, y, rad);
    rg.addColorStop(0, r() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.12)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg;
    g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
}

export function makeNotebookCover() {
  const W = 700;
  const H = 900;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  clothWeave(g, W, H, '#6E2E2A', 41); // oxblood bookcloth

  // spine strip on the left
  g.fillStyle = 'rgba(30,12,10,0.42)';
  g.fillRect(0, 0, 46, H);
  g.fillStyle = 'rgba(255,220,200,0.08)';
  g.fillRect(46, 0, 4, H);

  // sewn-on celadon title label, slightly off-centre
  const lx = 108;
  const ly = 120;
  const lw = 430;
  const lh = 262;
  g.save();
  g.shadowColor = 'rgba(0,0,0,0.45)';
  g.shadowBlur = 14;
  g.shadowOffsetY = 6;
  roundRect(g, lx, ly, lw, lh, 10);
  g.fillStyle = '#C9D6D0';
  g.fill();
  g.restore();
  // label texture
  g.save();
  roundRect(g, lx, ly, lw, lh, 10);
  g.clip();
  addFibres(g, W, H, { count: 180, seed: 12, light: '#ffffff', dark: '#3a4a44', alpha: 0.06, len: 22 });
  g.restore();
  roundRect(g, lx + 10, ly + 10, lw - 20, lh - 20, 6);
  g.strokeStyle = 'rgba(43,75,126,0.6)';
  g.lineWidth = 3;
  g.stroke();

  g.fillStyle = '#22302C';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `600 20px ${MONO}`;
  spacedText(g, 'CHO KILN STUDIO', lx + lw / 2, ly + 58, 4, 'center');
  g.font = `700 66px ${SERIF}`;
  g.fillText('Firing Notes', lx + lw / 2, ly + 132);
  g.font = `500 22px ${MONO}`;
  spacedText(g, 'HANA CHO · JEJU · 2026', lx + lw / 2, ly + 200, 2, 'center');

  // small oxblood seal bottom right
  g.save();
  g.translate(W - 118, H - 118);
  g.rotate(0.08);
  g.strokeStyle = 'rgba(233,214,196,0.62)';
  g.lineWidth = 4;
  roundRect(g, -34, -34, 68, 68, 6);
  g.stroke();
  g.lineWidth = 6;
  g.beginPath();
  g.moveTo(-18, -16); g.lineTo(18, -16);
  g.moveTo(0, -20); g.lineTo(0, 2);
  g.moveTo(-18, 10); g.lineTo(-18, 20); g.lineTo(2, 20); g.lineTo(2, 10); g.lineTo(18, 10); g.lineTo(18, 20);
  g.stroke();
  g.restore();

  // edge wear
  const vg = g.createLinearGradient(0, 0, 0, H);
  vg.addColorStop(0, 'rgba(255,255,255,0.08)');
  vg.addColorStop(0.05, 'rgba(0,0,0,0)');
  vg.addColorStop(0.94, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.32)');
  g.fillStyle = vg;
  g.fillRect(0, 0, W, H);

  addGrain(g, W, H, 6, 8);
  return c;
}

export function makeNotebookInside() {
  const W = 700;
  const H = 900;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  const r = rng(77);
  g.fillStyle = '#9FB3AA'; // celadon endpaper
  g.fillRect(0, 0, W, H);
  // swirling combed pattern
  g.strokeStyle = 'rgba(236,238,235,0.5)';
  g.lineWidth = 3;
  for (let i = 0; i < 60; i += 1) {
    g.beginPath();
    const y0 = i * 18;
    for (let x = 0; x <= W; x += 20) g.lineTo(x, y0 + Math.sin(x / 46 + i * 0.5) * 14);
    g.stroke();
  }
  // paper pocket triangle in the lower right
  g.fillStyle = 'rgba(236,238,235,0.85)';
  g.beginPath();
  g.moveTo(W - 260, H);
  g.lineTo(W, H - 200);
  g.lineTo(W, H);
  g.closePath();
  g.fill();
  // bookplate
  roundRect(g, 150, 150, 400, 210, 8);
  g.fillStyle = 'rgba(236,238,235,0.9)';
  g.fill();
  g.strokeStyle = 'rgba(43,75,126,0.5)';
  g.lineWidth = 2.5;
  g.stroke();
  g.fillStyle = '#22302C';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `600 20px ${MONO}`;
  spacedText(g, 'THIS NOTEBOOK BELONGS TO', 350, 192, 2.4, 'center');
  g.font = `700 56px ${SERIF}`;
  g.fillText('Hana Cho', 350, 248);
  g.font = `500 20px ${MONO}`;
  g.fillText('Cho Kiln Studio · Jeju / Seoul', 350, 306);
  for (let i = 0; i < 26; i += 1) {
    g.fillStyle = 'rgba(30,40,36,0.35)';
    g.beginPath();
    g.arc(r() * W, r() * H, 0.8 + r() * 1.6, 0, Math.PI * 2);
    g.fill();
  }
  addGrain(g, W, H, 6, 3);
  return c;
}

// Notebook page texture — three tabs: exhibitions · stockists · press.
export function makeNotebookPage(tab) {
  const W = 900;
  const H = 1170;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  const r = rng(31 + tab.length);
  // porcelain-frost paper
  g.fillStyle = '#ECEEEB';
  g.fillRect(0, 0, W, H);
  // faint ruled lines
  g.strokeStyle = 'rgba(43,75,126,0.085)';
  g.lineWidth = 1.5;
  for (let y = 250; y < H - 80; y += 42) {
    g.beginPath();
    g.moveTo(70, y);
    g.lineTo(W - 70, y);
    g.stroke();
  }
  // margin
  g.strokeStyle = 'rgba(124,50,46,0.24)';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(104, 60);
  g.lineTo(104, H - 60);
  g.stroke();
  // punch holes on the left edge (spiral binding)
  for (let i = 0; i < 11; i += 1) {
    g.fillStyle = 'rgba(20,18,16,0.55)';
    g.beginPath();
    g.arc(34, 110 + i * 98, 11, 0, Math.PI * 2);
    g.fill();
  }

  const tabData = NOTEBOOK.find((n) => n.key === tab) || NOTEBOOK[0];
  g.textAlign = 'left';
  g.textBaseline = 'alphabetic';

  // handwritten header
  g.fillStyle = '#7C322E';
  g.font = `400 66px ${HAND}`;
  g.fillText(tabData.title, 136, 118);
  // underline squiggle
  g.strokeStyle = 'rgba(124,50,46,0.6)';
  g.lineWidth = 4;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(138, 138);
  for (let x = 138; x <= 138 + 360; x += 20) g.lineTo(x, 138 + Math.sin(x / 30) * 4);
  g.stroke();

  g.fillStyle = 'rgba(52,58,54,0.85)';
  g.font = `400 22px ${SANS}`;
  let yy = wrapText(g, tabData.lead, 136, 192, W - 210, 32, 3);

  let rowY = Math.max(yy + 22, 236);
  const rows = tabData.exhibitions || tabData.stockists || tabData.press || [];
  rows.forEach((row, i) => {
    // year / index chip
    g.fillStyle = '#2B4B7E';
    g.font = `600 20px ${MONO}`;
    g.fillText(String(row.year || row.since || String(i + 1)), 136, rowY);
    // title / name
    g.fillStyle = '#24221F';
    g.font = `700 32px ${SERIF}`;
    g.fillText(row.name || row.title, 136, rowY + 38);
    // where / place / city
    g.fillStyle = '#7C322E';
    g.font = `500 18px ${MONO}`;
    g.fillText(row.place || row.city || row.where || '', 136, rowY + 66);
    // note
    g.fillStyle = 'rgba(52,58,54,0.92)';
    g.font = `400 20px ${SANS}`;
    const yEnd = wrapText(g, row.note || '', 136, rowY + 94, W - 210, 26, 2);
    // divider
    g.strokeStyle = 'rgba(43,48,44,0.16)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(136, Math.max(yEnd + 10, rowY + 114));
    g.lineTo(W - 74, Math.max(yEnd + 10, rowY + 114));
    g.stroke();
    rowY = Math.max(yEnd + 26, rowY + 148);
  });

  // footer note in handwriting
  g.fillStyle = '#22302C';
  g.font = `400 40px ${HAND}`;
  wrapText(g, tabData.note, 136, H - 64, W - 220, 42, 2);

  // page number
  g.fillStyle = 'rgba(52,58,54,0.6)';
  g.font = `500 18px ${MONO}`;
  g.textAlign = 'right';
  g.fillText(`HC-26 · ${tab.toUpperCase()}`, W - 74, 76);
  g.textAlign = 'left';

  for (let i = 0; i < 30; i += 1) {
    g.fillStyle = 'rgba(120,110,96,0.2)';
    g.beginPath();
    g.arc(r() * W, r() * H, 0.6 + r() * 1.4, 0, Math.PI * 2);
    g.fill();
  }
  addGrain(g, W, H, 4, 17);
  return c;
}

/* ----------------------------------------------------------- packing tag */

export function makePackingTag() {
  const W = 900;
  const H = 640;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  const r = rng(606);

  // bisque-sand kraft card
  g.fillStyle = '#CDBB9F';
  g.fillRect(0, 0, W, H);
  addFibres(g, W, H, { count: 520, seed: 6, light: '#f3e9d6', dark: '#6a5842', alpha: 0.07, len: 26 });
  for (let i = 0; i < 20; i += 1) {
    const x = r() * W;
    const y = r() * H;
    const rad = 50 + r() * 140;
    const rg = g.createRadialGradient(x, y, 0, x, y, rad);
    rg.addColorStop(0, r() > 0.5 ? 'rgba(255,248,232,0.12)' : 'rgba(86,66,42,0.1)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg;
    g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }

  // brass eyelet at left
  g.fillStyle = '#3B2E20';
  g.beginPath();
  g.arc(86, H / 2, 30, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#C2A25F';
  g.lineWidth = 12;
  g.beginPath();
  g.arc(86, H / 2, 38, 0, Math.PI * 2);
  g.stroke();

  // inner border
  roundRect(g, 150, 34, W - 186, H - 68, 14);
  g.strokeStyle = 'rgba(43,75,126,0.5)';
  g.lineWidth = 3;
  g.stroke();

  g.fillStyle = '#26324A';
  g.textAlign = 'left';
  g.textBaseline = 'alphabetic';
  g.font = `600 22px ${MONO}`;
  spacedText(g, 'CHO KILN STUDIO · JEJU', 190, 96, 2.2, 'left');
  g.fillStyle = '#24221F';
  g.font = `700 78px ${SERIF}`;
  g.fillText('Hana Cho', 188, 180);
  g.fillStyle = '#7C322E';
  g.font = `600 26px ${MONO}`;
  g.fillText('HAND-THROWN STONEWARE', 190, 226);

  // divider
  g.strokeStyle = 'rgba(43,48,44,0.4)';
  g.setLineDash([9, 8]);
  g.lineWidth = 2.5;
  g.beginPath();
  g.moveTo(190, 256);
  g.lineTo(W - 70, 256);
  g.stroke();
  g.setLineDash([]);

  // form / glaze / cone rows
  const rows = [
    ['FORM', 'Vessel edition · 2026'],
    ['GLAZE', 'Cone 10 · reduction'],
    ['CLAY', 'Jeju volcanic stoneware'],
  ];
  rows.forEach(([k, v], i) => {
    const y = 312 + i * 56;
    g.fillStyle = '#7C322E';
    g.font = `600 20px ${MONO}`;
    g.fillText(k, 190, y);
    g.fillStyle = '#24221F';
    g.font = `500 30px ${SANS}`;
    g.fillText(v, 320, y);
  });

  // stamped code box
  g.save();
  g.translate(W - 188, H - 138);
  g.rotate(-0.05);
  g.strokeStyle = '#7C322E';
  g.lineWidth = 5;
  roundRect(g, -108, -46, 216, 92, 10);
  g.stroke();
  g.fillStyle = '#7C322E';
  g.textAlign = 'center';
  g.font = `700 46px ${MONO}`;
  g.fillText('HC-26', 0, 16);
  g.restore();

  // barcode stripes bottom left
  g.save();
  g.fillStyle = 'rgba(36,34,31,0.85)';
  let bx = 190;
  for (let i = 0; i < 34; i += 1) {
    const w = 2 + (i % 4) * 2.4;
    if (i % 3 !== 2) g.fillRect(bx, H - 122, w, 64);
    bx += w + 3;
  }
  g.restore();
  g.fillStyle = 'rgba(52,58,54,0.8)';
  g.font = `500 18px ${MONO}`;
  g.fillText('EDITION NO.  ·  CERT. OF FIRING', 190, H - 34);

  addGrain(g, W, H, 8, 5);
  return c;
}

export function makeSmallTag() {
  const W = 420;
  const H = 280;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#D8C9AF';
  g.fillRect(0, 0, W, H);
  addFibres(g, W, H, { count: 160, seed: 9, light: '#fff4e0', dark: '#6a5842', alpha: 0.08, len: 20 });
  roundRect(g, 18, 18, W - 36, H - 36, 10);
  g.strokeStyle = 'rgba(124,50,46,0.6)';
  g.lineWidth = 3;
  g.stroke();
  g.fillStyle = '#3A2A22';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `700 42px ${SERIF}`;
  g.fillText('Handle with care', W / 2, 108);
  g.font = `600 21px ${MONO}`;
  g.fillText('FRAGILE CERAMIC', W / 2, 158);
  g.fillStyle = '#7C322E';
  g.font = `500 18px ${MONO}`;
  g.fillText('JEJU · SEOUL · HC-26', W / 2, 200);
  addGrain(g, W, H, 7, 2);
  return c;
}

/* ------------------------------------------------------ price card stack */

export function makeCardTop() {
  const W = 560;
  const H = 760;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#ECEEEB';
  g.fillRect(0, 0, W, H);
  // top celadon band
  g.fillStyle = '#7D9B91';
  g.fillRect(0, 0, W, 150);
  g.fillStyle = '#F3F5F2';
  g.font = `700 52px ${SERIF}`;
  g.textAlign = 'left';
  g.textBaseline = 'middle';
  g.fillText('Cho Kiln Studio', 40, 76);
  g.font = `600 20px ${MONO}`;
  g.fillText('EDITION PRICES · 2026', 42, 120);
  g.fillStyle = '#24221F';
  g.font = `600 24px ${MONO}`;
  g.fillText('FORM', 40, 196);
  g.textAlign = 'right';
  g.fillText('KRW', W - 40, 196);
  const rows = [
    ['Chawan', '180 – 240k'],
    ['Yunomi', '95 – 130k'],
    ['Tokkuri', '210 – 280k'],
    ['Flat plate', '150 – 190k'],
    ['Ikebana vase', '260 – 340k'],
    ['Moon jar', '780k – 1.2m'],
  ];
  rows.forEach(([a, b], i) => {
    const y = 258 + i * 62;
    g.strokeStyle = 'rgba(43,48,44,0.14)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(40, y - 32);
    g.lineTo(W - 40, y - 32);
    g.stroke();
    g.fillStyle = '#24221F';
    g.textAlign = 'left';
    g.font = `700 34px ${SERIF}`;
    g.fillText(a, 40, y);
    g.textAlign = 'right';
    g.font = `600 26px ${MONO}`;
    g.fillText(b, W - 40, y);
  });
  g.textAlign = 'left';
  g.fillStyle = '#7C322E';
  g.font = `400 40px ${HAND}`;
  g.fillText('fired slow · cone 10 · reduction', 40, H - 78);
  g.fillStyle = 'rgba(52,58,54,0.7)';
  g.font = `500 18px ${MONO}`;
  g.fillText('kiln@hanacho.example', 42, H - 36);
  addGrain(g, W, H, 5, 12);
  return c;
}

/* ------------------------------------------------------------- wax seal */

export function makeWaxTex() {
  const S = 256;
  const c = makeCanvas(S, S);
  const g = c.getContext('2d');
  g.fillStyle = '#6E2A27';
  g.fillRect(0, 0, S, S);
  const rg = g.createRadialGradient(S / 2, S / 2, 10, S / 2, S / 2, S * 0.55);
  rg.addColorStop(0, 'rgba(160,72,62,0.5)');
  rg.addColorStop(1, 'rgba(40,12,12,0.5)');
  g.fillStyle = rg;
  g.fillRect(0, 0, S, S);
  g.strokeStyle = 'rgba(226,170,150,0.6)';
  g.lineWidth = 7;
  g.beginPath();
  g.arc(S / 2, S / 2, 92, 0, Math.PI * 2);
  g.stroke();
  g.lineWidth = 3;
  g.beginPath();
  g.arc(S / 2, S / 2, 76, 0, Math.PI * 2);
  g.stroke();
  g.fillStyle = 'rgba(236,206,188,0.8)';
  g.font = `700 86px ${SERIF}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('HC', S / 2, S / 2 + 8);
  addGrain(g, S, S, 8, 6);
  return c;
}

/* ------------------------------------------------------------- sponge */

export function makeSpongeTex() {
  const S = 256;
  const c = makeCanvas(S, S);
  const g = c.getContext('2d');
  const r = rng(303);
  g.fillStyle = '#C8B068';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 520; i += 1) {
    const x = r() * S;
    const y = r() * S;
    const rad = 1 + r() * 5;
    g.fillStyle = r() > 0.5 ? 'rgba(70,54,24,0.5)' : 'rgba(238,220,160,0.4)';
    g.beginPath();
    g.arc(x, y, rad, 0, Math.PI * 2);
    g.fill();
  }
  addGrain(g, S, S, 9, 4);
  return c;
}

export function makeFiringCardTex() {
  const W = 640;
  const H = 420;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#2F2A25';
  g.fillRect(0, 0, W, H);
  roundRect(g, 16, 16, W - 32, H - 32, 12);
  g.strokeStyle = 'rgba(203,189,169,0.4)';
  g.lineWidth = 2;
  g.stroke();
  g.fillStyle = '#CBBDA9';
  g.textAlign = 'left';
  g.textBaseline = 'middle';
  g.font = `600 20px ${MONO}`;
  spacedText(g, 'FIRING RECORD · CHO KILN STUDIO', 40, 52, 1.4, 'left');
  g.fillStyle = '#ECEEEB';
  g.font = `700 38px ${SERIF}`;
  g.fillText('Cone 10 · Reduction', 40, 96);
  FIRING_TIMETABLE.slice(0, 4).forEach((r, i) => {
    const y = 150 + i * 44;
    g.fillStyle = '#7D9B91';
    g.font = `600 17px ${MONO}`;
    g.fillText(r[1].toUpperCase(), 40, y);
    g.fillStyle = '#ECEEEB';
    g.font = `500 21px ${SANS}`;
    g.fillText(`${r[2]} · ${r[3]}`, 300, y);
    g.strokeStyle = 'rgba(203,189,169,0.16)';
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(40, y + 22);
    g.lineTo(W - 40, y + 22);
    g.stroke();
  });
  g.fillStyle = '#CBBDA9';
  g.font = `500 18px ${MONO}`;
  g.fillText('HC-26 · Certified firing record · hana cho', 40, H - 40);
  addGrain(g, W, H, 6, 22);
  return c;
}

export const VESSEL_NAMES = VESSELS.map((v) => v.form);
