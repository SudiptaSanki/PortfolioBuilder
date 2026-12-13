/* Arden Maglev — transparent SVG cutout drawings for the bogie library.
   Four elevations, generated from each unit's parameters. No background
   plate: the line art sits directly on the page. */

let uid = 0;

const T = (x, y, text, extra = '') => `<text x="${x}" y="${y}" ${extra}>${text}</text>`;
const line = (x1, y1, x2, y2, cls = 'ln') => `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
const rect = (x, y, w, h, cls = 'ln', r = 0) =>
  `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ''}/>`;

function hatch(id) {
  return `<defs><pattern id="${id}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <line x1="0" y1="0" x2="0" y2="5" stroke="rgba(140,161,179,.38)" stroke-width=".7"/>
  </pattern></defs>`;
}

function frame(inner, label, width = 400, height = 220) {
  uid += 1;
  return `<svg class="art" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet">${inner}</svg>`;
}

function dimH(x1, x2, y, label) {
  return `
    ${line(x1, y, x2, y, 'dim')}
    ${line(x1, y - 3, x1, y + 3, 'dim')}
    ${line(x2, y - 3, x2, y + 3, 'dim')}
    ${T((x1 + x2) / 2 - label.length * 2.2, y - 5, label)}`;
}

function dimV(x, y1, y2, label) {
  return `
    ${line(x, y1, x, y2, 'dim')}
    ${line(x - 3, y1, x + 3, y1, 'dim')}
    ${line(x - 3, y2, x + 3, y2, 'dim')}
    ${T(x + 5, (y1 + y2) / 2 + 2.4, label)}`;
}

/* ---------------- side elevation ---------------- */
function sideView(b) {
  const { rows = 2, pads = 4, skirt = true, nose = true } = b.art;
  const id = `h${uid}`;
  let s = hatch(id);
  s += `<rect x="18" y="184" width="364" height="20" fill="url(#${id})" stroke="none"/>`;
  s += line(18, 184, 382, 184, 'ln');
  s += line(18, 204, 382, 204, 'dim');

  // guideway walls + flux rail
  s += rect(18, 172, 364, 12, 'ln');
  s += line(18, 182, 382, 182, 'dim');
  [0, 1, 2, 3, 4, 5, 6, 7, 8].forEach((i) => {
    s += line(30 + i * 44, 174, 34 + i * 44, 174, 'dim');
  });
  s += rect(24, 168, 352, 4, 'cy');
  s += line(24, 168, 376, 168, 'cy');

  // chassis
  s += rect(64, 96, 272, 26, 'ln', 2);
  s += rect(78, 122, 242, 12, 'dim', 1);
  if (skirt) {
    s += line(68, 128, 68, 148, 'ln');
    s += line(332, 128, 332, 148, 'ln');
    s += line(68, 148, 332, 148, 'dim');
  }

  // dewars
  const dTop = rows > 2 ? 44 : 58;
  s += rect(96, dTop, 206, 30, 'ln', 15);
  s += rect(103, dTop + 4, 192, 22, 'dim', 11);
  const bands = rows > 2 ? 7 : 5;
  for (let i = 0; i < bands; i += 1) {
    const x = 110 + i * (176 / (bands - 1));
    s += line(x, dTop + 1, x, dTop + 29, 'dim');
  }
  s += T(120, dTop - 5, 'DEWAR 340');

  // cryocooler heads + pipe
  s += rect(120, dTop - 14, 16, 14, 'ln');
  s += rect(122, dTop - 20, 12, 6, 'ln');
  s += line(136, dTop - 10, 262, dTop - 10, 'dim');
  s += T(246, dTop - 14, '4.21 K');

  // coils
  const coilN = rows >= 3 ? 6 : 4;
  const cw = 232 / coilN;
  for (let i = 0; i < coilN; i += 1) {
    s += rect(84 + i * cw + 2, 134, cw - 8, 12, 'cy', 1);
  }
  s += T(84, 158, 'LIFT COIL');

  // pads
  const padN = Math.min(pads, 6);
  for (let i = 0; i < padN; i += 1) {
    const x = 92 + i * (216 / Math.max(1, padN - 1)) - 14;
    s += rect(x, 146, 28, 8, 'lm', 1);
    s += line(x + 4, 156, x + 24, 156, 'lm');
  }

  // gap dimension
  s += dimV(300, 156, 168, '15.0');
  s += T(308, 164, 'mm');

  // bolts
  for (let i = 0; i < 9; i += 1) {
    s += `<circle class="dim" cx="${80 + i * 30}" cy="101" r="1.6" fill="none"/>`;
  }

  if (nose) {
    s += line(64, 96, 48, 110, 'ln');
    s += line(48, 110, 52, 122, 'ln');
    s += line(52, 122, 78, 122, 'ln');
    s += line(336, 96, 352, 110, 'ln');
    s += line(352, 110, 348, 122, 'ln');
    s += line(348, 122, 322, 122, 'ln');
    s += line(352, 110, 360, 110, 'cy');
  }

  s += dimH(64, 336, 42, '3 500');
  s += T(20, 60, 'SIDE ELEVATION');
  s += T(320, 60, b.id);
  s += T(20, 214, 'GUIDEWAY DATUM');
  return frame(s, `${b.name} side elevation`);
}

