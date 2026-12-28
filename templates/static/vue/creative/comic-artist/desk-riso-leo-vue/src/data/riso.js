// Leo Vance — Comic & Risograph Artist's Studio Desk (Template #174)
// Desk #10 of 10 (finale) of the 10-Desk Interactive 3D Series.
// Everything here is original and fictional: the person, studio, press, zines, exhibitions,
// stockists, prices and plates are invented for this template. All six plate artworks are drawn
// procedurally in lib/plates.js from three ink layers (pink, blue, yellow) — no photographs.

export const PERSON = {
  name: 'Leo Vance',
  shortName: 'Leo Vance',
  role: 'Comic illustrator & risograph printmaker',
  email: 'press@leovance.example',
  refPrefix: 'LV-26-',
  slipId: 'LV-26-0713',
  studio: 'Vance Press — Studio 214, SE Division St, Portland, OR',
  handle: '@leovancepress',
  availability:
    'Taking commission briefs and print-shop runs for spring 2027. Wholesale boxes leave the studio every Thursday.',
  shortBio:
    'Leo Vance draws small comics about buses, lighthouses, cats and the people who wait for them, then prints them on a tired two-drum stencil duplicator in a basement studio on SE Division. Each zine is separated by hand onto pink, blue and yellow drums, fed one sheet at a time, and allowed to drift a millimetre or two off-register. He thinks the drift is the best part. Six of his plates live on the registration lightbox above, ready to be pulled, layered or inspected.',
  deskNote:
    'Everything here works: six plates on the lightbox, three ink drums, a misregistration slider, an ink switch that turns the studio to blacklight proofing, press tools, a zine rack and a stack of order slips.',
};

// Ink drums. `key` matches stage state (layers.pink / blue / yellow).
export const DRUMS = [
  { key: 'pink', label: 'Fluorescent Pink', short: 'Pink', hex: '#FF48B0', code: 'F-13', note: 'Soy ink · glows under blacklight' },
  { key: 'blue', label: 'Federal Blue', short: 'Blue', hex: '#0078BF', code: 'B-07', note: 'Soy ink · carries the line work' },
  { key: 'yellow', label: 'Sunflower', short: 'Yellow', hex: '#FFE800', code: 'Y-02', note: 'Soy ink · windows, moons, sun' },
];

