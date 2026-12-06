/* ==========================================================================
   Mersi Spatial / drawing engine
   Plans, sections and axonometrics are generated as inline SVG so the
   template carries no image files and stays crisp at any size.
   Coordinates are viewBox units (440 x 320), stroke colour is currentColor.
   ========================================================================== */

let seq = 0;
const n = (v) => Math.round(v * 100) / 100;

const defs = (id) => `<defs>
  <pattern id="h45${id}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <line x1="0" y1="0" x2="0" y2="5" stroke="currentColor" stroke-width="0.55" opacity="0.5" fill="none"/>
  </pattern>
  <pattern id="h135${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(135)">
    <line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" stroke-width="0.5" opacity="0.34" fill="none"/>
  </pattern>
  <pattern id="h0${id}" width="4" height="4" patternUnits="userSpaceOnUse">
    <line x1="0" y1="0" x2="4" y2="0" stroke="currentColor" stroke-width="0.5" opacity="0.45" fill="none"/>
  </pattern>
  <pattern id="dots${id}" width="7" height="7" patternUnits="userSpaceOnUse">
    <circle cx="1.2" cy="1.2" r="0.55" fill="currentColor" opacity="0.45"/>
  </pattern>
</defs>`;

const L = (x1, y1, x2, y2, c = '', extra = '') =>
  `<line ${c ? `class="${c}" ` : ''}x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" fill="none" ${extra}/>`;
const R = (x, y, w, h, c = '', fill = 'none', extra = '') =>
  `<rect ${c ? `class="${c}" ` : ''}x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}" ${extra}/>`;
const PL = (pts, c = '', fill = 'none', close = true) =>
  `<poly${close ? 'gon' : 'line'} ${c ? `class="${c}" ` : ''}points="${pts.map((p) => `${n(p[0])},${n(p[1])}`).join(' ')}" fill="${fill}"/>`;
const PTH = (d, c = '', fill = 'none') => `<path ${c ? `class="${c}" ` : ''}d="${d}" fill="${fill}"/>`;
const CIR = (cx, cy, r, c = '', fill = 'none') =>
  `<circle ${c ? `class="${c}" ` : ''}cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${fill}"/>`;
const T = (x, y, t, anchor = 'start', c = '') =>
  `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}"${c ? ` class="${c}"` : ''}>${t}</text>`;

/* dimension line with slash ticks */
const dimH = (x1, x2, y, label) =>
  `<g class="hair" fill="none" stroke="currentColor">${L(x1, y - 3, x1, y + 3)}${L(x2, y - 3, x2, y + 3)}${L(x1, y, x2, y)}</g>
   <text x="${n((x1 + x2) / 2)}" y="${n(y - 4)}" text-anchor="middle">${label}</text>`;
const dimV = (y1, y2, x, label) =>
  `<g class="hair" fill="none" stroke="currentColor">${L(x - 3, y1, x + 3, y1)}${L(x - 3, y2, x + 3, y2)}${L(x, y1, x, y2)}</g>
   <text x="${n(x - 5)}" y="${n((y1 + y2) / 2)}" text-anchor="middle" transform="rotate(-90 ${n(x - 5)} ${n((y1 + y2) / 2)})">${label}</text>`;

/* door: hinge at (x,y), leaf length r, opens from angle a0 to a1 (degrees) */
const door = (x, y, r, a0, a1) => {
  const rad = (a) => (a * Math.PI) / 180;
  const ex = x + r * Math.cos(rad(a0));
  const ey = y + r * Math.sin(rad(a0));
  const sx = x + r * Math.cos(rad(a1));
  const sy = y + r * Math.sin(rad(a1));
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  const sweep = a1 > a0 ? 1 : 0;
  return `${L(x, y, ex, ey, 'thin')}${PTH(`M ${n(ex)} ${n(ey)} A ${r} ${r} 0 ${large} ${sweep} ${n(sx)} ${n(sy)}`, 'hair')}`;
};

/* glazing line with mullion ticks */
const glaze = (x1, y1, x2, y2, step = 14) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  let out = L(x1, y1, x2, y2, 'thin');
  for (let d = step; d < len - 2; d += step) {
    const px = x1 + ux * d;
    const py = y1 + uy * d;
    out += L(px - uy * 2.2, py + ux * 2.2, px + uy * 2.2, py - ux * 2.2, 'hair');
  }
  return out;
};