/* ---------------- end elevation ---------------- */
function endView(b) {
  const { rows = 2, pads = 2, nose = false } = b.art;
  const id = `h${uid}`;
  let s = hatch(id);
  s += `<rect x="40" y="176" width="320" height="26" fill="url(#${id})" stroke="none"/>`;
  s += line(40, 176, 360, 176, 'ln');
  s += rect(40, 150, 320, 26, 'ln');
  // rails
  s += rect(112, 138, 34, 12, 'cy');
  s += rect(254, 138, 34, 12, 'cy');
  s += line(112, 138, 146, 138, 'cy');
  s += line(254, 138, 288, 138, 'cy');

  // bogie body
  s += rect(84, 62, 232, 18, 'ln', 2);
  s += rect(84, 80, 30, 62, 'ln');
  s += rect(286, 80, 30, 62, 'ln');
  s += line(98, 84, 98, 138, 'dim');
  s += line(302, 84, 302, 138, 'dim');

  // guide magnets facing rails
  s += rect(114, 104, 8, 30, 'cy');
  s += rect(278, 104, 8, 30, 'cy');
  s += T(126, 100, 'GUIDE MAGNET');

  // lift coils under the top beam
  const n = rows >= 3 ? 4 : 2;
  for (let i = 0; i < n; i += 1) {
    s += rect(154 + i * 24, 80, 16, 10, 'lm', 1);
  }
  s += T(154, 100, 'LIFT COIL');

  // cryostat circles
  s += `<circle class="ln" cx="168" cy="44" r="17" fill="none"/>`;
  s += `<circle class="dim" cx="168" cy="44" r="11" fill="none"/>`;
  if (rows > 1) {
    s += `<circle class="ln" cx="232" cy="44" r="17" fill="none"/>`;
    s += `<circle class="dim" cx="232" cy="44" r="11" fill="none"/>`;
  }

  // gap + centreline
  s += line(200, 62, 200, 150, 'dim');
  s += dimV(214, 120, 138, '15.0');
  s += line(200, 140, 200, 176, 'dim');
  s += T(96, 150, '15.0 mm');

  // lateral dimension
  s += dimH(112, 288, 26, '1 260');

  if (pads >= 4) {
    s += rect(96, 142, 20, 6, 'lm');
    s += rect(284, 142, 20, 6, 'lm');
  }

  s += T(40, 40, 'END ELEVATION');
  s += T(300, 40, b.id);
  s += T(40, 214, 'CENTRELINE');
  return frame(s, `${b.name} end elevation`);
}

