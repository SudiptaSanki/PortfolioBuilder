/* Borealis Railworks — transparent SVG cutouts for the traction library.
   Four elevations generated from each assembly's own numbers: bogie frame,
   pantograph, main transformer and traction motor. No plate behind them. */

let uid = 0;

const T = (x, y, text, extra = '') => `<text x="${x}" y="${y}" ${extra}>${text}</text>`;

function hatch() {
  uid += 1;
  const id = `bh${uid}`;
  return {
    id,
    def: `<defs><pattern id="${id}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="5" stroke="rgba(120,145,164,.42)" stroke-width=".7"/></pattern></defs>`,
  };
}

function frame(inner, label) {
  return `<svg class="art" viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet">${inner}</svg>`;
}

const dimH = (x1, x2, y, label) => `
  <line class="dim" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>
  <line class="dim" x1="${x1}" y1="${y - 3}" x2="${x1}" y2="${y + 3}"/>
  <line class="dim" x1="${x2}" y1="${y - 3}" x2="${x2}" y2="${y + 3}"/>
  ${T((x1 + x2) / 2 - label.length * 2.1, y - 5, label)}`;

const dimV = (x, y1, y2, label) => `
  <line class="dim" x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/>
  <line class="dim" x1="${x - 3}" y1="${y1}" x2="${x + 3}" y2="${y1}"/>
  <line class="dim" x1="${x - 3}" y1="${y2}" x2="${x + 3}" y2="${y2}"/>
  ${T(x + 5, (y1 + y2) / 2 + 2, label)}`;

/* ---------------- bogie frame, side elevation ---------------- */
function bogieArt(p) {
  const h = hatch();
  const axles = p.art.axles;
  const wheelR = 24;
  let s = h.def;
  s += `<rect x="14" y="176" width="372" height="22" fill="url(#${h.id})" stroke="none"/>`;
  s += `<line class="ln" x1="14" y1="176" x2="386" y2="176"/>`;
  s += `<line class="dim" x1="14" y1="198" x2="386" y2="198"/>`;

  const xs = axles === 3 ? [110, 200, 290] : [136, 264];
  const cycle = 306;
  s += `<line class="dim" x1="52" y1="150" x2="348" y2="150"/>`;

  /* frame box */
  s += `<rect class="ln" x="52" y="96" width="296" height="26" rx="3"/>`;
  s += `<line class="dim" x1="58" y1="103" x2="342" y2="103"/>`;

  /* side frame and axleboxes */
  xs.forEach((x, i) => {
    s += `<circle class="ln" cx="${x}" cy="${176 - wheelR}" r="${wheelR}"/>`;
    s += `<circle class="dim" cx="${x}" cy="${176 - wheelR}" r="${wheelR * 0.4}"/>`;
    s += `<rect class="ln" x="${x - 9}" y="${146 - wheelR * 0.2}" width="18" height="20" rx="2"/>`;
    s += `<path class="dim" d="M${x - 6} ${150 - wheelR * 0.2} h12 M${x - 6} ${156 - wheelR * 0.2} h12"/>`;
    if (i === 0) {
      /* primary spring */
      const sy = 128;
      s += `<path class="ln" d="M${x - 8} ${sy} l4 -4 l4 8 l4 -8 l4 8 l4 -8 l4 8 l4 -4 v6 h-28 z" fill="none"/>`;
    }
  });

  /* traction motors between the axles */
  if (p.art.motor) {
    xs.slice(0, -1).forEach((x, i) => {
      const mx = (x + xs[i + 1]) / 2;
      s += `<circle class="cy" cx="${mx}" cy="${146}" r="20"/>`;
      s += `<circle class="dim" cx="${mx}" cy="${146}" r="12"/>`;
      s += `<line class="cy" x1="${mx - 20}" y1="146" x2="${xs[i] + 12}" y2="146"/>`;
      s += `<path class="cy" d="M${mx + 14} 132 l16 -8"/>`;
    });
  }

  /* sand boxes and brake gear */
  s += `<rect class="lm" x="58" y="122" width="14" height="18" rx="2"/>`;
  s += `<path class="lm" d="M62 140 l-2 16"/>`;
  s += `<rect class="lm" x="328" y="122" width="14" height="18" rx="2"/>`;
  s += `<path class="lm" d="M338 140 l2 16"/>`;
  s += `<rect class="dim" x="196" y="88" width="16" height="8" rx="2"/>`;
  s += `<path class="dim" d="M200 96 v-6 M208 96 v-6"/>`;

  /* rack pinion below the frame */
  if (p.art.rack) {
    s += `<circle class="cy" cx="200" cy="170" r="13"/>`;
    s += `<path class="cy" d="M188 176 h24"/>`;
    s += `<path class="dim" d="M186 168 l-6 -10 M214 168 l6 -10"/>`;
    s += T(220, 172, 'PINION 14T');
  }

  /* steering links */
  if (p.art.steer) {
    s += `<path class="cy" d="M${xs[0] + 22} 128 L160 112 L${xs[1] - 22} 128" fill="none"/>`;
    s += `<circle class="cy" cx="160" cy="112" r="3"/>`;
  }

  s += dimH(52, 348, 74, '3 500');
  s += dimV(370, 176 - wheelR * 2, 176, `${Math.round(p.art.wheel * 1000)}`);
  s += T(14, 44, 'BOGIE FRAME · SIDE ELEVATION');
  s += T(330, 44, p.id);
  s += T(14, 214, p.art.rack ? 'RACK SECTION · CLUTCHED' : p.art.steer ? 'RADIAL LINK ARMS' : 'PRIMARY CHEVRON SPRINGS');
  s += T(300, 214, `${axles} AXLE`);
  return frame(s, `${p.name} side elevation`);
}