// Six comic plates. `kind` selects the procedural three-layer painter in lib/plates.js.
export const PLATES = [
  {
    id: 'nightbus',
    n: '01',
    kind: 'nightbus',
    title: 'Night Bus, Line 4',
    short: 'Night Bus',
    tabLabel: 'Night Bus',
    paper: 'Uncoated white',
    gsm: 160,
    size: 'A5 landscape · 210 × 148 mm',
    run: '120 copies · 2nd print',
    binding: 'Saddle-stitched, 2 staples',
    year: 2026,
    layers: {
      pink: 'Side stripe, rain, tail glow, a passenger in the second window',
      blue: 'Halftone sky, skyline, bridge truss, bus body and wheels',
      yellow: 'Moon, lit windows, headlight beam and streetlamp halos',
    },
    story:
      'The 1:10 bus across the river with four people aboard and none of them talking. Leo rode Line 4 six nights in a row to draw it, then cut the comic down to a single silent spread so the windows could do the talking.',
    note: 'Everyone on this bus has had a long day. The driver is the only one who looks awake.',
    edition: '120 printed, 14 misprints kept as test sheets',
    colours: '3 inks · 4 passes (yellow drum run twice for the beam)',
  },
  {
    id: 'lighthouse',
    n: '02',
    kind: 'lighthouse',
    title: 'The Lighthouse Radio',
    short: 'Lighthouse Radio',
    tabLabel: 'Lighthouse',
    paper: 'Uncoated white',
    gsm: 160,
    size: 'A5 landscape · 210 × 148 mm',
    run: '100 copies · 1st print',
    binding: 'Saddle-stitched, 2 staples',
    year: 2025,
    layers: {
      pink: 'Tower stripes, beam wedges, wave crests and the outer radio arcs',
      blue: 'Sea halftone, rocks, tower shadow, gulls and inner signal rings',
      yellow: 'Lantern room, horizon glow, both beam cones and porthole dots',
    },
    story:
      'A keeper who has replaced the foghorn with a shortwave set. The comic is four pages of one-sided conversation, drawn as concentric rings leaving the lantern room and coming back as gulls.',
    note: 'He never finds out whether anyone answered. The last panel is just the antenna humming.',
    edition: '100 printed, numbered and signed on the back',
    colours: '3 inks · 3 passes, pink laid last on the stripes',
  },
  {
    id: 'fireescape',
    n: '03',
    kind: 'fireescape',
    title: 'Cat on the Fire Escape',
    short: 'Fire Escape Cat',
    tabLabel: 'Fire Escape',
    paper: 'Uncoated white',
    gsm: 120,
    size: 'A5 landscape · 210 × 148 mm',
    run: '140 copies · 2nd print',
    binding: 'Saddle-stitched, 2 staples',
    year: 2026,
    layers: {
      pink: 'Bricks, curtains, plant leaves, laundry on the line and the collar',
      blue: 'Night sky, window frame, iron stairs and railings, the cat',
      yellow: 'One lit tenement window, the moon, a small lamp inside',
    },
    story:
      'A black cat on the third-floor landing sizes up the gap to the next building. Twenty-four pages of a single leap, told mostly in the eyes of the neighbours watching from their windows.',
    note: 'He makes it. Obviously he makes it. The book is about the two seconds before.',
    edition: '140 printed, 8 rejected for a clogged pink drum',
    colours: '3 inks · 3 passes, 120 gsm so the halftone sinks in',
  },
  {
    id: 'sixforty',
    n: '04',
    kind: 'sixforty',
    title: 'Six-Forty Coffee',
    short: 'Six-Forty',
    tabLabel: 'Six-Forty',
    paper: 'Uncoated white',
    gsm: 120,
    size: 'A5 landscape · 210 × 148 mm',
    run: '150 copies · 3rd print',
    binding: 'Saddle-stitched, 2 staples',
    year: 2025,
    layers: {
      pink: 'Mug body, steam curls, the OPEN sign and the jam jar',
      blue: 'Counter, window bars, skyline, plate rim, toast crust and pot',
      yellow: 'Low sun, window glow, butter and toaster glow, lamp halo',
    },
    story:
      'A diner counter at 6:40 on a Tuesday: one mug, two slices of toast, one commuter deciding whether to call in sick. The whole comic is the length of time it takes the steam to stop moving.',
    note: 'Drawn at the same table, in the same diner, over eleven breakfasts.',
    edition: '150 printed · the studio’s best seller',
    colours: '3 inks · 3 passes, yellow laid down first',
  },
  {
    id: 'crows',
    n: '05',
    kind: 'crows',
    title: 'Crows on the Overpass',
    short: 'Overpass Crows',
    tabLabel: 'Overpass',
    paper: 'Uncoated white',
    gsm: 160,
    size: 'A5 landscape · 210 × 148 mm',
    run: '90 copies · 1st print',
    binding: 'Saddle-stitched, 2 staples',
    year: 2026,
    layers: {
      pink: 'Dusk clouds, tail-light streaks, wing highlights and a scrawled 4',
      blue: 'Overpass deck and posts, six crows, hills, guard rail and wire',
      yellow: 'Sun disc, headlight cones, far city windows and sky halftone',
    },
    story:
      'Six crows on the rail of the Hall Street overpass, watching the evening traffic the way people watch an aquarium. A silent comic in one long horizontal strip, folded twice into a zine.',
    note: 'Crows count cars. This is not a theory Leo can prove, but he has drawn them doing it.',
    edition: '90 printed, edition number stamped on the slip inside',
    colours: '3 inks · 3 passes; pink pressed hard for the taillights',
  },
  {
    id: 'ferry',
    n: '06',
    kind: 'ferry',
    title: 'Harbor Ferry, 6:15',
    short: 'Harbor Ferry',
    tabLabel: 'Harbor Ferry',
    paper: 'Uncoated white',
    gsm: 160,
    size: 'A5 landscape · 210 × 148 mm',
    run: '110 copies · 2nd print',
    binding: 'Saddle-stitched, 2 staples',
    year: 2026,
    layers: {
      pink: 'Wake curls, cabin roof, the deckhand’s coat, buoy and clouds',
      blue: 'Hull, wave halftone, island, gulls, mast and the dock posts',
      yellow: 'Sun on the horizon, its water column, lit cabin windows, lantern',
    },
    story:
      'The first crossing of the morning: nine passengers, one deckhand and a gull who has learned exactly when the snack bar opens. Thirty pages of small weather and quiet jokes.',
    note: 'The wake is drawn with a toothbrush and a squeegee edge. It is the only page Leo refuses to redraw.',
    edition: '110 printed, numbered by hand',
    colours: '3 inks · 3 passes, blue drum swapped in last',
  },
];

