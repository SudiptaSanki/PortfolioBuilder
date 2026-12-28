// Noël & Pine — all editorial copy, catalog data and configurator pricing in one place.

export const BRAND = {
  name: 'Noël & Pine',
  line: 'Tactile winter toymaker · Snowglobes & holiday gifting',
  place: 'Sainte-Flocon · French Alps',
  founded: 1987,
  edition: 'Winter 2026 edition',
  email: 'atelier@noel-et-pine.fr',
  phone: '+33 4 50 00 18 87',
  address: '14 Rue des Lanternes, 74210 Sainte-Flocon, France',
  hours: 'Tuesday – Saturday, 10:00 – 18:00 · Closed January'
};

export const GIFT_IMG = {
  woodSanta: 'https://images.pexels.com/photos/29700615/pexels-photo-29700615.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
  paintBench: 'https://images.pexels.com/photos/6163742/pexels-photo-6163742.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
  skiNutcracker: 'https://images.pexels.com/photos/41745653/pexels-photo-41745653.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
  colonel: 'https://images.pexels.com/photos/14145372/pexels-photo-14145372.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
  glassblower: 'https://images.pexels.com/photos/26832096/pexels-photo-26832096.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
  goldBauble: 'https://images.pexels.com/photos/35279890/pexels-photo-35279890.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
  vintageGlobe: 'https://images.pexels.com/photos/3403893/pexels-photo-3403893.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
  feltMouse: 'https://images.pexels.com/photos/35112220/pexels-photo-35112220.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
  feltDove: 'https://images.pexels.com/photos/30027931/pexels-photo-30027931.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
  woolSnowmen: 'https://images.pexels.com/photos/34150240/pexels-photo-34150240.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
  twineParcel: 'https://images.pexels.com/photos/3298040/pexels-photo-3298040.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
  wreath: 'https://images.pexels.com/photos/29633906/pexels-photo-29633906.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg'
};

export const WORKSHOP_PHOTO =
  'https://images.pexels.com/photos/5974028/pexels-photo-5974028.jpeg?auto=compress&cs=tinysrgb&w=1600&fm=jpg';

export const GIFT_FILTERS = ['All', 'Wood', 'Glass', 'Snowglobes', 'Wool', 'Gifting'];

