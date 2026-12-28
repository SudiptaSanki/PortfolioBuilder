// Procedural textures for the linen-bound swatch book: slate-cloth cover with gold foil,
// the charcoal inner page, the marbled burgundy endpaper, and six woven cloth swatches
// (houndstooth, herringbone, flannel, pinstripe, mohair, velvet) with printed labels.
import { makeCanvas, addGrain, addFibres, edgeShade, roundRect, spacedText, hexA, rng } from './canvas.js';
import { F_SERIF, F_UI, F_MONO, F_HAND, hexToRgb, weaveCanvas, tn, buildHerringboneCloth } from './texTable.js';
import { SWATCHES } from '../data/content.js';

const mix = (a, b, t) => a + (b - a) * t;
const clamp255 = (v) => Math.max(0, Math.min(255, v));

function shade(rgb, f) {
  return `${clamp255(rgb[0] * f)},${clamp255(rgb[1] * f)},${clamp255(rgb[2] * f)}`;
}

/* ------------------------------------------------------------- woven cloth patterns */

const HOUND_UNIT = [
  [1, 1, 0, 0],
  [1, 1, 1, 0],
  [0, 1, 1, 1],
  [0, 0, 1, 1],
];

function clothHoundstooth(W, H, colA, colB) {
  const a = hexToRgb(colA);
  const b = hexToRgb(colB);
  const s = 20;
  return weaveCanvas(W, H, (x, y) => {
    const cx = Math.floor(x / s) & 3;
    const cy = Math.floor(y / s) & 3;
    const on = HOUND_UNIT[cy][cx] === 1;
    const c = on ? b : a;
    const fx = (x % s) / s;
    const fy = (y % s) / s;
    const edge = fx < 0.085 || fx > 0.915 || fy < 0.085 || fy > 0.915 ? 0.87 : 1;
    const thread = ((x + y * 2) & 3) < 2 ? 1.06 : 0.94;
    const n = (tn(x, y) - 0.5) * 7;
    const k = edge * thread;
    return [clamp255(c[0] * k + n), clamp255(c[1] * k + n), clamp255(c[2] * k + n)];
  });
}

function clothHerringbone(W, H, colA, colB) {
  const a = hexToRgb(colA);
  const b = hexToRgb(colB);
  const period = 76;
  const amp = 30;
  const tstep = 6.4;
  return weaveCanvas(W, H, (x, y) => {
    const zig = amp * (1 - Math.abs(((x / period) % 2) - 1));
    const t = (y + zig) / tstep;
    const band = Math.floor(t);
    const frac = t - band;
    const on = (band & 1) === 0;
    const c = on ? b : a;
    const ridge = 0.93 + 0.15 * frac;
    const thread = ((x + y) & 1) ? 1.025 : 0.975;
    const n = (tn(x, y) - 0.5) * 6;
    const k = ridge * thread;
    return [clamp255(c[0] * k + n), clamp255(c[1] * k + n), clamp255(c[2] * k + n)];
  });
}

function clothFlannel(W, H, colA, colB) {
  const a = hexToRgb(colA);
  const b = hexToRgb(colB);
  const mid = [mix(a[0], b[0], 0.55), mix(a[1], b[1], 0.55), mix(a[2], b[2], 0.55)];
  return weaveCanvas(W, H, (x, y) => {
    const band = Math.floor(((x + 2 * y) / 4.6) % 3);
    const c = band === 0 ? b : band === 1 ? a : mid;
    const mottle = Math.sin(x * 0.021 + 1.3) * 0.028 + Math.sin(y * 0.017) * 0.028 + Math.sin((x + y) * 0.0071) * 0.02;
    const fuzz = (tn(x, y) - 0.5) * 14 + (tn(x >> 1, y >> 1) - 0.5) * 8;
    const k = 1 + mottle;
    return [clamp255(c[0] * k + fuzz), clamp255(c[1] * k + fuzz), clamp255(c[2] * k + fuzz)];
  });
}

