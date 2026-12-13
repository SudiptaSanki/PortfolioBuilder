/* Borealis Railworks — grade instrumentation data.
   Ten kilometre rows of the Nordfjell climb against sixteen rail states,
   from dry rail to black ice. Values are engineering estimates. */

export const KM = [0.0, 4.6, 9.2, 13.8, 18.4, 23.0, 27.6, 32.2, 36.8, 41.4];
export const ROWS = 'ABCDEFGHIJ'.split('');

export const STATES = [
  'dry, clean', 'dry, dusty', 'damp', 'wet film', 'light rain', 'heavy rain',
  'wet leaf', 'frost', 'hoar frost', 'rime', 'wet snow', 'packed snow',
  'slush', 'ice film', 'glazed ice', 'black ice',
];

export const GRID = { rows: KM.length, cols: STATES.length };

const noise = (r, c, seed) => {
  const v = Math.sin((r + 1) * 12.9898 + (c + 1) * 78.233 + seed * 37.719) * 43758.5453;
  return v - Math.floor(v);
};

/* exposure rises with altitude: the summit rows lose grip sooner */
const exposure = (r) => 0.94 + r * 0.006;

export const FIELDS = {
  adhesion: {
    label: 'Wheel-rail adhesion',
    unit: 'μ',
    min: 0.04,
    max: 0.42,
    note: 'Coefficient measured at the rail head with the works tribometer. The sander is not running for these figures — this is what the wheels find on their own.',
  },
  sanding: {
    label: 'Sanding rate',
    unit: 'g/s',
    min: 0,
    max: 340,
    note: 'Sand laid per axle when creep control asks for it. The rate rises as adhesion falls, but sand only recovers about 0.06 μ on ice.',
  },
  brake: {
    label: 'Tread temperature',
    unit: '°C',
    min: 30,
    max: 640,
    note: 'Tread-brake temperature after a 60 km/h descent with the rheostatic grid at half load. The grid does the work; these are the temperatures when it does not.',
  },
};

export function fieldValue(field, c, r) {
  const t = c / (GRID.cols - 1);
  if (field === 'adhesion') {
    const base = 0.42 * exposure(r);
    const v = base * (1 - 0.9 * Math.pow(t, 0.82)) + (noise(r, c, 1) - 0.5) * 0.022;
    return Math.max(0.04, Math.min(0.42, v));
  }
  if (field === 'sanding') {
    const demand = Math.pow(t, 1.35);
    const section = 0.82 + 0.3 * noise(r, c, 3);
    return Math.round(Math.max(0, Math.min(340, demand * 340 * section)));
  }
  const warmth = 30 + Math.pow(t, 0.9) * 560 * (0.72 + 0.36 * noise(r, c, 5));
  return Math.round(Math.max(30, Math.min(640, warmth)));
}

/* brake force against a descending gradient, at 60 km/h, 1 200 t */
export const BRAKE = (() => {
  const out = [];
  for (let g = 0; g >= -45; g -= 0.5) {
    const grade = -g / 10; /* per cent */
    const gravity = 1200 * 9.81 * (grade / 100); /* kN */
    const rheo = Math.min(420, 140 + grade * 62);
    const tread = grade > 2.4 ? (grade - 2.4) * 46 : 0;
    const force = Math.min(660, gravity * 1.02 + rheo * 0.28 + tread);
    out.push({ g, grade, force: Math.max(0, force) });
  }
  return out;
})();

export const ASSEMBLIES = [
  {
    kind: 'rail', tag: 'Permanent way', code: 'UIC 60', name: 'UIC 60 rail section',
    note: '60 kg/m head-hardened rail on a 1:20 cant. The crown is where every adhesion figure on this page is measured; the gauge corner is where it fails first.',
    specs: [['Mass', '60.2 kg/m'], ['Head width', '72 mm'], ['Hardness', '370 HB'], ['Cant', '1:20']],
  },
  {
    kind: 'guard', tag: 'Snow', code: 'SG-11', name: 'Snow guard, bolt-on',
    note: 'A steel deflector bolted to the sleeper ends that throws drift clear of the gauge face. Fitted on the Storegga bank every October and removed in May.',
    specs: [['Height', '310 mm'], ['Pitch', '1.4 m'], ['Mass', '18 kg'], ['Fitted', 'October']],
  },
  {
    kind: 'joint', tag: 'Permanent way', code: 'EJ-04', name: 'Expansion joint, 640 mm',
    note: 'Six hundred and forty millimetres of travel for the 900 m snow shed at the summit, where the deck moves more than the rail wants to.',
    specs: [['Travel', '640 mm'], ['Gap', '18 mm'], ['Fastening', 'Pandrol e'], ['Zone', 'Summit']],
  },
  {
    kind: 'insulator', tag: 'Catenary', code: 'IN-25', name: 'Insulator string, 25 kV',
    note: 'Five porcelain discs for the 15 kV feed, rated to 25 kV for the day the line is upgraded. One string per cantilever, replaced on condition.',
    specs: [['Discs', '5'], ['Creepage', '1 200 mm'], ['Rating', '25 kV'], ['Mass', '9.4 kg']],
  },
  {
    kind: 'check', tag: 'Permanent way', code: 'CR-08', name: 'Check rail, curve 12',
    note: 'A second rail inside the low rail through the Storegga curves, so a flange that climbs has something to climb against instead of the ballast.',
    specs: [['Length', '84 m'], ['Flangeway', '38 mm'], ['Lift', '0 mm'], ['Curve', 'R 310 m']],
  },
];