const north = (cx, cy, r = 9) => `<g fill="none" stroke="currentColor">
  ${CIR(cx, cy, r, 'hair')}
  ${PL([[cx, cy - r + 1], [cx - 3, cy + 2], [cx, cy + 0.5], [cx + 3, cy + 2]], 'hair', 'currentColor')}
  </g>${T(cx, cy + r + 7, 'N', 'middle')}`;

const scalebar = (x, y, unit = 'm') => {
  let out = '';
  for (let i = 0; i < 4; i += 1) {
    out += R(x + i * 14, y, 14, 3, 'hair', i % 2 ? 'currentColor' : 'none');
  }
  out += T(x, y + 12, `0`) + T(x + 28, y + 12, '5') + T(x + 56, y + 12, `10 ${unit}`);
  return out;
};

const titleStrip = (id, line1, line2) =>
  `<g fill="none" stroke="currentColor">${L(24, 288, 416, 288, 'hair')}${L(24, 300, 24, 288, 'hair')}</g>
   ${T(24, 298, line1)}${T(416, 298, line2, 'end')}`;

/* ---------- axonometric helpers ---------- */
const ISO = { s: 1, ox: 220, oy: 176, kx: 0.866, ky: 0.5 };
let isoPts = [];
const iso = (x, y, z) => [
  ISO.ox + (x - y) * ISO.kx * ISO.s,
  ISO.oy + (x + y) * ISO.ky * ISO.s - z * ISO.s,
];
const isoBox = (x, y, z, w, d, h, tone = 0) => {
  const A = iso(x, y, z + h);
  const B = iso(x + w, y, z + h);
  const Cc = iso(x + w, y + d, z + h);
  const D = iso(x, y + d, z + h);
  const E = iso(x, y, z);
  const F = iso(x + w, y, z);
  const G = iso(x + w, y + d, z);
  const H = iso(x, y + d, z);
  isoPts.push(A, B, Cc, D, E, F, G, H);
  const top = PL([A, B, Cc, D], 'thin', `currentColor`, true);
  const left = PL([D, Cc, G, H], 'thin', 'currentColor', true);
  const right = PL([B, Cc, G, F], 'thin', 'currentColor', true);
  const op = [0.2, 0.09, 0.03][tone] || 0.09;
  return `<g fill="currentColor" fill-opacity="${op}" stroke="currentColor">
    ${top}${left}${right}
    <line x1="${n(A[0])}" y1="${n(A[1])}" x2="${n(B[0])}" y2="${n(B[1])}" stroke-opacity="0.9" fill="none"/>
  </g>`;
};
const isoLine = (x1, y1, z1, x2, y2, z2, c = 'thin') => {
  const a = iso(x1, y1, z1);
  const b = iso(x2, y2, z2);
  isoPts.push(a, b);
  return L(a[0], a[1], b[0], b[1], c);
};
const isoGrid = (w, d, step = 20, z = 0) => {
  let out = '';
  for (let x = 0; x <= w; x += step) out += isoLine(x, 0, z, x, d, z, 'hair');
  for (let y = 0; y <= d; y += step) out += isoLine(0, y, z, w, y, z, 'hair');
  return out;
};

/* ==========================================================================
   PLAN DRAWINGS
   ========================================================================== */
