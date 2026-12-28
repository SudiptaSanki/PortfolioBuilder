// Bellini Brass — single source of truth for the configurator, the cutaway,
// the café-readiness spec table, the barista journal and the dealer form.
// Every brand, finish, price and figure below is original, fictional demo content.

export const BRAND = {
  name: 'Bellini Brass',
  model: 'Dual Boiler',
  domain: 'bellinibrass.example',
  email: 'hello@bellinibrass.example',
  basePrice: 3850,
  baseLabel: 'Dual-boiler base, brushed stainless',
  city: 'Milano',
}

/* ---------------- body finishes (four) ---------------- */
export const FINISHES = [
  {
    id: 'stainless', name: 'Brushed Stainless', hex: '#BFC6CD', price: 0,
    finish: 'Brushed 304 stainless',
    line: 'A fine linear grain straight down the steel. Softens glare, hides fingerprints, ages well.',
    metalness: 1.0, roughness: 0.34, clearcoat: 0.0, clearcoatRoughness: 0.4, brush: 1.0,
  },
  {
    id: 'emerald', name: 'Matte Emerald', hex: '#2C6B57', price: 320,
    finish: 'Powder-coated steel',
    line: 'Deep matte emerald with a low sheen. Quiet next to brass, and hard to scuff.',
    metalness: 0.22, roughness: 0.56, clearcoat: 0.16, clearcoatRoughness: 0.5, brush: 0.22,
  },
  {
    id: 'cobalt', name: 'Midnight Cobalt', hex: '#1E3A63', price: 360,
    finish: 'Dark metallic enamel',
    line: 'Midnight cobalt under a clear coat. Nearly black in low light, blue where the light lands.',
    metalness: 0.68, roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.12, brush: 0.16,
  },
  {
    id: 'copper', name: 'Aged Copper', hex: '#B26B44', price: 520,
    finish: 'Hand-rubbed copper',
    line: 'Hand-rubbed copper that will patina with use. Loves warm light and dark timber.',
    metalness: 1.0, roughness: 0.36, clearcoat: 0.0, clearcoatRoughness: 0.4, brush: 1.0,
  },
]
export const FINISH_BY_ID = Object.fromEntries(FINISHES.map((f) => [f.id, f]))

/* ---------------- wood for the portafilter handle and brew paddle ---------------- */
export const WOODS = [
  {
    id: 'walnut', name: 'European Walnut', price: 0,
    finish: 'Oiled walnut',
    line: 'Dark, close-grained walnut on the portafilter handle and brew paddle. Warm in the hand.',
    base: '#5E3D28', dark: '#2E1D13', light: '#96683F',
  },
  {
    id: 'oak', name: 'Natural Oak', price: 110,
    finish: 'Soaped oak',
    line: 'Pale straw oak with a straight, tight grain. A lighter handle with the same oil finish.',
    base: '#B58C5D', dark: '#7E5C36', light: '#E0C295',
  },
  {
    id: 'smoked', name: 'Smoked Oak', price: 180,
    finish: 'Fumed oak',
    line: 'Darkened through the board rather than stained. Reads almost black beside steel.',
    base: '#4B3C33', dark: '#211A16', light: '#74604F',
  },
]
export const WOOD_BY_ID = Object.fromEntries(WOODS.map((w) => [w.id, w]))

/* ---------------- gauge trim: bezels, valve knobs and belt line ---------------- */
export const TRIMS = [
  {
    id: 'brass', name: 'Brushed Brass', hex: '#C89B54', price: 0,
    finish: 'Satin-brushed brass',
    line: 'Satin brass on the gauge bezels, valve knobs and belt line. The workshop default.',
    metalness: 1.0, roughness: 0.26,
  },
  {
    id: 'chrome', name: 'Polished Chrome', hex: '#D5DBE1', price: 60,
    finish: 'Mirror chrome',
    line: 'Mirror-polished chrome on the same parts. Cooler, sharper, a little more 1980s.',
    metalness: 1.0, roughness: 0.09,
  },
  {
    id: 'pvd', name: 'Black PVD', hex: '#2E333A', price: 130,
    finish: 'Black PVD coating',
    line: 'Black physical vapour deposition. Low-key, scratch-resistant, matches the darker finishes.',
    metalness: 0.95, roughness: 0.24,
  },
]
export const TRIM_BY_ID = Object.fromEntries(TRIMS.map((t) => [t.id, t]))

