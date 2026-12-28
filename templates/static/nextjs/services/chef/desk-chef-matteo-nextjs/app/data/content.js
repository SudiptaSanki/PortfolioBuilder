// Matteo Ferretti — Chef's Recipe Counter Desk (Template #167)
// Every word on the counter, in the tin, on the dial and in the overlays lives here.

export const PERSON = {
  name: 'Matteo Ferretti',
  short: 'Matteo',
  role: 'Culinary director, pop-up chef & fermentation researcher',
  email: 'table@matteoferretti.example',
  code: 'MF-26',
  base: 'Milan',
  venue: 'Cortile Salumi, Milano',
  handle: '@matteoferretti',
};

export const PALETTE = {
  counter: '#232B27',
  walnut: '#6E4B33',
  copper: '#C8754A',
  basil: '#4E8C57',
  zest: '#E8A838',
  linen: '#EBF0EC',
};

// ---------------------------------------------------------------------------
// The six recipe cards inside the brass index tin. Order = flip order.
// ---------------------------------------------------------------------------

export const RECIPES = [
  {
    id: 'charred-fennel-broth',
    no: '01',
    name: 'Charred Fennel Broth',
    kind: 'Broth',
    accent: PALETTE.basil,
    season: 'Late autumn',
    seasonShort: 'Nov – Jan',
    note: 'Burn the bulbs properly. The broth should taste like the edge of a roast.',
    story:
      'A clear broth built on fennel cut side down in a dry pan until it goes properly dark — almost black at the root. The bitterness is the point; the lemon peel pulls it back from the edge. It is the first thing I cook in November and the last course I take off the pass in January.',
    prep: '4 hr + 1 night rest',
    serves: '8 small bowls',
    course: 'Course II — Ash & Citrus tasting, 2027',
    pairing: 'Fiano di Avellino, or a dry cider from Trentino',
    ingredients: [
      { q: '3', t: 'fennel bulbs, halved with the root on' },
      { q: '1', t: 'white onion, cut in thick rounds' },
      { q: '40 g', t: 'unsalted butter' },
      { q: '1.2 L', t: 'light chicken or vegetable stock' },
      { q: '60 ml', t: 'dry vermouth' },
      { q: '1 strip', t: 'lemon peel, wide and pale' },
      { q: 'to finish', t: 'flaky salt, sour frond oil' },
    ],
    method: [
      'Sear the fennel halves cut side down in a dry cast-iron pan, pressing lightly until deeply charred, 8–10 minutes.',
      'Sweat the onion in butter in a wide pot. Add the charred fennel, then the stock and vermouth.',
      'Simmer very gently, uncovered, for 90 minutes. Skim anything that rises.',
      'Add the lemon peel in the last ten minutes. Strain through muslin, season with flaky salt, chill overnight.',
      'Warm to a bare simmer before serving and finish with a teaspoon of sour frond oil.',
    ],
    ferment: 'Trim the fronds and lacto-ferment them in 2% brine for six days — that is the sour frond oil on top.',
  },
  {
    id: 'saffron-tagliolini',
    no: '02',
    name: 'Saffron Tagliolini',
    kind: 'Pasta',
    accent: PALETTE.zest,
    season: 'Winter',
    seasonShort: 'Dec – Feb',
    note: 'Bloom the saffron in pasta water, never in oil. The colour only opens in water.',
    story:
      'Four yolks to two whole eggs, and enough semolina to keep the cut clean. The saffron goes into the last ladle of starchy pasta water so the strands take on that deep gold without losing their bite. Butter, lemon zest, cracked pepper. Nothing else earns its place.',
    prep: '1 hr 20 · 30 min rest',
    serves: '4 plates',
    course: 'Course III — Ash & Citrus tasting, 2027',
    pairing: 'Lagrein from Alto Adige, served a touch cool',
    ingredients: [
      { q: '220 g', t: 'tipo 00 flour' },
      { q: '80 g', t: 'fine semolina, plus more for dusting' },
      { q: '4', t: 'egg yolks' },
      { q: '2', t: 'whole eggs' },
      { q: '0.4 g', t: 'saffron threads' },
      { q: '70 g', t: 'cold butter, cubed' },
      { q: '40 g', t: 'Parmigiano Reggiano 24 months' },
      { q: '1', t: 'lemon zest and cracked black pepper' },
    ],
    method: [
      'Whittle the flours, eggs and a pinch of salt into a rough dough. Rest 30 minutes under an upturned bowl.',
      'Roll to the second-thin setting and cut into 2 mm tagliolini. Dust with semolina.',
      'Boil in well-salted water until just al dente, 90 seconds. Reserve a ladle of the water.',
      'Bloom the saffron in the reserved water. Toss the pasta in butter, saffron water and Parmigiano off the heat.',
      'Finish with lemon zest and plenty of cracked pepper.',
    ],
    ferment: 'Nothing ferments here — keep the pasta water starchy and the butter cold until the last stir.',
  },
  {
    id: 'fermented-plum-crudo',
    no: '03',
    name: 'Fermented Plum Crudo',
    kind: 'Crudo',
    accent: PALETTE.copper,
    season: 'Early autumn',
    seasonShort: 'Aug – Sep',
    note: 'Three days in the brine, no more. Day four turns the flesh to paper.',
    story:
      'Firm Italian plums, salt, time and a cool cellar. Three days in 2% brine and the flesh firms into something between a fruit and a cure — sour, fragrant, still sweet at the skin. Sliced thin over ricotta salata with basil oil and a thread of wildflower honey.',
    prep: '25 min + 72 hr ferment',
    serves: '4 starters',
    course: 'Course I — Ash & Citrus tasting, 2027',
    pairing: 'Skin-contact Riesling from Alsace',
    ingredients: [
      { q: '4', t: 'firm Italian plums, stone in' },
      { q: '500 ml', t: '2% sea-salt brine' },
      { q: '1 tsp', t: 'coriander seed, toasted and cracked' },
      { q: '20 ml', t: 'basil oil' },
      { q: '40 g', t: 'ricotta salata, shaved' },
      { q: '1 tbsp', t: 'wildflower honey' },
      { q: 'a few', t: 'lemon balm leaves, smoked salt' },
    ],
    method: [
      'Dissolve 10 g of sea salt in 500 ml water. Submerge the plums in a jar, weighted so they stay under.',
      'Leave at 20°C for 72 hours, burping the jar once a day.',
      'Drain, pat dry and chill for at least an hour. The skin should be tight and the flesh firm.',
      'Pit and slice each plum into six thin wedges. Fan them over ricotta salata.',
      'Spoon over basil oil and honey, finish with coriander, smoked salt and lemon balm.',
    ],
    ferment: '2% brine, 20°C, 72 hours. Keep the drained brine — it makes a sharp vinaigrette for the next two weeks.',
  },
  {
    id: 'black-garlic-focaccia',
    no: '04',
    name: 'Black Garlic Focaccia',
    kind: 'Bread',
    accent: PALETTE.walnut,
    season: 'All year',
    seasonShort: 'All year',
    note: 'Dimple it with your fingertips, not a tool. You want to feel the dough push back.',
    story:
      'An 80% hydration dough that spends the night in the cold, then takes three hours coming round at room temperature. Black garlic is mashed into a paste with olive oil and pressed into the dimples before the second bake — it caramelises into dark pockets that taste almost balsamic.',
    prep: '40 min + 16 hr cold proof',
    serves: '1 tray, 8 generous pieces',
    course: 'Course IV — Ash & Citrus tasting, 2027',
    pairing: 'Lambrusco Secco from Emilia',
    ingredients: [
      { q: '500 g', t: 'strong bread flour' },
      { q: '400 g', t: 'water, room temperature' },
      { q: '12 g', t: 'fine sea salt' },
      { q: '4 g', t: 'instant dried yeast' },
      { q: '60 ml', t: 'extra-virgin olive oil' },
      { q: '10', t: 'black garlic cloves, mashed' },
      { q: '1 tsp', t: 'honey and rosemary needles' },
      { q: 'to finish', t: 'flaky salt' },
    ],
    method: [
      'Mix flour, water and yeast to a shaggy dough. Rest 20 minutes, then work in the salt with wet hands.',
      'Fold the dough over itself four times in the bowl, every 30 minutes. Cover and chill for 16 hours.',
      'Bring to room temperature for 3 hours. Oil a 30 × 22 cm tin and press the dough out with your fingers.',
      'Rest 45 minutes. Dimple deeply, then rub in the black garlic paste, honey, rosemary and olive oil.',
      'Bake at 230°C for 18–20 minutes until the edges fry against the tin. Finish with flaky salt.',
    ],
    ferment: 'The black garlic comes from the pantry journal: 60°C for 40 days. Buy a second jar — it goes fast.',
  },
  {
    id: 'smoked-ricotta-tart',
    no: '05',
    name: 'Smoked Ricotta Tart',
    kind: 'Dolce',
    accent: PALETTE.copper,
    season: 'Spring',
    seasonShort: 'Mar – May',
    note: 'Smoke the ricotta on the cold side of the grill. Twelve minutes is plenty.',
    story:
      'Sheep’s ricotta drained overnight, then smoked gently over walnut shells until it takes on a faint campfire edge. Baked in a sweet shortcrust with honey, lemon zest and double cream, it eats more savoury than sweet — which is why the aged Moscato works.',
    prep: '1 hr 10 + overnight drain',
    serves: '1 tart, 10 slices',
    course: 'Course V — Ash & Citrus tasting, 2027',
    pairing: 'Aged Moscato from Pantelleria',
    ingredients: [
      { q: '350 g', t: 'sheep’s ricotta, drained overnight' },
      { q: '3', t: 'eggs' },
      { q: '90 g', t: 'raw cane sugar' },
      { q: '120 ml', t: 'double cream' },
      { q: '1', t: 'lemon zest' },
      { q: '1 tbsp', t: 'rosemary honey' },
      { q: '25 g', t: 'pistachio, roughly chopped' },
      { q: '300 g', t: 'sweet shortcrust pastry' },
      { q: 'a pinch', t: 'smoked salt' },
    ],
    method: [
      'Line a 24 cm tart tin with the shortcrust. Chill while you make the filling.',
      'Smoke the drained ricotta over walnut shells on the cold side of a grill, covered, for 12 minutes. Cool.',
      'Whisk with the eggs, sugar, cream, lemon zest, honey and smoked salt until just smooth.',
      'Fill the shell, scatter the pistachio over the top and bake at 170°C for 38–42 minutes until set with a faint wobble.',
      'Cool completely before slicing. Serve at room temperature.',
    ],
    ferment: 'Serve with a spoon of the 14-day whey ferment — it cuts the smoke and wakes the lemon.',
  },
  {
    id: 'bergamot-granita',
    no: '06',
    name: 'Bergamot Granita',
    kind: 'Iced',
    accent: PALETTE.basil,
    season: 'High summer',
    seasonShort: 'Jun – Aug',
    note: 'Scrape with a fork every 25 minutes. Never freeze it solid in one go.',
    story:
      'Six bergamots, zest and all, steeped in hot syrup for twenty minutes before the juice goes in. Frozen slowly and scraped into loose crystals so it sparkles rather than beads. A pinch of sea salt keeps it from tasting flat, and a basil sprig turns it into something you keep eating.',
    prep: '20 min + 4 hr freezing',
    serves: '6 glasses',
    course: 'After — Ash & Citrus tasting, 2027',
    pairing: 'Chilled limoncello, or a dry Prosecco',
    ingredients: [
      { q: '6', t: 'bergamots, zest and 180 ml strained juice' },
      { q: '700 ml', t: 'water' },
      { q: '150 g', t: 'caster sugar' },
      { q: '1 sprig', t: 'basil' },
      { q: '1 tsp', t: 'rosemary honey' },
      { q: '1 pinch', t: 'fine sea salt' },
    ],
    method: [
      'Warm the water and sugar until dissolved. Add the bergamot zest and basil, off the heat, and steep 20 minutes.',
      'Strain, add the juice, honey and salt. Stir well and pour into a shallow metal tray.',
      'Freeze for 4 hours, dragging a fork through the crystals every 25 minutes.',
      'Scrape into chilled glasses and finish with a thin slice of zest.',
    ],
    ferment: 'For a sharper version, swap 150 ml of the water for bergamot kombucha from the same jar.',
  },
];