export const GIFTS = [
  {
    id: 'marten-fir-carver',
    no: 1,
    name: 'Marten the Fir-Carver',
    category: 'Wood',
    price: 68,
    spec: 'Lime wood, mineral paint · 14 cm',
    img: GIFT_IMG.woodSanta,
    alt: 'A small carved wooden Santa figure with a red coat hanging on a fir branch beside a brass bauble',
    story:
      'Carved from a single block of Jura lime, then washed in cold mineral paint so the grain still shows through the red. His beard takes four passes of snow white.',
    back: ['Lime wood from the Jura', 'Cold mineral paint', 'Waxed cotton loop', 'Signed under the left boot']
  },
  {
    id: 'paint-bench-baubles',
    no: 2,
    name: 'Paint Bench Baubles',
    category: 'Wood',
    price: 44,
    spec: 'Set of four, hand-painted pine',
    img: GIFT_IMG.paintBench,
    alt: 'A hand painting a row of flat wooden Christmas ornaments at a craft bench',
    story:
      'Flat-cut pine rounds painted by hand at the long bench, each hung on a waxed cotton thread. No two sets hold the same little fir.',
    back: ['Four pine rounds, 7 cm', 'Hand-painted, one at a time', 'Waxed cotton thread', 'Packed in tissue paper']
  },
  {
    id: 'ski-run-nutcracker',
    no: 3,
    name: 'Ski-Run Nutcracker',
    category: 'Wood',
    price: 112,
    spec: 'Turned birch, wool hat · limited to 40',
    img: GIFT_IMG.skiNutcracker,
    alt: 'A wooden nutcracker figurine wearing a knitted bobble hat and holding a pair of skis',
    story:
      'Built for the ski lift: a knitted bobble hat, turned birch skis and a jaw that still cracks walnuts properly. Forty leave the bench each winter.',
    back: ['Turned birch and beech', 'Hand-knitted merino hat', 'Working walnut jaw', 'Numbered 1–40']
  },
  {
    id: 'colonel-noix',
    no: 4,
    name: 'Colonel Noix Nutcracker',
    category: 'Wood',
    price: 148,
    spec: 'Maple, brass buttons · 34 cm',
    img: GIFT_IMG.colonel,
    alt: 'A tall traditional nutcracker colonel in a red and tartan uniform in front of a Christmas tree',
    story:
      'The colonel takes nine hours from block to braid. Brass buttons turned in the Vosges, a tartan coat, and a small sabre you can swing.',
    back: ['Maple body, beech jaw', 'Brass buttons and sabre', 'Hand-braided epaulettes', 'Nine hours at the bench']
  },
  {
    id: 'glassblowers-globe',
    no: 5,
    name: "The Glassblower's Globe",
    category: 'Glass',
    price: 196,
    spec: 'Borosilicate, lamp-worked fir · made to order',
    img: GIFT_IMG.glassblower,
    alt: 'A glassblower shaping a glowing ornament on the end of a blowpipe over a blue glass sphere',
    story:
      'Book a morning at the furnace and blow the dome yourself, or let us lamp-work a miniature fir inside a borosilicate sphere and seal it with a brass cap.',
    back: ['Borosilicate, 2.1 mm wall', 'Lamp-worked fir interior', 'Brass cap, leather cord', 'Made to order in 6 weeks']
  },
  {
    id: 'gold-leaf-whisper',
    no: 6,
    name: 'Gold-Leaf Whisper',
    category: 'Glass',
    price: 54,
    spec: '24k gold leaf, hand-blown glass',
    img: GIFT_IMG.goldBauble,
    alt: 'A clear glass Christmas bauble holding threads of gold leaf, hung against a soft pink and green background',
    story:
      'A clear bauble wrapped in a whisper of spun gold, finished with a lantern-flame cap. Sold singly in a stitched cotton pouch.',
    back: ['Hand-blown clear glass', '24k gold leaf threads', 'Brass flame cap', 'Stitched cotton pouch']
  },
  {
    id: 'alpine-bakery-snowglobe',
    no: 7,
    name: 'Alpine Bakery Snowglobe',
    category: 'Snowglobes',
    price: 168,
    spec: 'Walnut base, music box · 18 cm',
    img: GIFT_IMG.vintageGlobe,
    alt: 'A vintage snowglobe with a tiny scene inside, standing on a wooden shelf in warm shop light',
    story:
      'Our smallest oval globe: a bakery counter, one warm window and two tiny loaves on the sill. Turn the key underneath and it plays Douce Nuit.',
    back: ['18 cm glass dome', 'Turned walnut base', 'Key-wind music box', '1,240 merino flakes']
  },
  {
    id: 'maud-felt-photographer',
    no: 8,
    name: 'Maud the Felt Photographer',
    category: 'Wool',
    price: 58,
    spec: 'Merino felt, brass camera · 11 cm',
    img: GIFT_IMG.feltMouse,
    alt: 'A handmade felt mouse ornament in a green coat holding a tiny camera, hanging on a lit Christmas tree',
    story:
      'Maud wears a speckled wool coat and carries a brass camera that swivels. Her ear muffs are needle-felted one hair at a time.',
    back: ['Wet-felted merino wool', 'Swivelling brass camera', 'Glass bead eyes', 'Hangs or sits']
  },
  {
    id: 'peace-dove',
    no: 9,
    name: 'Peace Dove',
    category: 'Wool',
    price: 36,
    spec: 'Cream felt, single stitch · hangs',
    img: GIFT_IMG.feltDove,
    alt: 'A cream felt dove ornament hanging from a bare winter branch with pine needles below',
    story:
      'A dove the weight of a sparrow, cut from cream felt with a single stitch for the wing. It hangs from a bare branch until spring.',
    back: ['Cream wool felt', 'One stitch wing', 'Linen hanging thread', '10 cm beak to tail']
  },
  {
    id: 'woolly-twins',
    no: 10,
    name: 'The Woolly Twins',
    category: 'Wool',
    price: 74,
    spec: 'Pair, knitted wool · 16 cm',
    img: GIFT_IMG.woolSnowmen,
    alt: 'Two soft wool snowman figures with blue pom-pom hats standing beside a Christmas tree',
    story:
      'Two knitted snowmen in speckled wool with pom-pom hats and carrot noses turned from maple. Rows of tiny stitchwork make the scarves.',
    back: ['Knitted lambswool', 'Maple carrot noses', 'Pair, 16 cm tall', 'Spot-clean only']
  },
  {
    id: 'twine-rowan-parcel',
    no: 11,
    name: 'Twine & Rowan Parcel',
    category: 'Gifting',
    price: 42,
    spec: 'Gift box, wrapped by hand',
    img: GIFT_IMG.twineParcel,
    alt: 'A brown kraft paper parcel tied with jute twine and decorated with a sprig of red rowan berries',
    story:
      'Our house wrapping: unbleached kraft, jute twine, a sprig of rowan berries and a wax seal pressed with the Noël & Pine star.',
    back: ['Unbleached kraft paper', 'Jute twine, rowan sprig', 'Cranberry wax seal', 'Handwritten gift tag']
  },
  {
    id: 'evergreen-table-wreath',
    no: 12,
    name: 'Evergreen Table Wreath',
    category: 'Gifting',
    price: 88,
    spec: 'Fir, cedar, dried orange · 12 in',
    img: GIFT_IMG.wreath,
    alt: 'Hands arranging pine cones, dried orange slices and fir sprigs into a table wreath on a dark wooden table',
    story:
      'Fir and cedar wired by hand onto a willow ring, dried orange and a slim red ribbon. Keep it away from the fire and it holds its colour into January.',
    back: ['Fir, cedar, willow ring', 'Dried orange and pine cones', 'Slim cranberry ribbon', '12 inches across']
  }
];