/* ---------------- power supply / café readiness ---------------- */
export const SUPPLIES = [
  {
    id: '110', name: '110 V · 15 A', short: '110 V home', volts: '110 V', amps: '15 A',
    price: 0, power: 1400, warmup: 14, cupsHr: 60, steamRecovery: 38, milkHr: 40,
    plumb: 'Not offered', daily: 30, warranty: '2 years, home use',
    line: 'An ordinary kitchen circuit. Slower to heat, fine for a few drinks at a time.',
  },
  {
    id: '220', name: '220 V · 13 A', short: '220 V home', volts: '220 V', amps: '13 A',
    price: 0, power: 2300, warmup: 9, cupsHr: 90, steamRecovery: 26, milkHr: 65,
    plumb: 'Optional kit', daily: 50, warranty: '2 years, home use',
    line: 'The usual European and Asian domestic supply. Faster warm-up, steady steam for guests.',
  },
  {
    id: 'cafe', name: '220 V · 16 A Café', short: '220 V café', volts: '220 V', amps: '16 A',
    price: 0, power: 3000, warmup: 7, cupsHr: 130, steamRecovery: 20, milkHr: 100,
    plumb: 'Included, mains + drain', daily: 120, warranty: '3 years, commercial',
    line: 'Heavy element, plumb-in kit and a commercial warranty for a small café bar.',
  },
]
export const SUPPLY_BY_ID = Object.fromEntries(SUPPLIES.map((s) => [s.id, s]))

export const DEFAULT_BUILD = { finish: 'stainless', wood: 'walnut', trim: 'brass', supply: '220' }

/* ---------------- café readiness spec table (columns = supplies) ---------------- */
export const SPEC_COLUMNS = SUPPLIES.map((s) => ({ id: s.id, name: s.name, short: s.short }))

export const SPEC_ROWS = [
  { label: 'Brew boiler', unit: 'L', values: { 110: '0.8', 220: '0.8', cafe: '0.8' } },
  { label: 'Steam boiler', unit: 'L', values: { 110: '1.6', 220: '1.6', cafe: '1.6' } },
  { label: 'Element power', unit: 'W', values: { 110: '1,400', 220: '2,300', cafe: '3,000' } },
  { label: 'Warm-up from cold', unit: 'min', values: { 110: '14', 220: '9', cafe: '7' } },
  { label: 'Espresso output', unit: 'cups/hr', values: { 110: '60', 220: '90', cafe: '130' } },
  { label: 'Steam recovery, 150 ml', unit: 's', values: { 110: '38', 220: '26', cafe: '20' } },
  { label: 'Milk drinks', unit: 'per hr', values: { 110: '40', 220: '65', cafe: '100' } },
  { label: 'Plumb-in kit', unit: '', values: { 110: 'Not offered', 220: 'Optional', cafe: 'Included' } },
  { label: 'Comfortable daily cups', unit: 'cups', values: { 110: '30', 220: '50', cafe: '120' } },
  { label: 'Warranty', unit: '', values: { 110: '2 yr home', 220: '2 yr home', cafe: '3 yr commercial' } },
]

export const ENGINEERING = [
  {
    title: 'E61 group head',
    text: 'A solid chrome group with a thermosyphon loop. It stays at temperature between shots, gives a gentle pre-infusion at the lever, and can be rebuilt with a gasket, a screen and a few O-rings for years.',
  },
  {
    title: 'Two boilers, two probes',
    text: 'Brew and steam water never mix. The brew boiler holds 93 °C to within a quarter of a degree, while the 1.6-litre steam boiler runs hotter and drier, so you can pull a shot and steam milk at the same moment.',
  },
  {
    title: 'Rotary pump, plumbable',
    text: 'A rotary vane pump on rubber mounts runs quieter than a vibration pump and holds a steady 9 bar. It can draw from the 2.4-litre rear reservoir or from the mains through the plumb-in kit.',
  },
  {
    title: 'Cups warm on top',
    text: 'The cup rail sits over a passive warming tray fed by the boiler waste heat. Six demitasses stay at serving temperature, and the rail keeps them from sliding when the bench is busy.',
  },
]

