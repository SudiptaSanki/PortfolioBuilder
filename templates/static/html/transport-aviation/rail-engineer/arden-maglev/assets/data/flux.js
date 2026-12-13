/* Arden Maglev — flux page data: field definitions, coil assemblies,
   eddy-current brake samples. */

export const FIELDS = {
  levitation: {
    label: 'Levitation field',
    unit: 'T',
    min: 2.9,
    max: 5.3,
    note: 'Vertical flux density measured 15 mm above the rail face, averaged over one coil pitch.',
    scale: '2.9 → 5.3 T',
  },
  guidance: {
    label: 'Guidance field',
    unit: 'T',
    min: 1.1,
    max: 2.8,
    note: 'Lateral flux density at the guide-magnet face, measured through the cryostat wall.',
    scale: '1.1 → 2.8 T',
  },
  offset: {
    label: 'Lateral offset',
    unit: 'mm',
    min: -6.2,
    max: 6.2,
    note: 'Deviation of the truck centreline from the guideway datum, sampled at 12.5 m intervals.',
    scale: '−6.2 → +6.2 mm',
  },
};

export const GRID = { cols: 16, rows: 10 };

export function fieldValue(field, col, row, phase = 0) {
  const u = col / (GRID.cols - 1);
  const v = row / (GRID.rows - 1);
  if (field === 'guidance') {
    return 1.1 + 1.7 * (0.5 + 0.5 * Math.sin(u * Math.PI * 2.1 + v * 1.7 + phase))
      * (0.55 + 0.45 * Math.cos(v * Math.PI * 1.4));
  }
  if (field === 'offset') {
    return -6.2 + 12.4 * (0.5 + 0.42 * Math.sin(v * 5.1 + u * 2.2 + phase) + 0.16 * Math.cos(u * 9 + v * 3));
  }
  return 3.4 + 1.7 * (0.42 + 0.38 * Math.sin(u * 7.4 + v * 2.9 + phase)
    + 0.22 * Math.cos(v * 8.2 - u * 3.1) + 0.1 * Math.sin(u * 13 + v * 11));
}

export const COILS = [
  {
    code: 'LC-A1', name: 'Lift coil, series A', tag: 'Production',
    kind: 'racetrack', turns: 240, current: '4.2 kA', field: '4.82 T', temp: '4.21 K',
    note: 'Double-pancake racetrack winding in a stainless cryostat. The coil that holds the corridor record at 580 km/h.',
  },
  {
    code: 'LC-B2', name: 'Lift coil, series B', tag: 'Production',
    kind: 'double', turns: 196, current: '4.6 kA', field: '4.61 T', temp: '4.22 K',
    note: 'Shorter pitch and a wider bore, built for the Hollin tunnel where the guideway narrows by 180 mm.',
  },
  {
    code: 'GM-04', name: 'Guide magnet, quad', tag: 'Production',
    kind: 'quad', turns: 320, current: '2.1 kA', field: '2.44 T', temp: '4.24 K',
    note: 'Four pole faces on one cold mass. Damping rings sit between the poles to eat lateral oscillation.',
  },
  {
    code: 'SM-H1', name: 'Stator block, hybrid', tag: 'Prototype',
    kind: 'stator', turns: 88, current: '1.9 kA', field: '1.86 T', temp: '4.26 K',
    note: 'Copper stator bonded to a superconducting shield. Being tested for the 2033 freight upgrade.',
  },
  {
    code: 'CM-T1', name: 'Cold mass, test rig', tag: 'Bench',
    kind: 'test', turns: 40, current: '0.7 kA', field: '0.94 T', temp: '9.60 K',
    note: 'The deliberately warm rig at Arden. Its quench curve sets every safety margin on the line.',
  },
];

/* Eddy-current brake force, sampled every 20 km/h from 0 to 580. */
export const BRAKE = Array.from({ length: 30 }, (_, i) => {
  const v = i * 20;
  const force = 46 * (v / 120) * Math.exp(1 - v / 120) + 3.4;
  return { v, force: Math.round(force * 10) / 10 };
});
