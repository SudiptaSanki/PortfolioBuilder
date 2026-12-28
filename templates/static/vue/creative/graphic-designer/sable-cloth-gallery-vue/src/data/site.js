export const STUDIO = {
  name: 'Sable & Cloth',
  mark: 'SABLE · 26',
  place: 'Hudson, New York',
  address: ['Studio 7, 238 Warren Street', 'Hudson, NY 12534'],
  founded: 2019,
  founders: 'Mira Sable and Ines Cloutier',
  hours: 'Thursday to Sunday, 11:00 – 18:00',
  pressFloor: 'Press floor open on Saturdays; no appointment needed to watch a pull.',
  email: 'studio@sableandcloth.example',
  phone: '+1 518 555 0142',
  shipping:
    'Posters ship rolled in a heavy tube or flat between boards. Cloth ships folded, wrapped in unbleached cotton. Local pickup at the studio on Warren Street.',
  editionsNote:
    'Every edition is numbered, signed and pulled in batches of twelve to sixty. When a run sells out it is not reprinted; the screen or block is retired.',
}

// Three kinds of work — the home-page overview, written as plain workshop copy.
export const MEDIUMS = [
  {
    title: 'Posters',
    line: 'Screen and letterpress sheets, pulled one at a time on two proof presses and a six-station carousel.',
    detail: 'Editions of 24–60 · 300–400 gsm cotton and recycled board',
  },
  {
    title: 'Cloth',
    line: 'Batch-dyed yardage and block prints, cut from a single bolt so the weight matches from piece to piece.',
    detail: 'Indigo vat, reactive dye, wax-resist and hand-carved blocks',
  },
  {
    title: 'Commissions',
    line: 'Short-run covers, exhibition posters and dyed hangings for shops, labels and galleries.',
    detail: 'Minimum runs from 30 · six to eight weeks on the calendar',
  },
]

// The studio’s working process — four steps, no invented dates.
export const PROCESS = [
  {
    step: 'Draw & separate',
    body: 'Every print starts as a grease-pencil drawing on tracing paper. We cut it into one sheet per ink so each layer can be filmed, exposed and registered by hand.',
  },
  {
    step: 'Burn the screen',
    body: 'Each layer is exposed onto a 156 or 305 mesh screen and washed out with a hose. The screen room has one yellow bulb and a lot of pegs.',
  },
  {
    step: 'Pull & dry',
    body: 'Ink is mixed by eye against a drawdown on scrap board. Sheets are pulled one at a time, checked against the dry proof on the wall, and left on the racks for a day.',
  },
  {
    step: 'Batch the cloth',
    body: 'Cloth is scoured, dyed in batches of one bolt, washed out and hung on the line. Block prints are pulled from carved pear and rubber blocks on a padded table.',
  },
]

// Studio facts used in the ledger on the Studio page.
export const FACT_LEDGER = [
  { label: 'Presses', value: 'One 1954 platen press, two proof presses, a six-station screen carousel, a 12-metre dye vat' },
  { label: 'Screens', value: '156 and 305 mesh, reclaimed in-house with a pressure washer' },
  { label: 'Paper', value: 'Cotton rag 300–320 gsm, Somerset satin, Fabriano, recycled board 350–400 gsm' },
  { label: 'Cloth', value: '10 oz cotton twill, cotton voile, heavy linen, Indian cotton yardage' },
  { label: 'Edition markings', value: 'Numbered, signed, dated in pencil; studio blind stamp lower right' },
]

export const STUDIO_FAQS = [
  {
    q: 'Can I come and watch a pull?',
    a: 'Yes. On Saturdays the press floor is open from 11:00 and someone is usually pulling a screen or two. Weekdays are quieter — write first and we will put a stool out.',
  },
  {
    q: 'Are the editions reprinted when they sell out?',
    a: 'No. When a run is gone, the screen is reclaimed or the block is retired. We keep a waiting list for a second colourway occasionally, but it is a new edition with its own number.',
  },
  {
    q: 'How do the cloth pieces arrive?',
    a: 'Folded and wrapped in unbleached cotton, with the dye recipe and washing notes printed on a card. Cold wash, line dry, expect the indigo to soften rather than fade.',
  },
  {
    q: 'Do you take commissions?',
    a: 'We take a small number of short-run commissions each quarter — covers, exhibition posters and dyed hangings. Runs start at thirty pieces and we book six to eight weeks ahead.',
  },
]
