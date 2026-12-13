/* Kuroda Robotics — transparent ROV cutouts, drawn as SVG line art.
   Every vehicle is background-less: no plates, no shadows, no photos.
   Six chassis families × parameter variations = the 16-unit fleet. */

const S = 2;       // outline width
const T = 1.1;     // detail width

const line = 'var(--rov-line)';
const hull = 'var(--rov-hull)';
const panel = 'var(--rov-panel)';
const dark = 'var(--rov-dark)';
const accent = 'var(--rov-accent)';
const led = 'var(--rov-led)';

const stroke = (d, w = S, extra = '') =>
  `<path d="${d}" fill="none" stroke="${line}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

const box = (x, y, w, h, r = 3, fill = hull, sw = S) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${line}" stroke-width="${sw}"/>`;

const disk = (cx, cy, r, fill, sw = S) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${line}" stroke-width="${sw}"/>`;

const dot = (cx, cy, r, fill = led) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;

/* a shrouded thruster seen face-on; axis 'v' points down, 'h' points sideways */
function thruster(cx, cy, r, axis = 'v', spin = true) {
  const blade = axis === 'v'
    ? `M${cx - r * 0.52} ${cy}a${r * 0.52} ${r * 0.52} 0 0 1 ${r * 0.52} ${-r * 0.52}`
    : '';
  const blades = Array.from({ length: 4 }, (_, i) => {
    const a = (i / 4) * Math.PI * 2 + 0.3;
    const x2 = cx + Math.cos(a) * r * 0.62;
    const y2 = cy + Math.sin(a) * r * 0.62;
    return `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${line}" stroke-width="${T}" opacity="0.9"/>`;
  }).join('');
  const prop = spin
    ? `<g class="rv-prop" style="transform-origin:${cx}px ${cy}px">
         ${Array.from({ length: 4 }, (_, i) => {
           const a = (i / 4) * Math.PI * 2;
           const x1 = cx + Math.cos(a) * r * 0.18;
           const y1 = cy + Math.sin(a) * r * 0.18;
           const x2 = cx + Math.cos(a) * r * 0.66;
           const y2 = cy + Math.sin(a) * r * 0.66;
           const px = cx + Math.cos(a + 0.8) * r * 0.52;
           const py = cy + Math.sin(a + 0.8) * r * 0.52;
           return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${px.toFixed(1)} ${py.toFixed(1)}Z" fill="${panel}" stroke="${line}" stroke-width="0.8"/>`;
         }).join('')}
       </g>`
    : blades;

  return `<g class="rv-thruster">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${dark}" stroke="${line}" stroke-width="${S}"/>
    <circle cx="${cx}" cy="${cy}" r="${r - 4.5}" fill="none" stroke="${line}" stroke-width="${T}" opacity="0.55"/>
    <circle cx="${cx}" cy="${cy}" r="${r + 3.4}" fill="none" stroke="${accent}" stroke-width="1.4" opacity="0.85"/>
    ${prop}
    <circle cx="${cx}" cy="${cy}" r="${r * 0.2}" fill="${accent}" stroke="${line}" stroke-width="0.8"/>
    <line x1="${cx - r}" y1="${cy}" x2="${cx - r - 7}" y2="${cy}" stroke="${line}" stroke-width="${T}"/>
    <line x1="${cx + r}" y1="${cy}" x2="${cx + r + 7}" y2="${cy}" stroke="${line}" stroke-width="${T}"/>
  </g>`;
}

function beacon(cx, cy, r = 3.2) {
  return `<g class="rv-beacon-wrap"><circle class="rv-beacon-ring" cx="${cx}" cy="${cy}" r="${r + 4}" fill="none" stroke="${accent}" stroke-width="1" opacity="0.5"/><circle class="rv-beacon" cx="${cx}" cy="${cy}" r="${r}" fill="${accent}"/></g>`;
}

function sensorPod(cx, cy, w = 26, h = 16) {
  return `<g>${box(cx - w / 2, cy - h / 2, w, h, 2, panel, T)}
    <circle cx="${cx + w / 2 - 5}" cy="${cy}" r="2.6" fill="${led}"/>
    ${stroke(`M${cx - w / 2 + 4} ${cy}h${w - 14}`, 1, 'opacity="0.5"')}</g>`;
}

/* -------------------------------------------------------------------------
   chassis builders
   ------------------------------------------------------------------------- */

function work({ uid, accent: acc = accent, arm = true }) {
  return `
  <!-- heavy work-class frame -->
  ${stroke('M72 78h286v120H72z', S)}
  ${stroke('M72 78l60 120M358 78l-60 120M72 138h286', T, 'opacity="0.45"')}
  ${stroke('M72 78l44-16M358 78l-44-16M72 198l40 14M358 198l-40 14', T, 'opacity="0.6"')}
  <!-- syntactic foam -->
  ${box(86, 62, 76, 22, 3, acc)}
  ${box(172, 58, 84, 26, 3, acc)}
  ${box(266, 62, 74, 22, 3, acc)}
  ${stroke('M96 62v22M186 58v26M280 62v22', 1, 'opacity="0.4"')}
  <!-- pressure hull -->
  ${box(108, 102, 174, 54, 27, hull)}
  ${stroke('M130 102v54M286 102v54', T, 'opacity="0.55"')}
  ${disk(300, 129, 18, panel, S)}
  <circle cx="300" cy="129" r="9" fill="none" stroke="${line}" stroke-width="${T}"/>
  ${dot(300, 129, 4.4, led)}
  <!-- camera dome -->
  ${stroke('M312 118a16 16 0 0 1 0 22', T, 'opacity="0.8"')}
  <!-- tool basket -->
  ${box(150, 178, 92, 18, 2, panel, T)}
  ${stroke('M160 178v-8M232 178v-8', 1, 'opacity="0.5"')}
  ${dot(170, 187, 3.4, led)}
  ${box(196, 168, 22, 10, 1, dark, T)}
  <!-- thrusters -->
  ${thruster(96, 206, 21, 'v')}
  ${thruster(334, 206, 21, 'v')}
  ${thruster(64, 128, 19, 'h')}
  ${thruster(366, 128, 19, 'h')}
  <!-- manipulator -->
  ${arm ? `
    ${stroke('M124 168l-22 20', 5, 'opacity="0.95"')}
    ${disk(124, 168, 7, panel, T)}
    ${stroke('M102 188l-16 14', 5)}
    ${disk(102, 188, 5.4, panel, T)}
    <path d="M86 202l-10 8M86 202l7 10" fill="none" stroke="${line}" stroke-width="3" stroke-linecap="round"/>
    ${dot(124, 168, 2.2, acc)}
  ` : ''}
  <!-- lights -->
  ${box(338, 100, 14, 10, 2, panel, T)}
  ${dot(352, 105, 3.2, led)}
  ${box(338, 148, 14, 10, 2, panel, T)}
  ${dot(352, 153, 3.2, led)}
  <!-- skids -->
  ${stroke('M86 218h84M250 218h84', 3)}
  ${stroke('M104 198v20M160 198v20M260 198v20M316 198v20', 1, 'opacity="0.55"')}
  ${beacon(112, 58, 3)}
  <text x="196" y="140" font-family="Commit Mono, monospace" font-size="11" letter-spacing="2" fill="${line}" opacity="0.75">KR</text>
  <text x="336" y="62" font-family="Commit Mono, monospace" font-size="8" letter-spacing="1.4" fill="${line}" opacity="0.6">${uid}</text>`;
}

function inspection({ uid, accent: acc = accent }) {
  return `
  <!-- inspection-class torpedo -->
  ${stroke('M78 92h250a24 24 0 0 1 0 48H78a24 24 0 0 1 0-48z', S, `fill="${hull}"`)}
  ${stroke('M328 100h22l18 16-18 16h-22', S, `fill="${panel}"`)}
  ${stroke('M110 92v48M240 92v48', T, 'opacity="0.4"')}
  ${stroke('M330 116h34', T)}
  ${dot(356, 116, 3.4)}
  <!-- trim cage -->
  ${stroke('M84 84h236M84 148h236', T, 'opacity="0.6"')}
  ${stroke('M84 84l-8-10M320 84l8-10M84 148l-8 10M320 148l8 10', T, 'opacity="0.6"')}
  ${box(120, 70, 58, 14, 2, acc)}
  ${box(212, 70, 58, 14, 2, acc)}
  <!-- thrusters -->
  ${thruster(132, 178, 17, 'v')}
  ${thruster(270, 178, 17, 'v')}
  ${thruster(80, 116, 16, 'h')}
  <!-- sonar + camera -->
  ${sensorPod(196, 168, 30, 14)}
  ${stroke('M92 116h18', T)}
  <circle cx="86" cy="116" r="6" fill="none" stroke="${line}" stroke-width="${T}"/>
  <!-- tether -->
  ${stroke('M180 84c0-12 10-18 22-18', 2.4, 'opacity="0.8"')}
  ${beacon(96, 72, 2.6)}
  <text x="150" y="126" font-family="Commit Mono, monospace" font-size="9" letter-spacing="1.6" fill="${line}" opacity="0.7">${uid}</text>
  ${stroke('M98 156h120', 1, 'opacity="0.25"')}`;
}

function intervention({ uid, accent: acc = accent }) {
  return `
  <!-- intervention-class, twin arm -->
  ${stroke('M60 74h300v128H60z', S)}
  ${stroke('M60 74l40 128M360 74l-40 128', T, 'opacity="0.4"')}
  ${stroke('M60 118h300M60 158h300', 1, 'opacity="0.3"')}
  ${box(74, 56, 90, 18, 2, acc)}
  ${box(180, 52, 90, 22, 2, acc)}
  ${box(286, 56, 62, 18, 2, acc)}
  <!-- hull stack -->
  ${box(120, 92, 150, 44, 20, hull)}
  ${box(150, 142, 96, 22, 3, panel, T)}
  ${stroke('M150 148h96M150 158h96', 1, 'opacity="0.5"')}
  <!-- twin manipulators -->
  ${stroke('M120 134l-24 16', 5)}
  ${stroke('M96 150l-16 16', 5)}
  <path d="M80 166l-12 6M80 166l4 12" fill="none" stroke="${line}" stroke-width="3" stroke-linecap="round"/>
  ${disk(120, 134, 6.4, panel, T)}
  ${disk(96, 150, 4.6, panel, T)}
  ${stroke('M142 168l-14 20', 5)}
  ${stroke('M128 188l-4 18', 5)}
  <path d="M124 206l-8 8M124 206l8 8" fill="none" stroke="${line}" stroke-width="3" stroke-linecap="round"/>
  ${disk(142, 168, 5.4, panel, T)}
  ${disk(128, 188, 4.2, panel, T)}
  <!-- camera + lights -->
  ${disk(292, 112, 16, panel, S)}
  ${dot(292, 112, 5, led)}
  ${box(302, 140, 16, 12, 2, panel, T)}
  ${dot(318, 146, 3.4)}
  <!-- thrusters -->
  ${thruster(84, 196, 20, 'v')}
  ${thruster(340, 196, 20, 'v')}
  ${thruster(56, 120, 17, 'h')}
  ${thruster(366, 120, 17, 'h')}
  ${stroke('M76 216h116M240 216h104', 3)}
  ${beacon(330, 56, 3)}
  <text x="150" y="120" font-family="Commit Mono, monospace" font-size="11" letter-spacing="2" fill="${line}" opacity="0.7">${uid}</text>`;
}

function glider({ uid, accent: acc = accent }) {
  return `
  <!-- autonomous glider -->
  ${stroke('M54 132c34-16 96-22 168-22s128 8 156 22c-28 14-84 22-156 22S88 148 54 132z', S, `fill="${hull}"`)}
  ${stroke('M120 110c30 12 130 12 168 0', T, 'opacity="0.4"')}
  <!-- wings -->
  ${stroke('M168 120L96 62l18-4 78 50', S, `fill="${panel}"`)}
  ${stroke('M252 120l72-58-18-4-72 50', S, `fill="${panel}"`)}
  ${stroke('M168 146l-64 44 16 4 62-38', S, `fill="${panel}"`)}
  <!-- tail -->
  ${stroke('M48 132l-22-26 4 26-4 26z', S, `fill="${panel}"`)}
  ${dot(30, 110, 2.4, acc)}
  <!-- nose sensor -->
  ${disk(376, 132, 8, panel, T)}
  ${dot(376, 132, 3)}
  <!-- antenna -->
  ${stroke('M300 116v-34', 1.6)}
  ${beacon(300, 78, 2.4)}
  <!-- small vector thruster -->
  ${stroke('M330 138l14 6-14 6', 1.6)}
  ${box(200, 108, 56, 8, 3, acc, T)}
  <text x="196" y="186" font-family="Commit Mono, monospace" font-size="9" letter-spacing="1.6" fill="${line}" opacity="0.6">${uid}</text>`;
}

function crawler({ uid, accent: acc = accent }) {
  return `
  <!-- resident crawler -->
  ${box(112, 96, 196, 46, 6, hull)}
  <!-- tracks -->
  <rect x="100" y="150" width="220" height="42" rx="21" fill="${dark}" stroke="${line}" stroke-width="${S}"/>
  ${[130, 164, 198, 232, 266, 296].map((x) => `<circle cx="${x}" cy="171" r="11" fill="none" stroke="${line}" stroke-width="${T}"/><circle cx="${x}" cy="171" r="3" fill="${line}" opacity="0.8"/>`).join('')}
  ${stroke('M100 158h220M100 184h220', 1, 'opacity="0.5"')}
  <!-- dome -->
  <path d="M178 96a32 32 0 0 1 64 0z" fill="${panel}" stroke="${line}" stroke-width="${S}"/>
  <circle cx="210" cy="86" r="8" fill="none" stroke="${line}" stroke-width="${T}"/>
  ${dot(210, 86, 3.4, led)}
  <!-- instrument mast -->
  ${stroke('M272 96v-26', 2)}
  ${box(260, 54, 30, 16, 2, panel, T)}
  ${beacon(275, 44, 2.6)}
  <!-- arm -->
  ${stroke('M112 118l-26 10', 5)}
  ${stroke('M86 128l-18 14', 5)}
  <path d="M68 142l-12 8M68 142l2 13" fill="none" stroke="${line}" stroke-width="3" stroke-linecap="round"/>
  ${dot(112, 118, 2.4, acc)}
  <!-- float -->
  ${box(150, 88, 62, 10, 3, acc, T)}
  ${sensorPod(320, 118, 26, 16)}
  <text x="200" y="122" font-family="Commit Mono, monospace" font-size="9" letter-spacing="1.6" fill="${line}" opacity="0.65">${uid}</text>`;
}

function survey({ uid, accent: acc = accent }) {
  return `
  <!-- survey sphere -->
  <circle cx="212" cy="128" r="52" fill="${hull}" stroke="${line}" stroke-width="${S}"/>
  <circle cx="212" cy="128" r="52" fill="none" stroke="${line}" stroke-width="${T}" opacity="0.4" stroke-dasharray="3 6"/>
  ${stroke('M160 128h104', T, 'opacity="0.5"')}
  ${stroke('M212 76v104', T, 'opacity="0.25"')}
  <path d="M178 92a52 52 0 0 1 68 0" fill="none" stroke="${accent}" stroke-width="3"/>
  <!-- dome -->
  ${disk(264, 128, 18, panel, S)}
  ${dot(264, 128, 6, led)}
  <circle cx="264" cy="128" r="12" fill="none" stroke="${line}" stroke-width="${T}" opacity="0.6"/>
  <!-- pods -->
  ${thruster(170, 78, 15, 'v')}
  ${thruster(254, 78, 15, 'v')}
  ${thruster(170, 178, 15, 'v')}
  ${thruster(254, 178, 15, 'v')}
  ${thruster(148, 128, 14, 'h')}
  <!-- skid + payload -->
  ${stroke('M176 188h72', 3)}
  ${box(190, 176, 44, 12, 2, acc, T)}
  ${beacon(212, 68, 2.6)}
  ${stroke('M212 76v-16', 1.6)}
  <text x="196" y="132" font-family="Commit Mono, monospace" font-size="9" letter-spacing="1.4" fill="${line}" opacity="0.65">${uid}</text>`;
}

const CHASSIS = { work, inspection, intervention, glider, crawler, survey };

/**
 * @param {object} spec  { chassis, uid, accent, arm }
 * @returns {string} inline SVG markup, transparent background
 */
export function buildRov(spec = {}) {
  const { chassis = 'work', uid = 'KR-000', accent: acc } = spec;
  const build = CHASSIS[chassis] || work;
  return `<svg class="rv-svg" viewBox="0 0 420 260" role="img" aria-label="${spec.label || 'ROV cutaway drawing'}" preserveAspectRatio="xMidYMid meet">
    <title>${spec.label || 'ROV cutaway drawing'}</title>
    ${build({ uid, accent: acc })}
  </svg>`;
}

export { CHASSIS };