export const RECIPE_BY_ID = Object.fromEntries(RECIPES.map((r) => [r.id, r]));

// ---------------------------------------------------------------------------
// Pop-up calendar & press — the moka pot's sheet.
// ---------------------------------------------------------------------------

export const EVENTS = [
  {
    id: 'brine-fire-4',
    iso: '2027-01-16',
    day: '16',
    month: 'Jan',
    weekday: 'Sat',
    year: 2027,
    title: 'Brine & Fire No. 4',
    city: 'Milan',
    venue: 'Cortile Salumi, interno 4',
    note: 'Two nights at the counter, 24 seats a night.',
    status: 'Waitlist',
  },
  {
    id: 'fennel-supper',
    iso: '2027-01-23',
    day: '23',
    month: 'Jan',
    weekday: 'Sat',
    year: 2027,
    title: 'Fennel Supper',
    city: 'Bologna',
    venue: 'Teatro Cucina',
    note: 'Six courses built around the charred fennel broth.',
    status: 'Seats open',
  },
  {
    id: 'ferment-flame',
    iso: '2027-02-13',
    day: '13',
    month: 'Feb',
    weekday: 'Sat',
    year: 2027,
    title: 'Ferment & Flame',
    city: 'Copenhagen',
    venue: 'Kødbyen Cellar',
    note: 'A collaboration with two Danish pickle makers.',
    status: 'Seats open',
  },
  {
    id: 'citrus-wake',
    iso: '2027-03-06',
    day: '06',
    month: 'Mar',
    weekday: 'Sat',
    year: 2027,
    title: 'Citrus Wake',
    city: 'Palermo',
    venue: 'Cortile dei Limoni',
    note: 'Ten courses, three of them bergamot.',
    status: 'Sold out',
  },
  {
    id: 'ash-citrus',
    iso: '2027-03-27',
    day: '27',
    month: 'Mar',
    weekday: 'Sat',
    year: 2027,
    title: 'Ash & Citrus',
    city: 'Milan',
    venue: 'Cortile Salumi',
    note: 'The winter tasting menu, one last time before spring.',
    status: 'Seats open',
  },
  {
    id: 'spring-brine',
    iso: '2027-04-17',
    day: '17',
    month: 'Apr',
    weekday: 'Sat',
    year: 2027,
    title: 'Spring Brine',
    city: 'Lisbon',
    venue: 'Mercado Kitchen',
    note: 'New menu, new brine. First look before autumn.',
    status: 'Seats open',
  },
];

