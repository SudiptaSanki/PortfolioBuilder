// Hana Sato · Studio — all editable content lives here.
// Every name, price, date and address is fictional demo content written for
// this portfolio template (the email uses the reserved .example TLD).

export const BRAND = {
  name: 'Hana Sato',
  studio: 'Hana Sato · Studio',
  tagline: 'Quiet Clay',
  place: 'Shigaraki, Shiga Prefecture',
  email: 'studio@hanasato.example',
}

// 4 glazes: PBR values drive the Three.js MeshPhysicalMaterial tween live;
// swatch is the small UI dot beside glaze names in the Edition Index.
export const GLAZES = [
  {
    id: 'celadon',
    name: 'Celadon',
    hex: '#8FB6A5',
    swatch: '#8FB6A5',
    roughness: 0.16,
    metalness: 0.02,
    clearcoat: 1.0,
    clearcoatRoughness: 0.055,
    sheen: 1.1,
    line: 'Cone 10 reduction · pale jade over iron slip · fine crackle',
    body:
      'A translucent feldspar celadon laid over iron-oxide slip. It breaks thin and grey-green across the lip and pools a deeper jade in the well of the bowl.',
  },
  {
    id: 'tenmoku',
    name: 'Tenmoku',
    hex: '#4E2B1B',
    swatch: '#A26B4E',
    roughness: 0.12,
    metalness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    sheen: 1.25,
    line: 'Cone 10 reduction · iron saturate, hare\'s-fur sheen · glassy',
    body:
      'Iron saturate fired hard to a glassy dark brown. Where the glaze thins at the rim it pulls toward rust, and the surface carries a faint hare\'s-fur streak.',
  },
  {
    id: 'shino',
    name: 'Shino Ash',
    hex: '#D6C0A8',
    swatch: '#D6C0A8',
    roughness: 0.42,
    metalness: 0.0,
    clearcoat: 0.42,
    clearcoatRoughness: 0.24,
    sheen: 0.72,
    line: 'Cone 10 reduction · feldspar shino, ash blush · soft matte',
    body:
      'Feldspar shino that stayed soft and dry in the kiln. Ash from the wood firing settles unevenly along the shoulder, leaving a faint blush of peach and grey.',
  },
  {
    id: 'cobalt',
    name: 'Cobalt Slip',
    hex: '#2F5089',
    swatch: '#6C93C8',
    roughness: 0.2,
    metalness: 0.04,
    clearcoat: 0.95,
    clearcoatRoughness: 0.07,
    sheen: 1.05,
    line: 'Cone 10 reduction · cobalt slip under clear glaze · deep indigo',
    body:
      'Cobalt carbonate brushed on as a slip, then sealed under a clear glaze. The brush marks stay visible through the glass, so no two cups in an edition match.',
  },
]

