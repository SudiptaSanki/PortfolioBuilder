/* ==========================================================================
   DRAVA HYDRO — the register: sixteen cutouts
   Each artist returns a background-less SVG drawing on a 240 × 200 field.
   ========================================================================== */

const S = '#8fb0b9';
const C = '#06b6d4';
const A = '#f59e0b';

const tick = (x, y, r = 3, c = C) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="1"/>`;

const dim = (x1, y1, x2, y2, label) => `
  <g stroke="${S}" stroke-width=".8" opacity=".7">
    <path d="M${x1} ${y1}L${x2} ${y2}"/>
    <path d="M${x1 - 3} ${y1 - 3}l6 6M${x1 + 3} ${y1 - 3}l-6 6"/>
    <path d="M${x2 - 3} ${y2 - 3}l6 6M${x2 + 3} ${y2 - 3}l-6 6"/>
  </g>
  ${label ? `<text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 - 6}" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="7" letter-spacing="1" fill="${S}">${label}</text>` : ''}`;

/* ------------------------------------------------------------------ blades */
function bladePlan(bladePath, count, label) {
  const blades = Array.from({ length: count }, (_, i) =>
    `<path d="${bladePath}" transform="rotate(${(360 / count) * i} 120 100)"/>`).join('');
  return `<svg viewBox="0 0 240 200" role="img" aria-label="${label}">
    <g fill="none" stroke="${S}" stroke-width="1" opacity=".55">
      <circle cx="120" cy="100" r="84" stroke-dasharray="2 6"/>
      <circle cx="120" cy="100" r="74" opacity=".55"/>
    </g>
    <g fill="rgba(6,182,212,.10)" stroke="${C}" stroke-width="1.2">${blades}</g>
    <circle cx="120" cy="100" r="16" fill="rgba(8,33,39,.9)" stroke="${S}" stroke-width="1.2"/>
    <circle cx="120" cy="100" r="5" fill="${C}"/>
    <path d="M120 8v12M120 180v12M28 100h12M200 100h12" stroke="${S}" stroke-width="1" opacity=".6"/>
    <text x="120" y="196" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="7" letter-spacing="2" fill="${S}" opacity=".8">${count} × BLADE</text>
  </svg>`;
}

export const artBlade5 = () =>
  bladePlan('M120 100C112 72 126 50 156 42C164 68 148 92 120 100Z', 5, 'Plan of a five-blade Kaplan runner');
export const artBlade4 = () =>
  bladePlan('M120 100C108 70 128 46 162 38C172 66 152 94 120 100Z', 4, 'Plan of a four-blade Kaplan runner');

export const artBladeSection = () => `<svg viewBox="0 0 240 200" role="img" aria-label="Aerofoil section of a Kaplan blade with chord and camber">
  <g fill="none" stroke="${S}" stroke-width="1" opacity=".5">
    <path d="M24 148h192M24 60h192" stroke-dasharray="2 7"/>
    <path d="M24 148v-4M216 148v-4M24 60v4M216 60v-4"/>
  </g>
  <path d="M46 112C76 74 150 66 198 96C160 124 84 132 46 112Z" fill="rgba(6,182,212,.10)" stroke="${C}" stroke-width="1.5"/>
  <path d="M46 112C90 100 150 98 198 96" stroke="${S}" stroke-width=".8" stroke-dasharray="3 4" opacity=".8"/>
  <g stroke="${A}" stroke-width="1" fill="none">
    <path d="M46 112l-14-10M46 112l-14 10"/>
    <path d="M198 96l14-8M198 96l14 8" opacity=".8"/>
  </g>
  <g font-family="'Commit Mono', monospace" font-size="7" letter-spacing="1.4" fill="${S}">
    <text x="20" y="138">LE</text><text x="200" y="86">TE</text>
    <text x="120" y="120" text-anchor="middle" fill="${C}">CAMBER</text>
  </g>
  ${dim(46, 168, 198, 168, 'CHORD 412 mm')}
  <g stroke="${S}" opacity=".5" fill="none">
    <path d="M60 132l-6 16M74 130l-6 16M88 128l-6 16M102 126l-6 16M116 124l-6 16M130 123l-6 16M144 122l-6 16M158 122l-6 16M172 124l-6 16" stroke-width=".7"/>
  </g>