/* ---------------- pantograph, working elevation ---------------- */
function pantoArt(p) {
  const h = hatch();
  let s = h.def;
  const baseY = 186;
  const headY = 42;
  const span = 74 + p.art.head * 34;
  const cx = 200;
  s += `<rect x="14" y="196" width="372" height="10" fill="url(#${h.id})" stroke="none"/>`;
  s += `<line class="ln" x1="14" y1="196" x2="386" y2="196"/>`;

  /* roof and insulators */
  s += `<rect class="ln" x="${cx - span / 2 - 16}" y="${baseY}" width="${span + 32}" height="8" rx="1"/>`;
  [-1, 1].forEach((side) => {
    const ix = cx + side * (span / 2);
    for (let i = 0; i < 4; i += 1) {
      s += `<path class="ln" d="M${ix - 5} ${baseY - 2 - i * 5} h10"/>`;
    }
    s += `<path class="dim" d="M${ix} ${baseY - 22} v-4"/>`;
  });

  const drawArm = (offset, cls) => {
    const topY = headY + 4;
    const kneeX = cx + 46 + offset;
    const kneeY = baseY - 62;
    s += `<path class="${cls}" d="M${cx - 40 + offset} ${baseY - 22} L${kneeX} ${kneeY} L${cx - 12 + offset} ${topY}" fill="none"/>`;
    s += `<path class="dim" d="M${cx + 4 + offset} ${baseY - 24} L${kneeX - 8} ${kneeY + 10}" fill="none"/>`;
    s += `<path class="lm" d="M${cx + 30 + offset} ${baseY - 24} v-26" fill="none"/>`;
  };
  drawArm(0, 'ln');
  if (p.art.arms > 1) drawArm(-30, 'cy');

  /* head and collector strip */
  s += `<rect class="ln" x="${cx - span / 2 - 8}" y="${headY - 6}" width="${span + 16}" height="7" rx="3"/>`;
  s += `<rect class="cy" x="${cx - span / 2}" y="${headY - 10}" width="${span}" height="4" rx="1"/>`;
  [-1, 1].forEach((side) => {
    s += `<path class="ln" d="M${cx + side * (span / 2 + 8)} ${headY - 3} l${side * 14} 12" fill="none"/>`;
  });

  /* contact wire */
  s += `<line class="cy" x1="14" y1="${headY - 14}" x2="386" y2="${headY - 14}"/>`;
  s += `<path class="dim" d="M60 ${headY - 14} v-12 M140 ${headY - 14} v-12 M260 ${headY - 14} v-12 M340 ${headY - 14} v-12"/>`;

  s += dimV(60, headY - 6, baseY, `${p.height.toFixed(2).replace('.', ',')} m`);
  s += dimH(cx - span / 2, cx + span / 2, 214, `${Math.round(p.art.span * 1000)}`);
  s += T(14, 30, 'PANTOGRAPH · WORKING HEIGHT');
  s += T(330, 30, p.id);
  s += T(14, 24, `${p.art.arms > 1 ? 'TWIN HEAD' : 'SINGLE ARM'} · ${p.rating} CONTACT`);
  return frame(s, `${p.name} working elevation`);
}

