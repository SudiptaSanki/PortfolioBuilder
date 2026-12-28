// Alba & Yarn — site content. All names, copy, prices and addresses are original
// fiction written for this template; the house, mill and stockists do not exist.

export const BRAND = {
  name: 'Alba & Yarn',
  email: 'orders@albayarn.example',
  place: 'Hawick, Scottish Borders',
  tagline: 'Heavy merino spun for still winter mornings.'
};

export const NAV = [
  { id: 'line', label: 'Winter line' },
  { id: 'spinning', label: 'Spinning' },
  { id: 'lookbook', label: 'Lookbook' },
  { id: 'inquire', label: 'Inquire' }
];

// Each garment carries its own colourways. `base`, `hi`, `lo` drive the SVG knit
// stitch swatch; `chip` is the small flat dot shown beside the card.
export const GARMENTS = [
  {
    id: 'cairn',
    name: 'Cairn Fisherman Knit',
    kind: 'Pullover',
    price: 285,
    priceText: '£285',
    stitch: 'cable',
    colourway: 'Cardinal',
    stitchNote: 'Six-strand cable panel, saddle shoulder',
    blurb: 'A deep-cold pullover with the cable panel carried over the shoulder.',
    description:
      'Our heaviest piece. The cable panel runs four times up the body and once along each sleeve, set against a plain stocking-stitch ground so the pattern never fights the wool. Ribbed cuffs fold back over the wrist, and the hem sits long enough to stay put under a shell.',
    fiber: '100% merino, undyed or hand-dyed in the mill',
    yarn: '2/28 Nm, worsted-spun',
    weight: '720 g',
    gauge: '5-gauge, 9 stitches to 10 cm',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    sizeNote: 'Cut with 12 cm of ease. Size up for a roomier layer over a shirt.',
    care: 'Hand wash cool with wool soap. Press water out in a towel, dry flat away from heat.',
    made: 'Hawick, Scottish Borders',
    makerNote:
      'The first Cairn was knitted for a shepherd at Ettrick in 1974 and the shape has barely moved since. We tightened the cuff by one rib in 2019.',
    colours: [
      { name: 'Cardinal', base: '#C42B2B', hi: '#E46762', lo: '#861A1D', chip: '#C42B2B' },
      { name: 'Frost', base: '#E3EAF1', hi: '#FFFFFF', lo: '#9AAABC', chip: '#E3EAF1' },
      { name: 'Slate Pine', base: '#27343D', hi: '#516571', lo: '#11181D', chip: '#27343D' }
    ]
  },
  {
    id: 'skerry',
    name: 'Skerry Ribbed Scarf',
    kind: 'Scarf',
    price: 120,
    priceText: '£120',
    stitch: 'rib',
    colourway: 'Slate Pine',
    stitchNote: '2×2 rib, hand-linked ends',
    blurb: 'Two metres of close 2×2 rib, warm enough to double at the collar.',
    description:
      'Knitted on the same machines as the Cairn, then linked at both ends by hand so it keeps its edge through a winter of being pulled on and off. Long enough to loop twice and sit over a coat collar without bulk.',
    fiber: '100% merino, undyed or hand-dyed in the mill',
    yarn: '2/28 Nm, worsted-spun',
    weight: '310 g',
    gauge: '4-gauge, 2×2 rib',
    sizes: ['One size'],
    sizeNote: '198 cm long, 26 cm wide, before stretching.',
    care: 'Hand wash cool. Roll in a towel, dry flat, and block to shape while damp.',
    made: 'Hawick, Scottish Borders',
    makerNote:
      'A skerry is a rock that comes and goes with the tide. The scarf is named after one off the Berwickshire coast where the ferry used to turn.',
    colours: [
      { name: 'Slate Pine', base: '#27343D', hi: '#546874', lo: '#10171C', chip: '#27343D' },
      { name: 'Cardinal', base: '#C42B2B', hi: '#E46762', lo: '#861A1D', chip: '#C42B2B' },
      { name: 'Slate', base: '#5F6A76', hi: '#8E9BA8', lo: '#3B434C', chip: '#5F6A76' }
    ]
  },
  {
    id: 'drift',
    name: 'Drift Cardigan',
    kind: 'Cardigan',
    price: 340,
    priceText: '£340',
    stitch: 'moss',
    colourway: 'Frost Blue',
    stitchNote: 'Moss stitch, horn buttons',
    blurb: 'A long cardigan in moss stitch that catches light as you move.',
    description:
      'Knitted in a moss stitch that gives a fine, pebbled surface, so the colour reads a shade darker in the hand than it does in daylight. Deep patch pockets sit low and flat, and six corozo-nut buttons close it without pulling.',
    fiber: '100% merino, undyed or hand-dyed in the mill',
    yarn: '2/28 Nm, worsted-spun',
    weight: '840 g',
    gauge: '4-gauge, moss stitch',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    sizeNote: 'Designed to wear over a shirt or a light knit. Length 82 cm in M.',
    care: 'Hand wash cool. Dry flat and reshape while damp; never hang wet.',
    made: 'Hawick, Scottish Borders',
    makerNote:
      'It started as a sample made for the mill owner’s wife, who wanted pockets that would hold a pair of gloves. They hold a pair of gloves.',
    colours: [
      { name: 'Frost Blue', base: '#8CA2B8', hi: '#BDCEDD', lo: '#5A6F85', chip: '#8CA2B8' },
      { name: 'Cardinal', base: '#C42B2B', hi: '#E46762', lo: '#861A1D', chip: '#C42B2B' },
      { name: 'Frost', base: '#E3EAF1', hi: '#FFFFFF', lo: '#9AAABC', chip: '#E3EAF1' }
    ]
  },
  {
    id: 'barrow',
    name: 'Barrow Beanie',
    kind: 'Hat',
    price: 68,
    priceText: '£68',
    stitch: 'waffle',
    colourway: 'Slate',
    stitchNote: 'Waffle crown, double turn-back',
    blurb: 'A double-thickness beanie in a waffle stitch that holds its shape.',
    description:
      'Worked as a tube and sealed at the crown so there is no seam to press against your forehead. The turn-back is doubled for warmth over the ears, and the waffle stitch gives it enough body to stay put in wind.',
    fiber: '100% merino, undyed or hand-dyed in the mill',
    yarn: '2/28 Nm, worsted-spun',
    weight: '120 g',
    gauge: '4-gauge, waffle stitch',
    sizes: ['One size'],
    sizeNote: 'Fits 54–61 cm. Turn-back adds 5 cm of double fabric above the brow.',
    care: 'Hand wash cool and dry flat. The beanie dries overnight at room temperature.',
    made: 'Hawick, Scottish Borders',
    makerNote:
      'Named for the old barrow road that climbs out of town towards the hills, which is where most of ours get worn.',
    colours: [
      { name: 'Slate', base: '#5F6A76', hi: '#8E9BA8', lo: '#3B434C', chip: '#5F6A76' },
      { name: 'Cardinal', base: '#C42B2B', hi: '#E46762', lo: '#861A1D', chip: '#C42B2B' },
      { name: 'Slate Pine', base: '#27343D', hi: '#546874', lo: '#10171C', chip: '#27343D' }
    ]
  }
];