function planKade(id) {
  const h = `h45${id}`;
  let s = '';
  /* water band + quay edge */
  s += R(28, 208, 384, 56, '', `url(#h135${id})`);
  s += L(24, 208, 416, 208, 'med');
  s += T(30, 204, 'TAGUS / QUAY EDGE');
  /* piers */
  [76, 128, 180, 232, 284, 336].forEach((x) => {
    s += CIR(x, 196, 4.4, 'thin') + L(x - 6, 196, x + 6, 196, 'hair') + L(x, 190, x, 202, 'hair');
  });
  /* deck */
  s += R(56, 92, 328, 88, 'thick', 'none');
  s += R(61, 97, 318, 78, 'hair');
  /* canopy overhang, dashed */
  s += R(44, 80, 352, 112, 'hair dash');
  s += T(400, 88, 'CANOPY', 'end');
  /* internal partitions */
  s += L(206, 92, 206, 180, 'med');
  s += L(300, 92, 300, 180, 'med');
  /* stacks: shelf lines */
  for (let x = 214; x < 292; x += 9) s += L(x, 104, x, 168, 'hair');
  s += T(238, 186, 'STACK / 4,200 LM', 'middle');
  s += T(120, 124, 'READING DECK', 'middle');
  s += T(140, 138, '96 SEATS', 'middle');
  /* service room + stair */
  s += R(300, 148, 74, 32, 'thin');
  for (let i = 0; i < 9; i += 1) s += L(304 + i * 7.5, 150, 304 + i * 7.5, 178, 'hair');
  s += T(337, 144, 'STAIR', 'middle');
  /* glazing to water + to quay */
  s += glaze(64, 178, 292, 178, 12);
  s += glaze(64, 100, 198, 100, 12);
  /* doors */
  s += door(206, 132, 15, 0, 90);
  s += door(300, 164, 13, 180, 270);
  /* columns */
  [56, 111, 166, 221, 276, 331].forEach((x) => {
    s += CIR(x, 92, 1.7, 'hair') + CIR(x, 180, 1.7, 'hair');
  });
  /* tide line */
  s += L(28, 190, 416, 190, 'hair dot accent');
  s += T(30, 186, '+1.40 DECK', 'start', 'accent');
  /* dims */
  s += dimH(56, 384, 66, '62.0 m');
  s += dimV(92, 180, 40, '12.4 m');
  s += north(408, 58, 8);
  s += scalebar(28, 276);
  s += titleStrip('x', 'MS-01 / LEVEL 00', 'PLAN 1:200');
  return s;
}

function planFold(id) {
  let s = '';
  const outline = [[92, 62], [348, 62], [348, 168], [302, 168], [302, 252], [92, 252]];
  s += PL(outline, 'thick');
  s += PL(outline.map(([x, y]) => [x, y]), 'hair', 'none', true);
  /* courtyard void */
  s += R(156, 104, 92, 76, 'med', `url(#h45${id})`);
  s += T(202, 146, 'COURT', 'middle');
  /* partitions */
  s += L(156, 104, 156, 252, 'med');
  s += L(248, 104, 248, 168, 'med');
  s += L(92, 190, 156, 190, 'med');
  s += L(248, 138, 348, 138, 'med');
  s += L(302, 168, 348, 168, 'med');
  /* rooms */
  s += T(122, 118, 'KITCHEN', 'middle');
  s += T(122, 214, 'LIVING', 'middle');
  s += T(282, 96, 'BED 01', 'middle');
  s += T(300, 210, 'BED 02', 'middle');
  /* glazing to court */
  s += glaze(156, 118, 156, 166, 9);
  s += glaze(248, 112, 248, 132, 9);
  s += glaze(166, 104, 238, 104, 9);
  /* entry door */
  s += door(206, 252, 16, 180, 270);
  s += T(206, 272, 'ENTRY / +3.80', 'middle');
  /* fireplace */
  s += R(96, 150, 10, 26, 'thin', `url(#h45${id})`);
  /* dims */
  s += dimH(92, 348, 44, '18.6 m');
  s += dimV(62, 252, 76, '21.0 m');
  s += north(398, 54, 8);
  s += scalebar(96, 276);
  s += titleStrip('x', 'MS-02 / LEVEL +3.80', 'PLAN 1:100');
  return s;
}

function planStorey(id) {
  let s = '';
  /* granite walls, hatched band with an inner opening */
  s += `<path d="M64 66 H376 V254 H64 Z M72 74 H368 V246 H72 Z" fill-rule="evenodd" fill="url(#h45${id})" stroke="currentColor" stroke-width="1.4"/>`;
  s += R(72, 74, 296, 172, 'thin');
  /* new slot in west wall, accent */
  s += R(60, 132, 12, 62, 'thin accent');
  s += L(60, 132, 60, 194, 'med accent');
  s += T(52, 128, 'NEW SLOT', 'start', 'accent');
  /* steel frame */
  [150, 258, 366].forEach((x) => {
    s += CIR(x, 104, 2.2, 'med') + CIR(x, 200, 2.2, 'med');
  });
  [104, 200].forEach((y) => {
    s += L(88, y, 352, y, 'hair dash');
  });
  s += L(88, 104, 88, 200, 'hair dash');
  s += L(352, 104, 352, 200, 'hair dash');
  /* core */
  s += R(96, 150, 46, 44, 'med', `url(#dots${id})`);
  s += T(119, 174, 'CORE', 'middle');
  /* loading doors on the east */
  s += L(376, 96, 376, 132, 'med');
  s += L(376, 176, 376, 212, 'med');
  s += T(384, 118, 'LD 01');
  s += T(384, 196, 'LD 02');
  /* dims */
  s += dimH(64, 376, 48, '38.4 m');
  s += dimV(66, 254, 44, '22.0 m');
  s += north(400, 280, 8);
  s += scalebar(96, 276);
  s += titleStrip('x', 'MS-03 / LEVEL 00', 'PLAN 1:200');
  return s;
}