// Press Specs, Papers & Process — accordion sections for the Press panel.
export const PRESS = [
  {
    key: 'press',
    title: 'The press',
    lede: 'Two-drum stencil duplicator, 2019 rebuild',
    body:
      'A second-hand stencil duplicator with two drum bays, rebuilt in 2019 with new feed rollers, a digital counter and a strip of green painter’s tape over the bodge switch. Prints up to A3 at about 120 sheets a minute, though the studio rarely runs it above half that. One ink drum per bay, so a three-colour plate takes two passes through the machine.',
    facts: [
      ['Press', 'Vance Press RP-2 · two-drum stencil duplicator'],
      ['Max sheet', 'A3 · 297 × 420 mm'],
      ['Feed', 'Hand-fed one sheet at a time for editions under 150'],
      ['Counter', '428,116 impressions since the rebuild'],
    ],
  },
  {
    key: 'inks',
    title: 'Inks',
    lede: 'Four soy inks, mixed only by overprinting',
    body:
      'Riso-style soy inks, one tube per drum: Fluorescent Pink, Federal Blue, Sunflower and Kelly Green as a spot colour for stamps and the odd accent. Overlaps do the mixing — pink over blue gives a bruised violet, yellow over blue turns a convincing harbour green, pink over yellow makes a hot coral. The inks sit on the sheet at 85–95% opacity, so every overlap is a little uneven and every sheet is a little different. Full cure takes about 24 hours on the dry rack.',
    facts: [
      ['Fluorescent Pink', '#FF48B0 · drum F-13 · glows under blacklight'],
      ['Federal Blue', '#0078BF · drum B-07 · line work and shadows'],
      ['Sunflower', '#FFE800 · drum Y-02 · windows, moons, beams'],
      ['Kelly Green', '#00A95C · spot drum · stamps and accents'],
    ],
  },
  {
    key: 'papers',
    title: 'Papers',
    lede: 'Uncoated stock from a mill up the Columbia',
    body:
      'Everything is printed on uncoated sheet from a paper merchant two hours east of Portland: cool white, no cream in it, absorbent enough that the halftone dots bloom slightly. 120 gsm is for the inside pages and lighter zines, 160 gsm for covers and the A5 plates, 220 gsm for A3 prints. Offcuts and trimmed edges get piled by the cutter and run through again as test sheets before a new edition.',
    facts: [
      ['Uncoated white 120 gsm', 'Zine interiors · softest dot gain'],
      ['Uncoated white 160 gsm', 'Covers and A5 plates · the house stock'],
      ['Uncoated white 220 gsm', 'A3 prints · heavier tooth, slower cure'],
      ['Mill offcuts', 'Test strips and packing, never thrown out'],
    ],
  },
  {
    key: 'process',
    title: 'Process',
    lede: 'From drawing to stapled zine in six steps',
    body:
      'Each plate starts as pencil on layout bond, then gets separated by hand into three sheets of tracing film — one per drum. Film goes on the lightbox, gets checked against the registration crosses, and the thermal master is burned for each colour. The drum is wrapped, a test sheet is pulled and measured against the keyline, then the run is fed through, racked for a day and collated at the long table.',
    facts: [
      ['1 · Separation', 'Pink, blue and yellow layers traced on film at the lightbox'],
      ['2 · Master', 'Thermal master burned per drum, checked against crop marks'],
      ['3 · Test pull', 'Registration measured by eye and ruler — 0.5 to 2 mm is house style'],
      ['4 · Run', 'One pass per colour, dried 24 h between passes'],
      ['5 · Dry rack', 'Flat-stacked under the slate weights overnight'],
      ['6 · Finish', 'Collated, folded, saddle-stitched and counted by hand'],
    ],
  },
  {
    key: 'registration',
    title: 'Registration & drift',
    lede: 'A millimetre off is the signature, not a mistake',
    body:
      'The press is hand-fed, so no two sheets land in the same spot. Leo registers to the centre cross on the lightbox, then lets the paper do what it wants: typically one to two millimetres of drift, more on a long run after the feed rollers warm up. Customers sometimes ask for stricter registration; the answer is usually no. The misregistration slider on this desk is the same conversation — drag it and watch the inks pull apart.',
    facts: [
      ['House tolerance', '0.5–2 mm drift across a run'],
      ['Registration marks', 'Three-colour crosses in each corner of the lightbox'],
      ['Rejects', 'Sheets over 4 mm off become test sheets or studio packing'],
      ['Third pass', 'Yellow often printed last so the beam stays fresh'],
    ],
  },
  {
    key: 'studio',
    title: 'Studio, waste & visits',
    lede: 'Basement studio, open Tuesday to Friday',
    body:
      'Studio 214 is a basement with one long window and a radiator that clicks. Spent ink tubes go back to the supplier; inky cleaning rags are washed and reused until they fall apart; misprints are cut into bookmarks, packing slips and the packing for wholesale boxes. Visitors can pick up orders, watch a test pull or book an evening workshop — ring the bell at the side door on Division, the studio is at the bottom of the stairs.',
    facts: [
      ['Address', 'Studio 214, SE Division St, Portland, OR'],
      ['Open', 'Tuesday–Friday, 11:00–18:00 (pickups and studio visits)'],
      ['Workshops', 'Thursday evenings · up to 8 people · $420'],
      ['Shipping', 'Thursdays, from the studio; orders over $300 ship free'],
    ],
  },
];