</svg>`;

export const artBladeRoot = () => `<svg viewBox="0 0 240 200" role="img" aria-label="Blade root in section: hub wall, blade plate and fillet weld">
  <rect x="44" y="30" width="26" height="140" fill="rgba(143,176,185,.08)" stroke="${S}" stroke-width="1.3"/>
  <g stroke="${S}" stroke-width=".7" opacity=".55">
    <path d="M48 36l18 14M48 62l18 14M48 88l18 14M48 114l18 14M48 140l18 14"/>
  </g>
  <path d="M70 86h122l6 12-6 12H70Z" fill="rgba(6,182,212,.1)" stroke="${C}" stroke-width="1.5"/>
  <path d="M70 86c12 0 20 4 26 12s14 12 26 12" fill="none" stroke="${A}" stroke-width="1.2" stroke-dasharray="4 4"/>
  <path d="M70 86c8 2 12 7 12 12" fill="none" stroke="${A}" stroke-width="3"/>
  <path d="M128 98h58" stroke="${S}" stroke-width=".8" stroke-dasharray="2 4" opacity=".7"/>
  <g font-family="'Commit Mono', monospace" font-size="7" letter-spacing="1.3" fill="${S}">
    <text x="40" y="188">HUB</text>
    <text x="150" y="80">BLADE</text>
    <text x="108" y="124" fill="${A}">FILLET R 24</text>
  </g>
  ${dim(70, 176, 198, 176, 'ROOT CHORD 128')}
  ${tick(198, 44)}${tick(84, 44)}
</svg>`;

/* ------------------------------------------------------------ wicket gates */
export const artGateAero = () => `<svg viewBox="0 0 240 200" role="img" aria-label="A single wicket gate aerofoil with stem and lever">
  <path d="M104 42c18 0 30 22 30 58s-12 58-30 58-30-22-30-58 12-58 30-58Z" fill="rgba(6,182,212,.1)" stroke="${C}" stroke-width="1.5"/>
  <path d="M104 56c10 0 18 18 18 44s-8 44-18 44" fill="none" stroke="${S}" stroke-width=".8" stroke-dasharray="3 5" opacity=".8"/>
  <path d="M104 42V18M104 158v20" stroke="${S}" stroke-width="1.4"/>
  <circle cx="104" cy="18" r="5" fill="none" stroke="${S}" stroke-width="1.2"/>
  <path d="M104 18l30-10" stroke="${A}" stroke-width="1.4"/>
  <circle cx="136" cy="7" r="4" fill="none" stroke="${A}" stroke-width="1.2"/>
  <g fill="${S}" opacity=".8">
    <circle cx="120" cy="96" r="2.2"/><circle cx="120" cy="122" r="2.2"/>
  </g>
  ${dim(150, 42, 150, 158, '820')}
  <g font-family="'Commit Mono', monospace" font-size="7" letter-spacing="1.4" fill="${S}">
    <text x="30" y="102">GATE</text><text x="30" y="114" opacity=".7">16 PER RING</text>
  </g>