function planSignal(id) {
  let s = '';
  /* yard */
  s += R(44, 60, 352, 200, 'med', `url(#dots${id})`);
  /* bays */
  for (let i = 0; i < 6; i += 1) {
    const y = 76 + i * 28;
    s += PL([[60, y], [350, y], [362, y + 13], [60, y + 13]], 'thin');
    s += T(64, y + 9, `BAY ${String(i + 1).padStart(2, '0')}`);
  }
  /* posts */
  for (let x = 70; x <= 340; x += 34) {
    for (let y = 72; y <= 250; y += 28) {
      if ((x / 34 + y / 28) % 2 === 0) s += CIR(x, y, 1.6, 'hair');
    }
  }
  /* route, accent */
  s += PL([[74, 250], [74, 224], [140, 224], [140, 130], [262, 130], [262, 74], [356, 74]], 'med accent', 'none', false);
  s += CIR(74, 250, 4, 'med accent') + CIR(356, 74, 4, 'med accent');
  s += T(80, 264, 'GATE / ARRIVAL', 'start', 'accent');
  s += T(356, 66, 'CREW ROOM', 'end', 'accent');
  /* control box */
  s += R(300, 200, 56, 38, 'thin');
  s += T(328, 222, 'SIGNAL', 'middle');
  s += dimH(44, 396, 272, '3.6 ha');
  s += north(374, 284, 8);
  s += titleStrip('x', 'MS-04 / SITE', 'PLAN 1:500');
  return s;
}

function planSalt(id) {
  let s = '';
  /* wet shell */
  s += R(60, 58, 320, 208, 'thick');
  s += R(68, 66, 304, 192, 'thin');
  /* dry box */
  s += R(92, 92, 148, 132, 'med', `url(#h45${id})`);
  s += T(166, 152, 'DRY 30% RH', 'middle');
  /* archive bridge */
  s += R(240, 128, 132, 62, 'med');
  for (let x = 248; x < 364; x += 9) s += L(x, 132, x, 186, 'hair');
  s += T(306, 122, 'ARCHIVE 4,200 LM', 'middle');
  /* wet room */
  s += T(306, 210, 'WET 70% RH', 'middle');
  s += R(250, 196, 100, 44, 'hair', `url(#dots${id})`);
  /* salt pans */
  for (let i = 0; i < 3; i += 1) s += R(60 + i * 108, 268, 100, 18, 'hair');
  s += T(60, 264, 'EVAPORATION PANS');
  /* door */
  s += door(240, 160, 14, 180, 270);
  s += dimH(60, 380, 46, '32.0 m');
  s += dimV(58, 266, 44, '26.0 m');
  s += north(404, 66, 8);
  s += titleStrip('x', 'MS-05 / LEVEL 00', 'PLAN 1:250');
  return s;
}

function planQuay(id) {
  let s = '';
  s += R(20, 196, 400, 70, 'med', `url(#h135${id})`);
  s += L(16, 196, 424, 196, 'thick');
  s += T(22, 192, 'WATER / +2.10');
  /* gate */
  s += R(30, 160, 380, 9, 'thick');
  s += R(198, 160, 22, 9, 'med accent');
  s += T(209, 152, 'GATE 24 m', 'middle', 'accent');
  /* piers */
  s += R(150, 130, 20, 40, 'thin') + R(270, 130, 20, 40, 'thin');
  /* control house */
  s += R(160, 74, 120, 72, 'thick');
  s += R(168, 82, 104, 56, 'hair');
  s += L(160, 108, 280, 108, 'med');
  s += T(220, 100, 'OPERATORS', 'middle');
  s += T(220, 128, 'MACHINERY', 'middle');
  /* window facing gate */
  s += glaze(280, 86, 280, 134, 8);
  s += T(288, 112, 'WINDOW');
  /* external stair */
  for (let i = 0; i < 10; i += 1) s += L(150 + i * 5, 146 - i * 4, 162 + i * 5, 146 - i * 4, 'hair');
  s += T(120, 152, 'STAIR', 'end');
  /* access */
  s += door(160, 140, 13, 90, 180);
  s += dimH(160, 280, 56, '12.0 m');
  s += dimV(74, 146, 148, '9.4 m');
  s += north(400, 76, 8);
  s += titleStrip('x', 'MS-06 / LEVEL +0.00', 'PLAN 1:100');
  return s;
}