// Stapled zine rack spread — three tabs.
export const ZINES = [
  { title: 'Night Bus, Line 4', no: 'Issue 01', meta: '28 pp · edition of 120 · $9', detail: 'Six nights on the last bus so you don’t have to ride it. Silent, landscape, one long route.' },
  { title: 'The Lighthouse Radio', no: 'Issue 02', meta: '32 pp · edition of 100 · $10', detail: 'A keeper swaps the foghorn for a shortwave set. Signals out, gulls back.' },
  { title: 'Cat on the Fire Escape', no: 'Issue 03', meta: '24 pp · edition of 140 · $8', detail: 'One leap from the third-floor landing, told from the windows of the neighbours.' },
  { title: 'Six-Forty Coffee', no: 'Issue 04', meta: '20 pp · edition of 150 · $8', detail: 'A diner counter, one mug, two slices of toast and a commuter who might call in sick.' },
  { title: 'Crows on the Overpass', no: 'Issue 05', meta: '36 pp · edition of 90 · $12', detail: 'Six crows counting cars on Hall Street, folded twice into one long strip.' },
  { title: 'Harbor Ferry, 6:15', no: 'Issue 06', meta: '28 pp · edition of 110 · $9', detail: 'The first crossing of the morning: nine passengers, one deckhand, one opportunistic gull.' },
];

export const EXHIBITIONS = [
  { year: '2026', title: 'Pull Back the Drum', venue: 'Alder Print Fair · table 14', city: 'Portland, OR', note: 'Group table, live test pulls every hour' },
  { year: '2026', title: 'Two Colours, One Pass', venue: 'Nightjar Reading Room', city: 'Seattle, WA', note: 'Solo wall of plates and misprint sheets' },
  { year: '2025', title: 'Ink Drift: Small Press Now', venue: 'Northlight Gallery', city: 'Tacoma, WA', note: 'Group show, three plates and the dry rack' },
  { year: '2025', title: 'Night Routes', venue: 'Canopy Small Press Fair', city: 'Eugene, OR', note: 'First outing for the Night Bus books' },
  { year: '2024', title: 'Studio 214 Open Doors', venue: 'Vance Press studio', city: 'Portland, OR', note: 'Open weekend: press demos and offcut sale' },
  { year: '2024', title: 'First Print', venue: 'Rivet Books & Prints', city: 'Portland, OR', note: 'Window display and book launch, issues 01–03' },
];

export const STOCKISTS = [
  { name: 'Rivet Books & Prints', city: 'Portland, OR', note: 'Full zine shelf — all six issues, plus A3 plates' },
  { name: 'Nightjar Reading Room', city: 'Seattle, WA', note: 'Issues 01–04; signed copies restocked monthly' },
  { name: 'Canopy Paper Goods', city: 'Eugene, OR', note: 'Zines and A3 prints, full wall of small press' },
  { name: 'Halide & Ink', city: 'Tacoma, WA', note: 'Print editions; issues 02 and 05 in stock' },
  { name: 'Moth & Margin', city: 'Vancouver, BC', note: 'Wholesale shelf, issues 01–06' },
  { name: 'Studio 214 (direct)', city: 'Portland, OR', note: 'Tues–Fri, 11:00–18:00, side door on Division' },
];

// Commissions & Print Shop panel — three tabs.
export const TOPICS = ['Commission', 'Wholesale / stockist', 'Print order', 'Workshop evening'];

