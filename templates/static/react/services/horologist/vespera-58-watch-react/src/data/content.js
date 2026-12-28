// Vespera Horology — Calibre V58 · content model.
// Every name, spec and palette below is original to Vespera Horology (V58 · 138G).

export const BRAND = {
  house: 'Vespera Horology',
  model: 'Calibre V58',
  mark: 'V58 · 138G',
  title: 'Vespera 58 — Automatic Chronometer',
  tagline: 'Automatic Chronometer'
};

// Four original finishes. `three` drives the PBR material targets in the 3D scene,
// the flat keys drive the DOM (CSS custom properties, footer glyphs, meta text).
export const COLOURWAYS = [
  {
    id: 'titanium',
    index: '01',
    name: 'Brushed Titanium',
    short: 'Titanium',
    spec: 'Grade 5 titanium · circular satin',
    bg: '#ECECEC',
    ghost: '#D6D6D7',
    ink: '#111318',
    accent: '#C9531F',
    accentDark: '#F0722F',
    three: {
      case: '#B0B5BD',
      bezel: '#C9CED5',
      bracelet: '#858A92',
      braceletCenter: '#A6ABB3',
      dial: '#20242A',
      dialRing: '#2B3037',
      marker: '#EEF0F3',
      hand: '#F4F5F7',
      accent: '#E2682E',
      movement: '#2C3036',
      gear: '#C9A25C',
      bridge: '#7F858F',
      rotor: '#A2A8B1',
      spring: '#4C69A8',
      ruby: '#B5143D',
      ring: '#8E939A'
    }
  },
  {
    id: 'obsidian',
    index: '02',
    name: 'Obsidian PVD',
    short: 'Obsidian',
    spec: 'DLC-coated steel · stealth polish',
    bg: '#E0E2E5',
    ghost: '#CDD0D4',
    ink: '#0F1115',
    accent: '#C9531F',
    accentDark: '#F0722F',
    three: {
      case: '#1B1E23',
      bezel: '#2B2F36',
      bracelet: '#16181C',
      braceletCenter: '#23262C',
      dial: '#0C0D10',
      dialRing: '#15171B',
      marker: '#E3DCCB',
      hand: '#F4EFE4',
      accent: '#EC6A2E',
      movement: '#1C1E23',
      gear: '#95815B',
      bridge: '#40444C',
      rotor: '#23262C',
      spring: '#4C69A8',
      ruby: '#C21846',
      ring: '#7C8087'
    }
  },
  {
    id: 'champagne',
    index: '03',
    name: 'Champagne Brass',
    short: 'Brass',
    spec: 'CuSn brass alloy · hand-beaten',
    bg: '#EDE7DA',
    ghost: '#DDD2BB',
    ink: '#19140D',
    accent: '#8A351B',
    accentDark: '#E0A257',
    three: {
      case: '#C39C55',
      bezel: '#DCB977',
      bracelet: '#A57F3C',
      braceletCenter: '#CFA962',
      dial: '#E7D3A8',
      dialRing: '#F0DFBC',
      marker: '#4A371A',
      hand: '#3B2C14',
      accent: '#8E351E',
      movement: '#3A3327',
      gear: '#DCB86F',
      bridge: '#B99C5C',
      rotor: '#CDAA64',
      spring: '#4C69A8',
      ruby: '#A9123A',
      ring: '#B5956B'
    }
  },
  {
    id: 'cobalt',
    index: '04',
    name: 'Deep Cobalt',
    short: 'Cobalt',
    spec: 'Blue PVD steel · sunburst frost',
    bg: '#E1E8F1',
    ghost: '#CCD7E7',
    ink: '#0C1322',
    accent: '#2C5FC6',
    accentDark: '#7FAEFF',
    three: {
      case: '#20408F',
      bezel: '#3559B5',
      bracelet: '#17306F',
      braceletCenter: '#29499F',
      dial: '#0B1733',
      dialRing: '#122250',
      marker: '#E4ECFB',
      hand: '#F1F5FF',
      accent: '#7FB4FF',
      movement: '#141D32',
      gear: '#B4C6EA',
      bridge: '#3D5794',
      rotor: '#29468A',
      spring: '#8FB0F2',
      ruby: '#C21846',
      ring: '#6B86C4'
    }
  }
];

// Quadrant mapping of the 4-way ring (index = colourway index):
// 0 -> NE (45°)  ·  1 -> NW (135°)  ·  2 -> SW (225°)  ·  3 -> SE (315°)
export const RING_QUADRANTS = [
  { cw: 0, angle: 45, pos: 'ne' },
  { cw: 1, angle: 135, pos: 'nw' },
  { cw: 2, angle: 225, pos: 'sw' },
  { cw: 3, angle: 315, pos: 'se' }
];

// Six exploded calibre assemblies, in exploded-row order (left -> right on desktop).
export const PARTS = [
  {
    id: 'dial',
    num: '01',
    name: 'Dial',
    line1: 'Skeletonised graphite plate, milled on five axes, with an open-heart at six.',
    line2: 'Twelve applied baton indices, faceted dauphine hands, chapter-ring minute track.',
    anchor: [0, 0, 0],
    radius: 0.98
  },
  {
    id: 'balance',
    num: '02',
    name: 'Balance Wheel',
    line1: 'Glucydur balance beating at 28,800 vph under a hand-blued hairspring.',
    line2: 'A one-minute tourbillon cage averages out gravity on the wrist.',
    anchor: [0, -0.34, -0.02],
    radius: 0.42
  },
  {
    id: 'mainplate',
    num: '03',
    name: 'Mainplate',
    line1: 'Perlage-finished anthracite plate, 31 ruby jewels set in gold chatons.',
    line2: 'The structural floor that carries all 188 components of the calibre.',
    anchor: [0, 0, -0.11],
    radius: 0.98
  },
  {
    id: 'barrel',
    num: '04',
    name: 'Barrel',
    line1: 'Twin-arbor mainspring barrel holding 42 hours of power reserve.',
    line2: 'Fifty-five centimetres of blued spring coiled inside a 0.2 mm wall.',
    anchor: [0.42, 0.13, -0.07],
    radius: 0.46
  },
  {
    id: 'bridge',
    num: '05',
    name: 'Bridge',
    line1: 'Geneva-striped rhodium bridges, bevelled and hand-polished on three arms.',
    line2: 'Locks the going train and centre wheel in place beneath the dial.',
    anchor: [0, 0, -0.046],
    radius: 0.98
  },
  {
    id: 'rotor',
    num: '06',
    name: 'Rotor',
    line1: 'Tungsten-weighted oscillating mass with bidirectional winding.',
    line2: 'A sapphire caseback keeps the full swing — and the calibre — in view.',
    anchor: [0, 0, -0.21],
    radius: 0.98
  }
];

// A tiny deterministic PRNG so scattered bracelet links are identical on every load.
export function seeded(seed) {
  let a = seed >>> 0;
  return function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