/* ---------------- main transformer ---------------- */
function transformerArt(p) {
  const h = hatch();
  let s = h.def;
  const boxX = 96;
  const boxW = 208;
  const boxY = 74;
  const boxH = 78;

  /* radiators */
  const rad = (x, count, dir) => {
    let out = '';
    for (let i = 0; i < count; i += 1) {
      const fx = x + dir * i * 7;
      out += `<rect class="cy" x="${fx}" y="${boxY + 10}" width="5" height="${boxH - 18}" rx="1"/>`;
      out += `<line class="dim" x1="${fx}" y1="${boxY + 12}" x2="${fx + 5}" y2="${boxY + 12}"/>`;
    }
    out += `<path class="dim" d="M${x} ${boxY + 6} h${dir * (count * 7)}"/>`;
    return out;
  };
  s += rad(boxX - 10, p.art.radiators / 2, -1);
  s += rad(boxX + boxW + 5, p.art.radiators / 2, 1);

  /* tank */
  s += `<rect class="ln" x="${boxX}" y="${boxY}" width="${boxW}" height="${boxH}" rx="3"/>`;
  s += `<rect x="${boxX + 4}" y="${boxY + 4}" width="${boxW - 8}" height="${boxH - 8}" fill="url(#${h.id})" stroke="none"/>`;
  s += `<rect class="dim" x="${boxX + 18}" y="${boxY + 16}" width="${boxW - 36}" height="${boxH - 32}" rx="2"/>`;
  s += `<path class="dim" d="M${boxX + 18} ${boxY + boxH / 2} h${boxW - 36}"/>`;

  /* core and coil blocks */
  for (let i = 0; i < 3; i += 1) {
    const x = boxX + 40 + i * 48;
    s += `<rect class="cy" x="${x}" y="${boxY + 22}" width="26" height="${boxH - 44}" rx="1"/>`;
    s += `<line class="cy" x1="${x + 4}" y1="${boxY + 22}" x2="${x + 4}" y2="${boxY + boxH - 22}"/>`;
  }

  /* bushings on the tank top */
  const b = p.art.bushings;
  for (let i = 0; i < b; i += 1) {
    const x = boxX + 28 + i * ((boxW - 56) / Math.max(1, b - 1));
    s += `<rect class="ln" x="${x - 5}" y="${boxY - 22}" width="10" height="22" rx="1"/>`;
    for (let k = 0; k < 3; k += 1) {
      s += `<path class="dim" d="M${x - 7} ${boxY - 6 - k * 6} h14"/>`;
    }
    s += `<circle class="lm" cx="${x}" cy="${boxY - 25}" r="2.4"/>`;
  }

  /* conservator above */
  s += `<rect class="ln" x="${boxX + 52}" y="${boxY - 50}" width="${boxW - 104}" height="15" rx="7"/>`;
  s += `<path class="cy" d="M${boxX + 60} ${boxY - 38} h${boxW - 120}" stroke-opacity=".7"/>`;
  s += `<path class="dim" d="M${boxX + boxW / 2} ${boxY - 35} v13"/>`;

  /* lifting eyes and feet */
  [-1, 1].forEach((side) => {
    s += `<path class="ln" d="M${boxX + side * 10} ${boxY + boxH} l${side * 12} 16 h${side * 22}" fill="none"/>`;
    s += `<circle class="dim" cx="${boxX + side * 34}" cy="${boxY + boxH + 16}" r="2.6"/>`;
  });

  s += dimH(boxX, boxX + boxW, 40, '2 900');
  s += dimV(boxX + boxW + 44, boxY, boxY + boxH, `${Math.round(p.height * 1000)}`);
  s += T(14, 30, 'MAIN TRANSFORMER · SECTION');
  s += T(322, 30, p.id);
  s += T(14, 214, `${p.rating} · OIL / AIR`);
  s += T(286, 214, 'CONSERVATOR');
  return frame(s, `${p.name} section drawing`);
}