/* ==========================================================================
   SECTION DRAWINGS
   ========================================================================== */
function secKade(id) {
  let s = '';
  /* water */
  s += R(30, 226, 386, 50, '', `url(#h135${id})`);
  s += L(28, 226, 420, 226, 'med');
  s += T(32, 222, 'WATER / +0.80');
  /* piers */
  [86, 194, 302].forEach((x) => {
    s += R(x - 5, 186, 10, 40, 'thin', `url(#h45${id})`);
    s += L(x - 8, 226, x - 8, 190, 'hair') + L(x + 8, 226, x + 8, 190, 'hair');
  });
  /* deck */
  s += R(54, 176, 340, 10, 'thick', `url(#h45${id})`);
  s += L(54, 176, 394, 176, 'med');
  /* glazing wall */
  s += L(64, 100, 64, 176, 'med');
  s += L(384, 100, 384, 176, 'med');
  s += glaze(64, 108, 384, 108, 18);
  for (let x = 64; x <= 384; x += 32) s += L(x, 100, x, 176, 'hair');
  /* canopy */
  s += R(46, 94, 356, 7, 'med', `url(#h0${id})`);
  s += L(46, 94, 402, 94, 'thin');
  s += L(56, 94, 56, 82, 'hair') + L(392, 94, 392, 82, 'hair');
  s += T(400, 88, 'ZINC', 'end');
  /* people scale figure */
  s += CIR(232, 152, 3.2, 'hair') + PTH('M 232 155 L 232 168 M 232 159 L 227 164 M 232 159 L 237 164 M 232 168 L 228 176 M 232 168 L 236 176', 'hair');
  /* levels */
  s += L(40, 176, 400, 176, 'hair dash');
  s += T(410, 178, '+1.40');
  s += T(410, 96, '+4.20');
  s += L(28, 196, 420, 196, 'hair dot accent');
  s += T(32, 192, 'SPRING TIDE +2.10', 'start', 'accent');
  s += dimV(108, 176, 46, '2.80 m');
  s += titleStrip('x', 'MS-01 / SECTION A-A', '1:100');
  return s;
}

function secFold(id) {
  let s = '';
  /* sloped ground */
  s += PL([[24, 262], [420, 214], [420, 286], [24, 286]], '', `url(#h45${id})`);
  s += PL([[24, 262], [420, 214]], 'med', 'none', false);
  s += T(30, 258, 'GROUND / FALL 1:7.6');
  /* roof fold */
  const roof = [[46, 196], [140, 106], [232, 150], [262, 150], [356, 198]];
  s += PL(roof, 'thick', `url(#h0${id})`, false);
  s += PL(roof.map(([x, y]) => [x, y + 12]), 'thin', 'none', false);
  /* slabs */
  s += L(46, 196, 356, 198, 'med');
  s += L(60, 224, 162, 210, 'med');
  s += L(178, 206, 262, 200, 'med');
  s += L(46, 196, 46, 236, 'med');
  s += L(356, 198, 356, 216, 'med');
  /* upper level */
  s += L(140, 106, 140, 206, 'med');
  s += L(232, 150, 232, 200, 'med');
  s += L(262, 150, 262, 200, 'med');
  /* glazing: court face */
  s += glaze(178, 108, 232, 148, 12);
  s += T(205, 126, 'COURT', 'middle');
  /* windows to garden */
  s += glaze(300, 186, 352, 194, 9);
  /* furniture */
  s += R(196, 190, 30, 4, 'hair');
  /* levels */
  s += T(420, 200, '+5.60', 'end');
  s += T(420, 226, '+3.80', 'end');
  s += T(420, 252, '+1.20', 'end');
  s += dimV(106, 196, 34, '5.4 m');
  s += titleStrip('x', 'MS-02 / SECTION B-B', '1:100');
  return s;
}

