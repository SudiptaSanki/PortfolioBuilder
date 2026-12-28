// Veloce GT-9 · v2 — single source of truth for the build configurator, the
// spec sheet, the range model, the ownership journal and the test-drive form.
// Every marque, paint, price and performance figure below is original,
// fictional demo content.

export const BRAND = {
  name: 'Veloce',
  model: 'GT-9',
  domain: 'veloce-automobili.example',
  email: 'concierge@veloce-automobili.example',
  basePrice: 142000,
  baseLabel: 'GT-9 base, dual motor',
}

/* ---------------- exterior paint (five clearcoat finishes) ---------------- */
export const PAINTS = [
  {
    id: 'titanium', name: 'Liquid Titanium', hex: '#B4BDC7', price: 0,
    finish: 'Liquid-metal silver',
    line: 'High-gloss silver over a cool blue metallic base. Liquid in low light.',
    satin: false,
  },
  {
    id: 'rosso', name: 'Rosso Corsa', hex: '#BD1220', price: 3200,
    finish: 'Three-coat solid red',
    line: 'A deep, saturated racing red that holds its colour under studio strips.',
    satin: false,
  },
  {
    id: 'verde', name: 'Verde Bosco', hex: '#1E5C46', price: 2800,
    finish: 'Metallic forest green',
    line: 'A dark metallic green that shifts toward black in the shadows.',
    satin: false,
  },
  {
    id: 'cobalt', name: 'Midnight Cobalt', hex: '#1B3B8F', price: 2800,
    finish: 'Metallic deep blue',
    line: 'Ink-blue metallic with a bright electric edge along the haunches.',
    satin: false,
  },
  {
    id: 'graphite', name: 'Satin Graphite', hex: '#3B4048', price: 4600,
    finish: 'Satin graphite grey',
    line: 'A soft-touch satin grey with a low sheen and no clearcoat gloss.',
    satin: true,
  },
]
export const PAINT_BY_ID = Object.fromEntries(PAINTS.map((p) => [p.id, p]))

/* ---------------- wheel designs (all 21-inch, forged faces) ---------------- */
export const WHEELS = [
  {
    id: 'aero', name: 'Aero', size: '21″', tag: 'Longest range', price: 0,
    line: 'Flat-face aero cover with five turbine slots. The quietest and most efficient at motorway speed.',
  },
  {
    id: 'forged', name: 'Forged', size: '21″', tag: 'Standard', price: 3900,
    line: 'Five Y-spokes cut from a forged billet with a diamond-turned face and exposed hub bolts.',
  },
  {
    id: 'track', name: 'Track', size: '21″', tag: 'Motorsport', price: 6400,
    line: 'Ten thin spokes, a deeper dish and a single centre-lock nut in caliper colour. The lightest set.',
  },
]
export const WHEEL_BY_ID = Object.fromEntries(WHEELS.map((w) => [w.id, w]))

/* ---------------- brake caliper colours ---------------- */
export const CALIPERS = [
  { id: 'cyan', name: 'Cyan', hex: '#23C6E6', price: 0 },
  { id: 'gold', name: 'Gold', hex: '#E2AB3F', price: 650 },
  { id: 'rosso', name: 'Rosso', hex: '#D3202F', price: 650 },
  { id: 'silver', name: 'Machined Silver', hex: '#C9D0D8', price: 0 },
]
export const CALIPER_BY_ID = Object.fromEntries(CALIPERS.map((c) => [c.id, c]))

/* ---------------- interior trims ---------------- */
export const INTERIORS = [
  {
    id: 'nero', name: 'Nero Leather', price: 0,
    seat: '#1c2027', insert: '#2a303a', cabin: '#22262e',
    line: 'Black full-grain leather with anthracite stitching.',
  },
  {
    id: 'cognac', name: 'Cognac Leather', price: 2400,
    seat: '#6a4226', insert: '#8a5a33', cabin: '#2a221c',
    line: 'Warm tan leather over a dark charcoal cabin.',
  },
  {
    id: 'grigio', name: 'Grigio Alcantara', price: 1800,
    seat: '#3a4049', insert: '#4f5865', cabin: '#2c3038',
    line: 'Grey suede seat centres with a technical woven look.',
  },
  {
    id: 'rosso', name: 'Rosso Leather', price: 2600,
    seat: '#5c1c20', insert: '#7d282d', cabin: '#291b1c',
    line: 'Deep red leather with black bolsters.',
  },
]
export const INTERIOR_BY_ID = Object.fromEntries(INTERIORS.map((i) => [i.id, i]))

