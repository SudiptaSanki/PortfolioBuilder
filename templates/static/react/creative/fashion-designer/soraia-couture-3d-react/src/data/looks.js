export const pexels = (id, w = 1100) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

export const LOOKS = [
  {
    id: 'liquid-seam-slip',
    no: '01',
    collection: 'Nacre',
    season: 'SS26',
    title: 'Liquid Seam Slip',
    fabric: 'Obsidian Silk',
    fabricKey: 'obsidian',
    accent: '#FB7185',
    photo: pexels(11976317, 1200),
    thumb: pexels(11976317, 360),
    blurb: 'Bias-cut silk column, seamed without visible topstitch so the cloth pours from shoulder to hem.',
    story:
      'Cut on a single 3.2-metre bias panel from 22-momme obsidian silk and closed with an invisible French seam. The hem is rolled by hand over four evenings so it moves like a shadow rather than a dress.',
    pattern: {
      silhouette: 'Bias column, low draped cowl, open back',
      composition: '100% mulberry silk, 22-momme charmeuse',
      weight: '190 GSM',
      drape: '0.86 drape coefficient',
      stretch: '4% bias give',
      lining: 'Unlined, French-seamed',
      finish: 'Hand-rolled 2 mm hem',
      lead: '6–8 weeks'
    },
    sizes: [
      { size: 'XS', bust: '80', waist: '62', hip: '88', length: '132' },
      { size: 'S', bust: '84', waist: '66', hip: '92', length: '134' },
      { size: 'M', bust: '88', waist: '70', hip: '96', length: '136' },
      { size: 'L', bust: '94', waist: '76', hip: '102', length: '138' },
      { size: 'XL', bust: '100', waist: '82', hip: '108', length: '140' }
    ],
    care: 'Cold hand rinse, dry flat in shade, warm iron under a silk cloth.',
    edition: 'Edition of 12, signed',
    price: 4800
  },
  {
    id: 'copper-filament-column',
    no: '02',
    collection: 'Filament',
    season: 'SS26',
    title: 'Copper Filament Column',
    fabric: 'Liquid Copper Knit',
    fabricKey: 'copper',
    accent: '#F97316',
    photo: pexels(30468919, 1200),
    thumb: pexels(30468919, 360),
    blurb: 'Eight-way stretch metallic knit laminated with a 12-micron copper thread that catches every light.',
    story:
      'Engineered on our Kyoto mill laptop first: the rib topology is solved for eight-way stretch, then knitted with a recycled copper filament that turns stage light into a slow burn along each rib.',
    pattern: {
      silhouette: 'Straight column, square neckline, ankle slit',
      composition: '88% silk, 12% recycled copper filament',
      weight: '240 GSM',
      drape: '0.72 drape coefficient',
      stretch: '8% bias / 22% cross',
      lining: 'Silk georgette yoke',
      finish: 'Bonded rib edging',
      lead: '8–10 weeks'
    },
    sizes: [
      { size: 'XS', bust: '78', waist: '60', hip: '86', length: '136' },
      { size: 'S', bust: '82', waist: '64', hip: '90', length: '138' },
      { size: 'M', bust: '86', waist: '68', hip: '94', length: '140' },
      { size: 'L', bust: '92', waist: '74', hip: '100', length: '142' },
      { size: 'XL', bust: '98', waist: '80', hip: '106', length: '144' }
    ],
    care: 'Professional dry clean only. Rest on a padded hanger between wears.',
    edition: 'Edition of 20, numbered',
    price: 5600
  },
  {
    id: 'cobalt-cipher-wrap',
    no: '03',
    collection: 'Substrate',
    season: 'SS26',
    title: 'Cobalt Cipher Wrap',
    fabric: 'Cobalt Jacquard',
    fabricKey: 'cobalt',
    accent: '#60A5FA',
    photo: pexels(35884638, 1200),
    thumb: pexels(35884638, 360),
    blurb: 'A loom-coded jacquard wrap whose 640-hook pattern was generated from wind data.',
    story:
      'The weave draft is literally a wind log: we fed six weeks of Lisbon coastal wind into a 640-hook jacquard loom and let the pattern emerge as a repeating cipher. Worn as a wrap coat, a scarf, or a strapless column.',
    pattern: {
      silhouette: 'Convertible wrap, asymmetric shoulder',
      composition: '100% deadstock silk warp jacquard',
      weight: '310 GSM',
      drape: '0.64 drape coefficient',
      stretch: '6% bias give',
      lining: 'Self-lined facings',
      finish: 'Hand-bound silk edge',
      lead: '8–12 weeks'
    },
    sizes: [
      { size: 'XS', bust: '80', waist: '62', hip: '88', length: '118' },
      { size: 'S', bust: '84', waist: '66', hip: '92', length: '120' },
      { size: 'M', bust: '88', waist: '70', hip: '96', length: '122' },
      { size: 'L', bust: '94', waist: '76', hip: '102', length: '124' },
      { size: 'XL', bust: '100', waist: '82', hip: '108', length: '126' }
    ],
    care: 'Dry clean or cold gentle wash in a mesh bag. Press low from the back.',
    edition: 'Edition of 15, numbered',
    price: 6200
  },
  {
    id: 'halo-cashmere-cape',
    no: '04',
    collection: 'Raw',
    season: 'SS26',
    title: 'Halo Cashmere Cape',
    fabric: 'Raw Cashmere',
    fabricKey: 'cashmere',
    accent: '#FB7185',
    photo: pexels(16269793, 1200),
    thumb: pexels(16269793, 360),
    blurb: 'Unbleached two-ply cashmere, felted gently to a 420 GSM double-face that falls like a halo.',
    story:
      'Sourced from a forty-goat co-operative in Ladakh and left in its natural champagne hue. A slow two-day felted double-face bonds both sides without lining, so the cape warms from either direction.',
    pattern: {
      silhouette: 'Cocoon cape, fluid arm, ankle sweep',
      composition: '100% raw Ladakh cashmere, two-ply',
      weight: '420 GSM',
      drape: '0.78 drape coefficient',
      stretch: '18% knit rib',
      lining: 'Double-face, unlined',
      finish: 'Hand-knotted fringe',
      lead: '10–12 weeks'
    },
    sizes: [
      { size: 'XS', bust: '96', waist: '92', hip: '104', length: '128' },
      { size: 'S', bust: '100', waist: '96', hip: '108', length: '130' },
      { size: 'M', bust: '104', waist: '100', hip: '112', length: '132' },
      { size: 'L', bust: '110', waist: '106', hip: '118', length: '134' },
      { size: 'XL', bust: '116', waist: '112', hip: '124', length: '136' }
    ],
    care: 'Hand wash cool with cashmere shampoo. Dry flat, never hang.',
    edition: 'Edition of 10, signed',
    price: 7400
  },
  {
    id: 'iridescent-pli-gown',
    no: '05',
    collection: 'Ripple',
    season: 'SS26',
    title: 'Iridescent Pli Gown',
    fabric: 'Iridescent Silk',
    fabricKey: 'copper',
    accent: '#F97316',
    photo: pexels(29653804, 1200),
    thumb: pexels(29653804, 360),
    blurb: 'One hundred and twelve knife pleats held by a hidden monofilament skeleton — rose to copper to indigo.',
    story:
      'A pleat study simulated for 60 iterations in our drape solver before a single cut: 112 knife pleats stitched into a hidden monofilament cage so the skirt shifts from rose to copper to deep teal with each step.',
    pattern: {
      silhouette: 'Fitted bodice, exploded pleated skirt',
      composition: '92% silk, 8% monofilament cage',
      weight: '210 GSM',
      drape: '0.91 drape coefficient',
      stretch: '5% bias give',
      lining: 'Silk habotai underskirt',
      finish: 'Heat-set knife pleats',
      lead: '10–12 weeks'
    },
    sizes: [
      { size: 'XS', bust: '78', waist: '60', hip: '90', length: '148' },
      { size: 'S', bust: '82', waist: '64', hip: '94', length: '150' },
      { size: 'M', bust: '86', waist: '68', hip: '98', length: '152' },
      { size: 'L', bust: '92', waist: '74', hip: '104', length: '154' },
      { size: 'XL', bust: '98', waist: '80', hip: '110', length: '156' }
    ],
    care: 'Dry clean only. Store rolled, never folded, to protect the pleat memory.',
    edition: 'Made to order, 1 of 1',
    price: 8900
  },
  {
    id: 'obsidian-cocoon-mantle',
    no: '06',
    collection: 'After Dark',
    season: 'SS26',
    title: 'Obsidian Cocoon Mantle',
    fabric: 'Obsidian Silk + Horsehair',
    fabricKey: 'obsidian',
    accent: '#A78BFA',
    photo: pexels(24408963, 1200),
    thumb: pexels(24408963, 360),
    blurb: 'A cocooning mantle cut on the bias, finished with hand-knotted horsehair braid and pearl hooks.',
    story:
      'Built for the dark: a full-circle bias mantle in obsidian silk, weighted at the hem with hand-knotted horsehair braid so it opens like wings on a turn. Closed with two mother-of-pearl hooks.',
    pattern: {
      silhouette: 'Full-circle mantle, wing sleeve',
      composition: '94% mulberry silk, 6% horsehair braid',
      weight: '260 GSM',
      drape: '0.88 drape coefficient',
      stretch: '4% bias give',
      lining: 'Self-lined hood',
      finish: 'Mother-of-pearl hook closures',
      lead: '8–10 weeks'
    },
    sizes: [
      { size: 'XS', bust: '104', waist: '100', hip: '112', length: '96' },
      { size: 'S', bust: '108', waist: '104', hip: '116', length: '98' },
      { size: 'M', bust: '112', waist: '108', hip: '120', length: '100' },
      { size: 'L', bust: '118', waist: '114', hip: '126', length: '102' },
      { size: 'XL', bust: '124', waist: '120', hip: '132', length: '104' }
    ],
    care: 'Dry clean only. Hang on a broad padded hanger so the braid dries straight.',
    edition: 'Edition of 8, signed',
    price: 6800
  }
];

export const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
export const SIZE_PREFIX = ['bust', 'waist', 'hip', 'length'];
export const SIZE_LABELS = {
  bust: 'Bust (cm)',
  waist: 'Waist (cm)',
  hip: 'Hip (cm)',
  length: 'Length (cm)'
};