/* ---------------- lighting looks (Studio drawer) ---------------- */
export const LOOK_RENDER = {
  studio: {
    bg: '#1A1E24', fog: '#1E232B', fogDensity: 0.022,
    hemiSky: '#a9b7cc', hemiGround: '#242830', hemiInt: 0.62,
    keyColor: '#f3f5fa', keyInt: 2.5,
    rimColor: '#a9c0f0', rimInt: 1.25, rimPos: [-5.2, 3.8, -4.4],
    warmColor: '#ffcf9a', warmInt: 0.85, warmPos: [5.4, 2.6, 2.2],
    envInt: 1.05, exposure: 1.0,
    bloomStrength: 0.26, bloomRadius: 0.5, bloomThreshold: 2.1,
    agx: 0.35,
    temp: [0.995, 1.0, 1.02], lift: [0.0, 0.002, 0.005], gamma: [1.0, 1.0, 1.01], gain: [1.0, 1.0, 1.02],
    sat: 1.05, contrast: 1.04, vignette: 0.36, grain: 0.026,
    steamColor: '#eef3f6', steamOpacity: 0.36,
    hazeColor: '#cfdbe8', hazeOpacity: 0.085,
    shaftColor: '#d5e2f4', shaftOpacity: 0.04,
    reflTint: '#7e8794', floorTint: '#ffffff',
  },
  emerald: {
    bg: '#12211D', fog: '#13261F', fogDensity: 0.024,
    hemiSky: '#6fb59e', hemiGround: '#0f1a17', hemiInt: 0.5,
    keyColor: '#f1e4c8', keyInt: 2.2,
    rimColor: '#3fc79b', rimInt: 1.35, rimPos: [-5.2, 3.4, -4.2],
    warmColor: '#ffbe7a', warmInt: 0.95, warmPos: [5.2, 2.4, 2.4],
    envInt: 0.95, exposure: 1.04,
    bloomStrength: 0.4, bloomRadius: 0.58, bloomThreshold: 1.85,
    agx: 0.45,
    temp: [0.96, 1.0, 0.98], lift: [0.0, 0.006, 0.004], gamma: [0.99, 1.0, 0.99], gain: [0.97, 1.02, 1.0],
    sat: 1.08, contrast: 1.05, vignette: 0.42, grain: 0.03,
    steamColor: '#e8f4ee', steamOpacity: 0.38,
    hazeColor: '#a6d6c5', hazeOpacity: 0.085,
    shaftColor: '#9fdcC4', shaftOpacity: 0.05,
    reflTint: '#6f8a82', floorTint: '#e9f5f0',
  },
  morning: {
    bg: '#232A33', fog: '#2A323C', fogDensity: 0.018,
    hemiSky: '#d3dcea', hemiGround: '#333a44', hemiInt: 0.9,
    keyColor: '#fff6e8', keyInt: 2.7,
    rimColor: '#b9cdea', rimInt: 0.9, rimPos: [-5.2, 3.8, -4.4],
    warmColor: '#ffe0b4', warmInt: 0.9, warmPos: [5.4, 2.8, 2.2],
    envInt: 1.2, exposure: 1.02,
    bloomStrength: 0.2, bloomRadius: 0.45, bloomThreshold: 2.3,
    agx: 0.25,
    temp: [1.01, 1.0, 0.985], lift: [0.004, 0.004, 0.004], gamma: [1.01, 1.0, 1.0], gain: [1.02, 1.01, 1.0],
    sat: 1.0, contrast: 0.99, vignette: 0.26, grain: 0.022,
    steamColor: '#f4f7f9', steamOpacity: 0.32,
    hazeColor: '#dfe6ee', hazeOpacity: 0.06,
    shaftColor: '#eef2f7', shaftOpacity: 0.03,
    reflTint: '#8b95a2', floorTint: '#ffffff',
  },
  lounge: {
    bg: '#151A23', fog: '#161C28', fogDensity: 0.024,
    hemiSky: '#7f92b4', hemiGround: '#171b22', hemiInt: 0.46,
    keyColor: '#ffd9ad', keyInt: 2.0,
    rimColor: '#6f92e0', rimInt: 1.3, rimPos: [-5.2, 3.6, -4.4],
    warmColor: '#ffb36b', warmInt: 1.0, warmPos: [5.2, 2.2, 2.6],
    envInt: 0.92, exposure: 1.05,
    bloomStrength: 0.46, bloomRadius: 0.62, bloomThreshold: 1.8,
    agx: 0.55,
    temp: [1.04, 0.99, 0.94], lift: [0.006, 0.003, 0.002], gamma: [1.0, 0.99, 0.97], gain: [1.03, 0.99, 0.94],
    sat: 1.08, contrast: 1.05, vignette: 0.45, grain: 0.03,
    steamColor: '#f5e6d6', steamOpacity: 0.36,
    hazeColor: '#b9c2dd', hazeOpacity: 0.075,
    shaftColor: '#ffcf9c', shaftOpacity: 0.045,
    reflTint: '#7a7f92', floorTint: '#fff4e6',
  },
}