function clothPinstripe(W, H, colA, colB) {
  const a = hexToRgb(colA);
  const b = hexToRgb(colB);
  const spacing = 46;
  return weaveCanvas(W, H, (x, y) => {
    const tw = Math.floor(((x + 2 * y) / 3.2) % 2);
    const k = tw === 0 ? 1.045 : 0.955;
    let c = [a[0] * k, a[1] * k, a[2] * k];
    const m = x % spacing;
    let s = 0;
    if (m < 3) s = 0.84;
    else if (m === 22 || m === 23) s = 0.4;
    if (s > 0) {
      const weaveMod = 0.92 + 0.16 * tn(x >> 1, y >> 2);
      c = [mix(c[0], b[0] * weaveMod, s), mix(c[1], b[1] * weaveMod, s), mix(c[2], b[2] * weaveMod, s)];
    }
    const n = (tn(x, y) - 0.5) * 6;
    return [clamp255(c[0] + n), clamp255(c[1] + n), clamp255(c[2] + n)];
  });
}

function clothMohair(W, H, colA, colB) {
  const a = hexToRgb(colA);
  const b = hexToRgb(colB);
  return weaveCanvas(W, H, (x, y) => {
    const chk = (x + y) & 1;
    const t = 0.3 + 0.42 * chk;
    const sheen = (Math.sin((x - y) * 0.0052 + 0.5) * 0.5 + 0.5) * 26 - 8;
    const n = (tn(x, y) - 0.5) * 9 + (tn(x >> 1, y >> 1) - 0.5) * 6;
    return [
      clamp255(mix(a[0], b[0], t) + sheen + n),
      clamp255(mix(a[1], b[1], t) + sheen + n),
      clamp255(mix(a[2], b[2], t) + sheen + n + 3),
    ];
  });
}

function clothVelvet(W, H, colA, colB) {
  const a = hexToRgb(colA);
  const b = hexToRgb(colB);
  return weaveCanvas(W, H, (x, y) => {
    const v = (Math.sin(x * 0.0052 + 0.6) * 0.5 + Math.sin(y * 0.0041 + x * 0.0012) * 0.5 + 1) / 2;
    const fold = 0.5 + 0.5 * Math.sin((x * 0.9 + y * 0.35) * 0.02 + Math.sin(y * 0.006) * 1.2);
    const t = 0.18 + 0.42 * v + 0.26 * fold;
    const pile = (tn(x, y) - 0.5) * 20 + Math.sin(x * 1.45) * 3.5 + (tn(x >> 2, y >> 1) - 0.5) * 10;
    return [clamp255(mix(a[0], b[0], t) + pile), clamp255(mix(a[1], b[1], t) + pile), clamp255(mix(a[2], b[2], t) + pile)];
  });
}

function clothFor(pattern) {
  switch (pattern) {
    case 'houndstooth': return clothHoundstooth;
    case 'herringbone': return clothHerringbone;
    case 'flannel': return clothFlannel;
    case 'pinstripe': return clothPinstripe;
    case 'mohair': return clothMohair;
    case 'velvet': return clothVelvet;
    default: return clothHerringbone;
  }
}

function goldGrad(g, y0, y1) {
  const gr = g.createLinearGradient(0, y0, 0, y1);
  gr.addColorStop(0, '#F6E7AE');
  gr.addColorStop(0.42, '#D4AF37');
  gr.addColorStop(0.7, '#9C7B1E');
  gr.addColorStop(1, '#E7CF7E');
  return gr;
}

function goldRule(g, x, y, w, h, alpha = 1) {
  g.save();
  g.globalAlpha = alpha;
  g.fillStyle = goldGrad(g, y, y + h);
  g.fillRect(x, y, w, h);
  g.restore();
}

/* ---------------------------------------------------------- swatch front (768×1060) */

