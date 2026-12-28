// Voltaic Cycles — platform data model.
// Every figure, edition, client outcome and compliance claim below is fictional
// demo content written for this Business / Industrial Design portfolio template.

export const BRAND = {
  name: 'Voltaic Cycles',
  short: 'VOLTAIC',
  descriptor: 'Electric Urban Mobility & Industrial Design Studio',
  platform: 'V—01',
  year: '2026',
  location: 'Rotterdam — Frame Lab · Taichung — Drive Lab',
  email: 'hello@voltaiccycles.example',
  availability: 'Test rides open · Rotterdam & 14 partner dealers',
  batteryWh: 540,
}

export const HERO_STATS = [
  { value: '540', unit: 'Wh', label: 'Spine battery' },
  { value: '95', unit: 'Nm', label: 'Hub motor' },
  { value: '16.2', unit: 'kg', label: 'City build' },
  { value: '0.28', unit: 'm²', label: 'CdA · Aero posture' },
]

export const FINISHES = [
  {
    id: 'titanium',
    name: 'Raw Titanium',
    code: '01',
    hex: '#C9CED6',
    metalness: 0.94,
    roughness: 0.26,
    emissive: '#000000',
    emissiveStrength: 0,
    swatch: 'linear-gradient(135deg, #F1F4F8 0%, #A9B0BA 48%, #6F7783 100%)',
    note: 'Brushed Ti-6Al-4V over 6061-T6. 0.4 µm bead-blast, clear anodise.',
  },
  {
    id: 'cobalt',
    name: 'Signal Cobalt',
    code: '02',
    hex: '#1D4ED8',
    metalness: 0.72,
    roughness: 0.3,
    emissive: '#0A1E5C',
    emissiveStrength: 0.12,
    swatch: 'linear-gradient(135deg, #7DA2FF 0%, #2456E6 46%, #0E2A86 100%)',
    note: 'Six-coat nano-ceramic enamel. Readable from a block away.',
  },
  {
    id: 'carbon',
    name: 'Stealth Carbon',
    code: '03',
    hex: '#17191F',
    metalness: 0.42,
    roughness: 0.5,
    emissive: '#000000',
    emissiveStrength: 0,
    swatch: 'linear-gradient(135deg, #4A4E58 0%, #1A1C22 44%, #08090C 100%)',
    note: '3K twill weave under matte clear. 180 g lighter, no decals.',
  },
  {
    id: 'volt',
    name: 'Acid Volt',
    code: '04',
    hex: '#C6FF3D',
    metalness: 0.5,
    roughness: 0.32,
    emissive: '#3B5200',
    emissiveStrength: 0.22,
    swatch: 'linear-gradient(135deg, #F1FFB8 0%, #C6FF3D 46%, #6E9410 100%)',
    note: 'Fluoro e-coat with retro-reflective clear. The one you saw first.',
  },
]

export const ASSISTS = [
  {
    id: 'eco',
    label: 'Eco',
    chip: '120 km',
    range: 120,
    torque: 45,
    topSpeed: 25,
    support: 40,
    accent: '#3B82F6',
    wheelSpeed: 0.55,
    flow: 0.6,
    note: 'Longest range, softest ramp.',
  },
  {
    id: 'urban',
    label: 'Urban',
    chip: '85 km',
    range: 85,
    torque: 65,
    topSpeed: 32,
    support: 70,
    accent: '#C6FF3D',
    wheelSpeed: 0.95,
    flow: 0.85,
    note: 'Default. City cadence, quick off the line.',
  },
  {
    id: 'boost',
    label: 'Boost',
    chip: '95 Nm',
    range: 55,
    torque: 95,
    topSpeed: 45,
    support: 100,
    accent: '#C6FF3D',
    wheelSpeed: 1.65,
    flow: 1.25,
    note: 'Full 95 Nm for grades and cargo.',
  },
]

export const MENU_ITEMS = [
  { id: 'top', index: '01', label: 'Overview', meta: 'Configurator · 3D' },
  { id: 'editions', index: '02', label: 'Editions', meta: 'V1 · V2 · V3' },
  { id: 'range', index: '03', label: 'Range Lab', meta: 'Rider · grade · assist' },
  { id: 'aero', index: '04', label: 'Aero & Validation', meta: 'Tunnel · fatigue · dyno' },
  { id: 'studio', index: '05', label: 'Studio', meta: 'Programmes · proof' },
  { id: 'contact', index: '06', label: 'Test Ride', meta: 'Dealers · fleet · studio' },
]

