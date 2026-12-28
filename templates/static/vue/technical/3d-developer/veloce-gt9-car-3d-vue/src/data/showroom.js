// Veloce GT-9 — single source of truth for paint, looks, effects, camera pills and specs.
// Everything on the page renders from this file. All marque, paint, price and
// performance details are original, fictional demo content.

export const BRAND = {
  name: 'Veloce',
  model: 'GT-9',
  domain: 'veloce-automobili.example',
  email: 'hello@veloce-automobili.example',
}

export const PAINTS = [
  {
    id: 'titanium', name: 'Liquid Titanium', hex: '#B4BDC7', caliper: '#23C6E6', caliperName: 'Cyan',
    finish: 'Liquid-metal silver', line: 'High-gloss silver over a cool blue metallic base. Liquid in low light.',
    satin: false,
  },
  {
    id: 'rosso', name: 'Rosso Corsa', hex: '#BD1220', caliper: '#E2AB3F', caliperName: 'Gold',
    finish: 'Three-coat solid red', line: 'A deep, saturated racing red that holds its colour under studio strips.',
    satin: false,
  },
  {
    id: 'verde', name: 'Verde Bosco', hex: '#1E5C46', caliper: '#E2AB3F', caliperName: 'Gold',
    finish: 'Metallic forest green', line: 'A dark metallic green that shifts toward black in the shadows.',
    satin: false,
  },
  {
    id: 'cobalt', name: 'Midnight Cobalt', hex: '#1B3B8F', caliper: '#23C6E6', caliperName: 'Cyan',
    finish: 'Metallic deep blue', line: 'Ink-blue metallic with a bright electric edge along the haunches.',
    satin: false,
  },
  {
    id: 'graphite', name: 'Satin Graphite', hex: '#3B4048', caliper: '#D3202F', caliperName: 'Rosso',
    finish: 'Satin graphite grey', line: 'A soft-touch satin grey with a low sheen and red anodised calipers.',
    satin: true,
  },
]

export const PAINT_BY_ID = Object.fromEntries(PAINTS.map((p) => [p.id, p]))

export const LOOK_RENDER = {
  showroom: {
    bg: '#13161B', fog: '#141920', fogDensity: 0.028,
    hemiSky: '#a3b5d2', hemiGround: '#1d2027', hemiInt: 0.62,
    keyColor: '#f2f5ff', keyInt: 0.58,
    rimColor: '#a9c2ff', rimInt: 0.9, rimPos: [-5, 2.8, -4.5],
    warmColor: '#ffc48a', warmInt: 0.65,
    envInt: 1.08, exposure: 1.0,
    bloomStrength: 0.27, bloomRadius: 0.5, bloomThreshold: 2.2,
    temp: [0.99, 1.0, 1.03], lift: [0.0, 0.002, 0.006], gamma: [1.0, 1.0, 1.02], gain: [1.0, 1.0, 1.03],
    sat: 1.04, contrast: 1.04, vignette: 0.34, grain: 0.026,
    dustColor: '#dfe9f4', dustOpacity: 0.56,
    shaftColor: '#d7e4f5', shaftOpacity: 0.05,
    beamColor: '#cfe3ff', beamInt: 0.34, spotInt: 45, tailInt: 2.6,
    reflTint: '#79818d', floorTint: '#ffffff', streakColor: '#a9d8ff',
  },
  sunset: {
    bg: '#1E1511', fog: '#2b1c14', fogDensity: 0.03,
    hemiSky: '#d7a47a', hemiGround: '#22160f', hemiInt: 0.5,
    keyColor: '#ffb066', keyInt: 0.8,
    rimColor: '#ff8a4a', rimInt: 0.95, rimPos: [-5, 2.4, -4.5],
    warmColor: '#ffd2a0', warmInt: 0.9,
    envInt: 0.98, exposure: 1.05,
    bloomStrength: 0.5, bloomRadius: 0.6, bloomThreshold: 1.7,
    temp: [1.07, 1.0, 0.9], lift: [0.012, 0.006, 0.0], gamma: [1.0, 0.98, 0.94], gain: [1.05, 1.0, 0.92],
    sat: 1.08, contrast: 1.05, vignette: 0.38, grain: 0.03,
    dustColor: '#ffd6a2', dustOpacity: 0.5,
    shaftColor: '#ffb877', shaftOpacity: 0.085,
    beamColor: '#ffe0b8', beamInt: 0.5, spotInt: 55, tailInt: 3.2,
    reflTint: '#8d7a6d', floorTint: '#ffe9d8', streakColor: '#ffd7a6',
  },
  midnight: {
    bg: '#08161F', fog: '#0A202C', fogDensity: 0.033,
    hemiSky: '#5c8ba8', hemiGround: '#061016', hemiInt: 0.46,
    keyColor: '#9bc6ea', keyInt: 0.72,
    rimColor: '#4fc9f5', rimInt: 1.3, rimPos: [-5, 3.0, -4.5],
    warmColor: '#6aa9d8', warmInt: 0.35,
    envInt: 0.86, exposure: 1.08,
    bloomStrength: 0.6, bloomRadius: 0.62, bloomThreshold: 1.95,
    temp: [0.92, 1.0, 1.09], lift: [0.0, 0.004, 0.012], gamma: [0.96, 1.0, 1.05], gain: [0.94, 1.0, 1.08],
    sat: 1.1, contrast: 1.08, vignette: 0.44, grain: 0.032,
    dustColor: '#a9dcff', dustOpacity: 0.45,
    shaftColor: '#5fc8f0', shaftOpacity: 0.075,
    beamColor: '#bfe4ff', beamInt: 0.78, spotInt: 70, tailInt: 4.0,
    reflTint: '#6f8798', floorTint: '#dbe9f3', streakColor: '#9fd8ff',
  },
  tunnel: {
    bg: '#0F1B24', fog: '#11212d', fogDensity: 0.024,
    hemiSky: '#a7cfe6', hemiGround: '#0e161d', hemiInt: 0.56,
    keyColor: '#d8efff', keyInt: 0.7,
    rimColor: '#6fd8ff', rimInt: 1.5, rimPos: [-5, 2.9, -4.5],
    warmColor: '#bfe6ff', warmInt: 0.5,
    envInt: 1.32, exposure: 1.04,
    bloomStrength: 0.42, bloomRadius: 0.56, bloomThreshold: 2.1,
    temp: [0.95, 1.0, 1.06], lift: [0.002, 0.004, 0.008], gamma: [1.0, 1.0, 1.02], gain: [0.97, 1.01, 1.05],
    sat: 1.06, contrast: 1.05, vignette: 0.3, grain: 0.026,
    dustColor: '#c6ecff', dustOpacity: 0.55,
    shaftColor: '#bfe8ff', shaftOpacity: 0.04,
    beamColor: '#d2ecff', beamInt: 0.5, spotInt: 55, tailInt: 3.4,
    reflTint: '#74889a', floorTint: '#eef7ff', streakColor: '#c2ecff',
  },
}

