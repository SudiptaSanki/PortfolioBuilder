// Procedural Canvas 2D textures for the light-table desk. Every surface is drawn here —
// nothing is loaded from an external image host; the only bitmaps are the 9 inlined Pexels
// photographs drawn into the slide mounts, the contact print, the negative strip and the
// inside-cover contact sheet.
import { cv, tex, rrect, speckle, brushed, coverDraw, rng, clamp } from './util.js';

export const C = {
  graphite: '#181A1E',
  graphite2: '#20242A',
  graphite3: '#2B3037',
  graphite4: '#3A4048',
  light: '#F0F4F8',
  silver: '#BCC2C9',
  silverHi: '#DDE2E7',
  silverLo: '#8C939C',
  amber: '#F29F05',
  amberHi: '#FFC24A',
  amberLo: '#A66E04',
  crimson: '#D9383A',
  crimsonLo: '#A4262A',
  ink: '#16181C',
};

const SERIF = '"Instrument Serif", Georgia, serif';
const SANS = '"Instrument Sans", system-ui, sans-serif';
const MONO = '"DM Mono", ui-monospace, monospace';

function spaced(g, px) {
  if ('letterSpacing' in g) g.letterSpacing = `${px}px`;
}

/* ------------------------------------------------------------------ desk */

export function texDesk() {
  const W = 2048;
  const H = 1280;
  const { c, g } = cv(W, H);
  const rnd = rng(1661);
  g.fillStyle = C.graphite;
  g.fillRect(0, 0, W, H);
  // soft satin sheen across the anodised slab
  let rg = g.createRadialGradient(W * 0.42, H * 0.34, 60, W * 0.42, H * 0.34, W * 0.78);
  rg.addColorStop(0, 'rgba(64,72,82,0.36)');
  rg.addColorStop(0.45, 'rgba(44,50,58,0.18)');
  rg.addColorStop(1, 'rgba(18,20,24,0)');
  g.fillStyle = rg;
  g.fillRect(0, 0, W, H);
  // broad anodised bands
  for (let i = 0; i < 46; i += 1) {
    const y = rnd() * H;
    const h = 6 + rnd() * 46;
    const a = 0.015 + rnd() * 0.03;
    g.fillStyle = rnd() > 0.5 ? `rgba(255,255,255,${a.toFixed(3)})` : `rgba(0,0,0,${a.toFixed(3)})`;
    g.fillRect(0, y, W, h);
  }
  // brushed horizontal micro-streaks
  brushed(g, 0, 0, W, H, 7200, rnd, { light: 'rgba(210,220,232,', dark: 'rgba(0,0,0,', aMin: 0.012, aMax: 0.05, maxLen: 0.55 });
  brushed(g, 0, 0, W, H, 900, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(0,0,0,', aMin: 0.03, aMax: 0.075, maxLen: 0.3 });
  // faint diagonal sheen
  const dg = g.createLinearGradient(W * 0.12, 0, W * 0.55, H);
  dg.addColorStop(0, 'rgba(255,255,255,0)');
  dg.addColorStop(0.42, 'rgba(210,225,240,0.035)');
  dg.addColorStop(0.5, 'rgba(210,225,240,0.055)');
  dg.addColorStop(0.58, 'rgba(210,225,240,0.03)');
  dg.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = dg;
  g.fillRect(0, 0, W, H);
  // a few hairline scratches and dust
  for (let i = 0; i < 14; i += 1) {
    const x = rnd() * W;
    const y = rnd() * H;
    const len = 80 + rnd() * 380;
    const ang = (rnd() - 0.5) * 0.22;
    g.strokeStyle = `rgba(220,228,238,${(0.03 + rnd() * 0.04).toFixed(3)})`;
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    g.stroke();
  }
  speckle(g, 0, 0, W, H, 2600, rnd, { light: 'rgba(230,236,244,', dark: 'rgba(0,0,0,', aMin: 0.02, aMax: 0.07, size: 1.3 });
  // darker rim so the frame edges fall away
  rg = g.createRadialGradient(W / 2, H / 2, H * 0.34, W / 2, H / 2, W * 0.7);
  rg.addColorStop(0, 'rgba(8,9,11,0)');
  rg.addColorStop(0.72, 'rgba(8,9,11,0.22)');
  rg.addColorStop(1, 'rgba(6,7,9,0.56)');
  g.fillStyle = rg;
  g.fillRect(0, 0, W, H);
  return c;
}

/* ------------------------------------------------------------ light table */

// Table top texture. World space: W 8.5 × D 4.46, origin at the centre of the table.
export function texTableTop(W, D, glassW, glassD) {
  const cw = 1700;
  const ch = Math.round((cw * D) / W);
  const { c, g } = cv(cw, ch);
  const rnd = rng(1662);
  const px = (x) => ((x / W) + 0.5) * cw;
  const pz = (z) => ((z / D) + 0.5) * ch;

  // anodised frame
  g.fillStyle = '#23272E';
  g.fillRect(0, 0, cw, ch);
  brushed(g, 0, 0, cw, ch, 2400, rnd, { light: 'rgba(225,232,240,', dark: 'rgba(0,0,0,', aMin: 0.02, aMax: 0.07 });
  // outer bevel
  g.strokeStyle = 'rgba(255,255,255,0.10)';
  g.lineWidth = 3;
  rrect(g, 4, 4, cw - 8, ch - 8, 26);
  g.stroke();
  g.strokeStyle = 'rgba(0,0,0,0.5)';
  g.lineWidth = 2;
  rrect(g, 9, 9, cw - 18, ch - 18, 22);
  g.stroke();

  // glass well
  const gx = px(-glassW / 2);
  const gy = pz(-glassD / 2);
  const gw = px(glassW / 2) - gx;
  const gh = pz(glassD / 2) - gy;
  g.fillStyle = '#0A0B0D';
  rrect(g, gx, gy, gw, gh, 14);
  g.fill();
  // recess shadow and lip
  g.save();
  rrect(g, gx, gy, gw, gh, 14);
  g.clip();
  g.strokeStyle = 'rgba(0,0,0,0.85)';
  g.lineWidth = 14;
  rrect(g, gx - 2, gy - 2, gw + 4, gh + 4, 14);
  g.stroke();
  g.restore();
  g.strokeStyle = 'rgba(228,234,242,0.22)';
  g.lineWidth = 2;
  rrect(g, gx - 3, gy - 3, gw + 6, gh + 6, 16);
  g.stroke();

  // frame print
  const fmt = (y) => y;
  g.textBaseline = 'middle';
  g.fillStyle = 'rgba(220,227,235,0.78)';
  g.font = `500 ${Math.round(ch * 0.024)}px ${MONO}`;
  spaced(g, 2.2);
  g.textAlign = 'left';
  g.fillText('BEAUREGARD', px(-W / 2) + 40, fmt(pz(-D / 2) + 8));
  g.fillStyle = 'rgba(190,198,208,0.55)';
  g.font = `400 ${Math.round(ch * 0.022)}px ${MONO}`;
  g.fillText('SLIDE VIEWER  LT·2', px(-W / 2) + 222, fmt(pz(-D / 2) + 8));
  g.textAlign = 'right';
  g.fillStyle = 'rgba(190,198,208,0.55)';
  g.font = `400 ${Math.round(ch * 0.022)}px ${MONO}`;
  g.fillText('ATELIER BEAUREGARD — LYON', px(W / 2) - 40, fmt(pz(-D / 2) + 8));
  g.fillStyle = 'rgba(190,198,208,0.62)';
  g.fillText('8 × 35 mm / 6×6  ·  5500 K  ·  12 V', px(W / 2) - 40, fmt(pz(D / 2) - 8));
  g.textAlign = 'left';
  g.fillStyle = 'rgba(242,159,5,0.85)';
  spaced(g, 0);

  // corner screws
  const screw = (sx, sy) => {
    const sg = g.createRadialGradient(sx - 3, sy - 3, 1, sx, sy, 13);
    sg.addColorStop(0, '#9aa2ab');
    sg.addColorStop(0.55, '#565c65');
    sg.addColorStop(1, '#1a1c20');
    g.fillStyle = sg;
    g.beginPath();
    g.arc(sx, sy, 12, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(0,0,0,0.7)';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(sx - 8, sy - 4);
    g.lineTo(sx + 8, sy + 4);
    g.stroke();
  };
  screw(40, 40); screw(cw - 40, 40); screw(40, ch - 40); screw(cw - 40, ch - 40);
  return { c, px, pz };
}

export function texGlass() {
  const W = 1024;
  const H = 512;
  const { c, g } = cv(W, H);
  const rnd = rng(1663);
  g.fillStyle = '#F1F5F9';
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i += 1) {
    const x = rnd() * W;
    const y = rnd() * H;
    const r = 40 + rnd() * 160;
    const a = rnd() * 0.045;
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, rnd() > 0.5 ? `rgba(255,255,255,${a.toFixed(3)})` : `rgba(150,165,185,${a.toFixed(3)})`);
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = rg;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  speckle(g, 0, 0, W, H, 1400, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(60,80,110,', aMin: 0.02, aMax: 0.06, size: 1.1 });
  // slightly cooler edges
  const eg = g.createLinearGradient(0, 0, W, 0);
  eg.addColorStop(0, 'rgba(60,72,90,0.10)');
  eg.addColorStop(0.06, 'rgba(60,72,90,0)');
  eg.addColorStop(0.94, 'rgba(60,72,90,0)');
  eg.addColorStop(1, 'rgba(60,72,90,0.10)');
  g.fillStyle = eg;
  g.fillRect(0, 0, W, H);
  return c;
}

/* ----------------------------------------------------------- slide mounts */

const MOUNTS = {
  white: { base: '#E6E9EC', hi: 'rgba(255,255,255,0.75)', lo: 'rgba(38,44,52,0.26)', text: '#2B3037', edge: '#C9CFD5', film: 'rgba(30,34,40,0.9)' },
  graphite: { base: '#2B2F35', hi: 'rgba(255,255,255,0.18)', lo: 'rgba(0,0,0,0.5)', text: '#D7DCE2', edge: '#16181C', film: 'rgba(10,11,13,0.9)' },
  amber: { base: '#E69811', hi: 'rgba(255,236,190,0.5)', lo: 'rgba(96,54,0,0.38)', text: '#2A1B02', edge: '#A96F07', film: 'rgba(40,24,0,0.9)' },
};

const FRAME_CODES = ['12A', '31', '08', '04A', '22', '19', '41', '07B'];

// One mounted slide: mount canvas + emissive (window only) canvas.
export function texSlide(slide, idx, img, dims) {
  const { mountW, mountD, sqMount, winW, winH, sqWin } = dims;
  const isSq = slide.square;
  let W;
  let H;
  if (isSq) { W = 520; H = 520; } else { W = 660; H = Math.round((660 * mountD) / mountW); }
  const mColor = MOUNTS[slide.mount] || MOUNTS.white;
  const rnd = rng(1700 + idx * 37);
  const { c, g } = cv(W, H);
  const { c: ec, g: eg } = cv(W, H);

  // mount surface
  g.fillStyle = mColor.base;
  g.fillRect(0, 0, W, H);
  speckle(g, 0, 0, W, H, isSq ? 900 : 1100, rnd, {
    light: slide.mount === 'graphite' ? 'rgba(255,255,255,' : 'rgba(255,255,255,',
    dark: slide.mount === 'graphite' ? 'rgba(0,0,0,' : 'rgba(40,44,52,',
    aMin: 0.02, aMax: slide.mount === 'graphite' ? 0.1 : 0.06, size: 1.4,
  });
  // soft edge vignette on the mount
  let lg = g.createLinearGradient(0, 0, W, H);
  lg.addColorStop(0, mColor.hi);
  lg.addColorStop(0.25, 'rgba(255,255,255,0)');
  lg.addColorStop(0.75, 'rgba(0,0,0,0)');
  lg.addColorStop(1, mColor.lo);
  g.fillStyle = lg;
  g.fillRect(0, 0, W, H);
  // outer bevel
  g.strokeStyle = mColor.hi;
  g.lineWidth = 3;
  rrect(g, 2.5, 2.5, W - 5, H - 5, 14);
  g.stroke();
  g.strokeStyle = mColor.lo;
  g.lineWidth = 3;
  rrect(g, 6, 6, W - 12, H - 12, 11);
  g.stroke();

  // aperture window
  const pxU = isSq ? W / sqMount : W / mountW;
  const ww = (isSq ? sqWin : winW) * pxU;
  const wh = (isSq ? sqWin : winH) * (H / (isSq ? sqMount : mountD));
  const wx = (W - ww) / 2;
  const wy = (H - wh) / 2;
  g.save();
  rrect(g, wx, wy, ww, wh, 9);
  g.clip();
  coverDraw(g, img, wx, wy, ww, wh);
  // inner shadow from the mount lip
  const sh = g.createLinearGradient(0, wy, 0, wy + wh);
  sh.addColorStop(0, 'rgba(0,0,0,0.36)');
  sh.addColorStop(0.09, 'rgba(0,0,0,0.05)');
  sh.addColorStop(0.9, 'rgba(0,0,0,0)');
  sh.addColorStop(1, 'rgba(0,0,0,0.16)');
  g.fillStyle = sh;
  g.fillRect(wx, wy, ww, wh);
  const sh2 = g.createLinearGradient(wx, 0, wx + ww, 0);
  sh2.addColorStop(0, 'rgba(0,0,0,0.22)');
  sh2.addColorStop(0.07, 'rgba(0,0,0,0)');
  sh2.addColorStop(0.95, 'rgba(0,0,0,0)');
  sh2.addColorStop(1, 'rgba(0,0,0,0.1)');
  g.fillStyle = sh2;
  g.fillRect(wx, wy, ww, wh);
  // glass sheen
  g.fillStyle = 'rgba(255,255,255,0.075)';
  g.beginPath();
  g.moveTo(wx + ww * 0.1, wy);
  g.lineTo(wx + ww * 0.34, wy);
  g.lineTo(wx + ww * 0.16, wy + wh);
  g.lineTo(wx - ww * 0.02 + ww * 0.08, wy + wh);
  g.closePath();
  g.fill();
  g.restore();
  g.strokeStyle = 'rgba(0,0,0,0.42)';
  g.lineWidth = 2.5;
  rrect(g, wx, wy, ww, wh, 9);
  g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.28)';
  g.lineWidth = 1.5;
  rrect(g, wx + 1.5, wy + 1.5, ww - 3, wh - 3, 8);
  g.stroke();

  // mount print
  const fs = isSq ? 19 : 20;
  g.textBaseline = 'middle';
  g.fillStyle = mColor.text;
  g.globalAlpha = 0.86;
  g.font = `500 ${fs}px ${MONO}`;
  spaced(g, 1.2);
  g.textAlign = 'left';
  g.fillText(`CB-26 · ${slide.n}`, 18, H - fs - 4);
  g.textAlign = 'right';
  g.fillText(slide.film, W - 18, H - fs - 4);
  g.globalAlpha = 0.72;
  g.font = `400 ${fs - 3}px ${MONO}`;
  g.textAlign = 'left';
  g.fillText(FRAME_CODES[idx], 20, 17 + fs / 2);
  g.textAlign = 'right';
  g.fillText(isSq ? '6 × 6' : '35 MM', W - 20, 17 + fs / 2);
  g.globalAlpha = 1;
  spaced(g, 0);

  // red grease-pencil markings
  const wax = (fn) => {
    g.save();
    g.strokeStyle = 'rgba(217,56,58,0.9)';
    g.fillStyle = 'rgba(217,56,58,0.9)';
    g.lineCap = 'round';
    g.lineJoin = 'round';
    fn();
    g.restore();
  };
  if (slide.mark === 'tick') {
    wax(() => {
      const x = W - 74;
      const y = H - 54;
      g.lineWidth = 6;
      g.beginPath();
      g.moveTo(x - 18, y - 2);
      g.lineTo(x - 5, y + 12);
      g.lineTo(x + 22, y - 18);
      g.stroke();
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(x - 16, y - 4);
      g.lineTo(x - 4, y + 9);
      g.stroke();
    });
  } else if (slide.mark === 'circle') {
    wax(() => {
      const x = 58;
      const y = H - 24;
      g.lineWidth = 5;
      g.beginPath();
      g.ellipse(x, y - 2, 62, 16, -0.04, 0.15, Math.PI * 2 + 0.05);
      g.stroke();
    });
  } else if (slide.mark === 'PRINT') {
    wax(() => {
      g.translate(W - 116, 46);
      g.rotate(-0.09);
      g.lineWidth = 5.5;
      g.font = `500 30px ${MONO}`;
      spaced(g, 3);
      g.strokeText('PRINT', -52, 0);
      g.fillText('PRINT', -52, 0);
      spaced(g, 0);
    });
  }

  // emissive map: black mount, lit window with the photo
  eg.fillStyle = '#000';
  eg.fillRect(0, 0, W, H);
  eg.save();
  rrect(eg, wx, wy, ww, wh, 9);
  eg.clip();
  coverDraw(eg, img, wx, wy, ww, wh);
  eg.fillStyle = 'rgba(0,0,0,0.12)';
  eg.fillRect(wx, wy, ww, wh);
  eg.restore();

  return { map: tex(c, { aniso: 8 }), emissive: tex(ec, { aniso: 8 }), edge: mColor.edge };
}

/* ------------------------------------------------------------- contact book */

export function texLeatherBook() {
  const W = 800;
  const H = 1064;
  const { c, g } = cv(W, H);
  const rnd = rng(1664);
  g.fillStyle = '#15171B';
  g.fillRect(0, 0, W, H);
  // pebbled leather grain
  for (let i = 0; i < 5200; i += 1) {
    const x = rnd() * W;
    const y = rnd() * H;
    const r = 1 + rnd() * 2.6;
    g.fillStyle = rnd() > 0.5 ? `rgba(255,255,255,${(0.02 + rnd() * 0.055).toFixed(3)})` : `rgba(0,0,0,${(0.12 + rnd() * 0.22).toFixed(3)})`;
    g.beginPath();
    g.ellipse(x, y, r * 1.35, r, rnd() * 3.1, 0, Math.PI * 2);
    g.fill();
  }
  // soft sheen
  let rg = g.createRadialGradient(W * 0.36, H * 0.3, 40, W * 0.36, H * 0.3, W * 0.85);
  rg.addColorStop(0, 'rgba(90,100,112,0.20)');
  rg.addColorStop(0.55, 'rgba(40,44,50,0.06)');
  rg.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = rg;
  g.fillRect(0, 0, W, H);
  // worn edges
  g.strokeStyle = 'rgba(200,210,220,0.10)';
  g.lineWidth = 5;
  rrect(g, 10, 10, W - 20, H - 20, 26);
  g.stroke();
  g.strokeStyle = 'rgba(0,0,0,0.55)';
  g.lineWidth = 6;
  rrect(g, 17, 17, W - 34, H - 34, 22);
  g.stroke();

  // blind-tooled double frame
  const frame = (inset, lw, col) => {
    g.strokeStyle = col;
    g.lineWidth = lw;
    rrect(g, inset, inset, W - inset * 2, H - inset * 2, 14);
    g.stroke();
  };
  frame(62, 6, 'rgba(0,0,0,0.6)');
  frame(64, 2, 'rgba(255,255,255,0.07)');
  frame(82, 2.5, 'rgba(0,0,0,0.55)');
  frame(84, 1.5, 'rgba(255,255,255,0.06)');

  // foil-stamped 35mm frame mark
  const foil = (draw) => {
    g.save();
    g.shadowColor = 'rgba(0,0,0,0.65)';
    g.shadowBlur = 3;
    g.shadowOffsetY = 3;
    draw(true);
    g.restore();
  };
  const foilGrad = () => {
    const fg = g.createLinearGradient(0, 240, 0, 620);
    fg.addColorStop(0, '#D8DDE3');
    fg.addColorStop(0.45, '#B9C0C8');
    fg.addColorStop(0.6, '#9FA6AF');
    fg.addColorStop(1, '#C8CED5');
    return fg;
  };
  // frame icon
  foil(() => {
    const x = W / 2 - 88;
    const y = 214;
    g.strokeStyle = foilGrad();
    g.lineWidth = 7;
    rrect(g, x, y, 176, 116, 12);
    g.stroke();
    for (let i = 0; i < 6; i += 1) {
      g.fillStyle = foilGrad();
      rrect(g, x + 16 + i * 26, y - 12, 14, 18, 3);
      g.fill();
      rrect(g, x + 16 + i * 26, y + 110, 14, 18, 3);
      g.fill();
    }
    g.fillStyle = foilGrad();
    g.fillRect(x + 24, y + 26, 128, 64);
  });
  // stamped title
  foil(() => {
    g.fillStyle = foilGrad();
    g.textAlign = 'center';
    g.textBaseline = 'alphabetic';
    g.font = `400 128px ${SERIF}`;
    spaced(g, 2);
    g.fillText('CONTACT', W / 2, 470);
    g.font = `400 128px ${SERIF}`;
    g.fillText('SHEETS', W / 2, 592);
    spaced(g, 0);
  });
  // rule + name + years
  g.fillStyle = 'rgba(200,207,215,0.75)';
  g.fillRect(W / 2 - 130, 640, 260, 2.5);
  foil(() => {
    g.fillStyle = 'rgba(206,213,221,0.92)';
    g.textAlign = 'center';
    g.font = `500 27px ${MONO}`;
    spaced(g, 7);
    g.fillText('CAMILLE BEAUREGARD', W / 2, 700);
    g.font = `400 23px ${MONO}`;
    spaced(g, 6);
    g.fillStyle = 'rgba(188,196,205,0.8)';
    g.fillText('2019 — 2026', W / 2, 930);
    g.font = `400 19px ${MONO}`;
    spaced(g, 5);
    g.fillText('VOL. II  ·  LYON', W / 2, 962);
    spaced(g, 0);
  });

  // crimson grease pencil mark, top right
  g.save();
  g.strokeStyle = 'rgba(217,56,58,0.9)';
  g.lineWidth = 8;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  g.translate(W - 148, 150);
  g.rotate(-0.12);
  g.beginPath();
  g.moveTo(-36, 12); g.lineTo(-10, -32); g.lineTo(6, 4); g.lineTo(24, -34); g.lineTo(42, 14);
  g.stroke();
  g.lineWidth = 5;
  g.beginPath();
  g.moveTo(-40, 30); g.lineTo(40, 24);
  g.stroke();
  g.restore();

  // scuffed corners
  const scuff = (x, y) => {
    const sg = g.createRadialGradient(x, y, 2, x, y, 78);
    sg.addColorStop(0, 'rgba(190,198,208,0.22)');
    sg.addColorStop(1, 'rgba(190,198,208,0)');
    g.fillStyle = sg;
    g.fillRect(x - 80, y - 80, 160, 160);
  };
  scuff(24, 24); scuff(W - 24, 24); scuff(24, H - 24); scuff(W - 24, H - 24);
  return c;
}

export function texBookPages() {
  const W = 760;
  const H = 1008;
  const { c, g } = cv(W, H);
  const rnd = rng(1665);
  g.fillStyle = '#EEF1F4';
  g.fillRect(0, 0, W, H);
  speckle(g, 0, 0, W, H, 1400, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(90,100,112,', aMin: 0.02, aMax: 0.05 });
  // gutter shadow on the left
  let lg = g.createLinearGradient(0, 0, 90, 0);
  lg.addColorStop(0, 'rgba(20,24,30,0.34)');
  lg.addColorStop(0.5, 'rgba(20,24,30,0.08)');
  lg.addColorStop(1, 'rgba(20,24,30,0)');
  g.fillStyle = lg;
  g.fillRect(0, 0, 90, H);
  g.fillStyle = 'rgba(30,34,40,0.6)';
  g.font = `400 18px ${MONO}`;
  spaced(g, 3);
  g.textAlign = 'center';
  g.fillText('CAMILLE BEAUREGARD  ·  CONTACT SHEETS', W / 2 + 12, H - 40);
  g.fillText('112', W - 60, 50);
  spaced(g, 0);
  return c;
}

// Inside front cover: a small black-and-white contact sheet drawn from the slide photos.
export function texCoverInside(slideImgs) {
  const W = 800;
  const H = 1064;
  const { c, g } = cv(W, H);
  const rnd = rng(1666);
  g.fillStyle = '#EDF0F3';
  g.fillRect(0, 0, W, H);
  speckle(g, 0, 0, W, H, 1200, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(90,100,112,', aMin: 0.02, aMax: 0.05 });
  g.fillStyle = 'rgba(24,26,30,0.88)';
  g.textAlign = 'left';
  g.font = `400 54px ${SERIF}`;
  g.fillText('Contact sheet II', 64, 108);
  g.font = `400 20px ${MONO}`;
  spaced(g, 3);
  g.fillStyle = 'rgba(24,26,30,0.62)';
  g.fillText('ROLL 14  ·  ONYX 800  ·  LYON / PRAGUE  ·  2023', 66, 146);
  spaced(g, 0);
  // 3 × 4 frame grid (black film strip with sprocket holes)
  const gx = 56;
  const gy = 190;
  const cols = 3;
  const rows = 4;
  const cw = (W - gx * 2) / cols;
  const fh = 150;
  const gap = 22;
  g.fillStyle = '#14161A';
  rrect(g, gx - 18, gy - 16, W - gx * 2 + 36, rows * (fh + gap) + 10, 6);
  g.fill();
  for (let r = 0; r < rows; r += 1) {
    const y = gy + r * (fh + gap);
    for (let k = 0; k < cols; k += 1) {
      const x = gx + k * cw + 8;
      const w = cw - 16;
      const img = slideImgs[(r * cols + k) % slideImgs.length];
      g.save();
      g.beginPath();
      g.rect(x, y, w, fh);
      g.clip();
      try { g.filter = 'grayscale(1) contrast(1.18) brightness(0.95)'; } catch (e) { /* noop */ }
      coverDraw(g, img, x, y, w, fh);
      g.restore();
      g.fillStyle = 'rgba(30,32,36,0.12)';
      g.fillRect(x, y, w, fh);
      g.fillStyle = 'rgba(225,228,232,0.55)';
      g.font = `400 13px ${MONO}`;
      g.fillText(`${r * cols + k + 1}A`, x + 4, y + fh + 15);
    }
    // sprocket holes row under each frame
    for (let s = 0; s < 26; s += 1) {
      g.fillStyle = 'rgba(214,218,224,0.5)';
      rrect(g, gx - 6 + s * ((W - gx * 2 + 12) / 26), y + fh + 4, 9, 7, 2);
      g.fill();
    }
  }
  // crimson pencil ring around one frame
  g.strokeStyle = 'rgba(217,56,58,0.85)';
  g.lineWidth = 5;
  g.beginPath();
  g.ellipse(gx + cw * 1.5, gy + fh * 0.55, cw * 0.52, fh * 0.62, -0.03, 0, Math.PI * 2);
  g.stroke();
  return c;
}

export function texPageEdge() {
  const { c, g } = cv(128, 128);
  const rnd = rng(1667);
  g.fillStyle = '#DADFE4';
  g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 4) {
    g.fillStyle = `rgba(${rnd() > 0.5 ? '255,255,255' : '60,70,82'},${(0.12 + rnd() * 0.25).toFixed(3)})`;
    g.fillRect(0, y, 128, 1.6);
  }
  return c;
}

/* ----------------------------------------------------------- rangefinder camera */

export function texCameraTop() {
  const W = 1024;
  const H = 640;
  const { c, g } = cv(W, H);
  const rnd = rng(1668);
  let lg = g.createLinearGradient(0, 0, W, H);
  lg.addColorStop(0, '#D5DAE0');
  lg.addColorStop(0.4, '#BEC4CB');
  lg.addColorStop(0.75, '#A7AEB7');
  lg.addColorStop(1, '#949CA6');
  g.fillStyle = lg;
  g.fillRect(0, 0, W, H);
  // satin brushing
  brushed(g, 0, 0, W, H, 3600, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(30,34,40,', aMin: 0.02, aMax: 0.07, maxLen: 0.5 });
  // broad highlight
  let rg = g.createRadialGradient(W * 0.3, H * 0.26, 30, W * 0.3, H * 0.26, W * 0.6);
  rg.addColorStop(0, 'rgba(255,255,255,0.32)');
  rg.addColorStop(0.6, 'rgba(255,255,255,0.05)');
  rg.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = rg;
  g.fillRect(0, 0, W, H);
  // bevels
  g.strokeStyle = 'rgba(255,255,255,0.55)';
  g.lineWidth = 5;
  rrect(g, 7, 7, W - 14, H - 14, 40);
  g.stroke();
  g.strokeStyle = 'rgba(34,38,44,0.55)';
  g.lineWidth = 5;
  rrect(g, 14, 14, W - 28, H - 28, 34);
  g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.25)';
  g.lineWidth = 2;
  rrect(g, 20, 20, W - 40, H - 40, 30);
  g.stroke();

  const engrave = (draw) => {
    g.save();
    g.translate(0, 2.5);
    draw('rgba(255,255,255,0.55)');
    g.restore();
    draw('rgba(44,48,56,0.88)');
  };

  // viewfinder window + rangefinder patch (real glass fills)
  const glass = (x, y, w, h, r) => {
    g.save();
    rrect(g, x, y, w, h, r);
    g.clip();
    const gg = g.createLinearGradient(x, y, x + w, y + h);
    gg.addColorStop(0, '#22384C');
    gg.addColorStop(0.45, '#0E1822');
    gg.addColorStop(1, '#2A4257');
    g.fillStyle = gg;
    g.fillRect(x, y, w, h);
    g.fillStyle = 'rgba(190,220,250,0.22)';
    g.beginPath();
    g.moveTo(x + w * 0.1, y);
    g.lineTo(x + w * 0.42, y);
    g.lineTo(x + w * 0.12, y + h);
    g.lineTo(x - w * 0.2, y + h);
    g.closePath();
    g.fill();
    g.restore();
    g.strokeStyle = 'rgba(26,30,36,0.85)';
    g.lineWidth = 4;
    rrect(g, x - 4, y - 4, w + 8, h + 8, r + 3);
    g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.5)';
    g.lineWidth = 1.6;
    rrect(g, x - 7, y - 7, w + 14, h + 14, r + 5);
    g.stroke();
  };
  glass(356, 282, 124, 86, 12);
  glass(502, 300, 56, 52, 8);
  glass(588, 316, 30, 30, 15);

  engrave((col) => {
    g.fillStyle = col;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `400 78px ${SERIF}`;
    spaced(g, 5);
    g.fillText('HALDEN', 760, 300);
    g.font = `500 25px ${MONO}`;
    spaced(g, 4);
    g.fillText('R·1   No. 618442', 760, 362);
    g.font = `400 18px ${MONO}`;
    spaced(g, 2);
    g.textAlign = 'left';
    g.fillText('0.72×', 360, 396);
    g.textAlign = 'right';
    g.fillText('LYON', 986, 606);
    g.textAlign = 'left';
    g.fillText('MADE 1961', 38, 606);
    spaced(g, 0);
  });

  // accessory shoe outline (the 3D shoe box sits here)
  g.strokeStyle = 'rgba(30,34,40,0.5)';
  g.lineWidth = 3;
  rrect(g, 600, 92, 132, 92, 8);
  g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.4)';
  g.lineWidth = 1.5;
  rrect(g, 602, 94, 132, 92, 8);
  g.stroke();

  // corner screws
  const screw = (sx, sy) => {
    const sg = g.createRadialGradient(sx - 2, sy - 2, 1, sx, sy, 14);
    sg.addColorStop(0, '#f2f4f6');
    sg.addColorStop(0.5, '#8e959e');
    sg.addColorStop(1, '#3c4148');
    g.fillStyle = sg;
    g.beginPath();
    g.arc(sx, sy, 13, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(20,22,26,0.8)';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(sx - 8, sy - 5);
    g.lineTo(sx + 8, sy + 5);
    g.stroke();
  };
  screw(68, 70); screw(956, 70); screw(68, 570); screw(956, 570);
  return c;
}

export function texPebble() {
  const S = 256;
  const { c, g } = cv(S, S);
  const rnd = rng(1669);
  g.fillStyle = '#191B1F';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 1500; i += 1) {
    const x = rnd() * S;
    const y = rnd() * S;
    const r = 1 + rnd() * 2.4;
    g.fillStyle = rnd() > 0.5 ? `rgba(255,255,255,${(0.03 + rnd() * 0.07).toFixed(3)})` : `rgba(0,0,0,${(0.2 + rnd() * 0.3).toFixed(3)})`;
    g.beginPath();
    g.ellipse(x, y, r * 1.2, r, rnd() * 3.1, 0, Math.PI * 2);
    g.fill();
  }
  return c;
}

export function texLensText() {
  const W = 1024;
  const H = 128;
  const { c, g } = cv(W, H);
  g.fillStyle = '#121417';
  g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(210,216,222,0.9)';
  g.font = `500 40px ${MONO}`;
  g.textBaseline = 'middle';
  spaced(g, 4);
  g.fillText('HALDEN  1:2 / 35   ·   No. 4471   ·   Ø 39   ·   ', 14, H / 2 + 2);
  g.fillStyle = 'rgba(242,159,5,0.85)';
  g.fillRect(0, 0, W, 7);
  g.fillRect(0, H - 7, W, 7);
  spaced(g, 0);
  return c;
}

export function texApertureRing() {
  const W = 1024;
  const H = 96;
  const { c, g } = cv(W, H);
  g.fillStyle = '#1B1E22';
  g.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 8) {
    g.fillStyle = x % 16 === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.45)';
    g.fillRect(x, 0, 4, H);
  }
  g.fillStyle = 'rgba(216,222,228,0.92)';
  g.font = `500 40px ${MONO}`;
  g.textBaseline = 'middle';
  const nums = ['2', '2.8', '4', '5.6', '8', '11', '16', '22'];
  nums.forEach((n, i) => g.fillText(n, 52 + i * 124, H / 2 + 2));
  return c;
}

export function texKnurl() {
  const W = 64;
  const H = 32;
  const { c, g } = cv(W, H);
  g.fillStyle = '#9aa1aa';
  g.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 4) {
    g.fillStyle = 'rgba(0,0,0,0.42)';
    g.fillRect(x, 0, 2, H);
    g.fillStyle = 'rgba(255,255,255,0.28)';
    g.fillRect(x + 2, 0, 1, H);
  }
  return c;
}

export function texDialTop() {
  const S = 256;
  const { c, g } = cv(S, S);
  const cx = S / 2;
  const cy = S / 2;
  let rg = g.createRadialGradient(cx - 30, cy - 30, 6, cx, cy, 128);
  rg.addColorStop(0, '#E4E8EC');
  rg.addColorStop(0.5, '#B2B9C1');
  rg.addColorStop(1, '#7F8791');
  g.fillStyle = rg;
  g.fillRect(0, 0, S, S);
  g.strokeStyle = 'rgba(30,34,40,0.6)';
  g.lineWidth = 4;
  g.beginPath();
  g.arc(cx, cy, 118, 0, Math.PI * 2);
  g.stroke();
  g.fillStyle = 'rgba(30,34,40,0.85)';
  g.font = `500 30px ${MONO}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const marks = ['B', '1', '2', '4', '8', '15', '30', '60', '125'];
  marks.forEach((m, i) => {
    const a = -Math.PI * 0.86 + (i / (marks.length - 1)) * Math.PI * 1.72;
    const x = cx + Math.cos(a) * 86;
    const y = cy + Math.sin(a) * 86;
    g.save();
    g.translate(x, y);
    g.rotate(a + Math.PI / 2);
    g.fillText(m, 0, 0);
    g.restore();
  });
  g.strokeStyle = 'rgba(217,56,58,0.95)';
  g.lineWidth = 7;
  g.beginPath();
  g.moveTo(cx, cy - 118);
  g.lineTo(cx, cy - 88);
  g.stroke();
  return c;
}

export function texLensGlass() {
  const S = 256;
  const { c, g } = cv(S, S);
  const cx = S / 2;
  const cy = S / 2;
  g.fillStyle = '#05070A';
  g.fillRect(0, 0, S, S);
  let rg = g.createRadialGradient(cx - 18, cy - 18, 4, cx, cy, 126);
  rg.addColorStop(0, '#34506A');
  rg.addColorStop(0.32, '#16283A');
  rg.addColorStop(0.7, '#0A121C');
  rg.addColorStop(1, '#05070A');
  g.fillStyle = rg;
  g.beginPath();
  g.arc(cx, cy, 124, 0, Math.PI * 2);
  g.fill();
  // coating reflections
  g.strokeStyle = 'rgba(130,90,210,0.45)';
  g.lineWidth = 8;
  g.beginPath();
  g.arc(cx, cy, 86, Math.PI * 0.9, Math.PI * 1.35);
  g.stroke();
  g.strokeStyle = 'rgba(80,200,190,0.32)';
  g.lineWidth = 6;
  g.beginPath();
  g.arc(cx, cy, 100, Math.PI * 0.08, Math.PI * 0.42);
  g.stroke();
  g.fillStyle = 'rgba(220,235,255,0.35)';
  g.beginPath();
  g.ellipse(cx - 34, cy - 36, 22, 12, -0.6, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.85)';
  g.lineWidth = 10;
  g.beginPath();
  g.arc(cx, cy, 122, 0, Math.PI * 2);
  g.stroke();
  return c;
}

/* ------------------------------------------------- films, canisters, pencil */

// Film canister wrap (640 × 300). Cylinder u runs around the circumference, so the
// visible top of a canister lying along z shows canvas x 160–480: the brand block lives
// there, centred, with the band continuing seamlessly around both sides.
export function texCanister(kind) {
  const W = 640;
  const H = 300;
  const { c, g } = cv(W, H);
  const rnd = rng(1670 + kind.length * 13);
  const spec = {
    ambre: { bg: '#1B1C20', band: '#F29F05', ink: '#1A1305', name: 'AMBRE', speed: '400', sub: '120 · 135 · C-41' },
    onyx: { bg: '#20242A', band: '#BCC2C9', ink: '#16181C', name: 'ONYX', speed: '800', sub: '135 · C-41 · PUSH +1' },
    halide: { bg: '#E9EDF1', band: '#181A1E', ink: '#E9EDF1', name: 'HALIDE', speed: '125', sub: '135 · C-41 · PULL 80' },
  }[kind];
  g.fillStyle = spec.bg;
  g.fillRect(0, 0, W, H);
  // metal rims at both ends
  const rim = (y) => {
    const lg = g.createLinearGradient(0, y, 0, y + 26);
    lg.addColorStop(0, '#8F96A0');
    lg.addColorStop(0.45, '#D9DEE4');
    lg.addColorStop(1, '#6E757E');
    g.fillStyle = lg;
    g.fillRect(0, y, W, 26);
  };
  rim(0);
  rim(H - 26);
  // main band all the way around
  g.fillStyle = spec.band;
  g.fillRect(0, 74, W, 152);
  // subtle hatch + grain
  for (let x = 0; x < W; x += 26) {
    g.fillStyle = 'rgba(0,0,0,0.05)';
    g.fillRect(x, 74, 13, 152);
  }
  // crimson hairline along the top of the band
  g.fillStyle = 'rgba(217,56,58,0.92)';
  g.fillRect(0, 74, W, 9);
  speckle(g, 0, 0, W, H, 800, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(0,0,0,', aMin: 0.02, aMax: 0.06, size: 1.4 });
  // centred brand block (visible from above)
  g.fillStyle = spec.ink;
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  g.font = `400 82px ${SERIF}`;
  spaced(g, 1);
  g.fillText(spec.name, 320, 154);
  g.font = `500 40px ${MONO}`;
  g.fillText(spec.speed, 320, 200);
  g.font = `400 19px ${MONO}`;
  spaced(g, 1.5);
  g.fillText(spec.sub, 320, 222);
  spaced(g, 0);
  // side regions (seen when the canister is turned): barcode + editorial line
  g.fillStyle = spec.ink;
  for (let i = 0; i < 14; i += 1) {
    const bw = 3 + ((i * 7) % 5) * 2;
    g.fillRect(28 + i * 10, 112, bw, 76);
    g.fillRect(502 + i * 8, 112, bw, 76);
  }
  g.font = `400 17px ${MONO}`;
  g.textAlign = 'left';
  g.fillText('36 EXP', 30, 210);
  g.textAlign = 'right';
  g.fillText('DX', 612, 210);
  return c;
}

export function texCanisterLid() {
  const S = 256;
  const { c, g } = cv(S, S);
  const cx = S / 2;
  const cy = S / 2;
  let rg = g.createRadialGradient(cx - 24, cy - 24, 4, cx, cy, 128);
  rg.addColorStop(0, '#F0F3F6');
  rg.addColorStop(0.35, '#B7BEC6');
  rg.addColorStop(0.8, '#7B838D');
  rg.addColorStop(1, '#4E545C');
  g.fillStyle = rg;
  g.fillRect(0, 0, S, S);
  for (const r of [112, 92, 66]) {
    g.strokeStyle = 'rgba(30,34,40,0.42)';
    g.lineWidth = 4;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.35)';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(cx, cy, r - 4, Math.PI * 0.9, Math.PI * 1.4);
    g.stroke();
  }
  // spool hub
  g.fillStyle = '#262A30';
  g.beginPath();
  g.arc(cx, cy, 34, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#C9CED4';
  g.beginPath();
  g.arc(cx, cy, 15, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#262A30';
  g.fillRect(cx - 5, cy - 34, 10, 68);
  return c;
}

// Tray for the three film canisters: 3.9 × 2.0 world units (texture 1000 × 512).
// Canisters lie in the upper two-thirds (local z = 0 → canvas y = 256); the printed
// band across the bottom third stays readable in front of them.
export function texTray() {
  const W = 1000;
  const H = 512;
  const { c, g } = cv(W, H);
  const rnd = rng(1671);
  g.fillStyle = '#1E2127';
  g.fillRect(0, 0, W, H);
  speckle(g, 0, 0, W, H, 2200, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(0,0,0,', aMin: 0.02, aMax: 0.07, size: 1.5 });
  brushed(g, 0, 0, W, H, 700, rnd, { aMin: 0.015, aMax: 0.05 });
  // amber stripes
  g.fillStyle = 'rgba(242,159,5,0.92)';
  g.fillRect(0, 0, W, 14);
  g.fillRect(0, H - 14, W, 14);
  // canister beds
  [279, 500, 721].forEach((cx) => {
    g.fillStyle = 'rgba(0,0,0,0.34)';
    rrect(g, cx - 62, 110, 124, 292, 26);
    g.fill();
    g.strokeStyle = 'rgba(210,218,226,0.10)';
    g.lineWidth = 2;
    rrect(g, cx - 62, 110, 124, 292, 26);
    g.stroke();
  });
  // dashed cut line + small print
  g.strokeStyle = 'rgba(190,198,208,0.34)';
  g.lineWidth = 2.5;
  g.setLineDash([14, 11]);
  g.beginPath();
  g.moveTo(28, 444);
  g.lineTo(330, 444);
  g.stroke();
  g.setLineDash([]);
  g.fillStyle = 'rgba(240,244,248,0.92)';
  g.font = `400 74px ${SERIF}`;
  g.textBaseline = 'alphabetic';
  g.textAlign = 'left';
  g.fillText('Archive strip', 34, 432);
  g.fillStyle = 'rgba(188,194,201,0.78)';
  g.font = `400 21px ${MONO}`;
  spaced(g, 2.2);
  g.fillText('FILM ARCHIVE · 3 × 36 EXP · 35 mm · C-41', 38, 472);
  spaced(g, 0);
  // booking note, hand-printed
  g.save();
  g.translate(636, 428);
  g.rotate(-0.03);
  g.fillStyle = 'rgba(217,56,58,0.95)';
  g.font = `500 33px ${MONO}`;
  spaced(g, 1.5);
  g.fillText('RESERVE → BOOK', 0, 0);
  spaced(g, 0);
  g.restore();
  return c;
}

export function texPrint(caption, variant = 0) {
  const W = 900;
  const H = 720;
  const { c, g } = cv(W, H);
  const rnd = rng(1672 + variant);
  g.fillStyle = '#F0F3F6';
  g.fillRect(0, 0, W, H);
  speckle(g, 0, 0, W, H, 1600, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(90,100,112,', aMin: 0.02, aMax: 0.05 });
  return { c, g, W, H };
}

export function texPrintFull(img, caption, variant = 0) {
  const { c, g, W, H } = texPrint(caption, variant);
  const rnd = rng(1673 + variant);
  // image window with generous white border
  const bx = 46;
  const by = 46;
  const bw = W - bx * 2;
  const bh = 540;
  g.save();
  g.beginPath();
  g.rect(bx, by, bw, bh);
  g.clip();
  try { g.filter = variant === 1 ? 'grayscale(1) contrast(1.12) brightness(0.9)' : 'grayscale(1) contrast(1.15)'; } catch (e) { /* noop */ }
  coverDraw(g, img, bx, by, bw, bh);
  g.restore();
  g.fillStyle = 'rgba(20,22,26,0.08)';
  g.fillRect(bx, by, bw, bh);
  g.strokeStyle = 'rgba(24,26,30,0.35)';
  g.lineWidth = 2;
  g.strokeRect(bx, by, bw, bh);
  // caption in pencil-grey mono
  g.fillStyle = 'rgba(30,34,40,0.82)';
  g.font = `400 25px ${MONO}`;
  g.textBaseline = 'alphabetic';
  g.textAlign = 'left';
  g.fillText(caption, bx + 4, H - 62);
  g.textAlign = 'right';
  g.fillStyle = 'rgba(30,34,40,0.55)';
  g.fillText(variant === 1 ? '2 / 12' : '1 / 12', W - bx - 4, H - 62);
  // red grease-pencil ring
  g.strokeStyle = 'rgba(217,56,58,0.88)';
  g.lineWidth = 6;
  g.lineCap = 'round';
  g.beginPath();
  g.ellipse(W - 140, H - 130, 46, 34, 0.2, 0.2, Math.PI * 2 + 0.1);
  g.stroke();
  g.beginPath();
  g.moveTo(W - 176, H - 122);
  g.lineTo(W - 110, H - 142);
  g.stroke();
  // paper edge shading
  const lg = g.createLinearGradient(0, 0, 0, H);
  lg.addColorStop(0, 'rgba(255,255,255,0.25)');
  lg.addColorStop(0.1, 'rgba(255,255,255,0)');
  lg.addColorStop(0.92, 'rgba(0,0,0,0)');
  lg.addColorStop(1, 'rgba(0,0,0,0.16)');
  g.fillStyle = lg;
  g.fillRect(0, 0, W, H);
  speckle(g, 0, 0, W, H, 500, rnd, { dark: 'rgba(60,70,82,', aMin: 0.03, aMax: 0.08, size: 1.2 });
  return c;
}

export function texMountBlank() {
  const W = 512;
  const H = 368;
  const { c, g } = cv(W, H);
  const rnd = rng(1674);
  g.fillStyle = '#E3E7EA';
  g.fillRect(0, 0, W, H);
  speckle(g, 0, 0, W, H, 700, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(50,56,64,', aMin: 0.02, aMax: 0.06 });
  g.strokeStyle = 'rgba(255,255,255,0.7)';
  g.lineWidth = 3;
  rrect(g, 2.5, 2.5, W - 5, H - 5, 12);
  g.stroke();
  g.strokeStyle = 'rgba(38,44,52,0.25)';
  rrect(g, 6, 6, W - 12, H - 12, 9);
  g.stroke();
  const wx = 88;
  const wy = 74;
  const ww = W - 176;
  const wh = H - 148;
  // dark film in the window
  const gg = g.createLinearGradient(wx, wy, wx + ww, wy + wh);
  gg.addColorStop(0, '#3A2A14');
  gg.addColorStop(0.5, '#191512');
  gg.addColorStop(1, '#2E2210');
  g.fillStyle = gg;
  rrect(g, wx, wy, ww, wh, 8);
  g.fill();
  g.fillStyle = 'rgba(242,159,5,0.22)';
  g.fillRect(wx + ww * 0.12, wy + wh * 0.3, ww * 0.5, wh * 0.34);
  g.strokeStyle = 'rgba(0,0,0,0.5)';
  g.lineWidth = 3;
  rrect(g, wx, wy, ww, wh, 8);
  g.stroke();
  g.fillStyle = 'rgba(43,48,55,0.8)';
  g.font = `500 20px ${MONO}`;
  g.textBaseline = 'middle';
  g.fillText('CB-26 · 09', 18, H - 24);
  g.textAlign = 'right';
  g.fillText('UNMOUNTED', W - 18, H - 24);
  return c;
}

// 35mm negative strip: amber base, sprocket holes punched transparent, frames drawn inverted.
export function texNegStrip(slideImgs) {
  const W = 2048;
  const H = 184;
  const { c, g } = cv(W, H);
  g.clearRect(0, 0, W, H);
  // amber film base
  g.fillStyle = 'rgba(186,104,28,0.96)';
  rrect(g, 0, 4, W, H - 8, 10);
  g.fill();
  const n = 5;
  const fw = 372;
  const gap = 24;
  const startX = 56;
  const fy = 42;
  const fh = 100;
  for (let i = 0; i < n; i += 1) {
    const x = startX + i * (fw + gap);
    const img = slideImgs[i % slideImgs.length];
    g.save();
    g.beginPath();
    g.rect(x, fy, fw, fh);
    g.clip();
    try { g.filter = 'invert(1) sepia(0.85) saturate(1.55) hue-rotate(-12deg) brightness(1.16) contrast(1.04)'; } catch (e) { /* noop */ }
    coverDraw(g, img, x, fy, fw, fh);
    g.restore();
    g.fillStyle = 'rgba(196,112,26,0.34)';
    g.fillRect(x, fy, fw, fh);
    g.strokeStyle = 'rgba(30,16,4,0.55)';
    g.lineWidth = 2;
    g.strokeRect(x + 1, fy + 1, fw - 2, fh - 2);
  }
  // sprocket holes punched out
  g.globalCompositeOperation = 'destination-out';
  for (let s = 0; s < 42; s += 1) {
    const x = 20 + s * 48.4;
    rrect(g, x, 10, 24, 20, 5);
    g.fill();
    rrect(g, x, H - 30, 24, 20, 5);
    g.fill();
  }
  g.globalCompositeOperation = 'source-over';
  // edge codes
  g.fillStyle = 'rgba(255,210,120,0.7)';
  g.font = `500 15px ${MONO}`;
  g.fillText('AMBRE 400  ▸  14A', 60, 36);
  g.fillText('AMBRE 400  ▸  15', 60 + 4 * (fw + gap) - 200, H - 6);
  return c;
}

export function texLoupeSheen() {
  const S = 256;
  const { c, g } = cv(S, S);
  const cx = S / 2;
  const cy = S / 2;
  // rim shadow
  let rg = g.createRadialGradient(cx, cy, S * 0.3, cx, cy, S * 0.5);
  rg.addColorStop(0, 'rgba(0,0,0,0)');
  rg.addColorStop(0.82, 'rgba(0,0,0,0)');
  rg.addColorStop(0.96, 'rgba(0,0,0,0.42)');
  rg.addColorStop(1, 'rgba(0,0,0,0.75)');
  g.fillStyle = rg;
  g.beginPath();
  g.arc(cx, cy, S * 0.5, 0, Math.PI * 2);
  g.fill();
  // glass glint arc, top-left
  g.save();
  g.beginPath();
  g.arc(cx, cy, S * 0.5, 0, Math.PI * 2);
  g.clip();
  const lg = g.createLinearGradient(0, 0, S, S);
  lg.addColorStop(0, 'rgba(255,255,255,0.34)');
  lg.addColorStop(0.35, 'rgba(255,255,255,0.06)');
  lg.addColorStop(0.63, 'rgba(255,255,255,0)');
  g.fillStyle = lg;
  g.beginPath();
  g.ellipse(cx * 0.72, cy * 0.62, S * 0.42, S * 0.26, -0.7, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.55)';
  g.lineWidth = 5;
  g.beginPath();
  g.arc(cx, cy, S * 0.43, Math.PI * 1.08, Math.PI * 1.42);
  g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.22)';
  g.lineWidth = 3;
  g.beginPath();
  g.arc(cx, cy, S * 0.38, Math.PI * 1.12, Math.PI * 1.3);
  g.stroke();
  g.restore();
  return c;
}

export function texGlowSpill(W, D) {
  const cw = 512;
  const ch = Math.round((cw * D) / W);
  const { c, g } = cv(cw, ch);
  g.clearRect(0, 0, cw, ch);
  g.filter = 'blur(26px)';
  g.fillStyle = 'rgba(255,255,255,0.95)';
  rrect(g, 60, 58, cw - 120, ch - 116, 26);
  g.fill();
  g.filter = 'blur(12px)';
  g.fillStyle = 'rgba(255,255,255,0.8)';
  rrect(g, 52, 50, cw - 104, ch - 100, 26);
  g.fill();
  g.filter = 'none';
  return c;
}

export function texPowerPlate() {
  const W = 384;
  const H = 200;
  const { c, g } = cv(W, H);
  const rnd = rng(1675);
  g.fillStyle = '#1A1D21';
  rrect(g, 0, 0, W, H, 18);
  g.fill();
  speckle(g, 0, 0, W, H, 500, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(0,0,0,', aMin: 0.02, aMax: 0.06 });
  g.strokeStyle = 'rgba(255,255,255,0.14)';
  g.lineWidth = 2;
  rrect(g, 3, 3, W - 6, H - 6, 16);
  g.stroke();
  g.fillStyle = 'rgba(220,227,235,0.85)';
  g.font = `500 25px ${MONO}`;
  spaced(g, 4);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('POWER', W / 2, 32);
  g.font = `400 20px ${MONO}`;
  spaced(g, 1.5);
  g.fillStyle = 'rgba(240,244,248,0.82)';
  g.fillText('5500 K', 78, 172);
  g.fillStyle = 'rgba(217,56,58,0.92)';
  g.fillText('SAFE', W - 70, 172);
  spaced(g, 0);
  return c;
}

/* ------------------------------------------------------------------ bundle */

export function buildTextures(imgs, tableDims, tableSize) {
  const t0 = performance.now();
  const T = {};
  T.desk = tex(texDesk());
  const tt = texTableTop(tableSize.w, tableSize.d, tableDims.glassW, tableDims.glassD);
  T.tableTop = tex(tt.c);
  T.glass = tex(texGlass());
  T.slides = imgs.slides.map((img, i) => texSlide(imgs.byKey[i], i, img, tableDims));
  T.cover = tex(texLeatherBook());
  T.coverInside = tex(texCoverInside(imgs.slides));
  T.pages = tex(texBookPages());
  T.pageEdge = tex(texPageEdge());
  T.pebble = tex(texPebble(), { repeat: [5, 3] });
  T.knurlBand = tex(texKnurl(), { repeat: [18, 1] });
  T.knurlFocus = tex(texKnurl(), { repeat: [10, 1] });
  T.camTop = tex(texCameraTop());
  T.lensText = tex(texLensText());
  T.aperture = tex(texApertureRing());
  T.dialTop = tex(texDialTop());
  T.lensGlass = tex(texLensGlass());
  T.canAmbre = tex(texCanister('ambre'));
  T.canOnyx = tex(texCanister('onyx'));
  T.canHalide = tex(texCanister('halide'));
  T.lid = tex(texCanisterLid());
  T.tray = tex(texTray());
  T.print0 = tex(texPrintFull(imgs.print, 'Dijon, rue Berbisey · 2024 · 1/250 · f/8', 0));
  T.print1 = tex(texPrintFull(imgs.print, 'After the market · 2023 · 1/125 · f/5.6', 1));
  T.mountBlank = tex(texMountBlank());
  T.negStrip = tex(texNegStrip(imgs.slides));
  T.loupeSheen = tex(texLoupeSheen());
  T.glowSpill = tex(texGlowSpill(tableSize.w, tableSize.d));
  T.powerPlate = tex(texPowerPlate());
  T.buildMs = Math.round(performance.now() - t0);
  return T;
}