</svg>`;

export const artGateRing = () => {
  const gates = Array.from({ length: 16 }, (_, i) => {
    const a = (360 / 16) * i;
    return `<g transform="rotate(${a} 120 100)">
      <path d="M120 26c4 0 6 6 6 14s-2 14-6 14-6-6-6-14 2-14 6-14Z" fill="rgba(6,182,212,.12)" stroke="${C}" stroke-width="1"/>
      <path d="M120 40l-10 8" stroke="${S}" stroke-width=".8" opacity=".8"/>
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 240 200" role="img" aria-label="Ring of sixteen wicket gates around the runner">
    <circle cx="120" cy="100" r="82" fill="none" stroke="${S}" stroke-width="1" opacity=".5"/>
    <circle cx="120" cy="100" r="52" fill="none" stroke="${S}" stroke-width="1" opacity=".6" stroke-dasharray="3 5"/>
    <circle cx="120" cy="100" r="30" fill="none" stroke="${S}" stroke-width="1" opacity=".45"/>
    ${gates}
    <circle cx="120" cy="100" r="5" fill="${C}"/>
    <path d="M120 100L196 52" stroke="${A}" stroke-width="1" stroke-dasharray="4 4"/>
    <text x="150" y="86" font-family="'Commit Mono', monospace" font-size="8" fill="${A}">24°</text>
    <text x="120" y="194" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="7" letter-spacing="2" fill="${S}" opacity=".8">GATE CIRCLE Ø 4 900</text>
  </svg>`;
};

export const artGateArm = () => `<svg viewBox="0 0 240 200" role="img" aria-label="Gate lever arm and servomotor linkage">
  <g fill="none" stroke="${S}" stroke-width="1.3">
    <path d="M44 100h96l34-34"/>
    <circle cx="44" cy="100" r="14"/>
    <circle cx="44" cy="100" r="4" fill="${C}" stroke="none"/>
    <circle cx="174" cy="66" r="9"/>
  </g>
  <path d="M174 66l22-22" stroke="${A}" stroke-width="1.4"/>
  <rect x="192" y="30" width="26" height="14" rx="2" fill="none" stroke="${S}" stroke-width="1.1"/>
  <path d="M52 100h80" stroke="${C}" stroke-width="6" opacity=".18"/>
  <g fill="none" stroke="${S}" stroke-width=".8" opacity=".6">
    <path d="M44 126v16M160 66v-16"/>
    <path d="M30 134h28M150 58h20" stroke-dasharray="2 3"/>
  </g>
  <g font-family="'Commit Mono', monospace" font-size="7" letter-spacing="1.2" fill="${S}">
    <text x="40" y="152">PIVOT</text><text x="196" y="60" fill="${A}">SERVO</text>
  </g>
  ${dim(60, 100, 160, 100, 'ARM 620')}
</svg>`;

export const artGateBush = () => `<svg viewBox="0 0 240 200" role="img" aria-label="Gate bush housing in section with bolts">
  <g fill="none" stroke="${S}" stroke-width="1.2">
    <circle cx="120" cy="96" r="62"/>
    <circle cx="120" cy="96" r="48"/>
    <circle cx="120" cy="96" r="24"/>
    <circle cx="120" cy="96" r="14" stroke="${C}"/>
  </g>
  <g fill="${S}" opacity=".8">
    ${Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i;
      return `<circle cx="${(120 + Math.cos(a) * 55).toFixed(1)}" cy="${(96 + Math.sin(a) * 55).toFixed(1)}" r="2.6"/>`;
    }).join('')}
  </g>
  <path d="M120 96l30-34" stroke="${C}" stroke-width="1"/>
  <path d="M120 158v20" stroke="${S}" stroke-width="1.2"/>
  <g font-family="'Commit Mono', monospace" font-size="7" letter-spacing="1.2" fill="${S}">
    <text x="120" y="192" text-anchor="middle">BRONZE BUSH · GREASE 2</text>
  </g>
  <path d="M46 40h20M46 40v8M206 40h-20M206 40v8" stroke="${S}" stroke-width=".8" opacity=".6"/>
</svg>`;

/* -------------------------------------------------------------- draft tube */
export const artDraftCone = () => `<svg viewBox="0 0 240 200" role="img" aria-label="Conical draft tube in section with flow arrows">
  <path d="M86 26h68l40 96v28H46v-28Z" fill="rgba(6,182,212,.06)" stroke="${C}" stroke-width="1.4"/>
  <path d="M120 26v124" stroke="${S}" stroke-width=".9" stroke-dasharray="4 5" opacity=".7"/>
  <g stroke="${A}" stroke-width="1.2" fill="none">
    <path d="M120 40v40M120 96v34"/>
    <path d="M114 74l6 8 6-8M114 124l6 8 6-8"/>
  </g>
  <g fill="none" stroke="${S}" stroke-width=".8" opacity=".65">
    <path d="M66 150h108M66 158h108M66 166h108"/>
  </g>
  <path d="M46 150h148" stroke="${S}" stroke-width="1.2"/>
  ${dim(86, 18, 154, 18, 'Ø 1 250')}
  ${dim(46, 176, 194, 176, 'Ø 2 100')}
  <text x="120" y="196" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="7" letter-spacing="1.6" fill="${S}" opacity=".8">7° CONE · 2 400 LONG</text>
