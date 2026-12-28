// Sola Coco — every word, number and color on the site lives here.
// Fictional brand, fictional grove, fictional stockists: demo content only.

export const NAV_LINKS = [
  { href: '#flavors', label: 'Flavors' },
  { href: '#sourcing', label: 'Sourcing' },
  { href: '#pack', label: 'Pack' },
  { href: '#wholesale', label: 'Wholesale' },
]

export const CONTACT_EMAIL = 'orders@solacoco.example'

export const FLAVORS = [
  {
    id: 'raw',
    name: 'Raw',
    fullName: 'No. 1 Raw',
    tagline: 'The plain one, straight from the nut.',
    blurb:
      'Nothing sits between the shell and the can. Pressed cold and sealed the same morning, it tastes like the coconut you would drink on the beach — minus the machete.',
    notes: 'Clean and faintly sweet, with a grassy finish that fades fast.',
    bestFor: 'First cans, long afternoons, and anyone who reads the ingredients list first.',
    accent: '#00A8E8', // 3D glow + UI accent
    accentDeep: '#0069A3',
    cardBg: '#E7F6FD',
    cardInk: '#062433',
    // Canvas label palette (top → mid → deep)
    labelTop: '#19B8F0',
    labelMid: '#00A8E8',
    labelDeep: '#0074B4',
    labelInk: '#F7FCFF',
    pillBg: '#C7F464',
    pillInk: '#062433',
    waveA: 'rgba(255,255,255,0.16)',
    waveB: 'rgba(0,95,127,0.35)',
    stripe: '#C7F464',
    // SVG can art
    canBody: ['#8FE3FF', '#00A8E8', '#0069A3', '#004C76'],
    canLabel: ['#25BCF2', '#00A8E8', '#0077B8'],
    canInk: '#F7FCFF',
    canZing: '#C7F464',
    facts: { kcal: 64, potassium: 615, sugar: '9.8 g', addedSugar: '0 g', volume: '330 ml' },
    ingredients: ['Green coconut water (100%).'],
    nutrition: [
      ['Energy', '268 kJ / 64 kcal', '81 kJ / 19 kcal'],
      ['Fat', '0 g', '0 g'],
      ['Carbohydrate', '12.6 g', '3.8 g'],
      ['of which naturally occurring sugars', '9.8 g', '3.0 g'],
      ['Added sugars', '0 g', '0 g'],
      ['Protein', '1.9 g', '0.6 g'],
      ['Salt', '0.24 g', '0.07 g'],
      ['Potassium', '615 mg', '186 mg'],
      ['Magnesium', '24 mg', '7 mg'],
      ['Sodium', '96 mg', '29 mg'],
    ],
    serve: 'Best at 4–6 °C, straight from the can. Once opened, finish it.',
    allergen: 'Allergens: none. Packed in a facility that also handles tree nuts.',
  },
  {
    id: 'lime',
    name: 'Lime Twist',
    fullName: 'No. 2 Lime Twist',
    tagline: 'A half lime, squeezed in cold.',
    blurb:
      'The same green coconut base with a little cold-pressed lime juice and a whisper of peel oil. It wakes the whole can up without turning it into a limeade.',
    notes: 'Bright lime zest up front, coconut underneath, a dry, clean finish.',
    bestFor: 'Hot afternoons, post-run, and anything that used to ask for a slice of lime.',
    accent: '#9FDB2A',
    accentDeep: '#4E7A0F',
    cardBg: '#F5FBE1',
    cardInk: '#1B3105',
    labelTop: '#DDF981',
    labelMid: '#C7F464',
    labelDeep: '#9BD83A',
    labelInk: '#062433',
    pillBg: '#062433',
    pillInk: '#C7F464',
    waveA: 'rgba(255,255,255,0.34)',
    waveB: 'rgba(0,105,163,0.22)',
    stripe: '#00A8E8',
    canBody: ['#EFFBCB', '#C7F464', '#9BD83A', '#5E8E18'],
    canLabel: ['#E2FB8E', '#C7F464', '#A6DE44'],
    canInk: '#062433',
    canZing: '#00A8E8',
    facts: { kcal: 67, potassium: 590, sugar: '9.9 g', addedSugar: '0 g', volume: '330 ml' },
    ingredients: ['Green coconut water (98.2%)', 'cold-pressed lime juice (1.5%)', 'lime peel oil (0.3%).'],
    nutrition: [
      ['Energy', '280 kJ / 67 kcal', '85 kJ / 20 kcal'],
      ['Fat', '0 g', '0 g'],
      ['Carbohydrate', '13.2 g', '4.0 g'],
      ['of which naturally occurring sugars', '9.9 g', '3.0 g'],
      ['Added sugars', '0 g', '0 g'],
      ['Protein', '1.8 g', '0.5 g'],
      ['Salt', '0.25 g', '0.08 g'],
      ['Potassium', '590 mg', '179 mg'],
      ['Magnesium', '23 mg', '7 mg'],
      ['Sodium', '98 mg', '30 mg'],
    ],
    serve: 'Best at 4–6 °C. Try it over ice with a salty snack.',
    allergen: 'Allergens: none. Packed in a facility that also handles tree nuts.',
  },
  {
    id: 'hibiscus',
    name: 'Hibiscus Chill',
    fullName: 'No. 3 Hibiscus Chill',
    tagline: 'Cold-brewed hibiscus, steeped in the water.',
    blurb:
      'Dried hibiscus petals steep in cold coconut water overnight. No heat, no syrup — just the tart, rosy depth the flower gives up when you let it take its time.',
    notes: 'Tart hibiscus and a rose-petal edge, softened by the coconut’s own sweetness.',
    bestFor: 'Evening pours, gin-adjacent mocktails and anyone who finds plain water too plain.',
    accent: '#F0558C',
    accentDeep: '#A41F53',
    cardBg: '#FDECF3',
    cardInk: '#3A0A20',
    labelTop: '#FF86B0',
    labelMid: '#F0558C',
    labelDeep: '#C42B65',
    labelInk: '#F7FCFF',
    pillBg: '#F7FCFF',
    pillInk: '#3A0A20',
    waveA: 'rgba(255,255,255,0.18)',
    waveB: 'rgba(58,10,32,0.28)',
    stripe: '#C7F464',
    canBody: ['#FFBFD4', '#F0558C', '#C42B65', '#7E123F'],
    canLabel: ['#FF7FAA', '#F0558C', '#CC3269'],
    canInk: '#F7FCFF',
    canZing: '#C7F464',
    facts: { kcal: 62, potassium: 565, sugar: '9.2 g', addedSugar: '0 g', volume: '330 ml' },
    ingredients: ['Green coconut water (97.4%)', 'cold-brewed hibiscus tea (2.4%)', 'lime juice (0.2%).'],
    nutrition: [
      ['Energy', '259 kJ / 62 kcal', '78 kJ / 19 kcal'],
      ['Fat', '0 g', '0 g'],
      ['Carbohydrate', '12.2 g', '3.7 g'],
      ['of which naturally occurring sugars', '9.2 g', '2.8 g'],
      ['Added sugars', '0 g', '0 g'],
      ['Protein', '1.7 g', '0.5 g'],
      ['Salt', '0.23 g', '0.07 g'],
      ['Potassium', '565 mg', '171 mg'],
      ['Magnesium', '22 mg', '7 mg'],
      ['Sodium', '92 mg', '28 mg'],
    ],
    serve: 'Best at 4–6 °C, poured over a big cube of ice.',
    allergen: 'Allergens: none. Packed in a facility that also handles tree nuts.',
  },
]