export const SPINNING = {
  title: 'Spun slow, at low tension.',
  lede:
    'Yarn is bought in the grease-free state and spun in the same mill on the River Teviot where our machines have stood since 1974. Nothing about the method is unusual except how slowly it is done.',
  paragraphs: [
    'The fleece comes from four growers in the tablelands of New Zealand and Tasmania. Every bale is sorted by staple length before it is scoured, because a short fibre is what makes a knit pill in its first winter.',
    'On the mule, the roving takes five twists to the inch. Low tension leaves air in the yarn. That air is why a 720 g pullover feels lighter than it looks, and why it still holds warmth after a morning on the hill.',
    'Finishing is done by hand on wooden boards: shoulder seams pressed flat, cuffs folded and linked, loose ends darned twice. Each piece is checked against the same list a knitter has used here for fifty years.'
  ],
  facts: [
    { label: 'Yarn', value: '2/28 Nm merino, worsted-spun' },
    { label: 'Twist', value: '5 twists per inch, low tension' },
    { label: 'Mill', value: 'Hawick, Scottish Borders' },
    { label: 'Mending', value: 'Free for ten years' }
  ],
  mend: {
    title: 'Mending, for ten years.',
    text: 'If a cuff wears through, a seam opens or a moth finds a hole within ten years of buying, send the piece back. We re-knit the damage in matching yarn and return it. Repairs are free and we cover the postage both ways.',
    link: 'Ask about a repair'
  }
};

export const LOOKBOOK = [
  {
    title: 'On the ridge',
    text: 'Cairn under a waxed shell, the Skerry doubled at the collar and nothing else. The cable panel keeps a little warmth in the small of your back when you stop to look at the map.',
    wearing: ['Cairn Fisherman Knit', 'Skerry Ribbed Scarf'],
    palette: ['#C42B2B', '#1A2229', '#EDF1F5'],
    fit: 'Works to about −8 °C moving, −2 °C standing still.'
  },
  {
    title: 'Frost morning in town',
    text: 'Drift over a shirt with the sleeves pushed once. Moss stitch catches a little light, so the Frost Blue reads greyer indoors than it does on the walk down to the river.',
    wearing: ['Drift Cardigan'],
    palette: ['#8CA2B8', '#5F6A76', '#E3EAF1'],
    fit: 'Works to about −2 °C over a shirt, with a scarf at the neck.'
  },
  {
    title: 'Thaw, end of the day',
    text: 'Barrow pulled low, Skerry loose over the shoulders. Wool dries from the inside out, which is why it is still the right thing to sit in once the weather turns and the boots come off.',
    wearing: ['Barrow Beanie', 'Skerry Ribbed Scarf'],
    palette: ['#5F6A76', '#C42B2B', '#C7D3DF'],
    fit: 'Works in wet cold to about 0 °C. Dry flat overnight.'
  }
];

export const INQUIRY = {
  title: 'Ask about a piece or a stockist.',
  lede:
    'Pieces are knitted in short runs, so some sizes wait a few weeks. Tell us what you are after and we will write back within two working days with size advice, shipping cost and a payment link. If you would rather try things on, we can point you to the nearest stockist.',
  email: BRAND.email,
  replyNote: 'We reply within two working days, Monday to Friday.',
  errors: {
    name: 'Please tell us your name.',
    emailRequired: 'We need an email address to reply.',
    emailInvalid: 'That email address does not look complete.',
    piece: 'Choose a piece, or pick “Not sure yet”.',
    size: 'Choose a size.',
    colourway: 'Choose a colourway.',
    messageLong: 'Please keep the note under 600 characters.'
  }
};
