// Indicative concept sizing for the Beam & Crane Load Lab.
// Typical floor beam, simply supported, tributary width 6.0 m, serviceability L/300.
// Section properties are EN 10365 HEB values. E = 210,000 N/mm².

export const GRADES = {
  S275: { label: 'S275', fy: 275 },
  S355: { label: 'S355', fy: 355 },
  S460: { label: 'S460', fy: 460 }
};

export const HEB_SECTIONS = [
  { name: 'HEB 160', h: 160, b: 160, iy: 2492, wy: 311.5, mass: 42.6 },
  { name: 'HEB 180', h: 180, b: 180, iy: 3831, wy: 425.7, mass: 51.2 },
  { name: 'HEB 200', h: 200, b: 200, iy: 5696, wy: 569.6, mass: 61.3 },
  { name: 'HEB 220', h: 220, b: 220, iy: 8091, wy: 735.5, mass: 71.5 },
  { name: 'HEB 240', h: 240, b: 240, iy: 11260, wy: 938.3, mass: 83.2 },
  { name: 'HEB 260', h: 260, b: 260, iy: 14920, wy: 1148, mass: 93.0 },
  { name: 'HEB 280', h: 280, b: 280, iy: 19270, wy: 1376, mass: 103 },
  { name: 'HEB 300', h: 300, b: 300, iy: 25170, wy: 1678, mass: 117 },
  { name: 'HEB 320', h: 320, b: 300, iy: 30820, wy: 1926, mass: 127 },
  { name: 'HEB 340', h: 340, b: 300, iy: 36660, wy: 2156, mass: 134 },
  { name: 'HEB 360', h: 360, b: 300, iy: 43190, wy: 2400, mass: 142 },
  { name: 'HEB 400', h: 400, b: 300, iy: 57680, wy: 2884, mass: 155 },
  { name: 'HEB 450', h: 450, b: 300, iy: 79890, wy: 3550, mass: 171 },
  { name: 'HEB 500', h: 500, b: 300, iy: 107200, wy: 4287, mass: 187 },
  { name: 'HEB 550', h: 550, b: 300, iy: 136700, wy: 4971, mass: 199 },
  { name: 'HEB 600', h: 600, b: 300, iy: 171000, wy: 5701, mass: 211 }
];

export const TRIBUTARY_M = 6.0;
export const DEFLECTION_RATIO = 300;
export const E_STEEL = 210000;

export function designBeam({ span, floorLoad, storeys, gradeKey }) {
  const grade = GRADES[gradeKey] || GRADES.S355;
  const q = floorLoad * TRIBUTARY_M; // kN/m (== N/mm)
  const Lmm = span * 1000;
  const moment = (q * span * span) / 8; // kN·m
  const deltaLimit = Lmm / DEFLECTION_RATIO; // mm

  const check = (sec) => {
    const I = sec.iy * 1e4; // cm⁴ -> mm⁴
    const deflection = (5 * q * Math.pow(Lmm, 4)) / (384 * E_STEEL * I); // mm
    const resistance = (sec.wy * 1e3 * grade.fy) / 1e6; // kN·m
    const bendingUtil = moment / resistance;
    const deflectionUtil = deflection / deltaLimit;
    return {
      deflection,
      resistance,
      bendingUtil,
      deflectionUtil,
      util: Math.max(bendingUtil, deflectionUtil)
    };
  };

  let chosen = null;
  let last = null;
  for (const sec of HEB_SECTIONS) {
    const c = check(sec);
    last = { ...sec, ...c };
    if (c.util <= 1) {
      chosen = { ...sec, ...c };
      break;
    }
  }

  const pass = Boolean(chosen);
  const active = chosen || last;

  // Crane & lift schedule
  const pickWeight = (active.mass * span * 2) / 1000 + 0.4; // t: paired beams + 0.4 t rigging
  const liftHeight = storeys * 3.6; // m
  const swl = Math.max(0.5, 12 * (1 - liftHeight / 220)); // t, height-derated mock chart
  const pairsPerFloor = 24;
  const totalLifts = storeys * pairsPerFloor;
  const totalTonnage = pickWeight * totalLifts;

  return {
    grade,
    q,
    moment,
    deltaLimit,
    pass,
    chosen,
    active,
    pickWeight,
    liftHeight,
    swl,
    totalLifts,
    totalTonnage
  };
}
