// Henri Delacroix — Bespoke Tailor's Cutting Table (Template #171 · Desk #7 of 10).
// Every word, cloth and figure on the table lives here so the 3D scene, the dialogs,
// the chrome and the no-WebGL reading page never drift apart.

export const PERSON = {
  name: 'Henri Delacroix',
  role: 'Master tailor & menswear patternmaker',
  house: 'Atelier Henri Delacroix',
  base: 'Lyon, France',
  address: '14 rue du Garet, 69001 Lyon',
  email: 'atelier@henridelacroix.example',
  code: 'HD-26',
  hours: 'Tuesday to Saturday, 10:00–18:30, by appointment',
};

export const PALETTE = {
  charcoal: '#1F2126',
  slate: '#3A3F47',
  gold: '#D4AF37',
  burgundy: '#7A283B',
  nickel: '#B8C0C8',
  ice: '#EEF0F3',
};

// Six commissions, six cloths. colA / colB drive the procedural weave on each swatch.
export const SWATCHES = [
  {
    id: 'bellecour',
    no: '01',
    title: 'The Bellecour Overcoat',
    kind: 'Overcoat',
    cloth: 'Houndstooth Cashmere',
    weave: '2/2 houndstooth, 4-thread twist',
    mill: 'Tissages Rolland',
    millPlace: 'Roanne',
    weight: 620,
    comp: '86% Merino wool · 14% cashmere',
    hand: 'Dry and springy in the hand; it holds a lapel roll without a shred of canvas showing.',
    note: 'It breaks like a good habit — slowly, and then all at once.',
    story:
      'Cut for a client who walks to work along the Rhône in February and wanted a coat that felt like a room with a door. We lengthened the skirt to just below the knee, kept the shoulder soft, and let the cloth do the talking: a bold houndstooth that reads charcoal from across the square and gold only when someone steps close.',
    silhouette:
      'A single-breasted city coat with a long roll to the lapel, set-in sleeves with a gently roped shoulder, a deep centre vent and a half belt at the back. Worn open it hangs straight; buttoned it narrows the waist by two centimetres without a stitch of padding.',
    cut: [
      { t: 'Shoulder', d: 'Softly roped with a slim wadding roll — enough line for the city, no military stiffness.' },
      { t: 'Lapel', d: '11.5 cm at its widest, pressed on a hand-shaped lapel board and rolled, never flattened.' },
      { t: 'Pockets', d: 'Two flapped hip pockets cut on the bias so the houndstooth travels round the flap; one welt breast pocket.' },
      { t: 'Lining', d: 'Burgundy silk twill body, slate bemberg sleeves, hand-stitched at every seam allowance.' },
    ],
    fittingNote: 'Usually three fittings; the houndstooth is forgiving in the first baste and honest in the second.',
    lead: '10–12 weeks',
    guide: 'from €4,900',
    accent: '#D4AF37',
    accentDeep: '#7A5D0E',
    pattern: 'houndstooth',
    colA: '#22252B',
    colB: '#C7A43A',
    label: 'Houndstooth Cashmere',
  },
  {
    id: 'opera',
    no: '02',
    title: 'The Opéra Dinner Jacket',
    kind: 'Dinner jacket',
    cloth: 'Midnight Herringbone',
    weave: '4/4 herringbone worsted',
    mill: 'Vauquelin & Fils',
    millPlace: 'Elbeuf',
    weight: 480,
    comp: '100% worsted wool, double-twisted yarn',
    hand: 'Cool, dense and a little slippery — it drapes like a curtain and presses like a knife edge.',
    note: 'Under the house lamps it should look black; at the table it should catch a little light.',
    story:
      'Made for the opening night at the Opéra on Place de la Comédie. The cloth is a midnight herringbone — dark enough to pass for black in the stalls, with a chevron that surfaces as soon as the lights come up. Shawl collar, silk-faced, nothing on it that does not earn its place.',
    silhouette:
      'A one-button dinner jacket with a sloped shawl collar faced in burgundy silk, gently suppressed waist, natural shoulder and a clean, slightly curved back. The trousers carry a single silk stripe and no turn-ups.',
    cut: [
      { t: 'Shawl collar', d: 'Cut on the bias in three pieces and faced with the same burgundy silk as the lining.' },
      { t: 'Front', d: 'One button at the natural waist; the quarters open in a soft curve below it.' },
      { t: 'Sleeves', d: 'Kissing silk-covered buttons at the cuff, set by hand with a slight forward pitch.' },
      { t: 'Trousers', d: 'Slim, with a silk braid stripe and side adjusters in place of belt loops.' },
    ],
    fittingNote: 'Two fittings, sometimes three — the shawl roll has to be shaped on the body, not on the stand.',
    lead: '8–10 weeks',
    guide: 'from €4,200',
    accent: '#7A283B',
    accentDeep: '#5E1E2D',
    pattern: 'herringbone',
    colA: '#262A32',
    colB: '#525C6B',
    label: 'Midnight Herringbone',
  },
  {
    id: 'croixrousse',
    no: '03',
    title: 'The Croix-Rousse Field Jacket',
    kind: 'Field jacket',
    cloth: 'Brushed Flannel',
    weave: '2/1 brushed twill, milled',
    mill: 'Filature des Monts',
    millPlace: 'Tarare',
    weight: 540,
    comp: '92% wool · 8% angora',
    hand: 'Powdery and warm, with a nap that catches the light in soft bands.',
    note: 'A weekend jacket for the hill — pockets deep enough for a book and a bag of cherries.',
    story:
      'The Croix-Rousse hill is cold in the morning and sunny by noon, so this jacket is cut roomy in the body and soft in the shoulder, with a brushed flannel that traps air like a second shirt. Four patch pockets, a shirt-style collar and a two-button front that closes with horn.',
    silhouette:
      'A loose, hip-length field jacket with a straight body, shirt collar and set-in sleeves. The half-belt at the back and the bellows pockets keep it practical without turning it into a uniform.',
    cut: [
      { t: 'Body', d: 'Straight, about 6 cm of ease at the chest; the side seams are top-stitched for strength.' },
      { t: 'Pockets', d: 'Four patch pockets with box pleats and rounded flaps, sewn with a double row of saddle stitch.' },
      { t: 'Collar', d: 'Two-piece shirt collar with a soft interlining so it can be worn up against the wind.' },
      { t: 'Buttons', d: 'Brushed horn, two-hole, with hand-worked buttonholes in matching slate twist.' },
    ],
    fittingNote: 'Two fittings. Flannel moves with the body, so we cut the shoulder a touch narrower than the measure.',
    lead: '6–8 weeks',
    guide: 'from €2,600',
    accent: '#8A94A0',
    accentDeep: '#49515B',
    pattern: 'flannel',
    colA: '#4C545F',
    colB: '#7E8896',
    label: 'Brushed Flannel',
  },
  {
    id: 'presquile',
    no: '04',
    title: 'The Presqu’île Two-Piece',
    kind: 'Two-piece suit',
    cloth: 'Chalk Pinstripe',
    weave: '2/2 worsted, woven chalk stripe',
    mill: 'Broadhead & Co.',
    millPlace: 'Huddersfield',
    weight: 390,
    comp: '100% Super 150s wool, English warp',
    hand: 'Smooth and dry, with a clear, crisp fold — the stripe follows the shears like a ruled line.',
    note: 'The suit you wear to the meeting that matters; the stripe should whisper, not shout.',
    story:
      'Our house two-piece: a clean single-breasted jacket, notch lapel, and a straight trouser with one break. The pinstripe is a chalk gold on charcoal — fine enough to read as texture across a room and as a line up close. An English cloth, cut in Lyon to a softer shoulder than Yorkshire would ever allow.',
    silhouette:
      'Single-breasted, two-button, notch lapel, with a lightly padded natural shoulder, a suppressed waist and standard quarters. Trousers with side adjusters, a clean flat front and no turn-ups.',
    cut: [
      { t: 'Shoulder', d: 'A thin wadding roll and no sleeve-head padding — the English cloth supplies the structure.' },
      { t: 'Notch lapel', d: '9.5 cm, with a hand-stitched boutonnière and a pick-stitched collar edge.' },
      { t: 'Stripe matching', d: 'Collar, lapels, flaps and pockets are cut so the stripe runs true at every seam.' },
      { t: 'Trousers', d: 'Curtained waistband, side adjusters, brace buttons and a single forward pleat on request.' },
    ],
    fittingNote: 'Three fittings. Pinstripe cannot be cheated — every seam has to move with the stripe.',
    lead: '9–11 weeks',
    guide: 'from €4,600',
    accent: '#D4AF37',
    accentDeep: '#7A5D0E',
    pattern: 'pinstripe',
    colA: '#24272D',
    colB: '#D4AF37',
    label: 'Chalk Pinstripe',
  },
  {
    id: 'fourviere',
    no: '05',
    title: 'The Fourvière Summer Blazer',
    kind: 'Summer blazer',
    cloth: 'Mohair Fresco',
    weave: 'plain-weave mohair fresco',
    mill: 'Tessitura Alta Brianza',
    millPlace: 'Como',
    weight: 290,
    comp: '60% mohair · 40% wool',
    hand: 'Crisp, open and dry — it lets the air through and shakes out creases by morning.',
    note: 'For an evening on the terrace above the roofs, when the city below is still at 28 degrees.',
    story:
      'A warm-weather blazer in an open mohair fresco with a faint steel-blue cast. Unlined at the back, half-canvassed at the chest, with patch pockets so the jacket stays light on the shoulder. It creases on purpose and hangs out again by the time you need it.',
    silhouette:
      'A soft, unlined blazer with a natural shoulder, three-roll-two button stance, patch hip pockets and a gently curved hem. The trousers are not included; it is meant to travel with a pale chino or nothing at all.',
    cut: [
      { t: 'Lining', d: 'Half-lined in ice-blue bemberg, with clean French seams finished by hand at the yoke.' },
      { t: 'Chest', d: 'A single light haircloth canvas, pad-stitched along the lapel — structure only where it shows.' },
      { t: 'Pockets', d: 'Three patch pockets, hand-turned at the mouth, with a ticket pocket on the right.' },
      { t: 'Buttons', d: 'Four brushed mother-of-pearl, three at the cuff, one spare sewn inside the hem.' },
    ],
    fittingNote: 'Two fittings. Mohair relaxes with wear, so we fit it a touch snug through the blade.',
    lead: '6–8 weeks',
    guide: 'from €2,900',
    accent: '#8A94A0',
    accentDeep: '#49515B',
    pattern: 'mohair',
    colA: '#4C586A',
    colB: '#7B8BA1',
    label: 'Mohair Fresco',
  },
  {
    id: 'nuits',
    no: '06',
    title: 'The Nuits Smoking Jacket',
    kind: 'Smoking jacket',
    cloth: 'Silk-Pile Velvet',
    weave: '5-pile cotton velvet, silk backing',
    mill: 'Velours Delorme',
    millPlace: 'Amboise',
    weight: 340,
    comp: '100% cotton pile · silk-backed',
    hand: 'Deep wine red that shifts under the lamp — the pile turns from burgundy to black as you move.',
    note: 'The house at midnight: one lamp, one cigar, a jacket that is all courtesy and no hurry.',
    story:
      'A smoking jacket in a silk-backed velvet the colour of the house lining. Shawl collar, self-faced, three covered buttons and a burgundy silk cord. Cut a little long in the sleeve so the cuff rests on the wrist when the arm is raised. It is a garment for an hour, not for a day.',
    silhouette:
      'Hip-length, with a self-faced shawl collar, three covered buttons, a silk cord and knot belt, and deep cuffs turned back in burgundy silk. Soft shoulder, straight body, no vents.',
    cut: [
      { t: 'Collar', d: 'Shawl rolled from the velvet itself, stayed with a line of silk twill to keep the roll alive.' },
      { t: 'Cuffs', d: 'Deep turn-back cuffs in matching burgundy silk twill, loose enough to slide on after the shirt.' },
      { t: 'Belt', d: 'Silk cord with hand-knotted ends, threaded through two velvet loops at the waist.' },
      { t: 'Buttons', d: 'Three silk-covered buttons and a matching loop-and-toggle fastening at the throat.' },
    ],
    fittingNote: 'Two fittings. Velvet shows every pull, so the back is cut with extra ease across the blades.',
    lead: '7–9 weeks',
    guide: 'from €3,400',
    accent: '#7A283B',
    accentDeep: '#5E1E2D',
    pattern: 'velvet',
    colA: '#74273B',
    colB: '#9A3A52',
    label: 'Silk-Pile Velvet',
  },
];