/* ---------------- traction motor ---------------- */
function motorArt(p) {
  const h = hatch();
  let s = h.def;
  const cx = 172;
  const cy = 112;
  const r = 34 + p.art.diameter * 42;

  s += `<circle class="ln" cx="${cx}" cy="${cy}" r="${r}"/>`;
  s += `<circle class="ln" cx="${cx}" cy="${cy}" r="${r - 12}"/>`;
  s += `<circle class="dim" cx="${cx}" cy="${cy}" r="${r - 24}"/>`;
  s += `<circle class="cy" cx="${cx}" cy="${cy}" r="${r - 30}"/>`;

  /* stator slots */
  const poles = p.art.poles;
  for (let i = 0; i < poles * 4; i += 1) {
    const a = (i / (poles * 4)) * Math.PI * 2;
    const x1 = cx + Math.cos(a) * (r - 12);
    const y1 = cy + Math.sin(a) * (r - 12);
    const x2 = cx + Math.cos(a) * (r - 22);
    const y2 = cy + Math.sin(a) * (r - 22);
    s += `<line class="dim" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
  }

  /* rotor and shaft */
  s += `<circle class="dim" cx="${cx}" cy="${cy}" r="${r - 34}"/>`;
  s += `<circle class="ln" cx="${cx}" cy="${cy}" r="${r - 44}"/>`;
  s += `<rect class="ln" x="${cx + r - 6}" y="${cy - 7}" width="${92}" height="14" rx="2"/>`;
  s += `<rect class="dim" x="${cx + r + 30}" y="${cy - 11}" width="10" height="22" rx="1"/>`;

  /* cooling jacket / fins */
  if (p.art.cooling === 'oil') {
    s += `<path class="cy" d="M${cx - r - 12} ${cy + 8} a${r + 12} ${r + 12} 0 0 1 ${(r + 12) * 2} 0" fill="none" stroke-dasharray="5 4"/>`;
    s += T(cx - r - 6, cy + r + 22, 'OIL JACKET');
  } else {
    for (let i = 0; i < 7; i += 1) {
      const y = cy - r + 6 + i * 10;
      s += `<line class="dim" x1="${cx - r - 8}" y1="${y}" x2="${cx - r + 2}" y2="${y}"/>`;
    }
    s += T(cx - r - 12, cy + r + 22, 'AIR DUCT');
  }

  /* terminal box on top */
  s += `<rect class="ln" x="${cx - 26}" y="${cy - r - 22}" width="52" height="22" rx="2"/>`;
  s += `<circle class="lm" cx="${cx - 12}" cy="${cy - r - 11}" r="2.2"/>`;
  s += `<circle class="lm" cx="${cx + 12}" cy="${cy - r - 11}" r="2.2"/>`;

  /* gear case */
  s += `<circle class="ln" cx="${cx + r + 54}" cy="${cy + 34}" r="26"/>`;
  s += `<circle class="dim" cx="${cx + r + 54}" cy="${cy + 34}" r="14"/>`;
  s += `<path class="dim" d="M${cx + r + 28} ${cy + 34} h-8 M${cx + r + 80} ${cy + 34} h8"/>`;
  s += T(cx + r + 34, cy + 70, 'GEAR CASE');

  s += dimV(cx - r - 26, cy - r, cy + r, `${Math.round(p.art.diameter * 1000)}`);
  s += T(14, 30, 'TRACTION MOTOR · SECTION');
  s += T(322, 30, p.id);
  s += T(14, 214, `${p.rating} · ${poles}-POLE`);
  return frame(s, `${p.name} section drawing`);
}

const KINDS = { bogie: bogieArt, panto: pantoArt, transformer: transformerArt, motor: motorArt };

export function partArt(p) {
  const fn = KINDS[p.family] || bogieArt;
  return fn(p);
}