export const DEFAULT_BUILD = { paint: 'titanium', wheel: 'forged', caliper: 'cyan', interior: 'nero' }

/* ---------------- showroom looks (studio lighting presets) ---------------- */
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
  { id: 'sunset', name: 'Sunset Coast', line: 'Warm amber sun, golden haze', swatch: ['#3a2417', '#ffb066'] },
  { id: 'midnight', name: 'Rainy Midnight', line: 'Teal haze, dramatic headlights', swatch: ['#0a2635', '#3fc9ff'] },
  { id: 'tunnel', name: 'Wind Tunnel', line: 'Ice-blue lab, airflow streamlines', swatch: ['#132837', '#6fd8ff'] },
]

export const EFFECTS = [
  { key: 'pbr', name: 'PBR clearcoat', desc: 'Metallic paint, carbon, alloy and glass' },
  { key: 'shadows', name: 'Soft shadows', desc: '2048 px key shadow and contact AO' },
  { key: 'hdri', name: 'HDRI strips', desc: 'Procedural studio cyclorama tube lights' },
  { key: 'reflection', name: 'Planar reflection', desc: 'Mirrored floor beneath semi-transparent concrete' },
  { key: 'fog', name: 'Volumetric fog', desc: 'Fog, overhead shafts and headlight cones' },
  { key: 'particles', name: 'Particles', desc: '380 dust motes and airflow streamlines' },
  { key: 'grade', name: 'Colour grading', desc: 'Bloom, ACES, lift/gamma/gain, grain, dither' },
]

export const CAMERA_PILLS = [
  { id: 'hero', label: '3/4', aria: 'Three-quarter front view' },
  { id: 'side', label: 'Side', aria: 'Side profile' },
  { id: 'rear', label: 'Rear', aria: 'Rear three-quarter view' },
  { id: 'interior', label: 'Interior', aria: 'Cockpit view' },
]

export const DEFAULT_STATE = {
  effects: { pbr: true, shadows: true, hdri: true, reflection: true, fog: true, particles: true, grade: true },
  look: 'showroom',
  headlights: true,
  wind: false,
  camera: 'hero',
}

export const HINTS = {
  mouse: 'Drag to orbit · Scroll to zoom',
  touch: 'Drag to orbit · Pinch to zoom',
}

/* ---------------- spec comparison table (one column per wheel design) ---------------- */
export const SPEC_COLUMNS = [
  { id: 'aero', name: 'Aero 21″' },
  { id: 'forged', name: 'Forged 21″' },
  { id: 'track', name: 'Track 21″' },
]

export const SPEC_ROWS = [
  { label: '0–100 km/h', unit: 's', values: { aero: '2.7', forged: '2.7', track: '2.6' } },
  { label: 'Range, WLTP', unit: 'km', values: { aero: '610', forged: '598', track: '589' } },
  { label: 'Peak power', unit: 'kW', values: { aero: '580', forged: '580', track: '580' } },
  { label: 'Battery, usable', unit: 'kWh', values: { aero: '108', forged: '108', track: '108' } },
  { label: 'Curb weight', unit: 'kg', values: { aero: '1,890', forged: '1,890', track: '1,882' } },
  { label: 'Drag coefficient', unit: 'Cd', values: { aero: '0.21', forged: '0.215', track: '0.22' } },
  { label: '10–80% DC charge', unit: 'min', values: { aero: '14', forged: '14', track: '14' } },
  { label: 'Top speed', unit: 'km/h', values: { aero: '305', forged: '305', track: '310' } },
]