export const PRESS = [
  {
    quote: 'Ferretti cooks like a preservationist with a temper — every plate carries a little smoke and a little sour.',
    source: 'The Brine Review',
    year: '2026',
  },
  {
    quote: 'The best pop-up in Emilia-Romagna this winter. Get a seat before the list closes.',
    source: 'Tavola Quarterly',
    year: '2026',
  },
  {
    quote: 'His charred fennel broth is a small magic trick: three ingredients, ninety minutes, and nothing left in the bowl.',
    source: 'Northern Cellar',
    year: '2025',
  },
];

// ---------------------------------------------------------------------------
// The linen-bound pantry journal — open spread.
// ---------------------------------------------------------------------------

export const JOURNAL = {
  coverTitle: 'Pantry Notes',
  coverSub: 'Fire & Fermentation',
  coverVol: 'Vol. III · Winter',
  left: {
    kicker: 'How we cook here',
    title: 'Start with the jar. End at the fire.',
    paragraphs: [
      'We cook what the season is willing to give, and then we make it last: salt, smoke, time, and a cellar that stays cold.',
      'A menu is only a list of good decisions made early. The plum goes into brine in August so that a January plate can borrow a little of its summer.',
      'Nothing here arrives with a sticker on it. If I cannot tell you who grew it or which market stall it came from, it does not go on the counter.',
    ],
    margin: 'Buy the fennel at the end of the market — it is sweeter when it has waited in the crate.',
    sign: 'Matteo Ferretti',
  },
  right: {
    kicker: 'Fermentation ledger',
    title: 'December, cold room',
    rows: [
      { name: 'Plums, bay leaf', detail: '3.2% brine · 18 of 30 days', ready: 'Ready 12 Jan', pct: 0.6 },
      { name: 'Black garlic', detail: '60°C · 24 of 40 days', ready: 'Ready 6 Jan', pct: 0.6 },
      { name: 'Fennel fronds', detail: '2% brine · 6 of 10 days', ready: 'Ready 28 Dec', pct: 0.6 },
      { name: 'Bergamot peel', detail: '5% sugar · 9 of 14 days', ready: 'Ready 31 Dec', pct: 0.64 },
    ],
    note: 'Turn the plum jars on Sundays. Salt in two goes, never one.',
  },
};