export const LOOKS = [
  { id: 'studio', name: 'Studio Steel', line: 'Cool slate, crisp strip lights', swatch: ['#2b313b', '#e4eaf1'] },
  { id: 'emerald', name: 'Emerald Bar', line: 'Deep green, warm brass glow', swatch: ['#12241f', '#3fb692'] },
  { id: 'morning', name: 'Roastery Morning', line: 'Soft daylight, pale slate', swatch: ['#4a5561', '#eef2f5'] },
  { id: 'lounge', name: 'Evening Lounge', line: 'Ink blue, amber pools', swatch: ['#141a26', '#e0a25c'] },
]

export const EFFECTS = [
  { key: 'pbr', name: 'PBR materials', desc: 'Brushed steel, powder coat, copper, walnut, porcelain' },
  { key: 'shadows', name: 'Soft shadows', desc: '2048 px key shadow and baked contact AO' },
  { key: 'hdri', name: 'Procedural HDRI', desc: 'PMREM studio softboxes, no .hdr file' },
  { key: 'reflection', name: 'Planar reflection', desc: 'Mirror pool on the honed slate counter' },
  { key: 'fog', name: 'Steam haze', desc: 'Fog, soft overhead shafts and drifting haze' },
  { key: 'particles', name: 'Steam particles', desc: 'GPU steam plume rising from the wand' },
  { key: 'grade', name: 'Colour grading', desc: 'Bloom, AgX / ACES tone map, grain, dither' },
]

export const CAMERA_VIEWS = [
  { id: 'hero', label: '3/4', aria: 'Three-quarter view' },
  { id: 'front', label: 'Front', aria: 'Straight-on front view' },
  { id: 'steam', label: 'Steam side', aria: 'Right side with the steam wand' },
  { id: 'top', label: 'Top', aria: 'Cup-warmer view from above' },
]

export const DEFAULT_STATE = {
  effects: { pbr: true, shadows: true, hdri: true, reflection: true, fog: true, particles: true, grade: true },
  look: 'studio',
  needles: true,
  workLight: true,
  camera: 'hero',
}

/* ---------------- exploded cutaway parts ---------------- */
export const CUTAWAY_PARTS = [
  {
    id: 'brew', name: 'Brew boiler', spec: '0.8 L copper',
    text: 'A dedicated 0.8-litre boiler keeps brew water at 93 °C, separate from steam. The PID nudges it back after every shot, so the next one starts level.',
  },
  {
    id: 'steam', name: 'Steam boiler', spec: '1.6 L copper',
    text: 'Enough dry steam for back-to-back lattes. The cool-touch wand stays where you leave it, with a two-hole tip for a tight microfoam.',
  },
  {
    id: 'pid', name: 'PID controller', spec: 'Dual probe, ±0.25 °C',
    text: 'Reads both boilers twice a second and switches the elements through a solid-state relay. No temperature surfing, no guesswork.',
  },
  {
    id: 'pump', name: 'Rotary pump', spec: '9 bar, adjustable',
    text: 'A rotary vane pump on rubber mounts — quieter than a vibration pump and plumbable to the mains. Brew pressure is set by one screw at the back.',
  },
  {
    id: 'lines', name: 'Copper lines', spec: 'Hand-bent',
    text: 'Every hot line is bent and brazed in the workshop, then pressure-tested at 15 bar before it goes into the case.',
  },
]

/* ---------------- barista maintenance journal ---------------- */
export const JOURNAL_FACTS = [
  { k: 'Backflush', v: 'Daily, with detergent every 10–15 shots' },
  { k: 'Group gasket', v: 'Replace every 12–18 months' },
  { k: 'Water filter', v: 'Every 6 months or 2,000 cups' },
  { k: 'Descale', v: 'Every 6–12 months, by water hardness' },
]

export const SERVICE_PLAN = [
  {
    when: 'Every session',
    task: 'Flush the group for two seconds, wipe the wand, rinse the basket and shower screen.',
    kit: 'Damp cloth — 1 min',
  },
  {
    when: 'Daily, end of service',
    task: 'Backflush with detergent after the last 10–15 shots, purge the steam wand, empty the drip tray.',
    kit: 'Blind basket, backflush powder — 5 min',
  },
  {
    when: 'Weekly',
    task: 'Soak the portafilter basket, shower screen and dispersion block in espresso detergent; brush the group gasket.',
    kit: 'Cafiza-style powder, group brush — 15 min',
  },
  {
    when: 'Every 6 months',
    task: 'Replace the water filter cartridge, check the water softener resin, test brew pressure with a blind gauge basket.',
    kit: 'Filter cartridge — 30 min',
  },
  {
    when: 'Every 12–18 months',
    task: 'Replace the group head gasket and shower screen; inspect the steam valve and vacuum-breaker seals.',
    kit: 'Gasket set, silicone grease — 45 min',
  },
  {
    when: 'Every 24 months',
    task: 'Descale both boilers with a citric solution (sooner, every 6–12 months, in hard-water areas), lubricate the brew cam.',
    kit: 'Citric descaler, food-safe grease — half a day',
  },
]

