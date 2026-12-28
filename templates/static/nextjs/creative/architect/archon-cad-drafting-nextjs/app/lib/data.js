/* Archon CAD — original sheet data. All clause codes (AC-xx) are fictional
   in-house checks written for this template; no external code text is used. */

export const HOTSPOTS = [
  {
    id: '01',
    key: 'guard',
    x: 73.3,
    y: 51.6,
    code: 'AC-04 §2.1',
    title: 'TERRACE GUARD 980 < 1100',
    note: 'Guard falls 120 mm short. Raise the rail and add one intermediate bar.',
    place: 'right-above',
  },
  {
    id: '02',
    key: 'louver',
    x: 51.7,
    y: 17.4,
    code: 'AC-09 §4.3',
    title: 'LOUVER FREE AREA 0.71 M²',
    note: '0.49 m² short of schedule. Widen the upper three louver blades.',
    place: 'left-below',
  },
  {
    id: '03',
    key: 'entry',
    x: 53.3,
    y: 74.5,
    code: 'AC-07 §3.2',
    title: 'ENTRY CLEAR WIDTH 840 < 900',
    note: '840 mm clear against 900 required. Rehang the leaf, shift the strike.',
    place: 'left-above',
  },
  {
    id: '04',
    key: 'sill',
    x: 32.5,
    y: 54.2,
    code: 'AC-05 §1.6',
    title: 'GLAZING BELOW SILL LINE',
    note: 'Sill sits 420 mm off the floor. Add a 900 mm barrier or raise it to 600 mm.',
    place: 'left-below',
  },
];

export const CLAUSES = [
  {
    id: '01',
    key: 'corridor',
    x: 36.7,
    y: 56.0,
    code: 'AC-07 §3.2',
    title: 'EGRESS CORRIDOR CLEAR WIDTH',
    text: 'Clear width measures 900 mm against a 1 200 mm minimum. Shift the courtyard wall 300 mm south.',
    delta: 'CLEAR 900 → 1 200 MM',
    fixLabel: 'Wall +300',
  },
  {
    id: '02',
    key: 'door',
    x: 55.0,
    y: 47.7,
    code: 'AC-11 §5.4',
    title: 'DOOR SWING BLOCKS EGRESS',
    text: 'Leaf swings into the corridor and eats the path. Rehang so it opens into the gallery.',
    delta: 'SWING 180° INTO GALLERY',
    fixLabel: 'Rehang leaf',
  },
  {
    id: '03',
    key: 'guard',
    x: 81.7,
    y: 60.0,
    code: 'AC-14 §6.1',
    title: 'STAIR OPENING UNGUARDED',
    text: 'Open stair edge has no barrier. Add a 1 100 mm guard along the full opening.',
    delta: 'GUARD 0 → 1 100 MM',
    fixLabel: 'Add guard',
  },
];

export const TAPE = [
  ['01', 'GEOMETRY READ', '0.8 S'],
  ['02', 'CLAUSE LIBRARY', '24 RULES'],
  ['03', 'AUTO-FIX PREVIEW', 'LIVE'],
  ['04', 'SHEET FORMAT', 'DWG · IFC · RVT'],
];