// ---------------------------------------------------------------------------
// Printable sample menu (opened from the reserve sheet).
// ---------------------------------------------------------------------------

export const SAMPLE_MENU = {
  title: 'Ash & Citrus',
  subtitle: 'Winter tasting menu · six courses',
  venue: 'Cortile Salumi, Milano',
  courses: [
    { n: 'To begin', name: 'Fermented plum, ricotta salata, fried bay' },
    { n: 'Broth', name: 'Charred fennel, sour frond oil' },
    { n: 'Pasta', name: 'Saffron tagliolini, lemon, cracked pepper' },
    { n: 'Bread', name: 'Black garlic focaccia, rosemary honey butter' },
    { n: 'Dolce', name: 'Smoked ricotta tart, pistachio' },
    { n: 'After', name: 'Bergamot granita' },
  ],
  price: 'Six courses, 85 € per guest · Wine pairing, 45 €',
  note: 'Vegetarian and low-salt versions are made to order — tell us when you book.',
};

export const RESERVE = {
  formats: ['Counter tasting', 'Private dining'],
  guestOptions: [2, 4, 6, 8],
  blurb:
    'Counter seats for the tasting menu, or the whole room for a private dinner. Tell me the date and what you need — I answer every request myself, usually within a day.',
};

export const FALLBACK_NOTE = {
  webgl: 'This page normally shows an interactive 3D counter. Your browser has WebGL switched off, so here is everything from the counter in plain text.',
};