export function buildSwatchFront(i) {
  const sw = SWATCHES[i];
  const W = 768;
  const H = 1060;
  const cv = clothFor(sw.pattern)(W, H, sw.colA, sw.colB);
  const g = cv.getContext('2d');

  // velvet gets a faint tone-on-tone damask lattice
  if (sw.pattern === 'velvet') {
    g.save();
    g.strokeStyle = 'rgba(235, 190, 205, 0.07)';
    g.lineWidth = 3;
    for (let k = -H; k < W + H; k += 74) {
      g.beginPath(); g.moveTo(k, 0); g.lineTo(k + H, H); g.stroke();
      g.beginPath(); g.moveTo(k, 0); g.lineTo(k - H, H); g.stroke();
    }
    g.fillStyle = 'rgba(240, 200, 214, 0.08)';
    for (let yy = 30; yy < H; yy += 74) {
      for (let xx = ((yy / 74) % 2 ? 37 : 0); xx < W; xx += 74) {
        g.beginPath();
        g.arc(xx, yy, 6, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.restore();
  }

  // a soft sheen across the top-left (light falls from the showroom window)
  const sheen = g.createLinearGradient(0, 0, W * 0.9, H * 0.8);
  sheen.addColorStop(0, 'rgba(255,255,255,0.085)');
  sheen.addColorStop(0.45, 'rgba(255,255,255,0.015)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.12)');
  g.fillStyle = sheen;
  g.fillRect(0, 0, W, H);

  // woven selvedge down the right edge
  g.save();
  g.fillStyle = hexA('#EEF0F3', 0.09);
  g.fillRect(W - 46, 0, 46, H);
  g.fillStyle = hexA('#EEF0F3', 0.24);
  g.fillRect(W - 46, 0, 3, H);
  g.fillRect(W - 8, 0, 3, H);
  g.translate(W - 17, H - 30);
  g.rotate(-Math.PI / 2);
  g.font = `600 15px ${F_MONO}`;
  g.fillStyle = hexA('#EEF0F3', 0.5);
  spacedText(g, `HENRI DELACROIX · LYON · ${sw.cloth.toUpperCase()}`, 0, 0, 2.2, 'left');
  g.restore();

  // fine thread speckle so the cloth reads as woven, not printed
  addFibres(g, W, H - 214, { count: 260, seed: 100 + i, light: '#ffffff', dark: '#000000', alpha: 0.045, len: 22 });

  // brass eyelet on the hinge edge
  const ex = 30;
  const ey = 528;
  const eg = g.createRadialGradient(ex - 6, ey - 7, 2, ex, ey, 26);
  eg.addColorStop(0, '#F2E4B0');
  eg.addColorStop(0.5, '#C9A64B');
  eg.addColorStop(1, '#7C611F');
  g.fillStyle = eg;
  g.beginPath(); g.arc(ex, ey, 25, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#15171B';
  g.beginPath(); g.arc(ex, ey, 9, 0, Math.PI * 2); g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.35)';
  g.lineWidth = 2;
  g.beginPath(); g.arc(ex, ey, 25, 0, Math.PI * 2); g.stroke();

  // ------------------------------------------------ printed label band (bottom 214px)
  const y0 = H - 214;
  const pg = g.createLinearGradient(0, y0, 0, H);
  pg.addColorStop(0, '#F1F3F6');
  pg.addColorStop(1, '#E2E7ED');
  g.fillStyle = pg;
  g.fillRect(0, y0, W, 214);
  // deckle edge + gold rule + stitch line
  g.fillStyle = 'rgba(0,0,0,0.28)';
  g.fillRect(0, y0, W, 5);
  g.fillStyle = sw.accent;
  g.fillRect(0, y0 + 5, W, 4);
  g.save();
  g.strokeStyle = hexA(sw.accentDeep, 0.6);
  g.lineWidth = 2.5;
  g.setLineDash([9, 7]);
  g.beginPath(); g.moveTo(0, y0 + 22); g.lineTo(W, y0 + 22); g.stroke();
  g.restore();

  const ink = '#191B20';
  const muted = '#5B6270';
  g.textBaseline = 'alphabetic';
  g.textAlign = 'left';
  g.fillStyle = sw.accentDeep;
  g.font = `600 21px ${F_MONO}`;
  spacedText(g, `N° ${sw.no} — ${sw.kind.toUpperCase()}`, 44, y0 + 66, 2.2, 'left');
  g.fillStyle = ink;
  g.font = `600 45px ${F_SERIF}`;
  g.fillText(sw.cloth, 42, y0 + 122);
  g.fillStyle = muted;
  g.font = `500 21px ${F_UI}`;
  g.fillText(`${sw.title} · ${sw.weight} g/m²`, 44, y0 + 156);
  g.font = `500 19px ${F_MONO}`;
  g.fillText(`${sw.mill} · ${sw.millPlace}`, 44, y0 + 188);

  // oval burgundy house stamp, right of the label
  g.save();
  g.translate(672, y0 + 108);
  g.rotate(-0.1);
  g.strokeStyle = hexA('#7A283B', 0.85);
  g.lineWidth = 5;
  g.beginPath(); g.ellipse(0, 0, 52, 66, 0, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 2;
  g.beginPath(); g.ellipse(0, 0, 42, 56, 0, 0, Math.PI * 2); g.stroke();
  g.fillStyle = hexA('#7A283B', 0.9);
  g.textAlign = 'center';
  g.font = `600 44px ${F_SERIF}`;
  g.fillText('HD', 0, 8);
  g.font = `600 13px ${F_MONO}`;
  spacedText(g, 'LYON', 0, 32, 3, 'center');
  g.restore();

  addGrain(g, W, H, 4, 300 + i);
  edgeShade(g, W, y0, 0.12, 0.05);
  return cv;
}

/* ----------------------------------------------------------- swatch back (512×704) */

export function buildSwatchBack(i) {
  const sw = SWATCHES[i];
  const W = 512;
  const H = 704;
  const a = hexToRgb(sw.colA).map((v) => v * 0.62);
  const b = hexToRgb(sw.colB).map((v) => v * 0.6);
  const cv = clothFor(sw.pattern)(W, H, `rgb(${a.map(Math.round).join(',')})`, `rgb(${b.map(Math.round).join(',')})`);
  const g = cv.getContext('2d');
  g.fillStyle = 'rgba(14,15,18,0.34)';
  g.fillRect(0, 0, W, H);

  // paper card glued to the reverse
  const x = 62;
  const y = 118;
  const w = 388;
  const h = 452;
  g.save();
  g.shadowColor = 'rgba(0,0,0,0.45)';
  g.shadowBlur = 18;
  g.shadowOffsetY = 6;
  g.fillStyle = '#ECEEF2';
  roundRect(g, x, y, w, h, 14);
  g.fill();
  g.restore();
  g.strokeStyle = hexA(sw.accentDeep, 0.75);
  g.lineWidth = 3;
  roundRect(g, x + 12, y + 12, w - 24, h - 24, 8);
  g.stroke();

  g.textAlign = 'center';
  g.fillStyle = sw.accentDeep;
  g.font = `600 17px ${F_MONO}`;
  spacedText(g, 'ATELIER HENRI DELACROIX', 256, y + 62, 2.6, 'center');
  g.fillStyle = '#1A1C21';
  g.font = `italic 500 32px ${F_SERIF}`;
  g.fillText('Retour de tissu', 256, y + 118);
  g.font = `600 29px ${F_SERIF}`;
  g.fillText(sw.cloth, 256, y + 174);
  g.fillStyle = '#565D6A';
  g.font = `500 19px ${F_UI}`;
  g.fillText(sw.title, 256, y + 212);
  g.font = `500 18px ${F_MONO}`;
  g.fillText(`${sw.mill} · ${sw.millPlace}`, 256, y + 246);
  g.fillText(`${sw.weight} g/m² · N° ${sw.no}`, 256, y + 276);

  // burgundy oval stamp, slightly off-square
  g.save();
  g.translate(256, y + 356);
  g.rotate(-0.09);
  g.strokeStyle = hexA('#7A283B', 0.82);
  g.lineWidth = 5;
  g.beginPath(); g.ellipse(0, 0, 92, 44, 0, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 2;
  g.beginPath(); g.ellipse(0, 0, 82, 35, 0, 0, Math.PI * 2); g.stroke();
  g.fillStyle = hexA('#7A283B', 0.9);
  g.font = `600 14px ${F_MONO}`;
  spacedText(g, 'ÉCHANTILLON · HD', 0, 5, 2.6, 'center');
  g.restore();

  addGrain(g, W, H, 5, 500 + i);
  edgeShade(g, W, H, 0.16, 0.05);
  return cv;
}

/* --------------------------------------------------------------- book cover (1024×1360) */

export function buildCover() {
  const W = 1024;
  const H = 1360;
  const cv = buildHerringboneCloth('#3A3F47', '#2F333A', 1024);
  const g = cv.getContext('2d');
  // stretch the 1024 square tile a little to cover 1360 height
  const tile = makeCanvas(W, H);
  const tg = tile.getContext('2d');
  tg.drawImage(cv, 0, 0, 1024, 1024, 0, 0, W, H);
  // cloth folds from the hinge
  const sh = tg.createLinearGradient(0, 0, 150, 0);
  sh.addColorStop(0, 'rgba(0,0,0,0.42)');
  sh.addColorStop(0.5, 'rgba(0,0,0,0.12)');
  sh.addColorStop(1, 'rgba(0,0,0,0)');
  tg.fillStyle = sh;
  tg.fillRect(0, 0, 150, H);
  const hi = tg.createLinearGradient(150, 0, 260, 0);
  hi.addColorStop(0, 'rgba(255,255,255,0)');
  hi.addColorStop(0.45, 'rgba(255,255,255,0.07)');
  hi.addColorStop(1, 'rgba(255,255,255,0)');
  tg.fillStyle = hi;
  tg.fillRect(150, 0, 110, H);

  // gold foil double rule
  tg.strokeStyle = goldGrad(tg, 0, 120);
  tg.lineWidth = 5;
  tg.strokeRect(46, 46, W - 92, H - 92);
  tg.lineWidth = 2;
  tg.strokeRect(62, 62, W - 124, H - 124);
  // corner diamonds
  [[62, 62], [W - 62, 62], [62, H - 62], [W - 62, H - 62]].forEach(([cx, cy]) => {
    tg.save();
    tg.translate(cx, cy);
    tg.rotate(Math.PI / 4);
    tg.fillStyle = goldGrad(tg, -14, 14);
    tg.fillRect(-11, -11, 22, 22);
    tg.restore();
  });

  tg.textAlign = 'center';
  tg.textBaseline = 'alphabetic';
  tg.fillStyle = hexA('#EEF0F3', 0.72);
  tg.font = `600 24px ${F_MONO}`;
  spacedText(tg, 'ATELIER DE TAILLEUR · LYON', W / 2, 166, 5, 'center');

  // title in gold foil
  tg.fillStyle = goldGrad(tg, 214, 300);
  tg.font = `600 102px ${F_SERIF}`;
  tg.fillText('Henri Delacroix', W / 2, 294);
  // rule + diamond
  goldRule(tg, 250, 336, 480, 3, 0.9);
  goldRule(tg, 524 - 3, 330, 6, 0.01);
  tg.save();
  tg.translate(W / 2, 337);
  tg.rotate(Math.PI / 4);
  tg.fillStyle = goldGrad(tg, -12, 12);
  tg.fillRect(-12, -12, 24, 24);
  tg.restore();
  tg.fillStyle = '#EEF0F3';
  tg.font = `italic 500 46px ${F_SERIF}`;
  tg.fillText('Échantillons de tissus', W / 2, 414);
  tg.fillStyle = hexA('#EEF0F3', 0.6);
  tg.font = `500 24px ${F_UI}`;
  tg.fillText('Cloths & commissions · Autumn–Winter 2026', W / 2, 460);

  // monogram cartouche
  tg.save();
  tg.translate(W / 2, 714);
  tg.strokeStyle = goldGrad(tg, -150, 150);
  tg.lineWidth = 4;
  tg.beginPath(); tg.ellipse(0, 0, 170, 196, 0, 0, Math.PI * 2); tg.stroke();
  tg.lineWidth = 1.6;
  tg.beginPath(); tg.ellipse(0, 0, 154, 180, 0, 0, Math.PI * 2); tg.stroke();
  tg.fillStyle = goldGrad(tg, -80, 70);
  tg.font = `600 186px ${F_SERIF}`;
  tg.textAlign = 'center';
  tg.fillText('HD', 0, 62);
  tg.fillStyle = hexA('#EEF0F3', 0.72);
  tg.font = `600 21px ${F_MONO}`;
  spacedText(tg, 'DEPUIS 1972', 0, 148, 5, 'center');
  tg.restore();

  // chalk-ice paper label, bottom
  tg.save();
  tg.shadowColor = 'rgba(0,0,0,0.45)';
  tg.shadowBlur = 22;
  tg.shadowOffsetY = 8;
  tg.fillStyle = '#ECEEF2';
  roundRect(tg, 168, 1010, W - 336, 196, 10);
  tg.fill();
  tg.restore();
  tg.strokeStyle = '#191B20';
  tg.lineWidth = 2.5;
  roundRect(tg, 178, 1020, W - 356, 176, 5);
  tg.stroke();
  tg.fillStyle = '#7A5D0E';
  tg.font = `600 19px ${F_MONO}`;
  spacedText(tg, 'CLOTH BOOK N° 26', W / 2, 1062, 4, 'center');
  tg.fillStyle = '#191B20';
  tg.font = `500 36px ${F_SERIF}`;
  tg.fillText('Six cloths — six commissions', W / 2, 1116);
  tg.fillStyle = '#5B6270';
  tg.font = `500 21px ${F_UI}`;
  tg.fillText('Turn the cloth to choose one. Ask for any swatch by name.', W / 2, 1158);

  // burgundy silk ribbon marker, falling out of the bottom edge
  tg.save();
  tg.translate(884, 1150);
  tg.rotate(0.16);
  const rb = tg.createLinearGradient(-30, 0, 30, 0);
  rb.addColorStop(0, '#571C2B');
  rb.addColorStop(0.45, '#96334A');
  rb.addColorStop(1, '#611F30');
  tg.fillStyle = rb;
  tg.beginPath();
  tg.moveTo(-30, -60); tg.lineTo(30, -60); tg.lineTo(30, 250); tg.lineTo(0, 218); tg.lineTo(-30, 250);
  tg.closePath();
  tg.fill();
  tg.strokeStyle = 'rgba(238,240,243,0.25)';
  tg.lineWidth = 1.5;
  tg.beginPath(); tg.moveTo(-30, -60); tg.lineTo(-30, 250); tg.moveTo(30, -60); tg.lineTo(30, 250); tg.stroke();
  tg.restore();

  addGrain(tg, W, H, 4, 71);
  edgeShade(tg, W, H, 0.2, 0.035);
  return tile;
}

/* ----------------------------------------------------------- inner page (1024×1340) */

export function buildInnerPage() {
  const W = 1024;
  const H = 1340;
  const cv = weaveCanvas(W, H, (x, y) => {
    const band = Math.floor((x + 2 * y) / 4.4) % 2;
    const base = band === 0 ? [30, 32, 38] : [24, 26, 31];
    const n = (tn(x, y) - 0.5) * 6;
    return [base[0] + n, base[1] + n, base[2] + n];
  });
  const g = cv.getContext('2d');
  // centred vignette
  const vg = g.createRadialGradient(W / 2, H / 2, 120, W / 2, H / 2, 900);
  vg.addColorStop(0, 'rgba(255,255,255,0.05)');
  vg.addColorStop(1, 'rgba(0,0,0,0.35)');
  g.fillStyle = vg;
  g.fillRect(0, 0, W, H);

  g.strokeStyle = hexA('#D4AF37', 0.75);
  g.lineWidth = 3;
  g.strokeRect(26, 26, W - 52, H - 52);
  g.lineWidth = 1.4;
  g.strokeRect(38, 38, W - 76, H - 76);

  g.textAlign = 'center';
  g.fillStyle = '#EEF0F3';
  g.font = `600 60px ${F_SERIF}`;
  g.fillText('Swatch book', W / 2, 128);
  g.fillStyle = '#D4AF37';
  g.font = `500 23px ${F_MONO}`;
  spacedText(g, 'AUTUMN–WINTER 2026 · SIX CLOTHS', W / 2, 170, 3.2, 'center');
  g.fillStyle = hexA('#EEF0F3', 0.62);
  g.font = `500 21px ${F_UI}`;
  g.fillText('Scroll or use the arrows to turn the cloth. Click the swatch for its dossier.', W / 2, 214);

  // faint dashed footprint of the swatch stack + corner ticks
  g.save();
  g.strokeStyle = hexA('#EEF0F3', 0.16);
  g.lineWidth = 2.5;
  g.setLineDash([10, 9]);
  roundRect(g, 166, 296, 680, 930, 12);
  g.stroke();
  g.restore();

  // brass rivet seat on the page (the 3D rivet sits over it)
  g.save();
  const ex = 166;
  const ey = 762;
  g.strokeStyle = hexA('#D4AF37', 0.65);
  g.lineWidth = 4;
  g.beginPath(); g.arc(ex, ey, 34, 0, Math.PI * 2); g.stroke();
  g.fillStyle = 'rgba(0,0,0,0.5)';
  g.beginPath(); g.arc(ex, ey, 13, 0, Math.PI * 2); g.fill();
  g.restore();

  // small footer colophon
  g.fillStyle = hexA('#EEF0F3', 0.5);
  g.font = `500 18px ${F_MONO}`;
  spacedText(g, 'HENRI DELACROIX · 14 RUE DU GARET · LYON', W / 2, 1300, 2.4, 'center');

  addGrain(g, W, H, 4, 101);
  edgeShade(g, W, H, 0.2, 0.03);
  return cv;
}

/* ------------------------------------------------------- endpaper (cover inner, 1024×1360) */

export function buildEndpaper() {
  const W = 1024;
  const H = 1360;
  const cv = makeCanvas(W, H);
  const g = cv.getContext('2d');
  const bg = g.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#6B2235');
  bg.addColorStop(0.5, '#7A283B');
  bg.addColorStop(1, '#4E1A27');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  // marbled swirls in gold
  const r = rng(1972);
  g.save();
  for (let i = 0; i < 46; i += 1) {
    const x = r() * W;
    const y = r() * H;
    const rad = 40 + r() * 130;
    g.strokeStyle = hexA('#D4AF37', 0.05 + r() * 0.09);
    g.lineWidth = 1 + r() * 2.4;
    g.beginPath();
    g.ellipse(x, y, rad, rad * (0.3 + r() * 0.5), r() * Math.PI, 0, Math.PI * (1.2 + r() * 0.8));
    g.stroke();
  }
  g.restore();
  addFibres(g, W, H, { count: 180, seed: 8, light: '#F3D9A0', dark: '#1c0a10', alpha: 0.06, len: 40 });

  g.strokeStyle = hexA('#D4AF37', 0.85);
  g.lineWidth = 4;
  g.strokeRect(40, 40, W - 80, H - 80);
  g.lineWidth = 1.6;
  g.strokeRect(54, 54, W - 108, H - 108);

  // ex libris cartouche
  g.save();
  g.translate(W / 2, 560);
  g.fillStyle = 'rgba(24, 8, 14, 0.28)';
  roundRect(g, -250, -190, 500, 380, 10);
  g.fill();
  g.strokeStyle = hexA('#D4AF37', 0.85);
  g.lineWidth = 3;
  roundRect(g, -250, -190, 500, 380, 10);
  g.stroke();
  g.textAlign = 'center';
  g.fillStyle = hexA('#EED9A0', 0.9);
  g.font = `600 22px ${F_MONO}`;
  spacedText(g, 'EX LIBRIS', 0, -132, 6, 'center');
  g.fillStyle = goldGrad(g, -80, 60);
  g.font = `600 150px ${F_SERIF}`;
  g.fillText('HD', 0, 44);
  g.fillStyle = hexA('#EEF0F3', 0.82);
  g.font = `italic 500 30px ${F_SERIF}`;
  g.fillText('Atelier Henri Delacroix', 0, 106);
  g.font = `500 19px ${F_MONO}`;
  spacedText(g, 'TISSUS CHOISIS UN PAR UN — DEPUIS 1972', 0, 148, 2.2, 'center');
  g.restore();

  addGrain(g, W, H, 5, 404);
  edgeShade(g, W, H, 0.22, 0.04);
  return cv;
}