export const CHAPTERS = [
  {
    key: 'dome',
    label: 'The dome',
    title: 'Blown in one breath.',
    body:
      'Borosilicate, warmed at 1,140 °C and turned for eleven minutes until the wall reads 2.1 mm. Every globe is annealed overnight so it never clouds.'
  },
  {
    key: 'workshop',
    label: 'The workshop',
    title: 'Lanterns on at four.',
    body:
      'A lime-wood cabin with smoked-glass panes, a turner’s lathe on the porch and a chimney that draws all evening. The snowman on the lane keeps the hours.'
  },
  {
    key: 'ridge',
    label: 'The ridge',
    title: 'Thirty-four pines, no two alike.',
    body:
      'Flocked by hand with milk paint and dotted with merino pom-poms. From up here the village looks like it could fit in your coat pocket.'
  }
];

export const ASSEMBLY = [
  { key: 'dome', name: 'Glass dome', note: 'Hand-blown borosilicate, 2.1 mm wall, annealed overnight.' },
  { key: 'snow', name: 'Snowfall', note: '1,240 merino flakes suspended in a sealed water-glycol mix.' },
  { key: 'village', name: 'Village', note: 'Lime wood, wool felt, brass lanterns, 34 flocked pines.' },
  { key: 'pedestal', name: 'Pedestal', note: 'Turned walnut with a brass plaque, engraved in the Jura.' }
];

export const CRAFT_NOTES = [
  {
    title: 'Drawn, not sanded',
    body:
      'Each cabin starts as a pencil outline on lime wood. We cut to the line, then carve away what the village does not need.'
  },
  {
    title: 'Wool before plastic',
    body:
      'Snowflakes are cut merino, the snowman’s scarf is lambswool and the pines carry hand-felted pom-poms. Nothing static-clings.'
  },
  {
    title: 'One key, one tune',
    body:
      'The music box under every Classic globe is wound by hand in the Vosges and set to Douce Nuit in a slow three-four.'
  }
];