export const MENU_SPECS = [
  ['FRAME', 'Hydroformed 6061-T6 spine'],
  ['MOTOR', 'VC-Hub M2 · 95 Nm'],
  ['BATTERY', '540 Wh · removable'],
  ['MASS', '16.2 kg · City build'],
  ['AERO', '0.28 m² CdA · Aero posture'],
  ['WARRANTY', '5 yr frame · 2 yr drive'],
]

export const EDITIONS = [
  {
    id: 'city',
    index: '01',
    name: 'V1 City',
    slug: 'city',
    tagline: 'The 6:15 commute, rebuilt.',
    description:
      'Upright geometry, full fenders and a 540 Wh spine for stop-start streets. Belt drive, so there is no chain oil on your trousers.',
    price: 'from €3,490',
    rangeLabel: '120 km Eco',
    weight: '16.2 kg',
    payload: '120 kg',
    tyre: '700 × 40c',
    gearing: '5-speed internal hub',
    accent: '#C6FF3D',
    highlights: ['Full fenders + integrated lights', 'Carbon belt drive', 'One-hand removable 540 Wh spine'],
    geometry: [
      ['Reach', '405 mm'],
      ['Stack', '600 mm'],
      ['Head angle', '71.5°'],
      ['Seat angle', '73.0°'],
      ['Chainstay', '445 mm'],
      ['Wheelbase', '1,090 mm'],
      ['BB drop', '65 mm'],
      ['Standover', '560 mm'],
    ],
    components: [
      ['Motor', 'VC-Hub M2 · 250 W · 95 Nm peak'],
      ['Battery', '540 Wh removable · 21700 cells · IP67'],
      ['Drive', 'VC Belt carbon drive · 5-speed internal hub'],
      ['Brakes', 'VC Hydraulic disc · 180 mm front / 160 mm rear'],
      ['Tyres', 'VC Roll 700 × 40c · puncture belt'],
      ['Cockpit', 'Panchang alloy bar · 620 mm · integrated 2.4 in display'],
      ['Frame', '6061-T6 hydroformed spine · 5-year warranty'],
      ['Mass', '16.2 kg (size M, with pedals)'],
    ],
  },
  {
    id: 'cargo',
    index: '02',
    name: 'V2 Cargo',
    slug: 'cargo',
    tagline: 'A longtail that fits the bike lane.',
    description:
      'The same spine stretched into a 1,280 mm wheelbase with a 68 × 42 cm deck, dual kickstand and a 180 kg payload. Built for school runs, depots and everything between.',
    price: 'from €4,290',
    rangeLabel: '85 km Urban',
    weight: '24.8 kg',
    payload: '180 kg',
    tyre: '20 × 2.6 in',
    gearing: '5-speed internal + walk assist',
    accent: '#3B82F6',
    highlights: ['68 × 42 cm cargo deck + rails', 'Optional 300 Wh Range Pack', 'Dual-leg kickstand, 180 kg rated'],
    geometry: [
      ['Reach', '420 mm'],
      ['Stack', '620 mm'],
      ['Head angle', '70.0°'],
      ['Seat angle', '72.0°'],
      ['Chainstay', '580 mm'],
      ['Wheelbase', '1,280 mm'],
      ['BB drop', '55 mm'],
      ['Standover', '545 mm'],
    ],
    components: [
      ['Motor', 'VC-Hub M3 · 250 W · 95 Nm · 30 s boost hold'],
      ['Battery', '540 Wh removable + optional 300 Wh Range Pack'],
      ['Drive', 'VC Belt carbon drive · 5-speed internal hub · walk assist'],
      ['Brakes', 'VC Hydraulic disc · 203 mm front / 180 mm rear'],
      ['Tyres', 'VC Haul 20 × 2.6 in · reinforced sidewall'],
      ['Cargo', '68 × 42 cm deck · rail cleats · 180 kg system limit'],
      ['Frame', 'Stretched 6061-T6 spine · twin top-tube brace'],
      ['Mass', '24.8 kg (without Range Pack)'],
    ],
  },
  {
    id: 'gravel',
    index: '03',
    name: 'V3 Gravel',
    slug: 'gravel',
    tagline: 'For the 4% of the ride that is not paved.',
    description:
      'Slack enough for 45c knobs, short enough to carve a bike lane. A 40 mm fork and gravel-tuned torque map make the drainage road feel like a shortcut.',
    price: 'from €3,890',
    rangeLabel: '95 km Mixed',
    weight: '15.4 kg',
    payload: '120 kg',
    tyre: '700 × 45c',
    gearing: '1 × 11 electronic',
    accent: '#C6FF3D',
    highlights: ['40 mm air fork, lockout on the bar', 'Torque map tuned for loose climbs', 'Clearance for 700 × 45c knobs'],
    geometry: [
      ['Reach', '415 mm'],
      ['Stack', '590 mm'],
      ['Head angle', '72.0°'],
      ['Seat angle', '73.5°'],
      ['Chainstay', '430 mm'],
      ['Wheelbase', '1,065 mm'],
      ['BB drop', '70 mm'],
      ['Standover', '575 mm'],
    ],
    components: [
      ['Motor', 'VC-Hub M2S · 250 W · 95 Nm · loose-surface map'],
      ['Battery', '540 Wh removable · 21700 cells · IP67'],
      ['Drive', '1 × 11 electronic · 46 T belt ring · 11–46 cassette'],
      ['Brakes', 'VC Hydraulic disc · 160 mm front / 160 mm rear'],
      ['Tyres', 'VC Grip 700 × 45c · tubeless-ready'],
      ['Fork', 'VC Gravel 40 mm air · lockout · 100 × 12 mm thru-axle'],
      ['Frame', '6061-T6 hydroformed spine · dropped stays'],
      ['Mass', '15.4 kg (size M, with pedals)'],
    ],
  },
]