export const LOOKS = [
  { id: 'showroom', name: 'Showroom Studio', line: 'Cool gunmetal, crisp white strips', swatch: ['#2b313b', '#e8eef5'] },
  { id: 'sunset', name: 'Sunset Coastal', line: 'Warm amber sun, golden haze', swatch: ['#3a2417', '#ffb066'] },
  { id: 'midnight', name: 'Rainy Midnight', line: 'Teal haze, dramatic headlights', swatch: ['#0a2635', '#3fc9ff'] },
  { id: 'tunnel', name: 'Wind Tunnel', line: 'Ice-blue lab, airflow streamlines', swatch: ['#132837', '#6fd8ff'] },
]

export const EFFECTS = [
  { key: 'pbr', name: 'PBR Clearcoat', desc: 'Metallic paint, carbon, alloy and glass' },
  { key: 'shadows', name: 'Soft Shadows', desc: '2048 px key shadow and contact AO' },
  { key: 'hdri', name: 'HDRI Strips', desc: 'Procedural studio cyclorama tube lights' },
  { key: 'reflection', name: 'Planar Reflection', desc: 'Mirrored floor beneath semi-transparent concrete' },
  { key: 'fog', name: 'Volumetric Fog', desc: 'Fog, overhead shafts and headlight cones' },
  { key: 'particles', name: 'Particles', desc: '380 dust motes and airflow streamlines' },
  { key: 'grade', name: 'Colour Grading', desc: 'Bloom, ACES, lift/gamma/gain, grain, dither' },
]

export const CAMERA_PILLS = [
  { id: 'hero', label: '3/4', aria: 'Three-quarter hero view' },
  { id: 'side', label: 'Side', aria: 'Profile side view' },
  { id: 'rear', label: 'Rear', aria: 'Rear tail view' },
  { id: 'interior', label: 'Interior', aria: 'Interior cockpit view' },
]

export const SPECS = [
  { k: 'Range · WLTP', v: '610', u: 'km' },
  { k: '0–100 km/h', v: '2.7', u: 's' },
  { k: 'System output', v: '580', u: 'kW' },
  { k: 'Battery', v: '108', u: 'kWh' },
  { k: 'Kerb mass', v: '1,890', u: 'kg' },
  { k: '10–80% charge', v: '14', u: 'min' },
  { k: 'Top speed', v: '305', u: 'km/h' },
  { k: 'Drag coefficient', v: '0.21', u: 'Cd' },
]

export const DEFAULT_STATE = {
  effects: { pbr: true, shadows: true, hdri: true, reflection: true, fog: true, particles: true, grade: true },
  paint: 'titanium',
  look: 'showroom',
  headlights: true,
  wind: false,
  camera: 'hero',
}

export const HINTS = {
  mouse: 'Drag to orbit · Scroll to zoom · Toggle lights in FX',
  touch: 'Drag to orbit · Pinch to zoom · Toggle lights in FX',
}