function secStorey(id) {
  let s = '';
  /* granite walls */
  s += R(58, 66, 18, 186, 'thin', `url(#h45${id})`);
  s += R(364, 66, 18, 186, 'thin', `url(#h45${id})`);
  s += L(58, 66, 76, 66, 'thick') + L(364, 66, 382, 66, 'thick');
  s += L(58, 252, 76, 252, 'thick') + L(364, 252, 382, 252, 'thick');
  /* roof trusses */
  s += L(58, 74, 382, 74, 'med');
  for (let x = 72; x < 372; x += 24) {
    s += L(x, 74, x + 12, 88, 'hair') + L(x + 12, 88, x + 24, 74, 'hair');
  }
  s += L(76, 88, 364, 88, 'hair');
  /* hung floors */
  [[118, '+9.30'], [158, '+6.20'], [198, '+3.10']].forEach(([y, label]) => {
    s += R(76, y, 288, 6, 'med', `url(#h0${id})`);
    s += T(392, y + 6, label);
  });
  /* rods */
  [132, 214, 300].forEach((x) => {
    s += L(x, 74, x, 204, 'hair dash');
    s += CIR(x, 92, 1.8, 'hair') + CIR(x, 198, 1.8, 'hair');
  });
  /* new slot, accent */
  s += R(50, 148, 10, 54, 'med accent');
  s += L(50, 148, 50, 202, 'med accent');
  s += T(44, 144, 'SLOT', 'end', 'accent');
  /* ground */
  s += L(28, 252, 412, 252, 'med');
  s += R(28, 252, 384, 26, '', `url(#h135${id})`);
  /* figures */
  s += CIR(200, 218, 3, 'hair') + PTH('M 200 221 L 200 232 M 200 225 L 195 229 M 200 225 L 205 229 M 200 232 L 196 240 M 200 232 L 204 240', 'hair');
  s += dimV(74, 252, 40, '21.0 m');
  s += titleStrip('x', 'MS-03 / SECTION C-C', '1:150');
  return s;
}

function secSignal(id) {
  let s = '';
  /* ground */
  s += L(24, 244, 416, 244, 'med');
  s += R(24, 244, 392, 30, '', `url(#h45${id})`);
  /* posts + light cones */
  [84, 168, 252, 336].forEach((x, i) => {
    s += L(x, 244, x, 128, 'med');
    s += R(x - 4, 128, 8, 6, 'thin');
    s += L(x - 4, 134, x - 4, 138, 'hair');
    s += PTH(`M ${x - 4} 134 L ${x - 34} 226 L ${x + 34} 226 L ${x + 4} 134 Z`, 'hair dash');
    s += T(x, 120, `P${String(i + 1).padStart(2, '0')}`, 'middle');
  });
  /* route line on the ground */
  s += L(30, 238, 400, 238, 'med accent');
  s += T(30, 234, 'LIME LINE', 'start', 'accent');
  /* bus body outline */
  s += R(58, 200, 92, 34, 'hair');
  s += CIR(78, 236, 5, 'hair') + CIR(130, 236, 5, 'hair');
  /* control room */
  s += R(300, 158, 70, 46, 'thin');
  s += glaze(300, 168, 370, 168, 12);
  s += T(335, 148, 'CREW');
  s += dimV(128, 244, 46, '8.0 m');
  s += titleStrip('x', 'MS-04 / SECTION D-D', '1:200');
  return s;
}