export const CHASSIS = [
  {
    title: 'Carbon-fibre tub',
    text: 'A bonded carbon monocoque with aluminium crush structures front and rear. Weight split is 48:52 and torsional stiffness is 42,000 N·m/deg.',
  },
  {
    title: 'Active aerodynamics',
    text: 'A closing front intake, sealed underfloor and a ducktail that deploys above 90 km/h hold drag at 0.21 Cd and keep lift close to zero at 250 km/h.',
  },
  {
    title: 'Suspension',
    text: 'Double wishbones at the front, a multi-link rear axle, adaptive dampers and 48 V active anti-roll bars that read the road with a forward camera.',
  },
  {
    title: 'Brakes and 800 V pack',
    text: 'Carbon-ceramic discs — 410 mm front, 390 mm rear — with six-piston front calipers. The 108 kWh cell-to-pack battery runs at 800 V and accepts up to 350 kW DC.',
  },
]

/* ---------------- range & charging model ----------------
   A deliberately simple, honest model:
     consumption (kWh/100 km) = (8.6 + 9.9 × (speed / 100)²) × temperature × wheel
     range = usable battery / consumption × 100
   Temperature adds 1.2% per °C below 20 °C (heat pump recovers part of the cold
   penalty) and 0.6% per °C above 22 °C for air conditioning.
   The wheel factors are relative to the Aero wheel the 610 km WLTP figure is
   quoted on, which is why 610 / 1.02 = 598 km and 610 / 1.035 = 589 km. */
export const RANGE_MODEL = {
  usableKwh: 108,
  c0: 8.6,
  k: 9.9,
  refWltpKm: 610,
  dc10to80At20: 14,
  homeAcKw: 11,
  tripKm: 650,
  wheelFactor: { aero: 1.0, forged: 1.02, track: 1.035 },
  tempMin: -10,
  tempMax: 40,
  tempStep: 5,
  speedMin: 70,
  speedMax: 140,
  speedStep: 5,
}

export function estimateRange({ tempC, speedKmh, wheel }) {
  const wheelFactor = RANGE_MODEL.wheelFactor[wheel] || 1
  const base = RANGE_MODEL.c0 + RANGE_MODEL.k * Math.pow(speedKmh / 100, 2)
  const tempMult = 1 + 0.012 * Math.max(0, 20 - tempC) + 0.006 * Math.max(0, tempC - 22)
  const cons = base * tempMult * wheelFactor
  const range = (RANGE_MODEL.usableKwh / cons) * 100
  const charge10to80 = RANGE_MODEL.dc10to80At20 * (1 + 0.025 * Math.max(0, 10 - tempC))
  const segment = 0.7 * range
  const firstLeg = 0.9 * range
  const stops = Math.max(0, Math.ceil((RANGE_MODEL.tripKm - firstLeg) / segment))
  return {
    cons: Math.round(cons * 10) / 10,
    range: Math.round(range),
    charge10to80: Math.round(charge10to80),
    chargeAt20: RANGE_MODEL.dc10to80At20,
    stops,
  }
}

export function homeChargeText() {
  const hours = RANGE_MODEL.usableKwh / RANGE_MODEL.homeAcKw
  const h = Math.floor(hours)
  const m = Math.round((hours - h) * 60)
  return `${h} h ${String(m).padStart(2, '0')} min`
}

/* ---------------- ownership journal ---------------- */
export const OWNERSHIP_FACTS = [
  { k: 'Vehicle warranty', v: '4 years, 80,000 km' },
  { k: 'Battery and drive unit', v: '8 years, 160,000 km' },
  { k: 'Service interval', v: '24 months, 30,000 km' },
  { k: 'Roadside assistance', v: '4 years, 24 hours' },
]

export const SERVICE_PLAN = [
  {
    when: '24 months, 30,000 km',
    items: 'Brake and tyre inspection, cabin filter, tyre rotation, software check',
    time: 'About 90 min',
  },
  {
    when: '48 months, 60,000 km',
    items: 'Brake fluid flush, drive-unit oil inspection, coolant check, key-fob batteries',
    time: 'Half a day',
  },
  {
    when: '72 months, 90,000 km',
    items: 'The 48-month items plus suspension check, pad and disc measurement, air-conditioning service',
    time: 'Half a day',
  },
]

