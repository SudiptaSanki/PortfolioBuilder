// Velox Ridge — content model for the VR-01 Summit showcase.
// Fictional brand, original copy. Everything the sections render comes from here.

export const PRODUCT = {
  brand: 'Velox Ridge',
  model: 'VR-01 Summit',
  price: 185,
  currency: 'USD',
  reserveEmail: 'reserve@veloxridge.example',
  sizes: [
    { eu: 40, us: '7', stock: true },
    { eu: 41, us: '8', stock: true },
    { eu: 42, us: '8.5', stock: true },
    { eu: 43, us: '9.5', stock: true },
    { eu: 44, us: '10', stock: true },
    { eu: 45, us: '11', stock: true },
    { eu: 46, us: '12', stock: true },
    { eu: 47, us: '12.5', stock: false },
  ],
  fit: [
    { id: 'standard', label: 'Standard fit', note: 'Most runners' },
    { id: 'wide', label: 'Wide fit', note: 'Extra room across the ball' },
  ],
};

// Cloud tint per colorway + the copy used in cards and the detail dialog.
export const COLORWAYS = [
  {
    id: 'moss',
    name: 'Moss',
    line: 'Signal volt on basalt. The launch finish.',
    swatches: ['#0E1114', '#B7F34D', '#E9EFDD'],
    cloud: { base: '#EEF3E4', foam: '#A8B29F', accent: '#B7F34D', outsole: '#5A6657' },
    price: 185,
    edition: '600 pairs in the first run',
    fitNote: 'Runs true to size. A wide option is available for broader feet.',
    detail:
      'The finish the testers wore through the prototype batch: frost-white ripstop, a sage-grey foam carrier and a forked plate finished in signal volt. The lugs are a dark moss compound that hides the dust rather than showing it.',
    notes: ['Frost-white ripstop upper', 'Sage foam carrier', 'Signal-volt fork plate', 'Dark moss lug compound'],
  },
  {
    id: 'glacier',
    name: 'Glacier',
    line: 'Frost white, cold blue plate, hard winter rubber.',
    swatches: ['#0E1114', '#6FD3FF', '#EAF3F9'],
    cloud: { base: '#EAF3F9', foam: '#9CB3C6', accent: '#6FD3FF', outsole: '#4C6173' },
    price: 185,
    edition: '600 pairs in the first run',
    fitNote: 'Runs true to size. A wide option is available for broader feet.',
    detail:
      'Built around the ridgeline test route: an ice-white upper, a cooler grey-blue foam and a plate anodised glacier blue. It is the pair the Tromsø tester kept reaching for, straight out of the dryer.',
    notes: ['Ice-white ripstop upper', 'Blue-grey foam carrier', 'Glacier-blue fork plate', 'Slate-blue lug compound'],
  },
  {
    id: 'cinder',
    name: 'Cinder',
    line: 'Ash grey upper, ember plate, warm trail dust.',
    swatches: ['#1C2229', '#FF7A45', '#F3E8DE'],
    cloud: { base: '#F4E9DF', foam: '#B3A297', accent: '#FF7A45', outsole: '#6D5649' },
    price: 185,
    edition: '600 pairs in the first run',
    fitNote: 'Runs true to size. A wide option is available for broader feet.',
    detail:
      'A warm, dusty finish for dry summer scree and long days on pale rock. The foam carrier is a sand tone and the plate is finished in ember orange, so the fork reads clearly against dry ground.',
    notes: ['Warm ash ripstop upper', 'Sand foam carrier', 'Ember-orange fork plate', 'Brown lug compound'],
  },
];

// The four anatomy layers — index matches aLayer in the point cloud.
export const LAYERS = [
  {
    id: 'upper',
    name: 'Ripstop upper',
    meta: '3-layer ripstop, 218 g, welded overlays',
    body:
      'Welded overlays hold the shape when it soaks through, and the membrane drains within minutes of a creek crossing. A padded collar keeps the heel locked without pinching.',
    key: 'base',
  },
  {
    id: 'foam',
    name: 'Dual-density foam',
    meta: '40 mm heel, 34 mm forefoot',
    body:
      'A firm carrier layer sits under a softer top layer. The ride stays calm on cambered ground instead of rolling inward, and it still feels alive after thirty kilometres.',
    key: 'foam',
  },
  {
    id: 'plate',
    name: 'Forked plate',
    meta: 'Carbon composite, 0.9 mm, split at the forefoot',
    body:
      'The plate splits into two prongs under the ball of the foot, so the toe rolls in over uneven rock instead of levering off the heel. The fork is the whole idea.',
    key: 'accent',
  },
  {
    id: 'outsole',
    name: '5 mm lugs',
    meta: '17 rows, 5 mm depth, multi-directional',
    body:
      'Directional lugs under heel and toe. They bite on loose granite, shed mud by the second stride, and the edge columns drop a little deeper for cambered traverses.',
    key: 'outsole',
  },
];

// Runner test logs — concise, grounded, human.
export const FIELD_NOTES = [
  {
    id: 'scree',
    terrain: 'Wet scree',
    place: 'Col du Varnier, late September',
    runner: 'Maren Oyelowo',
    seed: 11,
    stats: [
      ['Distance', '18 km'],
      ['Ascent', '1,240 m'],
      ['Moving time', '4 h 10 min'],
    ],
    body:
      'The first hour is loose grey rock the size of fists, the kind that rolls out from under a heel. The lugs found edges I could not see. On the long descent the plate took the sting out of each landing without bouncing anything back at me.',
    afterthought: 'Day two was wetter. The upper drained before I reached the valley floor.',
  },
  {
    id: 'switchbacks',
    terrain: 'Switchbacks',
    place: 'Pico do Arieiro, Madeira',
    runner: 'Teo Lindqvist',
    seed: 27,
    stats: [
      ['Distance', '26 km'],
      ['Ascent', '1,980 m'],
      ['Moving time', '5 h 40 min'],
    ],
    body:
      'Steep stone steps for two hours, and the rocker rolls you up them instead of fighting you. By the tenth switchback I had stopped thinking about the shoe, which is the kindest thing I can say about a pair of trail runners.',
    afterthought: 'No hot spots and no heel slip, even with the collar as loose as it would go.',
  },
  {
    id: 'frost',
    terrain: 'Ridgeline frost',
    place: 'Tromsø, February',
    runner: 'Amara Diallo',
    seed: 43,
    stats: [
      ['Distance', '14 km'],
      ['Ascent', '620 m'],
      ['Conditions', '−6 °C'],
    ],
    body:
      'Frozen boardwalk, then bare granite, then frozen again. The rubber kept its grip on the cold rock where my old pair would have skated. The ripstop went a little stiff in the cold but never wet through.',
    afterthought: 'The toe box kept my toes off the front on the one proper stumble of the day.',
  },
];

export const TERRAIN_PALETTE = { low: '#3F4C56', high: '#B4C7CC', peak: '#B7F34D' };
