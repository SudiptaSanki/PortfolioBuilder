// The desk: Raw Clay Slate work mat on a darker walnut table, dusted with bisque clay,
// with the throwing-water rings of the banding wheel, a stamped oxblood chop seal,
// ghost glaze-brush arcs and a millimetre scale bar along the front edge. One canvas texture.
import { makeCanvas, rng, roundRect, addFibres, addGrain } from './canvas.js';
import { PALETTE, DESK_PLANE, LAYOUT } from './layout.js';

const MAT = { w: 19.4, d: 11.9, r: 0.46 };

export function makeDeskTexture() {
  const CW = 2048;
  const k = CW / DESK_PLANE.w; // px per world unit
  const CH = Math.round(DESK_PLANE.d * k);
  const c = makeCanvas(CW, CH);
  const g = c.getContext('2d');
  const r = rng(1730);

  const toX = (wx) => (wx + DESK_PLANE.w / 2) * k;
  const toY = (wz) => (wz + DESK_PLANE.d / 2) * k;

  /* ---- outer walnut table ---- */
  g.fillStyle = '#16130f';
  g.fillRect(0, 0, CW, CH);
  for (let i = 0; i < 190; i += 1) {
    const y = r() * CH;
    g.strokeStyle = r() > 0.5 ? 'rgba(128,112,94,0.04)' : 'rgba(0,0,0,0.16)';
    g.lineWidth = 1 + r() * 2.8;
    g.beginPath();
    g.moveTo(0, y);
    for (let x = 0; x <= CW; x += 140) g.lineTo(x, y + (r() - 0.5) * 6);
    g.stroke();
  }
  const lg = g.createRadialGradient(CW * 0.48, CH * 0.44, 70, CW * 0.5, CH * 0.5, CW * 0.62);
  lg.addColorStop(0, 'rgba(120,104,88,0.16)');
  lg.addColorStop(1, 'rgba(4,3,2,0.56)');
  g.fillStyle = lg;
  g.fillRect(0, 0, CW, CH);

  /* ---- the slate work mat ---- */
  const mx = toX(-MAT.w / 2);
  const my = toY(-MAT.d / 2);
  const mw = MAT.w * k;
  const mh = MAT.d * k;
  const rad = MAT.r * k;

  g.save();
  g.shadowColor = 'rgba(0,0,0,0.62)';
  g.shadowBlur = 32;
  g.shadowOffsetY = 12;
  roundRect(g, mx, my, mw, mh, rad);
  g.fillStyle = PALETTE.desk;
  g.fill();
  g.restore();

  g.save();
  roundRect(g, mx, my, mw, mh, rad);
  g.clip();

  g.fillStyle = PALETTE.desk;
  g.fillRect(mx, my, mw, mh);

  // broad ash / clay clouds
  for (let i = 0; i < 60; i += 1) {
    const x = mx + r() * mw;
    const y = my + r() * mh;
    const rr = (0.08 + r() * 0.24) * mw;
    const rg = g.createRadialGradient(x, y, 0, x, y, rr);
    const pick = r();
    rg.addColorStop(0, pick > 0.62 ? 'rgba(125,155,145,0.075)' : pick > 0.3 ? 'rgba(203,189,169,0.05)' : 'rgba(6,5,4,0.24)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg;
    g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
  }

  // slate grain
  addFibres(g, CW, CH, { count: 2100, seed: 29, light: '#b8c4be', dark: '#050404', alpha: 0.035, len: 14 });

  // clay dust & slip flecks
  for (let i = 0; i < 150; i += 1) {
    const x = mx + r() * mw;
    const y = my + r() * mh;
    const light = r() > 0.45;
    g.fillStyle = light ? `rgba(214,200,180,${0.05 + r() * 0.16})` : 'rgba(6,5,4,0.4)';
    g.beginPath();
    g.arc(x, y, 0.8 + r() * 2.2, 0, Math.PI * 2);
    g.fill();
  }

  /* ---- throwing-water rings around the banding wheel ---- */
  {
    const cx = toX(LAYOUT.wheel.x);
    const cy = toY(LAYOUT.wheel.z);
    g.save();
    for (let i = 0; i < 7; i += 1) {
      const rr = (2.05 + i * 0.42) * k * (0.96 + r() * 0.08);
      g.beginPath();
      for (let a = 0; a <= Math.PI * 2 + 0.02; a += 0.045) {
        const wob = 1 + 0.025 * Math.sin(a * 3 + i) + 0.014 * Math.sin(a * 7 + i * 2);
        const px = cx + Math.cos(a) * rr * wob;
        const py = cy + Math.sin(a) * rr * wob;
        if (a === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      }
      g.strokeStyle = i % 2 ? 'rgba(125,155,145,0.085)' : 'rgba(203,189,169,0.065)';
      g.lineWidth = i % 2 ? 3 : 5;
      g.stroke();
    }
    g.restore();
  }

  /* ---- ghost glaze-brush arcs (cobalt & celadon sweeps) ---- */
  {
    const arcs = [
      [toX(-7.8), toY(1.3), 2.4, -0.5, 0.9, 'rgba(125,155,145,0.11)'],
      [toX(7.6), toY(-0.6), 2.1, 2.2, 3.0, 'rgba(43,75,126,0.14)'],
      [toX(-2.9), toY(4.5), 2.6, -1.9, -1.0, 'rgba(203,189,169,0.09)'],
      [toX(3.1), toY(-4.5), 2.3, 0.4, 1.35, 'rgba(125,155,145,0.10)'],
    ];
    g.save();
    g.lineCap = 'round';
    for (const [x, y, len, a0, a1, col] of arcs) {
      g.strokeStyle = col;
      for (let w = 0; w < 5; w += 1) {
        g.lineWidth = 22 - w * 3.4;
        g.beginPath();
        g.ellipse(x, y, len * k, len * k * 0.72, a0, a0, a1);
        g.stroke();
      }
    }
    g.restore();
  }

  /* ---- circular studio watermark, top centre ---- */
  {
    const sx = toX(0.15);
    const sy = toY(-4.36);
    const rr = 0.72 * k;
    g.save();
    g.translate(sx, sy);
    g.globalAlpha = 0.2;
    g.strokeStyle = PALETTE.celadon;
    g.fillStyle = PALETTE.celadon;
    g.lineWidth = 3;
    g.beginPath();
    g.arc(0, 0, rr, 0, Math.PI * 2);
    g.stroke();
    g.lineWidth = 1.5;
    g.beginPath();
    g.arc(0, 0, rr - 13, 0, Math.PI * 2);
    g.stroke();
    const txt = 'CHO KILN STUDIO · JEJU · HC · CHO KILN STUDIO · JEJU · HC · ';
    const chars = txt.split('');
    g.font = '600 19px "Spline Sans Mono", monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const rad2 = rr - 32;
    chars.forEach((ch, i) => {
      const a = (i / chars.length) * Math.PI * 2 - Math.PI / 2;
      g.save();
      g.rotate(a + Math.PI / 2);
      g.fillText(ch, 0, -rad2);
      g.restore();
    });
    // small vase emblem in the middle (profile half-outline)
    g.lineWidth = 5;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(-26, -34);
    g.bezierCurveTo(-30, -12, -40, 4, -18, 26);
    g.lineTo(-18, 36);
    g.moveTo(26, -34);
    g.bezierCurveTo(30, -12, 40, 4, 18, 26);
    g.lineTo(18, 36);
    g.moveTo(-22, -36);
    g.lineTo(22, -36);
    g.moveTo(-20, 36);
    g.lineTo(20, 36);
    g.stroke();
    g.restore();
  }

  /* ---- oxblood chop seal stamp, lower left of the mat ---- */
  {
    const sx = toX(-2.45);
    const sy = toY(4.28);
    const s = 0.52 * k;
    g.save();
    g.translate(sx, sy);
    g.rotate(-0.06);
    g.globalAlpha = 0.5;
    g.strokeStyle = '#8E3B36';
    g.fillStyle = '#8E3B36';
    g.lineWidth = 9;
    roundRect(g, -s / 2, -s / 2, s, s, 12);
    g.stroke();
    // abstract seal strokes (thick carved chop marks)
    g.lineWidth = 13;
    g.lineCap = 'square';
    g.beginPath();
    g.moveTo(-s * 0.26, -s * 0.24); g.lineTo(s * 0.26, -s * 0.24);
    g.moveTo(0, -s * 0.3); g.lineTo(0, -s * 0.04);
    g.moveTo(-s * 0.28, s * 0.06); g.lineTo(-s * 0.28, s * 0.28);
    g.lineTo(s * 0.02, s * 0.28);
    g.lineTo(s * 0.02, s * 0.06);
    g.lineTo(s * 0.28, s * 0.06);
    g.lineTo(s * 0.28, s * 0.28);
    g.stroke();
    g.restore();
  }

  /* ---- small radial measuring ring marks (for photographing pots) ---- */
  {
    const cx = toX(-6.05);
    const cy = toY(1.05);
    g.save();
    g.strokeStyle = 'rgba(203,189,169,0.26)';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(cx, cy, 0.42 * k, 0, Math.PI * 2);
    g.stroke();
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * Math.PI * 2;
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * 0.42 * k, cy + Math.sin(a) * 0.42 * k);
      g.lineTo(cx + Math.cos(a) * 0.5 * k, cy + Math.sin(a) * 0.5 * k);
      g.stroke();
    }
    g.restore();
  }

  g.restore(); // clip

  /* ---- stitched border ---- */
  g.save();
  roundRect(g, mx + 22, my + 22, mw - 44, mh - 44, rad - 16);
  g.setLineDash([13, 11]);
  g.lineWidth = 2.6;
  g.strokeStyle = 'rgba(125,155,145,0.72)';
  g.stroke();
  g.setLineDash([]);
  roundRect(g, mx + 40, my + 40, mw - 80, mh - 80, rad - 28);
  g.lineWidth = 1.4;
  g.strokeStyle = 'rgba(125,155,145,0.3)';
  g.stroke();
  g.restore();

  /* ---- millimetre scale bar along the front edge ---- */
  {
    const bx0 = toX(-2.2);
    const bx1 = toX(2.4);
    const by = toY(5.44);
    g.save();
    g.strokeStyle = 'rgba(203,189,169,0.55)';
    g.fillStyle = 'rgba(203,189,169,0.55)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(bx0, by);
    g.lineTo(bx1, by);
    g.stroke();
    const n = 20;
    for (let i = 0; i <= n; i += 1) {
      const px = bx0 + ((bx1 - bx0) * i) / n;
      const h = i % 2 === 0 ? 14 : 8;
      g.beginPath();
      g.moveTo(px, by);
      g.lineTo(px, by - h);
      g.stroke();
    }
    g.font = '500 16px "Spline Sans Mono", monospace';
    g.textBaseline = 'top';
    g.textAlign = 'center';
    for (let i = 0; i <= 5; i += 1) {
      const px = bx0 + ((bx1 - bx0) * i * 2) / n;
      g.fillText(String(i * 50), px, by + 8);
    }
    g.font = '400 15px "Spline Sans Mono", monospace';
    g.textAlign = 'right';
    g.fillText('GLAZE WORKBENCH · CHO KILN STUDIO · SCALE IN MM', bx0 - 26, by - 12);
    g.restore();
  }

  addGrain(g, CW, CH, 7, 13);

  return c;
}