function secSalt(id) {
  let s = '';
  /* ground */
  s += L(22, 252, 418, 252, 'med');
  s += R(22, 252, 396, 24, '', `url(#h45${id})`);
  /* wet volume */
  s += R(54, 118, 150, 134, 'thick');
  s += R(62, 126, 134, 118, '', `url(#dots${id})`);
  s += T(129, 176, 'WET 70%', 'middle');
  /* dry volume */
  s += R(236, 88, 128, 164, 'thick');
  s += R(244, 96, 112, 148, '', `url(#h45${id})`);
  s += T(300, 168, 'DRY 30%', 'middle');
  /* archive bridge */
  s += R(204, 150, 32, 64, 'med');
  for (let y = 156; y < 210; y += 9) s += L(208, y, 232, y, 'hair');
  s += T(220, 144, 'ARCHIVE', 'middle');
  /* roof + rain collection */
  s += PL([[54, 118], [204, 104], [236, 88], [364, 74]], 'med', 'none', false);
  s += L(364, 74, 364, 96, 'med');
  s += PTH('M 364 96 q 6 12 0 24', 'hair accent');
  s += T(372, 112, 'RAIN', 'start', 'accent');
  /* water in pans */
  s += R(54, 246, 150, 5, '', `url(#h0${id})`);
  /* levels */
  s += T(410, 90, '+9.20', 'end');
  s += T(410, 254, '+0.00', 'end');
  s += dimV(88, 252, 40, '9.2 m');
  s += titleStrip('x', 'MS-05 / SECTION E-E', '1:150');
  return s;
}

function secQuay(id) {
  let s = '';
  /* water */
  s += R(20, 190, 400, 60, '', `url(#h135${id})`);
  s += L(16, 190, 424, 190, 'hair dot accent');
  s += T(22, 186, 'FLOOD +2.20', 'start', 'accent');
  /* pier */
  s += R(60, 228, 340, 22, 'thin', `url(#h45${id})`);
  /* gate */
  s += R(292, 120, 16, 108, 'thick', `url(#h0${id})`);
  s += T(300, 112, 'GATE', 'middle');
  /* control house: cantilevered box */
  s += R(96, 104, 170, 64, 'thick');
  s += R(104, 112, 154, 48, 'hair');
  /* lower machinery level */
  s += R(126, 176, 110, 52, 'med');
  s += CIR(160, 202, 11, 'hair') + CIR(160, 202, 4, 'hair');
  s += CIR(196, 202, 11, 'hair') + CIR(196, 202, 4, 'hair');
  s += T(226, 206, 'PUMPS');
  /* window to gate */
  s += glaze(266, 112, 266, 160, 9);
  s += T(258, 138, 'OPERATORS', 'end');
  /* external stair */
  for (let i = 0; i < 9; i += 1) {
    s += L(80 + i * 5, 224 - i * 7, 92 + i * 5, 224 - i * 7, 'hair');
    s += L(80 + i * 5, 224 - i * 7, 80 + (i + 1) * 5, 224 - (i + 1) * 7, 'hair');
  }
  s += T(72, 178, 'STAIR', 'end');
  /* safe level */
  s += L(60, 168, 290, 168, 'hair dash');
  s += T(60, 164, '+2.20 SAFE LEVEL');
  s += dimV(104, 228, 48, '6.8 m');
  s += titleStrip('x', 'MS-06 / SECTION F-F', '1:100');
  return s;
}

/* ==========================================================================
   AXONOMETRICS
   ========================================================================== */
function axonKade() {
  let s = isoGrid(150, 40, 25, 0);
  s += isoBox(10, 6, 8, 130, 26, 6, 1);
  s += isoBox(4, 0, 22, 142, 34, 2, 0);
  [22, 70, 118].forEach((x) => {
    s += isoLine(x, 14, 0, x, 14, 8, 'thin');
    s += isoLine(x, 30, 0, x, 30, 8, 'thin');
  });
  s += isoLine(10, 14, 6, 140, 14, 6, 'hair');
  s += isoLine(10, 30, 6, 140, 30, 6, 'hair');
  return s;
}

function axonFold() {
  let s = isoGrid(120, 90, 30, 0);
  s += isoBox(14, 10, 6, 60, 44, 20, 1);
  s += isoBox(14, 60, 14, 60, 20, 14, 0);
  s += isoBox(74, 10, 14, 34, 50, 14, 0);
  const a = iso(14, 10, 28);
  const b = iso(60, 10, 38);
  const c = iso(60, 54, 26);
  const d = iso(14, 54, 22);
  s += PL([a, b, c, d], 'thin', 'currentColor');
  return s;
}