export const COMMISSIONS = [
  { title: 'Editorial & cover illustration', detail: 'A single-page or cover plate for a magazine, paper, newsletter or annual report. Brief, sketch, two rounds of changes, then a three-colour riso master or print-ready separation.', from: 'from $450' },
  { title: 'Posters & gig bills', detail: 'Two- or three-colour A2 posters designed, separated and hand-pulled — a run of 40, or the films and a press-ready PDF for your own printer.', from: 'from $900' },
  { title: 'House mini-comic', detail: 'A short handmade comic about your shop, band, café or co-op: 12–24 pages, edition of 100, drawn from a conversation and a walk around your place.', from: 'from $1,900' },
  { title: 'Workshop evening', detail: 'Three hours in the studio for six to eight people: draw a panel, cut three layers, burn a master and pull your own three-colour A5 print to take home.', from: '$420 per group' },
];

export const WHOLESALE = [
  { title: 'Wholesale zine bundle', detail: 'Ten or more copies per title at 40% off the cover price. Mixed or single-title bundles; boxes ship Thursdays and orders over $300 ship free.', chip: '40% off cover' },
  { title: 'Consignment', detail: 'Thirty-day trial on a shelf or counter: 60/40 split in the stockist’s favour, unsold copies swapped for new issues at no charge.', chip: '30-day trial' },
  { title: 'Display pack', detail: 'Twelve zines (two of each issue), six A3 plates and a handful of misprint test sheets for the window — a ready-made Vance Press wall.', chip: '$180 per pack' },
  { title: 'Signed stockist sheets', detail: 'Every wholesale box carries a signed edition sheet and a fresh 2027 price list tucked into the packing.', chip: 'Included free' },
];

export const PRINTSHOP = [
  { title: 'A5 plate prints', detail: 'Any of the six plates above, printed fresh from the drum on 160 gsm uncoated white, signed and numbered in an edition of 30.', chip: 'from $25' },
  { title: 'A3 two-colour prints', detail: 'Larger prints on 220 gsm stock; choose two of the four inks. Edition of 30, numbered, shipped flat in a board-backed envelope.', chip: '$45' },
  { title: 'A3 three-colour prints', detail: 'The full three-drum treatment on 220 gsm stock, printed in a numbered edition of 20 and left to cure 24 hours before packing.', chip: '$60' },
  { title: 'Studio time & reprints', detail: 'Three hours at the press with Leo across the bench: bring a drawing or a file, leave with up to 60 sheets. Evenings and quiet Fridays.', chip: '$140 / 3 h' },
];

// Edition price list (printable dialog).
export const PRICES = {
  headline: 'Edition Price List — 2027',
  sub: 'Vance Press · Studio 214, SE Division St, Portland, OR · prices in USD, held through 2027',
  contact: 'press@leovance.example · @leovancepress',
  items: [
    { name: 'Single mini-comic (issue 01–06)', note: 'A5 landscape · 20–36 pp · saddle-stitched', price: '$8–12' },
    { name: 'Mini-comic bundle — all six issues', note: 'Complete set of issues 01–06, numbered', price: '$48' },
    { name: 'A5 plate print — any of the six plates', note: '160 gsm uncoated white · edition of 30 · signed', price: '$25' },
    { name: 'A3 two-colour print', note: '220 gsm · edition of 30 · signed and numbered', price: '$45' },
    { name: 'A3 three-colour print', note: '220 gsm · edition of 20 · signed and numbered', price: '$60' },
    { name: 'Wholesale zine bundle', note: '10+ copies per title · 40% off cover · ships Thursdays', price: '40% off' },
    { name: 'Display pack (12 zines + 6 A3 plates + test sheets)', note: 'Ready-made shelf or window display', price: '$180' },
    { name: 'Editorial illustration — spot or half page', note: 'Brief, sketch, two rounds · print-ready separation', price: 'from $450' },
    { name: 'Gig poster — design + run of 40, A2 two-colour', note: 'Two-colour riso, hand-pulled in the studio', price: 'from $900' },
    { name: 'House mini-comic commission', note: '12–24 pp · edition of 100 · 4–6 week turnaround', price: 'from $1,900' },
    { name: 'Workshop evening — up to 8 people', note: 'Three hours, all materials, everyone pulls a print', price: '$420' },
  ],
  notes: [
    'Every print is hand-pulled, signed and numbered; allow 1–2 mm of registration drift — it is house style.',
    'Orders over $300 ship free within the US. Wholesale boxes and pickups leave the studio on Thursdays.',
    'Studio pickup: Studio 214, side door on Division, Tue–Fri 11:00–18:00. Say hello to the press.',
    'Prices are placeholders for this fictional studio and hold through 2027.',
  ],
};

// Order slip form subjects.
export const ORDER_META = {
  headline: 'Commissions & Print Shop',
  lede:
    'Commissions, wholesale boxes and print orders are all handled from one slip. Fill it in and an LV-26 reference comes back, with an email draft you send yourself.',
};
