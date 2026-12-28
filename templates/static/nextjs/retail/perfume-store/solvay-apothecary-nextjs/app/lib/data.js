/* ==========================================================================
   Solvay & Bloom — Botanical Perfumery & Olfactory Lab
   Central content & data for all four App Router routes.
   All photography is free-licence Pexels, pinned to JPEG with &fm=jpg.
   ========================================================================== */

export const BRAND = {
  name: 'Solvay & Bloom',
  word: 'SOLVAY · 26',
  tagline: 'Botanical Perfumery & Olfactory Lab',
  address: '26 Rue de l’Iris · Le Marais, Paris 75003',
  phone: '+33 1 84 55 26 26',
  email: 'atelier@solvaybloom.fr',
  est: 'Est. 1926',
  founders: 'Éloise Solvay & Julian Bloom',
};

export const px = (id, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

export const PHOTOS = {
  heroBench: {
    id: 8666804,
    alt: 'A glass rack of vintage apothecary bottles in amber, cobalt and clear glass, softly lit in a dim atelier',
    credit: 'cottonbro studio',
  },
  apothecaryLabels: {
    id: 34234840,
    alt: 'Four labelled apothecary bottles — Almizcle, Mirra, Ambar and Benjui — on a wooden shelf',
    credit: 'Juan Carlos Pérez Gallego',
  },
  accordHead: {
    id: 41079013,
    alt: 'Amber apothecary jars glowing on dark shelves in a vintage pharmacy',
    credit: 'Dan Davison',
  },
  labHead: {
    id: 5760878,
    alt: 'Gloved hands working with glass beakers of fragrance on a dark wooden atelier bench',
    credit: 'Anna Shvets',
  },
  visitHead: {
    id: 8450394,
    alt: 'A perfumer in a vintage atelier blending natural fragrances among bottles and dried flowers',
    credit: 'MART PRODUCTION',
  },
  enfleurage: {
    id: 13075367,
    alt: 'Petals of white roses laid out against a dark ground for cold enfleurage',
    credit: 'Darya Melnikava',
  },
  distillation: {
    id: 28792582,
    alt: 'Copper alembic distillation equipment catching golden oil against a brick wall',
    credit: 'Tiago Antonio',
  },
  mortar: {
    id: 8450356,
    alt: 'A white marble mortar and pestle beside glass phials of botanical oil',
    credit: 'MART PRODUCTION',
  },
  iris: {
    id: 10028599,
    alt: 'A purple iris bloom spread against a black ground',
    credit: 'Neil Yonamine',
  },
  jasmine: {
    id: 37734736,
    alt: 'White jasmine flowers and dark leaves in low chiaroscuro light',
    credit: 'Sobraj Sarkar',
  },
  rose: {
    id: 18331389,
    alt: 'Pink Damask roses blooming against a deep green-black background',
    credit: 'Chris F',
  },
  amber: {
    id: 36187271,
    alt: 'Glossy amber resin beading on mossy tree bark in a forest',
    credit: 'Reza Shahriari',
  },
  citrus: {
    id: 35510765,
    alt: 'A halved orange and a whole orange with green leaves on a black ground',
    credit: 'MÖV Frame',
  },
  citrusMix: {
    id: 34837718,
    alt: 'Overlapping slices of blood orange, lemon and grapefruit against black',
    credit: 'Ray Suarez',
  },
  lavender: {
    id: 17350301,
    alt: 'Fresh lavender sprigs laid on a pale linen cloth',
    credit: 'Diana Siahailo',
  },
  herbs: {
    id: 15347180,
    alt: 'Dried green herbs in a dark ceramic bowl on a woven mat',
    credit: 'Egor Komarov',
  },
  spices: {
    id: 5740453,
    alt: 'Cinnamon sticks, nutmeg and cloves scattered across a dark stone surface',
    credit: 'Eva Bronzini',
  },
  vanilla: {
    id: 4963318,
    alt: 'Three cured vanilla pods on a white marble slab',
    credit: 'kaboompics',
  },
  frankincense: {
    id: 33035438,
    alt: 'Natural frankincense resin pieces in a white bowl on a wooden table',
    credit: '晓鸟 蓝',
  },
  moss: {
    id: 18664163,
    alt: 'Close-up of lush green moss and dark fern fronds on a forest floor',
    credit: 'Elina Volkova',
  },
  stillWide: {
    id: 33959827,
    alt: 'Elegant copper distillation stills in a sunlit atelier room',
    credit: 'Gizem Erol',
  },
  workshop: {
    id: 8450466,
    alt: 'Overhead view of gloved hands blending fragrance at a perfumery bench',
    credit: 'MART PRODUCTION',
  },
  whiteFlowers: {
    id: 5568089,
    alt: 'White roses blooming in the dark like a still-life painting',
    credit: 'Nora S',
  },
  starAnise: {
    id: 5741827,
    alt: 'Dried star anise scattered on a black surface',
    credit: 'Eva Bronzini',
  },
  benchDim: {
    id: 8666439,
    alt: 'A phial of golden attar catching a blade of light on a dark apothecary bench',
    credit: 'cottonbro studio',
  },
  flacon: {
    id: 16266286,
    alt: 'A cut-crystal perfume flacon standing on a silver plinth',
    credit: 'Alex Lo',
  },
};

export const TICKER = [
  'IRIS POUDRÉ',
  'JASMIN DE MINUIT',
  'ROSE DE MAI',
  'NÉROLI SOLAIRE',
  'LAVANDE FINE',
  'SANTAL MYSORE',
  'AMBRE FUMÉ',
  'ENCENS & MYRRHE',
  'MOUSSE DE CHÊNE',
  'VANILLE BOURBON',
];

export const HERO_INDEX = [
  { n: '01', title: 'Maison', note: 'The house since 1926', href: '#maison', scroll: true },
  { n: '02', title: 'Extraits', note: 'Three signature flacons', href: '#extraits', scroll: true },
  { n: '03', title: 'Méthode', note: 'Enfleurage vs steam', href: '#methode', scroll: true },
  { n: '04', title: 'Récolte', note: 'The harvest ledger', href: '#recolte', scroll: true },
  { n: '05', title: 'Accords', note: 'Twelve botanical families', href: '/accords/' },
  { n: '06', title: 'Accord Lab', note: 'Compose & dilute', href: '/accord-lab/' },
];

export const STATS = [
  { value: '1926', unit: '', label: 'House founded', note: 'By Éloise Solvay & Julian Bloom' },
  { value: '12', unit: '', label: 'Signature accords', note: 'Composed and matured in-house' },
  { value: '100', unit: '%', label: 'Botanical origin', note: 'Naturals & isolates traced to lot' },
  { value: '90', unit: 'd', label: 'Longest maceration', note: 'Filtered cold, by hand' },
  { value: '26', unit: '', label: 'Rue de l’Iris', note: 'Atelier, library & fitting salon' },
];

export const EXTRACTIONS = [
  {
    n: 'N° 07',
    name: 'Iris Vellum',
    notes: 'Iris Pallida · Violet Leaf · White Suede',
    concentration: 'Extrait 28 %',
    price: '€240 / 50 ml',
    photo: 'iris',
    story:
      'Three-year-cured Tuscan orris root, softened in violet leaf and laid on a bed of white suede. A powder-soft veil that reads like vellum warmed by a lamp — quiet, mineral, and impossibly long.',
    top: 'Cold violet leaf, bergamot',
    heart: 'Orris butter, iris root',
    base: 'White suede, musk',
    hours: '9–11 h',
  },
  {
    n: 'N° 14',
    name: 'Ambre Fumé',
    notes: 'Amber Resin · Benzoin · Tonka',
    concentration: 'Extrait 32 %',
    price: '€280 / 50 ml',
    photo: 'amber',
    story:
      'Labdanum and benzoin carried on a thread of incense smoke, finished with tonka bean and a drop of Bourbon vanilla. An amber that behaves like lacquer — dense, dark, glassy on the skin.',
    top: 'Incense smoke, black pepper',
    heart: 'Labdanum, benzoin',
    base: 'Tonka, vanilla, leather',
    hours: '11–14 h',
  },
  {
    n: 'N° 03',
    name: 'Jasmin de Minuit',
    notes: 'Jasmin Grandiflorum · Neroli · Musk',
    concentration: 'Extrait 26 %',
    price: '€260 / 50 ml',
    photo: 'jasmine',
    story:
      'Jasmine picked before dawn in Grasse, kept green with neroli and warmed by a clean musk. It smells like a garden after midnight — indolic, luminous, and a little dangerous.',
    top: 'Green stem, neroli',
    heart: 'Jasmine grandiflorum, ylang',
    base: 'Indole, sandalwood, musk',
    hours: '10–12 h',
  },
];

/* --------------------------------------------------------------------------
   Apothecary Harvest Ledger — 7 rows
   -------------------------------------------------------------------------- */

export const HARVESTS = [
  {
    n: '01',
    material: 'Iris Pallida',
    botanical: 'Iris pallida · rhizome',
    origin: 'Chianti, Tuscany',
    harvest: 'Sep – Oct',
    method: '3-year cure · rhizome maceration',
    yield: '0.9 kg / 100 kg',
    note: 'Orris butter, powdered violet, cold suede',
    chip: 'In cellar',
    chipTone: 'iris',
    detail:
      'Rhizomes are lifted by hand in autumn, washed, and left in paper-lined cedar drawers for three years before steam distillation. The long cure is what turns a grassy root into something that smells of face powder and quiet rooms.',
    factA: 'Cure: 36 months',
    factB: 'Temperature: 18 °C',
  },
  {
    n: '02',
    material: 'Rose de Mai',
    botanical: 'Rosa centifolia · petals',
    origin: 'Grasse, Alpes-Maritimes',
    harvest: 'May',
    method: 'Cold enfleurage · 18 h per chassis',
    yield: '1.1 kg / 100 kg',
    note: 'Honeyed rose, lychee, beeswax',
    chip: 'Aged',
    chipTone: 'amber',
    detail:
      'Petals are picked between 5 and 9 in the morning while the dew is still on them, then pressed into clarified fat on glass chassis. Each batch is turned eighteen times before the pommade is washed in alcohol.',
    factA: 'Picking window: 4 h daily',
    factB: 'Chassis per batch: 210',
  },
  {
    n: '03',
    material: 'Jasmin Grandiflorum',
    botanical: 'Jasminum grandiflorum · blossom',
    origin: 'Grasse, Alpes-Maritimes',
    harvest: 'Aug – Sep',
    method: 'Solvent extraction at dawn',
    yield: '0.8 kg / 100 kg',
    note: 'Indole, orange blossom, soft leather',
    chip: 'Arriving',
    chipTone: 'vellum',
    detail:
      'Jasmine opens at night and must be gathered before the sun raises the temperature. The absolute is extracted cold so the green, peppery top note survives the journey from field to cellar in under forty-eight hours.',
    factA: 'Picking window: 02:00 – 07:00',
    factB: 'Batches per season: 14',
  },
  {
    n: '04',
    material: 'Bergamote de Calabre',
    botanical: 'Citrus bergamia · peel',
    origin: 'Reggio Calabria, Italy',
    harvest: 'Nov – Jan',
    method: 'Cold-pressed peel · filtered',
    yield: '0.5 kg / 100 kg',
    note: 'Green bergamot, neroli, bitter peel',
    chip: 'Fresh',
    chipTone: 'vellum',
    detail:
      'The rind is scarified and pressed the same day it is picked; heat is the enemy of a bright bergamot. Ours is winter-distilled, so the top note stays grassy rather than sweet, and it lifts every heart in the library.',
    factA: 'Expression: cold, 4 °C',
    factB: 'Stable life: 24 months',
  },
  {
    n: '05',
    material: 'Lavande Fine',
    botanical: 'Lavandula angustifolia · flower',
    origin: 'Sault, Provence',
    harvest: 'Jul',
    method: 'Steam distillation · 4 hours',
    yield: '0.7 kg / 100 kg',
    note: 'Lavender tops, coumarin, hay',
    chip: 'In cellar',
    chipTone: 'iris',
    detail:
      'High-altitude lavender from the Sault plateau is distilled the day it is cut. The first twenty minutes of oil — the finest, most floral fraction — are kept separate and rested for six months before use.',
    factA: 'Altitude: 640 m',
    factB: 'Rest: 6 months',
  },
  {
    n: '06',
    material: 'Santal Mysore',
    botanical: 'Santalum album · heartwood',
    origin: 'Karnataka, India',
    harvest: 'Nov – Feb',
    method: 'Aged 24 months · steam distillation',
    yield: '0.6 kg / 100 kg',
    note: 'Creamy sandalwood, milk, cedar',
    chip: 'Aged',
    chipTone: 'amber',
    detail:
      'Sustainably farmed heartwood is milled and left to breathe for two years before distillation. The oil is then rested a further twelve months in stainless steel so the milky, lactonic heart rounds out and the cedar edge softens.',
    factA: 'Ageing: 36 months total',
    factB: 'Lot: SB-SA-06',
  },
  {
    n: '07',
    material: 'Vanille Bourbon',
    botanical: 'Vanilla planifolia · pod',
    origin: 'Sava, Madagascar',
    harvest: 'Jun – Aug',
    method: 'Cured 9 months · warm maceration',
    yield: '1.4 kg / 100 kg',
    note: 'Vanillin, tonka, rum, soft leather',
    chip: 'In cellar',
    chipTone: 'iris',
    detail:
      'Pods are sun-cured by day and wrapped in blankets by night for three months, then left in wooden chests for six more. The oleoresin is macerated warm and filtered twice, yielding a dark, rummy vanilla without sugar.',
    factA: 'Curing: 9 months',
    factB: 'Pod grade: Gourmet',
  },
];

/* --------------------------------------------------------------------------
   Twelve botanical accords — /accords
   -------------------------------------------------------------------------- */

export const FAMILIES = [
  { key: 'all', label: 'All twelve' },
  { key: 'floral', label: 'Floral' },
  { key: 'citrus', label: 'Citrus' },
  { key: 'aromatic', label: 'Aromatic' },
  { key: 'woody', label: 'Woody' },
  { key: 'amber', label: 'Amber' },
  { key: 'resinous', label: 'Resinous' },
  { key: 'chypre', label: 'Chypre' },
];

export const ACCORDS = [
  {
    id: 'iris-poudre',
    n: '01',
    name: 'Iris Poudré',
    family: 'floral',
    familyLabel: 'Floral',
    photo: 'iris',
    top: 'Cold violet leaf, bergamot',
    heart: 'Orris butter, iris root',
    base: 'White suede, musk',
    story:
      'A powder-soft veil of Tuscan orris, held in violet leaf and white suede. Pressed iris root gives the accord its cool, mineral centre; the finish reads like vellum warmed under a lamp.',
    character: ['Powdery', 'Mineral', 'Quiet'],
    intensity: 6,
    sillage: 5,
    longevity: 8,
    price: '€240 / 50 ml',
  },
  {
    id: 'jasmin-de-minuit',
    n: '02',
    name: 'Jasmin de Minuit',
    family: 'floral',
    familyLabel: 'Floral',
    photo: 'jasmine',
    top: 'Green stem, neroli',
    heart: 'Jasmine grandiflorum, ylang',
    base: 'Indole, sandalwood',
    story:
      'Jasmine picked before dawn in Grasse and kept green with neroli. The indole heart is the part that makes a room turn its head — luminous, fleshy, a little dangerous.',
    character: ['Indolic', 'Luminous', 'Green'],
    intensity: 8,
    sillage: 7,
    longevity: 9,
    price: '€260 / 50 ml',
  },
  {
    id: 'rose-de-mai',
    n: '03',
    name: 'Rose de Mai',
    family: 'floral',
    familyLabel: 'Floral',
    photo: 'rose',
    top: 'Dewy petals, blackcurrant',
    heart: 'Rose de Mai absolute, honey',
    base: 'Beeswax, patchouli',
    story:
      'Rosa centifolia gathered in the first hours of a May morning and laid on clarified fat. Honeyed, lychee-bright and thick as velvet, with beeswax and patchouli to anchor the petals.',
    character: ['Honeyed', 'Velvet', 'Dewy'],
    intensity: 7,
    sillage: 6,
    longevity: 8,
    price: '€255 / 50 ml',
  },
  {
    id: 'neroli-solaire',
    n: '04',
    name: 'Néroli Solaire',
    family: 'citrus',
    familyLabel: 'Citrus',
    photo: 'citrus',
    top: 'Sweet orange, petitgrain',
    heart: 'Neroli, orange blossom',
    base: 'White musk, hay',
    story:
      'Orange blossom in full sun. Bitter petitgrain sharpens the opening, neroli glows through the middle, and a pale hay-and-musk base keeps the light from vanishing too quickly.',
    character: ['Sunlit', 'Bitter-sweet', 'Airy'],
    intensity: 5,
    sillage: 5,
    longevity: 5,
    price: '€190 / 50 ml',
  },
  {
    id: 'bergamote-dhiver',
    n: '05',
    name: 'Bergamote d’Hiver',
    family: 'citrus',
    familyLabel: 'Citrus',
    photo: 'citrusMix',
    top: 'Cold bergamot rind, lemon',
    heart: 'Green fig, galbanum',
    base: 'Vetiver, cedar',
    story:
      'Winter bergamot pressed cold from Calabrian peel, cut with green fig and a resinous breath of galbanum. The drooping vetiver base gives the citrus a long, grey-green shadow.',
    character: ['Green', 'Bitter peel', 'Cool'],
    intensity: 6,
    sillage: 6,
    longevity: 6,
    price: '€205 / 50 ml',
  },
  {
    id: 'lavande-fine',
    n: '06',
    name: 'Lavande Fine',
    family: 'aromatic',
    familyLabel: 'Aromatic',
    photo: 'lavender',
    top: 'Lavender tops, rosemary',
    heart: 'Clary sage, coumarin',
    base: 'Tonka, honey hay',
    story:
      'High-plateau lavender from Sault, distilled the day it is cut. This is not the sweet purple of soap — it is dry hay, cool clary sage and a wisp of coumarin in the late afternoon.',
    character: ['Dry', 'Herbal', 'Open'],
    intensity: 5,
    sillage: 5,
    longevity: 6,
    price: '€195 / 50 ml',
  },
  {
    id: 'fougere-sauvage',
    n: '07',
    name: 'Fougère Sauvage',
    family: 'aromatic',
    familyLabel: 'Aromatic',
    photo: 'herbs',
    top: 'Crushed fern, mint',
    heart: 'Sage, oakmoss',
    base: 'Coumarin, amberwood',
    story:
      'A green fern accord built from sage, oakmoss and coumarin like the perfumers of 1882, but hollowed out and made airier. It smells of the forest floor after rain and a pressed herbarium page.',
    character: ['Ferny', 'Mossy', 'Crisp'],
    intensity: 5,
    sillage: 5,
    longevity: 7,
    price: '€210 / 50 ml',
  },
  {
    id: 'santal-epices',
    n: '08',
    name: 'Santal & Épices',
    family: 'woody',
    familyLabel: 'Woody',
    photo: 'spices',
    top: 'Cardamom, pink pepper',
    heart: 'Mysore sandalwood, cedar',
    base: 'Cashmeran, warm milk',
    story:
      'Creamy Mysore sandalwood braided with cardamom, cinnamon bark and pink pepper. The lactonic heart is smooth as carved wood; a soft amber-wood base keeps it close and warm on the skin.',
    character: ['Creamy', 'Spiced', 'Warm wood'],
    intensity: 7,
    sillage: 5,
    longevity: 9,
    price: '€270 / 50 ml',
  },
  {
    id: 'ambre-fume',
    n: '09',
    name: 'Ambre Fumé',
    family: 'amber',
    familyLabel: 'Amber',
    photo: 'amber',
    top: 'Incense smoke, black pepper',
    heart: 'Labdanum, benzoin',
    base: 'Tonka, vanilla',
    story:
      'Labdanum, benzoin and a thread of incense smoke, finished with tonka and a drop of Bourbon vanilla. Dense and dark as lacquer: the amber glows after the rest of the room has gone quiet.',
    character: ['Smoky', 'Resinous', 'Deep'],
    intensity: 9,
    sillage: 8,
    longevity: 10,
    price: '€280 / 50 ml',
  },
  {
    id: 'vanille-bourbon',
    n: '10',
    name: 'Vanille Bourbon',
    family: 'amber',
    familyLabel: 'Amber',
    photo: 'vanilla',
    top: 'Bitter almond, rum',
    heart: 'Vanilla bean, tonka',
    base: 'Benzoin, soft leather',
    story:
      'Cured Madagascar pods macerated warm and filtered twice — dark, rummy vanilla without a grain of sugar. Bitter almond and a lick of leather keep it grown-up; benzoin holds it for hours.',
    character: ['Rummy', 'Bittersweet', 'Plush'],
    intensity: 8,
    sillage: 7,
    longevity: 9,
    price: '€265 / 50 ml',
  },
  {
    id: 'encens-myrrhe',
    n: '11',
    name: 'Encens & Myrrhe',
    family: 'resinous',
    familyLabel: 'Resinous',
    photo: 'frankincense',
    top: 'Frankincense, green cardamom',
    heart: 'Myrrh, ciste labdanum',
    base: 'Church resin, vetiver',
    story:
      'Tears of frankincense and myrrh distilled over ciste labdanum. Cold at first like stone and incense smoke, then slowly warming into something meditative, golden and slightly sweet.',
    character: ['Meditative', 'Mineral', 'Rosy resin'],
    intensity: 7,
    sillage: 6,
    longevity: 9,
    price: '€275 / 50 ml',
  },
  {
    id: 'mousse-de-chene',
    n: '12',
    name: 'Mousse de Chêne',
    family: 'chypre',
    familyLabel: 'Chypre',
    photo: 'moss',
    top: 'Bergamot, green mandarin',
    heart: 'Oakmoss, iris',
    base: 'Patchouli, amber',
    story:
      'A classic chypre skeleton — bergamot, oakmoss, patchouli — dressed in damp fern and iris root. Earthy, green and gold at once, like the shaded side of an old garden wall.',
    character: ['Mossy', 'Earthy', 'Classic'],
    intensity: 6,
    sillage: 6,
    longevity: 8,
    price: '€225 / 50 ml',
  },
];

/* --------------------------------------------------------------------------
   Accord & Dilution Lab — notes, presets, lighting
   -------------------------------------------------------------------------- */

export const TOP_NOTES = [
  { id: 'bergamot', name: 'Bergamote', family: 'Citrus', volatility: 0.95, lift: 9 },
  { id: 'neroli', name: 'Néroli', family: 'Citrus', volatility: 0.88, lift: 8 },
  { id: 'lavender', name: 'Lavande Fine', family: 'Aromatic', volatility: 0.8, lift: 7 },
  { id: 'violet-leaf', name: 'Violet Leaf', family: 'Green', volatility: 0.85, lift: 7 },
  { id: 'pink-pepper', name: 'Pink Pepper', family: 'Spice', volatility: 0.78, lift: 6 },
  { id: 'green-fig', name: 'Green Fig', family: 'Green', volatility: 0.72, lift: 6 },
];

export const HEART_NOTES = [
  { id: 'rose', name: 'Rose de Mai', family: 'Floral', volatility: 0.55, lift: 6 },
  { id: 'jasmine', name: 'Jasmin Grandiflorum', family: 'Floral', volatility: 0.5, lift: 7 },
  { id: 'iris', name: 'Orris Butter', family: 'Powdery', volatility: 0.35, lift: 5 },
  { id: 'ylang', name: 'Ylang-Ylang', family: 'Floral', volatility: 0.6, lift: 7 },
  { id: 'clary-sage', name: 'Clary Sage', family: 'Aromatic', volatility: 0.58, lift: 5 },
  { id: 'orange-blossom', name: 'Orange Blossom', family: 'Floral', volatility: 0.62, lift: 6 },
];

export const BASE_NOTES = [
  { id: 'sandalwood', name: 'Santal Mysore', family: 'Woody', volatility: 0.18, lift: 5 },
  { id: 'amber', name: 'Ambre Fumé', family: 'Amber', volatility: 0.1, lift: 8 },
  { id: 'oakmoss', name: 'Mousse de Chêne', family: 'Chypre', volatility: 0.14, lift: 6 },
  { id: 'vanilla', name: 'Vanille Bourbon', family: 'Gourmand', volatility: 0.08, lift: 8 },
  { id: 'frankincense', name: 'Encens', family: 'Resinous', volatility: 0.16, lift: 7 },
  { id: 'musk', name: 'Musc Blanc', family: 'Musk', volatility: 0.12, lift: 5 },
];

export const LAB_PRESETS = [
  { key: 'iris-velvet', label: 'Iris Vellum', top: 'violet-leaf', heart: 'iris', base: 'musk', conc: 28, days: 52 },
  { key: 'ambre-fume', label: 'Ambre Fumé', top: 'bergamot', heart: 'ylang', base: 'amber', conc: 32, days: 64 },
  { key: 'jasmin-minuit', label: 'Jasmin de Minuit', top: 'neroli', heart: 'jasmine', base: 'sandalwood', conc: 26, days: 50 },
];

export const LIGHT_PRESETS = [
  {
    key: 'boudoir',
    label: 'Boudoir Lamp',
    note: '2700 K · amber shade',
    stageBg: '#1D121B',
    stageGlow: 'rgba(245, 158, 11, 0.42)',
    stageGlow2: 'rgba(192, 132, 252, 0.16)',
    filter: 'sepia(0.16) saturate(1.1) brightness(1.02)',
    pal: {
      bg: '#1B121C',
      grid: 'rgba(251, 249, 245, 0.06)',
      gridStrong: 'rgba(251, 249, 245, 0.14)',
      text: '#FBF9F5',
      dim: 'rgba(251, 249, 245, 0.62)',
      top: '#F3D9A4',
      heart: '#C084FC',
      base: '#F59E0B',
    },
  },
  {
    key: 'atelier',
    label: 'Atelier Daylight',
    note: '5600 K · north window',
    stageBg: '#231D2B',
    stageGlow: 'rgba(251, 249, 245, 0.34)',
    stageGlow2: 'rgba(192, 132, 252, 0.2)',
    filter: 'saturate(0.96) brightness(1.06)',
    pal: {
      bg: '#211B29',
      grid: 'rgba(251, 249, 245, 0.08)',
      gridStrong: 'rgba(251, 249, 245, 0.18)',
      text: '#FBF9F5',
      dim: 'rgba(251, 249, 245, 0.66)',
      top: '#E9E1F5',
      heart: '#C084FC',
      base: '#FBBF24',
    },
  },
  {
    key: 'candle',
    label: 'Candlelight',
    note: '1800 K · single flame',
    stageBg: '#160C11',
    stageGlow: 'rgba(251, 146, 60, 0.36)',
    stageGlow2: 'rgba(190, 24, 93, 0.22)',
    filter: 'sepia(0.32) saturate(1.18) brightness(0.9)',
    pal: {
      bg: '#150C11',
      grid: 'rgba(251, 146, 60, 0.07)',
      gridStrong: 'rgba(251, 146, 60, 0.17)',
      text: '#FDECD8',
      dim: 'rgba(253, 236, 216, 0.62)',
      top: '#F8C98B',
      heart: '#D98A6A',
      base: '#FB923C',
    },
  },
  {
    key: 'violet',
    label: 'Violet Hour',
    note: 'Dusk · iris filter',
    stageBg: '#110E25',
    stageGlow: 'rgba(192, 132, 252, 0.48)',
    stageGlow2: 'rgba(59, 130, 246, 0.16)',
    filter: 'hue-rotate(22deg) saturate(1.14) brightness(0.97)',
    pal: {
      bg: '#120F25',
      grid: 'rgba(192, 132, 252, 0.09)',
      gridStrong: 'rgba(192, 132, 252, 0.22)',
      text: '#F0E8FF',
      dim: 'rgba(240, 232, 255, 0.62)',
      top: '#D8B4FE',
      heart: '#A855F7',
      base: '#F59E0B',
    },
  },
];

/* --------------------------------------------------------------------------
   Appointments — /appointments
   -------------------------------------------------------------------------- */

export const CONSULTATIONS = [
  { key: 'bespoke', label: 'Bespoke Scent Fitting · 90 min · €180', short: 'Bespoke Scent Fitting', duration: '90 min', fee: '€180' },
  { key: 'trousseau', label: 'Bridal & Trousseau Consultation · 2 h · €320', short: 'Bridal & Trousseau', duration: '2 h', fee: '€320' },
  { key: 'duo', label: 'Atelier for Two · 2 h · €290', short: 'Atelier for Two', duration: '2 h', fee: '€290' },
  { key: 'library', label: 'Fragrance Library Tour · 45 min · Complimentary', short: 'Library Tour', duration: '45 min', fee: 'Complimentary' },
];

export const VISIT_SLOTS = [
  { value: '10:00', label: '10:00 — morning light' },
  { value: '11:30', label: '11:30 — morning light' },
  { value: '14:00', label: '14:00 — afternoon' },
  { value: '15:30', label: '15:30 — afternoon' },
  { value: '17:00', label: '17:00 — last fitting' },
];

export const FAMILY_PREFS = [
  'Floral', 'Citrus', 'Aromatic', 'Woody', 'Amber', 'Resinous', 'Chypre', 'Not sure — surprise me',
];

export const CLOSED_DATES = ['2026-12-25', '2027-01-01', '2027-05-01'];

export const FAQS = [
  {
    q: 'How long does a bespoke scent fitting take?',
    a: 'A first fitting runs ninety minutes. We begin with a nose calibration across eight reference accords, then build a triangle of top, heart and base notes with you at the organ. You leave with a 5 ml trial vial and a formula card; a second forty-five-minute sitting is included once the trial has rested on your skin for a week.',
  },
  {
    q: 'What should I bring to my consultation?',
    a: 'Bring one scent you already love, one you cannot stand, and a memory you would like to smell again — a garden, a kitchen, a person. If you keep a favourite flacon, bring it along; the more we know about your palate, the faster we narrow the library.',
  },
  {
    q: 'Can I redeem the fitting fee against a flacon?',
    a: 'Yes. The €180 bespoke fitting fee is deducted in full from any 50 ml extrait commissioned at the atelier within six months. Bridal and Atelier-for-Two fees are deducted against orders over €400.',
  },
  {
    q: 'Do you ship extraits outside France?',
    a: 'We send 50 ml extraits across the EU, the UK, Switzerland, Japan, Canada and the United States by insured courier. Alcohol-based fragrances travel by ground or approved air-freight channels, so allow four to nine working days. Trial vials travel everywhere.',
  },
  {
    q: 'Are your compositions natural?',
    a: 'Every accord is built around naturals — absolutes, concretes, distilled oils and oleoresins — traced back to farm and lot. We use a small, disclosed set of aroma molecules (cashmeran, indole, iso E super) where they make a composition cleaner or safer, and we never use animal-derived notes.',
  },
  {
    q: 'Can I reschedule or cancel?',
    a: 'Of course. Reschedule or cancel up to forty-eight hours before your appointment at no charge, by email or telephone. Inside forty-eight hours the fitting fee is retained as credit towards a later visit and a trial vial is sent to you instead.',
  },
];

export const ATELIER_HOURS = [
  { day: 'Monday', hours: 'Closed — cellar & maceration', closed: true },
  { day: 'Tuesday', hours: '10:00 – 19:00', closed: false },
  { day: 'Wednesday', hours: '10:00 – 19:00', closed: false },
  { day: 'Thursday', hours: '10:00 – 19:00', closed: false },
  { day: 'Friday', hours: '10:00 – 20:00', closed: false },
  { day: 'Saturday', hours: '10:00 – 18:00', closed: false },
  { day: 'Sunday', hours: 'Closed — private salon only', closed: true },
];