// Construction, fittings & process — the sheet that opens from the manila pattern card.
export const PROCESS = {
  kicker: 'Construction, fittings & process',
  title: 'Cut by hand, fitted three times',
  lede:
    'One cutter, one table, ten commissions a season. A jacket takes eight to twelve weeks because every week of that is doing something — here is exactly what happens, in order.',
  steps: [
    {
      t: 'Measure & choose the cloth',
      time: 'First visit · 90 min',
      d: 'Eighteen measurements, taken over a shirt with the arms relaxed. We talk through the commissions ahead — work, evenings, the weather you will wear it in — and pull four or five cloths from the book. You are not asked to decide on the day.',
    },
    {
      t: 'Draft the pattern',
      time: 'Week 1',
      d: 'Your pattern is drafted flat from the measures on a manila card, then proved up on a stand to block it. Rule, square and French curve only. The card becomes your house pattern and stays in the archive.',
    },
    {
      t: 'Lay & cut the cloth',
      time: 'Week 1',
      d: 'Cloth is sponged and rested overnight so it will not shrink after it is made. It is laid on grain, weighted with brass — never pinned at the selvedge — and cut in one continuous pass with the nickel shears. One snip, no hesitation.',
    },
    {
      t: 'Baste & first fitting',
      time: 'Week 2–3',
      d: 'Pieces are joined with long silk basting stitches and fitted on you at the atelier. Shoulders, back length and sleeve are marked in tailor’s chalk. Everything is still movable, and you are encouraged to sit down, reach forward and button it up.',
    },
    {
      t: 'Canvas, pad-stitch & second fitting',
      time: 'Week 3–7',
      d: 'Horsehair canvas is laid in the chest and pad-stitched by hand — about two thousand short stitches that give the lapel its roll and the chest its shape. Collar and lapels are mounted, sleeves set and re-set, then the second fitting with the baste removed.',
    },
    {
      t: 'Finish & final fitting',
      time: 'Week 8–11',
      d: 'Buttonholes worked by hand in silk twist, edges pick-stitched, linings fell-stitched, the whole garment pressed over a ham and sleeve board, and hung overnight before the last fitting. Small adjustments are made with you in the mirror; it leaves the atelier only when it hangs right.',
    },
  ],
  fittings: [
    {
      t: 'First fitting',
      when: 'Week 2–3',
      d: 'In the bastings. Balance, length and shoulder are corrected in chalk before any stitch is permanent.',
    },
    {
      t: 'Second fitting',
      when: 'Week 4–7',
      d: 'With the canvas in and collar mounted. Lapel roll, sleeve pitch and trouser break are settled.',
    },
    {
      t: 'Final fitting',
      when: 'Week 9–11',
      d: 'The finished garment, pressed and rested. Final adjustments made with you in the mirror — then it is yours.',
    },
  ],
  rules: [
    'Henri cuts every commission himself, from first chalk mark to final press.',
    'Nothing is made to measure from a graded block — your paper pattern is yours alone.',
    'Your pattern is kept in the atelier archive and recut free of charge for five years.',
    'Ten commissions are taken each season, so each garment gets its full weeks.',
  ],
  note: 'Not sure which cloth or cut suits the occasion? Ask for a sizing consultation first — it takes 20 minutes and costs nothing.',
};