</svg>`;

export const artDraftElbow = () => `<svg viewBox="0 0 240 200" role="img" aria-label="Elbow draft tube, side profile">
  <path d="M70 24v58c0 26 18 44 44 44h76" fill="none" stroke="${C}" stroke-width="1.5"/>
  <path d="M104 24v56c0 18 12 30 30 30h56" fill="none" stroke="${C}" stroke-width="1.5"/>
  <path d="M70 24h34M70 24v58M104 24v56" stroke="${S}" stroke-width="1" opacity=".7"/>
  <path d="M87 24v58c0 22 15 37 37 37h66" stroke="${S}" stroke-width=".9" stroke-dasharray="4 5" opacity=".6" fill="none"/>
  <g fill="none" stroke="${S}" stroke-width="1" opacity=".55">
    <path d="M60 24h-14M60 82h-14M190 126h14"/>
    <path d="M46 16v16M46 74v16" stroke-dasharray="2 3"/>
  </g>
  <g stroke="${A}" stroke-width="1.1" fill="none">
    <path d="M92 40v34M92 82c0 16 10 26 26 26h40"/>
    <path d="M86 68l6 8 6-8M152 108l8 6-8 6"/>
  </g>
  <text x="120" y="182" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="7" letter-spacing="1.6" fill="${S}" opacity=".8">ELBOW · β 62°</text>