export const TROUBLESHOOT = [
  { symptom: 'Shot runs fast and tastes thin', cause: 'Grind too coarse, or dose too low', fix: 'Tighten the grind one step and dose 20 g in the double basket.' },
  { symptom: 'Group pressure will not rise', cause: 'Pump not primed, or reservoir low', fix: 'Fill the reservoir, then run the pump with the brew lever half-raised for ten seconds.' },
  { symptom: 'Steam is weak or sputters', cause: 'Wand tip blocked, or steam boiler cold', fix: 'Clear both tip holes with the pin and wait for the steam gauge to reach 1.2 bar.' },
  { symptom: 'Brew temperature creeps up', cause: 'PID probe loose, or scale on the element', fix: 'Check the probe plug on the brew boiler; if the gauge needle also drifts high, plan a descale.' },
]

export const CHECKLIST = [
  { id: 'backflush', label: 'Backflush the group with detergent after the last shots of the day' },
  { id: 'gasket', label: 'Check the group gasket for hardening, cracks or a leaking portafilter' },
  { id: 'filter', label: 'Replace the water filter cartridge (every 6 months or 2,000 cups)' },
  { id: 'descale', label: 'Descale both boilers with a citric solution (6–12 months by water hardness)' },
  { id: 'screen', label: 'Soak the shower screen, dispersion block and basket in espresso detergent' },
  { id: 'wand', label: 'Clear both steam-wand tip holes and purge the wand after every milk drink' },
  { id: 'resin', label: 'Recharge or replace the water softener resin' },
  { id: 'seals', label: 'Inspect the steam valve, vacuum breaker and hot-water seals for drips' },
  { id: 'pressure', label: 'Test brew pressure with a blind gauge basket — it should hold 9 bar' },
]

export const CHECKLIST_KEY = 'bellini-espresso.journal'

/* ---------------- dealer quote / bench demo ---------------- */
export const CITIES = ['Milano', 'Torino', 'London', 'Munich', 'New York', 'Mumbai', 'Singapore', 'Dubai', 'Sydney']
export const TIME_SLOTS = ['Morning, 9:00–12:00', 'Afternoon, 13:00–17:00', 'No preference']
export const ENQUIRY = ['Bench demo', 'Dealer quote', 'Both']

/* ---------------- small shared helpers ---------------- */
export function fmtUsd(n) {
  return '$' + Number(n).toLocaleString('en-US')
}

export function signedUsd(n) {
  return n === 0 ? 'Included' : `+${fmtUsd(n)}`
}

export function buildList(build) {
  const f = FINISH_BY_ID[build.finish] || FINISHES[0]
  const w = WOOD_BY_ID[build.wood] || WOODS[0]
  const t = TRIM_BY_ID[build.trim] || TRIMS[0]
  const s = SUPPLY_BY_ID[build.supply] || SUPPLY_BY_ID['220']
  return { finish: f, wood: w, trim: t, supply: s }
}

export function buildTotal(build) {
  const b = buildList(build)
  return BRAND.basePrice + b.finish.price + b.wood.price + b.trim.price
}

export function buildSentence(build) {
  const b = buildList(build)
  return `${b.finish.name} body, ${b.wood.name} wood, ${b.trim.name} trim, ${b.supply.name}`
}

export function buildSpecText(build) {
  const b = buildList(build)
  const lines = [
    'Bellini Brass — Dual Boiler · build specification',
    '',
    `${BRAND.baseLabel}: ${fmtUsd(BRAND.basePrice)}`,
    `Body finish — ${b.finish.name} (${b.finish.finish}): ${signedUsd(b.finish.price)}`,
    `Wood — ${b.wood.name} (${b.wood.finish}): ${signedUsd(b.wood.price)}`,
    `Gauge trim — ${b.trim.name} (${b.trim.finish}): ${signedUsd(b.trim.price)}`,
    `Power supply — ${b.supply.name}: included`,
    '',
    `Estimated price: ${fmtUsd(buildTotal(build))} USD (before tax and delivery)`,
    `Supplied on ${b.supply.name}: ${b.supply.power} W element, ${b.supply.warmup} min warm-up, ${b.supply.cupsHr} cups/hr`,
    'Fictional demo build — bellinibrass.example',
  ]
  return lines.join('\n')
}