export const AERO_POSTURES = [
  { id: 'upright', label: 'Upright', cda: 0.52, note: 'Hands high, chest open. 0.52 m².' },
  { id: 'sport', label: 'Sport', cda: 0.38, note: 'Elbows out, torso at 40°. 0.38 m².' },
  { id: 'aero', label: 'Aero', cda: 0.28, note: 'Forearms level, chin down. 0.28 m².' },
]

export const VALIDATION = [
  {
    code: 'AER-46',
    title: 'Aero cell',
    figure: '46 h',
    unit: 'in tunnel',
    body: 'Four rider postures sized in the WT-2 cell at 25, 32 and 45 km/h. Aero posture settles at 0.28 m² CdA, 46% less drag than upright.',
  },
  {
    code: 'FAT-212',
    title: 'Frame fatigue',
    figure: '212k',
    unit: 'cycles',
    body: 'Spine frame pushed through the ISO 4210-6 load envelope on two rigs. No cracks, no permanent set. The battery case is part of the down tube, not a box bolted to it.',
  },
  {
    code: 'DYN-1450',
    title: 'Drive dyno',
    figure: '1,450',
    unit: 'km continuous',
    body: 'Hub motor held 95 Nm for 30 s bursts and 65 Nm continuous. Peak stator temperature 54 °C at 32 °C ambient.',
  },
  {
    code: 'BRK-124',
    title: 'Brake & climate',
    figure: '12.4',
    unit: 'm to 0 km/h',
    body: '180 mm rotors stop from 25 km/h in 12.4 m on wet asphalt. Pack validated from −10 °C to +45 °C and sealed to IP67.',
  },
]

export const TIERS = [
  {
    id: 'sprint',
    name: 'Frame Architecture Sprint',
    weeks: '6 weeks',
    from: 'from €18,000',
    body: 'A focused packaging and geometry study for a new light-EV frame, ending in a mule you can ride.',
    items: ['Packaging study + ergonomic mule', 'Three tube-loft iterations', 'FEA load envelope', 'Manufacturing brief for tooling'],
    flagship: false,
  },
  {
    id: 'drive',
    name: 'Drive & Battery Integration',
    weeks: '10 weeks',
    from: 'from €42,000',
    body: 'Motor, pack, thermal model and torque map packaged into your frame and proven on the bench.',
    items: ['Pack + motor packaging', 'Thermal model and dyno runs', 'Firmware torque map', 'Compliance pre-screen'],
    flagship: true,
  },
  {
    id: 'vehicle',
    name: 'Full Vehicle Programme',
    weeks: '16–24 weeks',
    from: 'from €95,000',
    body: 'Design freeze, tooling liaison, a pilot fleet and the dossier your dealers and regulators need.',
    items: ['Industrial design freeze', 'Tooling liaison + pilot fleet of 40', 'Homologation dossier', 'Dealer training kit'],
    flagship: false,
  },
]

export const PROCESS = [
  { n: '01', title: 'Scan & brief', note: 'Rider, cargo, street and service access mapped before a line is drawn.' },
  { n: '02', title: 'Packaging loops', note: 'Three frame iterations in CAD with a 1:1 mule for fit.' },
  { n: '03', title: 'Tunnel & fatigue', note: 'Aero cell, dyno and frame rig runs against the brief.' },
  { n: '04', title: 'Pilot build', note: 'Forty units with your dealer network, then design freeze.' },
]