/* ---------------- plan ---------------- */
function planView(b) {
  const { rows = 2 } = b.art;
  const id = `h${uid}`;
  let s = hatch(id);
  s += rect(52, 64, 296, 88, 'ln', 3);
  s += rect(60, 72, 280, 72, 'dim', 2);

  // stator blocks
  const cols = 6;
  const rowN = Math.min(5, Math.max(2, rows));
  for (let r = 0; r < rowN; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const x = 78 + c * 42;
      const y = 84 + r * (52 / rowN);
      s += rect(x, y, 34, Math.max(6, 52 / rowN - 4), 'cy', 1);
    }
  }

  // perimeter lift coils
  [[64, 76], [200, 76], [336, 76], [64, 140], [200, 140], [336, 140]].forEach(([x, y]) => {
    s += `<circle class="lm" cx="${x}" cy="${y}" r="6" fill="none"/>`;
    s += `<circle class="dim" cx="${x}" cy="${y}" r="2.4" fill="none"/>`;
  });

  // thrust arrows
  s += line(20, 108, 44, 108, 'lm');
  s += `<path class="lm" d="M20 108 l7 -4 M20 108 l7 4" fill="none"/>`;
  s += T(20, 100, 'THRUST');
  s += line(356, 108, 380, 108, 'dim');
  s += `<path class="dim" d="M380 108 l-7 -4 M380 108 l-7 4" fill="none"/>`;

  s += dimH(52, 348, 48, '3 500');
  s += dimV(368, 64, 152, '1 260');

  // bolts
  for (let i = 0; i < 8; i += 1) {
    s += `<circle class="dim" cx="${70 + i * 38}" cy="68" r="1.4" fill="none"/>`;
    s += `<circle class="dim" cx="${70 + i * 38}" cy="148" r="1.4" fill="none"/>`;
  }

  s += T(52, 40, 'PLAN · STATOR BED');
  s += T(316, 40, b.id);
  s += T(52, 190, `STATOR BLOCK ×${rowN * cols}`);
  s += T(52, 204, 'NON-MAGNETIC BED');
  return frame(s, `${b.name} plan view`);
}

/* ---------------- cryostat assembly ---------------- */
function cryoView(b) {
  const { rows = 1 } = b.art;
  const id = `h${uid}`;
  let s = hatch(id);
  const two = rows > 1;
  s += `<rect x="30" y="188" width="340" height="6" fill="url(#${id})" stroke="none"/>`;
  s += line(30, 188, 370, 188, 'dim');

  const draw = (y, h, label) => {
    let out = '';
    out += rect(58, y, 254, h, 'ln', h / 2);
    out += rect(66, y + 5, 238, h - 10, 'dim', (h - 10) / 2);
    // helium level
    out += `<path class="cy" d="M74 ${y + h - 14} q26 -5 52 0 t52 0 t52 0 t50 0" fill="none"/>`;
    out += T(76, y + h + 12, 'LHe LEVEL');
    // rings
    for (let i = 0; i < 6; i += 1) {
      const x = 76 + i * 42;
      out += line(x, y + 2, x, y + h - 2, 'dim');
    }
    out += T(64, y - 6, label);
    return out;
  };

  const topY = two ? 58 : 96;
  const h = two ? 52 : 64;
  s += draw(topY, h, two ? 'UPPER DEWAR' : 'CRYOSTAT 340');
  if (two) s += draw(122, 52, 'LOWER DEWAR');

  // cryocooler head
  const headY = topY - 42;
  s += rect(160, headY, 44, 42, 'ln', 2);
  s += rect(168, headY - 12, 28, 12, 'ln', 1);
  for (let i = 0; i < 5; i += 1) s += line(164 + i * 8, headY + 4, 164 + i * 8, headY + 38, 'dim');
  s += T(210, headY + 8, 'COLD HEAD');

  // pipes and vents
  s += `<path class="ln" d="M204 ${headY + 20} h54 v26 h34" fill="none"/>`;
  s += `<path class="ln" d="M204 ${headY + 30} h38 v40" fill="none"/>`;
  s += rect(292, topY + 6, 16, 10, 'dim', 1);
  s += rect(292, topY + 24, 10, 18, 'dim', 1);
  s += T(300, topY - 2, 'ZBO');

  // feet
  s += rect(96, 174, 26, 14, 'ln');
  s += rect(248, 174, 26, 14, 'ln');
  s += T(96, 202, 'VACUUM VESSEL');

  // dimensions
  s += dimH(58, 312, 34, '2 900');
  s += dimV(330, topY, topY + h, '340');
  s += T(58, 20, 'CRYOSTAT ASSEMBLY');
  s += T(300, 20, b.id);
  s += `<circle class="lm" cx="56" cy="214" r="2.4" fill="none"/>`;
  s += T(64, 217, '4.21 K · SEALED LOOP');
  return frame(s, `${b.name} cryostat assembly`);
}

const KINDS = { side: sideView, end: endView, plan: planView, cryo: cryoView };

export function bogieArt(b) {
  const fn = KINDS[b.art.kind] || sideView;
  return fn(b);
}