export const OTA_NOTES = [
  { version: '2026.44', date: '12 Nov 2026', notes: 'Route-based battery pre-conditioning; tighter lane centring on motorway curves.' },
  { version: '2026.40', date: '8 Oct 2026', notes: 'DC charge curve holds 180 kW to 60%; one-pedal regen blends more smoothly in the cold.' },
  { version: '2026.36', date: '3 Sep 2026', notes: 'Track mode logs lap times and tyre temperatures; fixes to cabin climate while parked.' },
  { version: '2026.32', date: '30 Jul 2026', notes: 'First over-the-air update: heat-pump start on unlock, saved navigation places, faster camera wake.' },
]

export const CHECKLIST = [
  { id: 'tyres', label: 'Set cold tyre pressures: 2.0 bar front, 2.2 bar rear' },
  { id: 'charge', label: 'Charge to 80% the night before' },
  { id: 'precondition', label: 'Schedule battery pre-conditioning 30 minutes before the first session' },
  { id: 'brakes', label: 'Check brake fluid level and pad depth (5 mm minimum)' },
  { id: 'torque', label: 'Torque wheel bolts to 140 N·m, or the centre-lock nut to 600 N·m' },
  { id: 'cabin', label: 'Remove floor mats, loose items and anything in the door pockets' },
  { id: 'kit', label: 'Pack a helmet, long sleeves and closed shoes' },
  { id: 'pump', label: 'Pack a tyre-pressure gauge and a 12 V pump' },
]

export const CHECKLIST_KEY = 'veloce-gt9-v2.track-checklist'

/* ---------------- test-drive booking ---------------- */
export const CITIES = [
  'Milano', 'London', 'Munich', 'Zurich', 'Dubai', 'Mumbai', 'Singapore', 'New York', 'Los Angeles',
]

export const TIME_SLOTS = ['Morning, 9:00–12:00', 'Afternoon, 13:00–17:00', 'No preference']

/* ---------------- small shared helpers ---------------- */
export function fmtUsd(n) {
  return '$' + Number(n).toLocaleString('en-US')
}

export function signedUsd(n) {
  return n === 0 ? 'Included' : `+${fmtUsd(n)}`
}

export function buildList(build) {
  const p = PAINT_BY_ID[build.paint] || PAINTS[0]
  const w = WHEEL_BY_ID[build.wheel] || WHEELS[1]
  const c = CALIPER_BY_ID[build.caliper] || CALIPERS[0]
  const i = INTERIOR_BY_ID[build.interior] || INTERIORS[0]
  return { paint: p, wheel: w, caliper: c, interior: i }
}

export function buildTotal(build) {
  const b = buildList(build)
  return BRAND.basePrice + b.paint.price + b.wheel.price + b.caliper.price + b.interior.price
}

export function buildSentence(build) {
  const b = buildList(build)
  return `${b.paint.name} paint, ${b.wheel.name} ${b.wheel.size} wheels, ${b.caliper.name} calipers, ${b.interior.name}`
}

export function buildSpecText(build) {
  const b = buildList(build)
  const lines = [
    'Veloce GT-9 — build specification',
    '',
    `${BRAND.baseLabel}: ${fmtUsd(BRAND.basePrice)}`,
    `Paint — ${b.paint.name} (${b.paint.finish}): ${signedUsd(b.paint.price)}`,
    `Wheels — ${b.wheel.name} ${b.wheel.size}: ${signedUsd(b.wheel.price)}`,
    `Calipers — ${b.caliper.name}: ${signedUsd(b.caliper.price)}`,
    `Interior — ${b.interior.name}: ${signedUsd(b.interior.price)}`,
    '',
    `Estimated MSRP: ${fmtUsd(buildTotal(build))} USD (before taxes, registration and delivery)`,
    'Fictional demo build — veloce-automobili.example',
  ]
  return lines.join('\n')
}