export const CASES = [
  {
    client: 'Kvist Courier · Malmö',
    title: 'V2 Cargo pilot, 84 bikes',
    stat: '22%',
    statLabel: 'faster depot loops',
    body: 'Eleven months of daily cargo use, 2,900 km per rider per month. Brake service intervals stretched 1.8× and no frame returned for weld repair.',
  },
  {
    client: 'Lumen Bike Share · Porto',
    title: '4,100-bike city fleet',
    stat: '96.4%',
    statLabel: 'fleet uptime',
    body: 'Three seasons across a 4,100-bike network. 41 million km ridden, zero frame recalls, and a battery rotation that stayed inside 6% of forecast.',
  },
  {
    client: 'Atelier Nord · Copenhagen',
    title: 'V3 Gravel limited series',
    stat: '6 wks',
    statLabel: 'brief to rideable mule',
    body: 'A 400-unit limited run designed around one hydroformed spine. The tunnel numbers matched on-road tests within 3%.',
  },
]

export const TESTIMONIALS = [
  {
    quote: 'They handed us a frame we could tool on the first pass. That almost never happens.',
    name: 'Ida Halvorsen',
    role: 'Head of Fleet, Kvist Courier',
  },
  {
    quote: 'The tunnel numbers matched the road within three percent. We stopped guessing at range.',
    name: 'Matteo Ruiz',
    role: 'CTO, Lumen Bike Share',
  },
]

export const STUDIO_FACTS = [
  ['Founded', '2019'],
  ['Studios', 'Rotterdam · Taichung'],
  ['Team', '14 designers & engineers'],
  ['Platforms launched', '6'],
  ['Units on the road', '3,200+'],
]

// ---------------------------------------------------------------------------
// Spec & Range Simulator — deterministic estimated-range model
// ---------------------------------------------------------------------------
export const RANGE = {
  batteryWh: 540,
  baseWeightKg: 74,
  minWeight: 50,
  maxWeight: 120,
  minGrade: -6,
  maxGrade: 12,
  baseRanges: { eco: 120, urban: 85, boost: 55 },
}

export function computeRange({ weight = 74, grade = 0, mode = 'urban' }) {
  const w = Math.min(RANGE.maxWeight, Math.max(RANGE.minWeight, Number(weight) || 74))
  const g = Math.min(RANGE.maxGrade, Math.max(RANGE.minGrade, Number(grade) || 0))
  const assist = ASSISTS.find((a) => a.id === mode) || ASSISTS[1]
  const baseRange = RANGE.baseRanges[assist.id]
  const baseWhPerKm = RANGE.batteryWh / baseRange
  const weightMul = 1 + 0.0075 * (w - RANGE.baseWeightKg)
  const gradeMul = g >= 0 ? 1 + 0.075 * g : Math.max(0.55, 1 + 0.05 * g)
  const rawKm = RANGE.batteryWh / (baseWhPerKm * weightMul * gradeMul)
  const rangeKm = Math.max(18, Math.min(160, Math.round(rawKm)))
  const whPerKm = RANGE.batteryWh / rawKm
  const commutePct = Math.max(0, Math.round((1 - 20 / rawKm) * 100))
  return {
    rangeKm,
    rawKm,
    whPerKm,
    baseWhPerKm,
    weightMul,
    gradeMul,
    batteryWh: RANGE.batteryWh,
    commutePct,
    chargeHours: 1.9,
    assist,
  }
}

// ---------------------------------------------------------------------------
// Wind-Tunnel drag bench — F = ½ · ρ · CdA · v², P = F · v
// ---------------------------------------------------------------------------
export const AIR = { rho: 1.225 }

export function computeAero({ speed = 45, cda = 0.28 }) {
  const v = Math.max(0, Number(speed)) / 3.6
  const dragN = 0.5 * AIR.rho * cda * v * v
  const powerW = dragN * v
  const uprightW = 0.5 * AIR.rho * 0.52 * v * v * v
  return {
    speed: Number(speed),
    cda,
    dragN,
    powerW,
    savedW: Math.max(0, uprightW - powerW),
  }
}

export const INQUIRY_TYPES = [
  { id: 'test-ride', label: 'Test ride' },
  { id: 'dealer', label: 'Dealer / retail' },
  { id: 'fleet', label: 'Fleet & cargo' },
  { id: 'studio', label: 'Studio programme' },
]