</svg>`;

export const artDraftLiner = () => `<svg viewBox="0 0 240 200" role="img" aria-label="Draft tube steel liner plate with stiffener ribs">
  <path d="M40 34h160v132H40Z" fill="rgba(6,182,212,.05)" stroke="${C}" stroke-width="1.3"/>
  <g stroke="${S}" stroke-width="1" opacity=".8">
    <path d="M40 74h160M40 116h160M40 152h160"/>
    <path d="M84 34v132M120 34v132M156 34v132" stroke-dasharray="3 6" opacity=".6"/>
  </g>
  <g fill="${S}">
    ${[[54, 50], [100, 50], [136, 50], [172, 50], [54, 90], [100, 90], [136, 90], [172, 90], [54, 132], [100, 132], [136, 132], [172, 132]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}
  </g>
  <path d="M40 74l44-40" stroke="${A}" stroke-width="1.2" opacity=".85"/>
  <text x="52" y="72" font-family="'Commit Mono', monospace" font-size="7" fill="${A}">RIB</text>
  ${dim(40, 182, 200, 182, '1 840 × 1 240')}
</svg>`;

export const artDraftPier = () => `<svg viewBox="0 0 240 200" role="img" aria-label="Draft tube pier in section with water level">
  <path d="M96 30h48l14 128H82Z" fill="rgba(6,182,212,.07)" stroke="${C}" stroke-width="1.4"/>
  <path d="M30 158h180" stroke="${S}" stroke-width="1.2"/>
  <g stroke="${S}" stroke-width=".7" opacity=".5">
    <path d="M84 166l12 20M104 166l8 20M124 166l4 20M144 166l-4 20"/>
  </g>
  <path d="M30 56c30-8 60 8 90 0s60-8 90 0" fill="none" stroke="${C}" stroke-width="1" stroke-dasharray="5 5" opacity=".7"/>
  <path d="M30 56v-16M210 56v-16" stroke="${S}" stroke-width=".8" opacity=".5"/>
  <text x="120" y="50" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="7" letter-spacing="1.4" fill="${C}">TAILWATER 178.4</text>
  <text x="120" y="112" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="7" letter-spacing="1.4" fill="${S}" opacity=".85">PIER</text>
  <g stroke="${A}" stroke-width="1" fill="none" opacity=".9">
    <path d="M150 78v46M144 118l6 8 6-8"/>
  </g>
  ${dim(82, 176, 158, 176, '760')}
</svg>`;

/* ------------------------------------------------------------- thrust parts */
export const artThrustPad = () => `<svg viewBox="0 0 240 200" role="img" aria-label="Tilting thrust bearing pad with oil groove">
  <path d="M46 132l34-52 96-22 18 26-40 62-96 12Z" fill="rgba(6,182,212,.08)" stroke="${C}" stroke-width="1.4"/>
  <path d="M80 80l96-22 18 26-96 22Z" fill="rgba(240,246,250,.05)" stroke="${S}" stroke-width="1"/>
  <path d="M64 118c26 16 66 18 110 2" fill="none" stroke="${A}" stroke-width="1.2" stroke-dasharray="5 4"/>
  <g fill="none" stroke="${S}" stroke-width="1" opacity=".7">
    <path d="M108 92l6 8M128 88l6 8M148 84l6 8M168 80l6 8"/>
    <circle cx="152" cy="118" r="4"/>
  </g>
  <text x="120" y="172" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="7" letter-spacing="1.6" fill="${S}" opacity=".85">BABBITT · 38 mm</text>
  ${dim(46, 148, 154, 148, 'PAD 210')}
</svg>`;

export const artThrustRing = () => {
  const pads = Array.from({ length: 8 }, (_, i) => {
    const a = (360 / 8) * i;
    return `<path d="M120 30l20 10-6 20-22-2-4-18Z" transform="rotate(${a} 120 100)" fill="rgba(6,182,212,.1)" stroke="${C}" stroke-width="1"/>`;
  }).join('');
  return `<svg viewBox="0 0 240 200" role="img" aria-label="Thrust bearing ring with eight tilting pads">
    <circle cx="120" cy="100" r="70" fill="none" stroke="${S}" stroke-width="1.1"/>
    <circle cx="120" cy="100" r="40" fill="none" stroke="${S}" stroke-width="1.1" stroke-dasharray="2 4"/>
    ${pads}
    <circle cx="120" cy="100" r="8" fill="none" stroke="${C}" stroke-width="1.2"/>
    <path d="M120 100v-70" stroke="${S}" stroke-width=".8" stroke-dasharray="3 4" opacity=".6"/>
    <text x="120" y="192" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="7" letter-spacing="1.8" fill="${S}" opacity=".8">8 PADS · Ø 1 100</text>
  </svg>`;
};

export const artGuideBearing = () => {
  const shoes = Array.from({ length: 4 }, (_, i) => {
    const a = 90 * i;
    return `<path d="M120 42c14 0 24 14 24 30s-10 28-24 28-24-12-24-28 10-30 24-30Z" transform="rotate(${a} 120 100)" fill="rgba(6,182,212,.1)" stroke="${C}" stroke-width="1.1"/>`;
  }).join('');
  return `<svg viewBox="0 0 240 200" role="img" aria-label="Guide bearing with four shoes around the shaft">
    <circle cx="120" cy="100" r="86" fill="none" stroke="${S}" stroke-width="1" opacity=".5"/>
    <circle cx="120" cy="100" r="52" fill="none" stroke="${S}" stroke-width="1" opacity=".7"/>
    ${shoes}
    <circle cx="120" cy="100" r="16" fill="none" stroke="${S}" stroke-width="1.2"/>
    <circle cx="120" cy="100" r="6" fill="${C}"/>
    <g stroke="${A}" stroke-width="1" fill="none">
      <path d="M120 186v-26M114 168l6-8 6 8"/>
    </g>
    <text x="120" y="196" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="7" letter-spacing="1.6" fill="${S}" opacity=".8">4 SHOES · OIL LIFT</text>
  </svg>`;
};

export const artShaftSeal = () => `<svg viewBox="0 0 240 200" role="img" aria-label="Shaft seal cartridge in half section">
  <g fill="none" stroke="${S}" stroke-width="1.1">
    <path d="M36 62h30v76H36M204 62h-30v76h30"/>
    <path d="M66 72h26v56H66M174 72h-26v56h26"/>
    <path d="M92 82h26v36H92M148 82h-26v36h26"/>
  </g>
  <rect x="108" y="34" width="24" height="132" fill="rgba(6,182,212,.08)" stroke="${C}" stroke-width="1.3"/>
  <g stroke="${A}" stroke-width="1" fill="none" opacity=".9">
    <path d="M74 118h14M74 130h14M152 118h14M152 130h14"/>
  </g>
  <g font-family="'Commit Mono', monospace" font-size="7" letter-spacing="1.2" fill="${S}">
    <text x="36" y="42">HOUSING</text>
    <text x="204" y="42" text-anchor="end">SHAFT Ø 260</text>
    <text x="120" y="186" text-anchor="middle" fill="${C}">CARBON FACE · 0.02 mm</text>
  </g>
  ${dim(36, 154, 204, 154, '')}
</svg>`;

/* --------------------------------------------------------------- records */
export const PARTS = [
  {
    id: 'RB-01', code: 'RB-01', name: 'K-5 runner blade', family: 'blade', familyLabel: 'Blade',
    dia: [700, 1000], head: [4, 18], mass: '240 kg', material: '1.4313', finish: 'Hand-dressed LE',
    note: 'The standard five-blade casting for the main stem: a broad, twisted aerofoil that holds efficiency from 40 to 110 per cent of design flow.',
    art: artBlade5
  },
  {
    id: 'RB-02', code: 'RB-02', name: 'K-4 runner blade', family: 'blade', familyLabel: 'Blade',
    dia: [450, 700], head: [2, 9], mass: '118 kg', material: '1.4313', finish: 'Machined, polished',
    note: 'Four-blade pattern for small weirs and canals, where a wider flow window matters more than peak efficiency at one point.',
    art: artBlade4
  },
  {
    id: 'RB-03', code: 'RB-03', name: 'Blade section — 412 chord', family: 'blade', familyLabel: 'Blade',
    dia: [450, 1000], head: [2, 18], mass: '—', material: '1.4313', finish: 'Cambers per profile',
    note: 'The aerofoil section every Drava blade is cut from, drawn at the mean radius with its camber line and chord. Supplied as a tracing for site inspection.',
    art: artBladeSection
  },
  {
    id: 'RB-04', code: 'RB-04', name: 'Blade root & fillet', family: 'blade', familyLabel: 'Blade',
    dia: [600, 1000], head: [6, 18], mass: '—', material: '1.4313', finish: 'GTAW, ground flush',
    note: 'Root detail where the blade meets the hub. The 24 mm fillet is welded and ground flush, then dye-penetrant tested on every blade.',
    art: artBladeRoot
  },
  {
    id: 'RB-05', code: 'WG-05', name: 'Wicket gate aerofoil', family: 'gate', familyLabel: 'Wicket gate',
    dia: [450, 1000], head: [2, 18], mass: '64 kg', material: '1.4313', finish: 'Ground faces',
    note: 'A single gate, 820 mm tall, with its stem and lever. Sixteen of these meter the water into the runner and set the machine output.',
    art: artGateAero
  },
  {
    id: 'RB-06', code: 'WG-06', name: 'Gate circle assembly', family: 'gate', familyLabel: 'Wicket gate',
    dia: [600, 1000], head: [4, 18], mass: '1.1 t', material: '1.4313', finish: 'Bench-set',
    note: 'The full ring of sixteen gates on a 4 900 mm gate circle, linked through one regulating ring so a single servomotor moves them together.',
    art: artGateRing
  },
  {
    id: 'RB-07', code: 'WG-07', name: 'Gate lever & linkage', family: 'gate', familyLabel: 'Wicket gate',
    dia: [450, 800], head: [2, 12], mass: '28 kg', material: 'S355', finish: 'Painted, 120 µm',
    note: 'Lever arm and link from the regulating ring to a gate stem. The arm is keyed and pinned, with a shear pin above the operating torque.',
    art: artGateArm
  },
  {
    id: 'RB-08', code: 'WG-08', name: 'Gate bush housing', family: 'gate', familyLabel: 'Wicket gate',
    dia: [450, 1000], head: [2, 18], mass: '19 kg', material: 'Bronze / 1.4313', finish: 'Line-bored',
    note: 'Self-lubricating bronze bush in its stainless housing, with a grease gallery to the bearing face and a sealed top cover.',
    art: artGateBush
  },
  {
    id: 'RB-09', code: 'DT-09', name: 'Conical draft tube', family: 'draft', familyLabel: 'Draft tube',
    dia: [450, 700], head: [2, 8], mass: '410 kg', material: 'S355 / epoxy', finish: 'Coal-tar epoxy',
    note: 'A straight 7° cone that recovers the exit velocity from the runner and returns it to the tailwater. Two internal inspection hatches.',
    art: artDraftCone
  },
  {
    id: 'RB-10', code: 'DT-10', name: 'Elbow draft tube', family: 'draft', familyLabel: 'Draft tube',
    dia: [700, 1000], head: [8, 18], mass: '1.8 t', material: 'S355 / 1.4313 liner', finish: 'Epoxy, 400 µm',
    note: 'A 62° elbow for deeper settings, with a stainless liner at the runner exit where the water turns hardest. Fabricated in four lifts.',
    art: artDraftElbow
  },
  {
    id: 'RB-11', code: 'DT-11', name: 'Draft tube liner', family: 'draft', familyLabel: 'Draft tube',
    dia: [600, 1000], head: [4, 18], mass: '620 kg', material: '1.4313', finish: 'Pickled, passivated',
    note: 'The upper liner that sees the fastest water: 1 840 × 1 240 plates, rolled to the tube profile and stiffened on the outside only.',
    art: artDraftLiner
  },
  {
    id: 'RB-12', code: 'DT-12', name: 'Draft tube pier', family: 'draft', familyLabel: 'Draft tube',
    dia: [450, 1000], head: [2, 14], mass: '2.4 t', material: 'Concrete / S355', finish: 'Fair-faced',
    note: 'The centre pier that splits the flow under the runner and carries the draft tube gate guides. Cast in place, faced in steel.',
    art: artDraftPier
  },
  {
    id: 'RB-13', code: 'TB-13', name: 'Tilting thrust pad', family: 'bearing', familyLabel: 'Thrust bearing',
    dia: [600, 1000], head: [6, 18], mass: '34 kg', material: 'Babbitt on steel', finish: 'Scraped to 0.02 mm',
    note: 'A single tilting pad carrying the whole axial load of the runner and generator. The babbitt face is hand-scraped to a 0.02 mm seat.',
    art: artThrustPad
  },
  {
    id: 'RB-14', code: 'TB-14', name: 'Thrust ring — 8 pads', family: 'bearing', familyLabel: 'Thrust bearing',
    dia: [450, 1000], head: [4, 18], mass: '760 kg', material: 'Steel / babbitt', finish: 'Line-bored',
    note: 'Eight pads on a 1 100 mm ring, each on its own pivot so it can tilt with the load. Oil is fed to every pad through the ring.',
    art: artThrustRing
  },
  {
    id: 'RB-15', code: 'GB-15', name: 'Guide bearing — 4 shoes', family: 'bearing', familyLabel: 'Guide bearing',
    dia: [700, 1000], head: [10, 18], mass: '190 kg', material: 'Bronze / steel', finish: 'Hand-scraped',
    note: 'Four radial shoes that hold the shaft on its centreline, with an oil lift on start and a clearance of 0.12 mm cold.',
    art: artGuideBearing
  },
  {
    id: 'RB-16', code: 'SS-16', name: 'Shaft seal cartridge', family: 'bearing', familyLabel: 'Shaft seal',
    dia: [450, 1000], head: [2, 16], mass: '52 kg', material: 'Bronze / carbon', finish: 'Lapped 0.02 mm',
    note: 'A carbon face seal that keeps the headwater out of the generator pit. The face is lapped flat to two hundredths of a millimetre.',
    art: artShaftSeal
  }
];