// Atelier history & press — the sheet that opens from the brass spool tray.
export const ATELIER = {
  kicker: 'Atelier history & press',
  title: 'Rue du Garet since 1972',
  lede:
    'One room above a bookbinder’s, a cutting table cut from a single slab of beech, and a house that has never made more than forty garments a year.',
  story: [
    'The atelier was opened in 1972 by Marguerite Delacroix, who had spent twelve years as first hand in a tailoring house on the Presqu’île and decided she would rather see the customer herself. She took a single room on rue du Garet, bought a cutting table long enough to lay a coat whole, and hung a sign that read simply: tailleur.',
    'Henri grew up under that table, sweeping chalk dust after school. He trained in Lyon and then spent three years in Naples learning to cut a soft shoulder, came back in 2004 and took the shears from his mother without ceremony. The first thing he changed was the canvas; the last thing, twenty years on, is nothing.',
    'The house still works the way it always has: one cutting table, one cutter, hand-basted garments, three fittings and no hurry. What has changed is the archive — every pattern cut since 1972 is folded in the drawers at the back of the room, some of them cut for the children of the people they were originally drafted for.',
  ],
  sign: 'Henri Delacroix, Lyon',
  timeline: [
    { y: '1972', t: 'The house opens', d: 'Marguerite Delacroix takes one room at 14 rue du Garet and one commission at a time.' },
    { y: '1989', t: 'The cutting table arrives', d: 'A beech table cut from one slab, long enough to lay a coat without folding it.' },
    { y: '1998', t: 'Henri apprenticed', d: 'Three years on the Via Chiaia in Naples, learning the soft Neapolitan shoulder.' },
    { y: '2004', t: 'The shears change hands', d: 'Henri takes over the atelier; Marguerite keeps the ledger and the last word.' },
    { y: '2016', t: 'The archive is catalogued', d: 'Forty years of house patterns sorted by decade and kept on manila cards.' },
    { y: '2026', t: 'Ten commissions a season', d: 'The same room, the same table, the same three fittings.' },
  ],
  press: [
    { quote: 'The last cutter in Lyon who still makes a pattern the slow way — and the only one who makes it look easy.', source: 'Maison & Mesure', year: '2025' },
    { quote: 'A Delacroix jacket does not fit you. It agrees with you.', source: 'Le Tissu', year: '2024' },
    { quote: 'One room, one table and one man. It is worth the wait.', source: 'The Mercury Cut', year: '2023' },
  ],
  visit: {
    address: PERSON.address,
    hours: PERSON.hours,
    note: 'Visits are by appointment only. Ring the bell marked “tailleur” — the door is blue.',
  },
};