export const CONFIG = {
  scenes: {
    village: { label: 'Village', note: 'Cabin, snowman, 34 pines', add: 0 },
    ridge: { label: 'Pine Ridge', note: 'Pines and a lone sleigh', add: 12 },
    lantern: { label: 'Lantern Lane', note: 'Three lanterns along a lane', add: 16 },
    workshop: { label: 'Toy Workshop', note: 'A wider cabin, chimney smoking', add: 20 }
  },
  glass: {
    crystal: { label: 'Crystal', add: 0, tint: '#dff3f6', rim: '#ffffff', alpha: 0.16 },
    frosted: { label: 'Frosted', add: 18, tint: '#e8f1f2', rim: '#ffffff', alpha: 0.4 },
    emerald: { label: 'Emerald', add: 24, tint: '#34d399', rim: '#a7f3d0', alpha: 0.24 },
    rose: { label: 'Rose', add: 24, tint: '#fda4af', rim: '#ffe4e6', alpha: 0.24 }
  },
  pedestals: {
    walnut: { label: 'Walnut', add: 0, wood: '#2c1710', dark: '#190c08', brass: '#d99a2b' },
    ash: { label: 'Smoked ash', add: 10, wood: '#4a4038', dark: '#2a2420', brass: '#c9a25f' },
    brass: { label: 'Brass-bound', add: 26, wood: '#3a2518', dark: '#1d110a', brass: '#f0b23c' }
  },
  sizes: {
    petite: { label: 'Petite', cm: 12, base: 148, label2: '12 cm · desk globe' },
    classic: { label: 'Classic', cm: 18, base: 236, label2: '18 cm · mantel globe' },
    grande: { label: 'Grande', cm: 24, base: 328, label2: '24 cm · hearth globe' }
  },
  wraps: {
    pine: { label: 'Pine paper', add: 0, paper: '#0e3b2e', ink: '#f8fafc', accent: '#f59e0b' },
    cranberry: { label: 'Cranberry paper', add: 4, paper: '#a91d1d', ink: '#f8fafc', accent: '#0e3b2e' },
    linen: { label: 'Snow linen', add: 8, paper: '#eef2f4', ink: '#0e3b2e', accent: '#dc2626' },
    brass: { label: 'Brass stripes', add: 10, paper: '#f59e0b', ink: '#051a14', accent: '#dc2626' }
  },
  ribbons: {
    cranberry: { label: 'Cranberry satin', add: 0, color: '#dc2626' },
    brass: { label: 'Brass twine', add: 4, color: '#f2b443' },
    snow: { label: 'Snow grosgrain', add: 2, color: '#f8fafc' },
    pine: { label: 'Pine velvet', add: 6, color: '#14532d' }
  },
  boxBase: 18
};

export const DEFAULT_CONFIG = {
  scene: 'village',
  glass: 'crystal',
  snow: 62,
  pedestal: 'walnut',
  size: 'classic',
  wrap: 'pine',
  ribbon: 'cranberry'
};

export function flakesFor(snow) {
  return 240 + Math.round(Number(snow) * 16);
}

export function priceFor(cfg) {
  const c = CONFIG;
  return (
    c.sizes[cfg.size].base +
    c.scenes[cfg.scene].add +
    c.glass[cfg.glass].add +
    c.pedestals[cfg.pedestal].add +
    c.boxBase +
    c.wraps[cfg.wrap].add +
    c.ribbons[cfg.ribbon].add
  );
}

export function summarizeConfig(cfg) {
  const c = CONFIG;
  const lines = [
    `${c.sizes[cfg.size].label} globe · ${c.sizes[cfg.size].label2.split(' · ')[0]}`,
    `Scene: ${c.scenes[cfg.scene].label}`,
    `Glass: ${c.glass[cfg.glass].label}`,
    `Snowfall: ${flakesFor(cfg.snow).toLocaleString('en-US')} flakes`,
    `Pedestal: ${c.pedestals[cfg.pedestal].label}`,
    `Gift box: ${c.wraps[cfg.wrap].label} · ${c.ribbons[cfg.ribbon].label}`
  ];
  return { lines, total: priceFor(cfg), code: configCode(cfg) };
}

export function configCode(cfg) {
  const c = CONFIG;
  const ab = (s) => s.slice(0, 2).toUpperCase();
  return [
    'NP',
    ab(cfg.size),
    ab(cfg.scene),
    ab(cfg.glass),
    ab(cfg.pedestal),
    ab(cfg.wrap),
    ab(cfg.ribbon),
    String(Math.round(cfg.snow)).padStart(2, '0')
  ].join('-');
}

export function euro(n) {
  return '€' + Math.round(n).toLocaleString('en-US');
}

export const NAV = [
  { id: 'fly', label: 'The world' },
  { id: 'atelier', label: 'Atelier' },
  { id: 'gifts', label: 'Gifts' },
  { id: 'lab', label: 'Configurator' },
  { id: 'visit', label: 'Visit' }
];