export const FLAVOR_BY_ID = Object.fromEntries(FLAVORS.map((f) => [f.id, f]))

export const TIMELINE = [
  {
    time: '05:40',
    title: 'Picked by hand',
    text: 'Nine-month green nuts come down from the palms at Veppal before the coast road has warmed up.',
  },
  {
    time: '08:15',
    title: 'Pressed cold',
    text: 'Shredded flesh goes straight to the press. No heat, no concentrate, no kettle anywhere near it.',
  },
  {
    time: '09:05',
    title: 'Chilled to 2 °C',
    text: 'The morning’s run drops into stainless tanks and stays cold from this moment on.',
  },
  {
    time: '10:30',
    title: 'Sealed',
    text: 'Into slim 330 ml cans, labeled and boxed before the first proper rain of the afternoon.',
  },
]

export const PROMISES = [
  {
    title: 'Never from concentrate',
    text: 'Every can is pressed from whole green coconuts, never rebuilt from syrup and water.',
  },
  {
    title: 'No added sugar',
    text: 'The sweetness is the one the nut came with. Nothing else goes in to help it along.',
  },
  {
    title: 'Nothing heated',
    text: 'Held at 2–4 °C from press to can so the flavor stays as raw as the morning it was made.',
  },
  {
    title: 'No preservatives',
    text: 'Chilled from the grove to your fridge. That is the entire preservation plan.',
  },
]

export const PACKS = [
  {
    id: 'four',
    name: 'Four to try',
    cans: 4,
    price: 14,
    perCan: '3.50',
    note: 'One of each flavor, or four of your favorite.',
    shipping: 'Chilled delivery, $4',
  },
  {
    id: 'twelve',
    name: 'Twelve, the usual',
    cans: 12,
    price: 38,
    perCan: '3.17',
    note: 'Two weeks for one a day, or one good weekend.',
    shipping: 'Free chilled delivery',
  },
  {
    id: 'case',
    name: 'Case of 24',
    cans: 24,
    price: 69,
    perCan: '2.88',
    note: 'For studios, gyms and fridges that run dry.',
    shipping: 'Free chilled delivery',
  },
]

export const PACK_BY_ID = Object.fromEntries(PACKS.map((p) => [p.id, p]))

export const STOCKISTS = [
  { shop: 'Drift Pantry', area: 'Pali Naka, Bandra', city: 'Mumbai' },
  { shop: 'Green Room Cold Store', area: '100 Ft Road, Indiranagar', city: 'Bengaluru' },
  { shop: 'Casa Fresca', area: '18th June Road, Panjim', city: 'Goa' },
  { shop: 'The Juice Bar Co.', area: 'Khan Market', city: 'New Delhi' },
  { shop: 'Aloe & Oak', area: 'North Main Road, Koregaon Park', city: 'Pune' },
]

export const BUYER_TYPES = [
  { value: 'home', label: 'Home order' },
  { value: 'cafe', label: 'Café or restaurant' },
  { value: 'gym', label: 'Gym or studio' },
  { value: 'hotel', label: 'Hotel or pantry' },
]

export const ORDER_FLAVORS = [
  { value: 'raw', label: 'Raw' },
  { value: 'lime', label: 'Lime Twist' },
  { value: 'hibiscus', label: 'Hibiscus Chill' },
  { value: 'mixed', label: 'Mixed case' },
]

export const ORDER_PACKS = [
  { value: 'sample', label: 'Sample — 3 cans' },
  { value: 'four', label: '4-pack' },
  { value: 'twelve', label: '12-pack' },
  { value: 'case', label: 'Case of 24' },
]