// Book a fitting — the sheet that opens from the stamped fitting ticket.
export const FITTING = {
  kicker: 'Book a fitting',
  title: 'Sit for a fitting',
  blurb:
    'Tell me what you have in mind and when you could come in. I answer every request myself within one working day, and nothing is confirmed until we have spoken.',
  commissions: [
    'Overcoat',
    'Dinner jacket',
    'Two-piece suit',
    'Field jacket',
    'Summer blazer',
    'Smoking jacket',
    'Not sure yet',
  ],
  places: ['Atelier', 'Home visit'],
  facts: [
    'Appointments Tuesday to Saturday, 10:00–18:30, at 14 rue du Garet, Lyon 1er',
    'First consultation and measuring takes about 90 minutes',
    'Home visits in Lyon and Villeurbanne by arrangement',
    'No deposit is taken online — a fitting is confirmed by reply',
  ],
};

// Printable measurement & price guide, opened from the fitting sheet.
export const GUIDE = {
  title: 'Measurement & price guide',
  venue: 'Atelier Henri Delacroix · Lyon',
  lede: 'Every commission is cut to your own paper pattern and fitted three times. Prices are a starting point in euros, cloth included; the final figure is agreed at the first visit.',
  rows: [
    { garment: 'Bellecour Overcoat', cloth: 'Houndstooth Cashmere', fittings: '3', lead: '10–12 wk', from: '€4,900' },
    { garment: 'Opéra Dinner Jacket', cloth: 'Midnight Herringbone', fittings: '3', lead: '8–10 wk', from: '€4,200' },
    { garment: 'Croix-Rousse Field Jacket', cloth: 'Brushed Flannel', fittings: '2', lead: '6–8 wk', from: '€2,600' },
    { garment: 'Presqu’île Two-Piece', cloth: 'Chalk Pinstripe', fittings: '3', lead: '9–11 wk', from: '€4,600' },
    { garment: 'Fourvière Summer Blazer', cloth: 'Mohair Fresco', fittings: '2', lead: '6–8 wk', from: '€2,900' },
    { garment: 'Nuits Smoking Jacket', cloth: 'Silk-Pile Velvet', fittings: '2', lead: '7–9 wk', from: '€3,400' },
  ],
  measuresTitle: 'The eighteen measurements',
  measures: [
    'Neck', 'Half-back width', 'Shoulder slope, each side', 'Chest', 'Waist', 'Seat',
    'Jacket length', 'Sleeve length, left and right', 'Cuff', 'Back length', 'Front chest',
    'Inseam', 'Trouser rise', 'Leg opening', 'Thigh', 'Knee', 'Posture & shoulder drop', 'Preferred ease',
  ],
  includedTitle: 'Included in every commission',
  included: [
    'Your own paper pattern, drafted by hand and kept in the archive',
    'Three fittings (two for jackets) and all adjustments between them',
    'Horsehair canvas chest piece, pad-stitched by hand',
    'Hand-worked buttonholes and pick-stitched edges',
    'Final press, overnight rest and a cotton garment bag',
  ],
  note: 'Alterations are free for the first year, and your archived pattern is recut free of charge for five years. Cloths are chosen from the swatch book or ordered especially for you.',
};

export const FALLBACK_NOTE = {
  webgl:
    'WebGL is switched off in this browser, so the cutting table is laid out below as a plain page — the six cloths, the process, the atelier history and the fitting request form, in the same words.',
};

export const RESERVE = { formats: FITTING.commissions, guestOptions: [1, 2, 3, 4] };
