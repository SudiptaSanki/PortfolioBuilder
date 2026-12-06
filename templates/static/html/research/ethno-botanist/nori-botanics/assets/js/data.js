/* Shared formulation data for Nori Botanics. Every number here is invented for the template. */
window.NORI = {
  botanicals: {
    ulva: {
      name: 'Sea lettuce', latin: 'Ulva lactuca', part: 'Frond', dose: 8.4, ph: 6.1,
      origin: 'Clare Island, Ireland', harvest: 'May to August', fn: 'Film former',
      batch: 'UL-2604', note: 'Rinsed twice in seawater, then steeped at 31 °C for nineteen hours.'
    },
    meadowsweet: {
      name: 'Meadowsweet', latin: 'Filipendula ulmaria', part: 'Leaf and flower', dose: 12.0, ph: 4.8,
      origin: 'Västerbotten, Sweden', harvest: 'June to July', fn: 'Soother',
      batch: 'MW-2611', note: 'A late, small flower crop. Sweeter than last year with the pH holding at 4.8.'
    },
    burdock: {
      name: 'Burdock root', latin: 'Arctium lappa', part: 'Root', dose: 6.5, ph: 5.6,
      origin: 'Aichi, Japan', harvest: 'October to November', fn: 'Sebum control',
      batch: 'BR-2602', note: 'Thirty hours in the drum. The root is sliced thin so the water reaches the core.'
    },
    marshmallow: {
      name: 'Marshmallow root', latin: 'Althaea officinalis', part: 'Root', dose: 9.2, ph: 6.4,
      origin: 'Alentejo, Portugal', harvest: 'September', fn: 'Humectant',
      batch: 'MR-2607', note: 'Cold water pulls the mucilage out clean. The drum turns cloudy and stays that way.'
    },
    kelp: {
      name: 'Kelp frond', latin: 'Laminaria digitata', part: 'Frond', dose: 5.8, ph: 6.8,
      origin: 'Lofoten, Norway', harvest: 'March to May', fn: 'Mineral source',
      batch: 'KF-2609', note: 'Cut at low tide, dried for two days, then rehydrated at 33 °C for the drum.'
    },
    chamomile: {
      name: 'Blue chamomile', latin: 'Matricaria chamomilla', part: 'Flower', dose: 2.4, ph: 5.2,
      origin: 'Nile Delta, Egypt', harvest: 'April to June', fn: 'Calming',
      batch: 'BC-2603', note: 'Steam-distilled, not steeped. The azulene comes through in the first twenty minutes.'
    }
  },

  formulations: {
    'tidal-emulsion': {
      name: 'Tidal Emulsion', category: 'Emulsion', extract: 'ulva', doseMin: 2.5, doseMax: 5,
      phase: 'Water phase, added at cool-down', batch: 'NB-26-041', stability: '12 weeks at 4 to 25 °C',
      size: '500 g', ph: '5.6',
      use: 'A light cleansing lotion for skin that has had too much sun and salt.',
      note: 'Olive squalane carries the seaweed film. Above 5% extract the emulsion runs thin and the green turns grey.'
    },
    'moss-milk': {
      name: 'Moss Milk', category: 'Emulsion', extract: 'marshmallow', doseMin: 4, doseMax: 8,
      phase: 'Water phase, before the oil', batch: 'NB-26-038', stability: '10 weeks at 4 to 25 °C',
      size: '1 L', ph: '5.9',
      use: 'A cleansing milk for dry skin, thin enough to rinse without a cloth.',
      note: 'The mucilage thickens as it cools. Add the oil below 45 °C or the batch splits within a week.'
    },
    'nori-wash': {
      name: 'Nori Wash', category: 'Wash', extract: 'ulva', doseMin: 3, doseMax: 6,
      phase: 'Water phase, at 40 °C', batch: 'NB-26-044', stability: '16 weeks at 4 to 25 °C',
      size: '1 L', ph: '5.4',
      use: 'A body wash with a low lather and a green, saline finish.',
      note: 'Coco glucoside holds the foam. The extract goes in warm, never hot, or the colour drops out.'
    },
    'kelp-gel': {
      name: 'Kelp Gel', category: 'Serum', extract: 'kelp', doseMin: 2, doseMax: 4,
      phase: 'Cool-down, below 35 °C', batch: 'NB-26-047', stability: '8 weeks at 4 to 25 °C',
      size: '250 g', ph: '6.2',
      use: 'An eye gel that sets cool and leaves no film.',
      note: 'Xanthan at 0.3% is enough. More than 4% kelp and the gel smells of the low tide.'
    },
    'root-steep': {
      name: 'Root Steep', category: 'Serum', extract: 'burdock', doseMin: 5, doseMax: 9,
      phase: 'Water phase, at 38 °C', batch: 'NB-26-052', stability: '10 weeks at 4 to 25 °C',
      size: '300 g', ph: '5.1',
      use: 'A scalp serum for oily roots and a dry, tight crown.',
      note: 'Burdock is bitter. The glycerin ratio needs to stay above 15% or the bitterness sits on the skin.'
    },
    'blade-serum': {
      name: 'Blade Serum', category: 'Serum', extract: 'ulva', doseMin: 1.5, doseMax: 3,
      phase: 'Cool-down, below 30 °C', batch: 'NB-26-055', stability: '6 weeks at 4 to 25 °C',
      size: '100 g', ph: '5.8',
      use: 'A face serum for humid weeks, when a cream is too much.',
      note: 'The lowest dose in the ledger. Sea lettuce is strong, and 3% is the ceiling before the film shows.'
    },
    'salt-balm': {
      name: 'Salt Balm', category: 'Balm', extract: 'kelp', doseMin: 0.5, doseMax: 2,
      phase: 'Oil phase, at 60 °C', batch: 'NB-26-058', stability: '18 months at 4 to 25 °C',
      size: '200 g', ph: 'anhydrous',
      use: 'A barrier balm for hands and heels, with a little grit from the kelp.',
      note: 'Anhydrous, so no preservative. The kelp is milled fine or it settles at the bottom of the tin.'
    },
    'chamomile-veil': {
      name: 'Chamomile Veil', category: 'Balm', extract: 'chamomile', doseMin: 0.2, doseMax: 1,
      phase: 'Oil phase, below 40 °C', batch: 'NB-26-061', stability: '12 months at 4 to 25 °C',
      size: '150 g', ph: 'anhydrous',
      use: 'A night balm that keeps the blue of the oil and the smell of the flower.',
      note: '0.4% is the sweet spot. More than 1% and the balm stains a pillow green.'
    },
    'clay-poultice': {
      name: 'Clay Poultice', category: 'Mask', extract: 'marshmallow', doseMin: 6, doseMax: 10,
      phase: 'Water phase, mixed fresh', batch: 'NB-26-063', stability: '4 weeks refrigerated',
      size: '400 g', ph: '6.0',
      use: 'A soft mask for angry skin, mixed the morning it is used.',
      note: 'Fresh batches only. The clay and mucilage make a kind surface for preservatives to fail in.'
    },
    'meadow-mist': {
      name: 'Meadow Mist', category: 'Mist', extract: 'meadowsweet', doseMin: 2, doseMax: 4,
      phase: 'Water phase, at 25 °C', batch: 'NB-26-066', stability: '8 weeks at 4 to 25 °C',
      size: '500 mL', ph: '5.0',
      use: 'A setting mist for the end of a warm day, scented with the flower.',
      note: 'The 2026 meadowsweet is the last of the drum. The next cut is June, and the dose may need retesting.'
    }
  },

  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  harvest: {
    ulva: [5, 6, 7, 8],
    meadowsweet: [6, 7],
    burdock: [10, 11],
    marshmallow: [9],
    kelp: [3, 4, 5],
    chamomile: [4, 5, 6]
  }
};