// 6-piece Edition Index from the 2026 firing.
export const PIECES = [
  {
    id: 'kumo',
    numeral: 'I',
    name: 'Kumo',
    meaning: 'Cloud',
    form: 'Chawan',
    glaze: 'celadon',
    year: '2026',
    dims: 'Ø 126 × H 76 mm',
    firing: 'Cone 10 · reduction · 1,300 °C',
    clay: 'Shigaraki stoneware, iron slip',
    weight: '342 g',
    edition: 'One of one',
    price: 420,
    fired: 'October 2026 · Reduction 12',
    blurb:
      'A wide summer chawan with a gently warped rim. The celadon breaks thinner to grey-green on the lip and pools deeper in the well.',
  },
  {
    id: 'yoru',
    numeral: 'II',
    name: 'Yoru',
    meaning: 'Night',
    form: 'Yunomi',
    glaze: 'tenmoku',
    year: '2026',
    dims: 'Ø 78 × H 98 mm',
    firing: 'Cone 10 · reduction · 1,300 °C',
    clay: 'Coarse Shigaraki stoneware',
    weight: '268 g',
    edition: 'Edition of 4',
    price: 260,
    fired: 'October 2026 · Reduction 12',
    blurb:
      'Tall enough for a full pour and narrow enough to hold the heat. The tenmoku runs thin at the rim, where the iron shows through as warm rust.',
  },
  {
    id: 'asagiri',
    numeral: 'III',
    name: 'Asagiri',
    meaning: 'Morning Mist',
    form: 'Chawan',
    glaze: 'shino',
    year: '2026',
    dims: 'Ø 132 × H 78 mm',
    firing: 'Cone 10 · reduction · 1,300 °C',
    clay: 'Mino stoneware, feldspar shino',
    weight: '386 g',
    edition: 'One of one',
    price: 480,
    fired: 'November 2026 · Anagama 12',
    blurb:
      'Shino from the cool edge of the kiln, where the ash settled overnight. The surface stays soft and matte, with a faint blush along the shoulder.',
  },
  {
    id: 'shio',
    numeral: 'IV',
    name: 'Shio',
    meaning: 'Tide',
    form: 'Yunomi',
    glaze: 'celadon',
    year: '2026',
    dims: 'Ø 76 × H 94 mm',
    firing: 'Cone 10 · reduction · 1,300 °C',
    clay: 'Shigaraki stoneware, iron slip',
    weight: '240 g',
    edition: 'Edition of 6',
    price: 240,
    fired: 'October 2026 · Reduction 12',
    blurb:
      'A straight-walled yunomi with a slight flare at the lip. Thrown in the same session as Kumo, so the glaze and clay read as a pair.',
  },
  {
    id: 'aiiro',
    numeral: 'V',
    name: 'Aiiro',
    meaning: 'Indigo',
    form: 'Guinomi',
    glaze: 'cobalt',
    year: '2026',
    dims: 'Ø 68 × H 62 mm',
    firing: 'Cone 10 · reduction · 1,300 °C',
    clay: 'Mino stoneware, cobalt slip',
    weight: '148 g',
    edition: 'Edition of 8',
    price: 190,
    fired: 'November 2026 · Anagama 12',
    blurb:
      'A small sake cup brushed with cobalt slip before the clear glaze went on. Each cup in the edition shows a different brush line.',
  },
  {
    id: 'hidamari',
    numeral: 'VI',
    name: 'Hidamari',
    meaning: 'Sun Spot',
    form: 'Chawan',
    glaze: 'tenmoku',
    year: '2026',
    dims: 'Ø 120 × H 72 mm',
    firing: 'Cone 10 · reduction · 1,300 °C',
    clay: 'Coarse Shigaraki stoneware',
    weight: '318 g',
    edition: 'One of one',
    price: 460,
    fired: 'November 2026 · Anagama 12',
    blurb:
      'A low, generous chawan for tea shared between two people. The tenmoku keeps a hare\'s-fur streak where the glaze ran at the rim.',
  },
]

// Kiln Calendar 2026–2027. `tone` styles the availability word only.
export const CALENDAR = [
  {
    id: 'reduction-12',
    date: '12–15 Nov 2026',
    title: 'Reduction 12',
    detail: 'Gas reduction · Cone 10',
    status: 'Fired',
    tone: 'past',
    bookable: false,
  },
  {
    id: 'anagama-13',
    date: '14–17 Jan 2027',
    title: 'Anagama 13',
    detail: 'Three-day wood firing · Cone 11–12',
    status: '2 places open',
    tone: 'open',
    bookable: true,
  },
  {
    id: 'shino-07',
    date: '11–14 Mar 2027',
    title: 'Shino Ash 07',
    detail: 'Gas reduction · Cone 10',
    status: 'Open',
    tone: 'open',
    bookable: true,
  },
  {
    id: 'celadon-22',
    date: '20–23 May 2027',
    title: 'Celadon 22',
    detail: 'Gas reduction · Cone 10',
    status: 'Waitlist',
    tone: 'wait',
    bookable: true,
  },
  {
    id: 'tenmoku-09',
    date: '8–11 Jul 2027',
    title: 'Tenmoku 09',
    detail: 'Gas reduction · Cone 10',
    status: 'Open',
    tone: 'open',
    bookable: true,
  },
  {
    id: 'anagama-14',
    date: '16–19 Sep 2027',
    title: 'Anagama 14',
    detail: 'Three-day wood firing · Cone 11–12',
    status: 'Open',
    tone: 'open',
    bookable: true,
  },
]

export const STUDIO_FACTS = [
  ['Since', '2016'],
  ['Studio', 'Shigaraki, Shiga Prefecture'],
  ['Kilns', 'Wood-fired anagama & gas reduction'],
  ['Visits', 'Thursdays, 14:00–17:00, by appointment'],
]

export const NAV_LINKS = [
  { id: 'glaze', index: '01', label: 'The Glaze Study' },
  { id: 'editions', index: '02', label: 'Edition Index' },
  { id: 'kiln', index: '03', label: 'Kiln Calendar' },
  { id: 'studio', index: '04', label: 'Studio' },
]

export const BUDGETS = [
  'Under $200',
  '$200 – $400',
  '$400 – $700',
  '$700 and above',
  'Not sure yet',
]

export function glazeById(id) {
  return GLAZES.find((g) => g.id === id) || GLAZES[0]
}

export function pieceById(id) {
  return PIECES.find((p) => p.id === id) || null
}

export function formatPrice(n) {
  return '$' + Number(n).toLocaleString('en-US')
}