function axonStorey() {
  let s = isoGrid(130, 80, 26, 0);
  s += isoBox(10, 8, 0, 110, 62, 40, 1);
  /* cut slot on the long face */
  s += isoLine(10, 42, 0, 10, 42, 40, 'med');
  s += isoLine(10, 52, 0, 10, 52, 30, 'med');
  /* three floor lines */
  [10, 20, 30].forEach((z) => {
    s += isoLine(10, 8, z, 120, 8, z, 'hair');
    s += isoLine(120, 8, z, 120, 70, z, 'hair');
  });
  /* roof trusses */
  for (let x = 10; x < 120; x += 22) {
    s += isoLine(x, 8, 40, x + 11, 8, 46, 'hair');
    s += isoLine(x + 11, 8, 46, x + 22, 8, 40, 'hair');
  }
  return s;
}

function axonSignal() {
  let s = isoGrid(150, 110, 30, 0);
  for (let x = 12; x < 150; x += 22) {
    for (let y = 10; y < 110; y += 22) {
      if ((Math.round(x / 22) + Math.round(y / 22)) % 2 === 0) {
        s += isoLine(x, y, 0, x, y, 12, 'hair');
      }
    }
  }
  const pts = [[10, 100], [10, 78], [60, 78], [60, 40], [120, 40], [120, 12]];
  pts.forEach(([x, y]) => {
    const p = iso(x, y, 0.5);
    s += CIR(p[0], p[1], 3, 'thin');
  });
  for (let i = 0; i < pts.length - 1; i += 1) {
    const a = iso(pts[i][0], pts[i][1], 0.5);
    const b = iso(pts[i + 1][0], pts[i + 1][1], 0.5);
    s += L(a[0], a[1], b[0], b[1], 'med accent');
  }
  return s;
}

function axonSalt() {
  let s = isoGrid(140, 100, 25, 0);
  s += isoBox(12, 10, 0, 54, 70, 26, 1);
  s += isoBox(78, 10, 0, 50, 70, 34, 1);
  s += isoBox(66, 26, 16, 12, 38, 10, 0);
  s += isoLine(12, 10, 26, 78, 10, 34, 'hair');
  return s;
}

function axonQuay() {
  let s = isoGrid(120, 90, 30, -4);
  s += isoBox(20, 30, 0, 26, 30, 10, 1);
  s += isoBox(56, 14, 0, 52, 30, 24, 1);
  s += isoBox(108, 14, 0, 10, 30, 40, 0);
  s += isoLine(40, 44, 0, 108, 44, 0, 'hair');
  s += isoLine(56, 44, 24, 108, 44, 24, 'hair');
  return s;
}

/* ==========================================================================
   PUBLIC
   ========================================================================== */
const BUILDERS = {
  'ms-01': { plan: planKade, section: secKade, axon: axonKade },
  'ms-02': { plan: planFold, section: secFold, axon: axonFold },
  'ms-03': { plan: planStorey, section: secStorey, axon: axonStorey },
  'ms-04': { plan: planSignal, section: secSignal, axon: axonSignal },
  'ms-05': { plan: planSalt, section: secSalt, axon: axonSalt },
  'ms-06': { plan: planQuay, section: secQuay, axon: axonQuay },
};

export function drawing(projectId, kind = 'plan', opts = {}) {
  const set = BUILDERS[projectId];
  if (!set) return '';
  seq += 1;
  const id = `d${seq}`;
  if (kind === 'axon') isoPts = [];
  let body = set[kind](id);
  if (kind === 'axon' && isoPts.length) {
    const xs = isoPts.map((p) => p[0]);
    const ys = isoPts.map((p) => p[1]);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    const w = Math.max(1, maxX - minX);
    const h = Math.max(1, maxY - minY);
    const scale = Math.min((440 - 56) / w, (320 - 44) / h, 6);
    const tx = (440 - w * scale) / 2 - minX * scale;
    const ty = (320 - h * scale) / 2 - minY * scale;
    body = `<g transform="translate(${n(tx)} ${n(ty)}) scale(${n(scale)})">${body}</g>`;
  }
  const cls = ['dwg', opts.cls || ''].filter(Boolean).join(' ');
  return `<svg class="${cls}" viewBox="0 0 440 320" role="img" aria-label="${opts.label || 'Architectural drawing'}" focusable="false" preserveAspectRatio="xMidYMid meet">${defs(id)}${body}</svg>`;
}

export function miniDrawing(projectId, kind = 'axon', label = '') {
  return drawing(projectId, kind, { cls: 'dwg--mini', label }).replace('preserveAspectRatio="xMidYMid meet"', 'preserveAspectRatio="xMidYMid meet"');
}
