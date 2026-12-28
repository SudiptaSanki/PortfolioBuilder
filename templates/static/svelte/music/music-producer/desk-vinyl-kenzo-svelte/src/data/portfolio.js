// Kenzo Sato — Vinyl Producer & Sound Engineer Console Desk (Template #168)
// All people, labels, machines, studios, releases and copy are original and fictional.
// Palette: Smoked Walnut #241C18 · Brushed Steel #9AA1A8 · Matte Charcoal Platter #1C1F24
//          VU Meter Amber #F5A623 · Tape Teal #2AA198 · Liner Cream-Silver #EAEDF0

export const PERSON = {
  name: 'Kenzo Sato',
  role: 'Mastering engineer, vinyl producer & sound designer',
  email: 'studio@kenzosato.example',
  handle: '@kenzo.sato.hifi',
  refPrefix: 'KS-26-',
  studio: 'Kogane Mastering · 2-14-6 Shimokitazawa, Setagaya, Tokyo',
  availability: 'Cutting lacquers and mixing beds Monday to Thursday. Two session slots open each week through March 2026.',
  shortBio:
    'Kenzo Sato runs Kogane Mastering from a basement in Shimokitazawa, Tokyo: a tape room, a mastering suite and a lacquer lathe at the back. He has cut every pressing that leaves the building himself, keeps a crate of six favourite tapes beside the deck, and still drops the needle by hand.',
  deck: 'KS-1200 direct-drive deck · Yamane YH-3 headphones · Shimada VG-74 lathe',
}

// Order is the order the six tapes sit in the crate (back → front) and read in the release index.
export const RELEASES = [
  {
    id: 'midnight-express',
    n: '01',
    title: 'Midnight Express 12"',
    artist: 'Lumen Yokochi',
    year: 2024,
    format: '12" single · 45 rpm',
    label: 'Kogane Press',
    cat: 'KS-014',
    bpm: 112,
    key: 'F♯ minor',
    runtime: '8:42',
    side: 'A',
    genre: 'late-night boogie',
    pressing: '180 g black, 300 copies, numbered',
    tone: { paper: '#F5A623', ink: '#241C18', mark: '#EAEDF0' },
    gear: ['Todoroki TR-2 · 2-inch tape', 'Kogane Sum-8 console', 'Nagase EQ-3 passive EQ', 'Shimada VG-74 lathe'],
    chords: [92.5, 138.59, 185.0, 220.0],
    note:
      'Lumen tracked the bones of this at two in the morning in a Kōenji basement with one borrowed synthesiser and a drum machine that would not stay in time. We kept the tape hiss, rode the low end by hand, and cut the lacquer at 45 so the hi-hats had somewhere to go.',
    tracks: [
      ['Midnight Express (Extended)', '5:58'],
      ['Midnight Express (Dub)', '2:44'],
    ],
  },
  {
    id: 'harbor-dub',
    n: '02',
    title: 'Harbor Dub',
    artist: 'Mina Tidal',
    year: 2025,
    format: '12" single · 33⅓ rpm',
    label: 'Bayline Records',
    cat: 'KS-018',
    bpm: 96,
    key: 'D minor',
    runtime: '7:18',
    side: 'A',
    genre: 'dub techno',
    pressing: '180 g black, 400 copies',
    tone: { paper: '#2AA198', ink: '#10181A', mark: '#EAEDF0' },
    gear: ['Todoroki TR-2 · 2-inch tape', 'Kuroiwa 501 spring reverb', 'Nagase EQ-3 passive EQ', 'Shimada VG-74 lathe'],
    chords: [73.42, 110.0, 146.83, 174.61],
    note:
      'Mina recorded a ferry horn from the Yokohama pier and sat it so low in the mix that you feel it more than hear it. Every delay on the steel pan is a printed tape return; nothing here went through a plug-in. The groove is wide, so the cut runs quiet and deep.',
    tracks: [
      ['Harbor Dub', '4:36'],
      ['Harbor Dub (Tide Version)', '2:42'],
    ],
  },
  {
    id: 'analog-rain',
    n: '03',
    title: 'Analog Rain',
    artist: 'Sora Amemiya',
    year: 2023,
    format: 'LP · 33⅓ rpm',
    label: 'Kogane Editions',
    cat: 'KS-009',
    bpm: 88,
    key: 'A minor',
    runtime: '42:10',
    side: 'A / B',
    genre: 'ambient folk',
    pressing: '180 g black, first 100 on sea-glass vinyl',
    tone: { paper: '#9AA1A8', ink: '#1C1F24', mark: '#F5A623' },
    gear: ['Yamane YR-2 ribbon pair', 'Todoroki TR-2 · 2-inch tape', 'Kuroiwa 501 spring reverb', 'Nagase EQ-3 passive EQ'],
    chords: [55.0, 82.41, 130.81, 164.81],
    note:
      'Nine songs for guitar, pump organ and a room with a window that would not close. Sora wanted the rain left in, so we rode faders around a single drop on the ninth bar of side B. Ten tracks across two sides; the side break lands on purpose, mid-phrase.',
    tracks: [
      ['Paper Lantern Weather', '4:12'],
      ['Analog Rain', '5:03'],
      ['Room Tone, Kawasaki', '3:48'],
    ],
  },
  {
    id: 'kuro-tape-04',
    n: '04',
    title: 'Kuro Tape 04',
    artist: 'Kei Kuroda',
    year: 2026,
    format: 'cassette EP · Type II',
    label: 'Kuro Tapes',
    cat: 'KS-021',
    bpm: 124,
    key: 'G minor',
    runtime: '19:26',
    side: 'A',
    genre: 'broken beat',
    pressing: 'Chrome C-30, hand-dubbed run of 80',
    tone: { paper: '#1C1F24', ink: '#EAEDF0', mark: '#2AA198' },
    gear: ['Kogane Sum-8 console', 'Sumida Comp-Two vari-mu', 'Nagase EQ-3 passive EQ', 'Todoroki TR-2 · 1/4" master'],
    chords: [98.0, 146.83, 185.0, 233.08],
    note:
      'Kei brought six sketches on a phone and a bag of records to sample from. We replayed the breaks on a kit in the tape room instead of chopping them, bounced to quarter-inch, then dubbed every copy one at a time with the head bias a hair hot. The wobble on the last track is the deck, not an effect.',
    tracks: [
      ['Kuro 04 (A)', '9:40'],
      ['Kuro 04 (A, continued)', '9:46'],
    ],
  },
  {
    id: 'brass-loops',
    n: '05',
    title: 'Brass Loops',
    artist: 'Seven Brass',
    year: 2022,
    format: '10" EP · 45 rpm',
    label: 'Brass & Bone',
    cat: 'KS-006',
    bpm: 102,
    key: 'B♭ major',
    runtime: '21:04',
    side: 'A / B',
    genre: 'afrobeat horns',
    pressing: '10" 160 g, 250 copies',
    tone: { paper: '#EAEDF0', ink: '#241C18', mark: '#F5A623' },
    gear: ['Yamane YR-2 ribbon pair', 'Kogane Sum-8 console', 'Sumida Comp-Two vari-mu', 'Shimada VG-74 lathe'],
    chords: [116.54, 174.61, 233.08, 261.63],
    note:
      'Seven players, one live room, two mics on the whole horn section and no fixing of anything afterwards. The pauses between riffs are edits on tape with a razor and a block; you can hear where the room breathes back in. A 10-inch at 45 gives the low brass more room than the grooves expect.',
    tracks: [
      ['Brass Loops (Part 1)', '10:52'],
      ['Brass Loops (Part 2)', '10:12'],
    ],
  },
  {
    id: 'subway-signal',
    n: '06',
    title: 'Subway Signal',
    artist: 'Ginza Ghosts',
    year: 2025,
    format: '12" single · 33⅓ rpm',
    label: 'Platform Six',
    cat: 'KS-020',
    bpm: 128,
    key: 'E minor',
    runtime: '6:58',
    side: 'A',
    genre: 'electro',
    pressing: '180 g black, 500 copies',
    tone: { paper: '#2AA198', ink: '#241C18', mark: '#F5A623' },
    gear: ['Kogane Sum-8 console', 'Nagase EQ-3 passive EQ', 'Todoroki TR-2 · 2-inch tape', 'Shimada VG-74 lathe'],
    chords: [82.41, 123.47, 164.81, 196.0],
    note:
      'Built around a door-chime sample from a Ginza line platform, pitched down four semitones and printed to tape until it grew teeth. Three passes on the lathe to find where the kick and the hiss could share a groove without either losing. Cut loud, because it was asked for loud.',
    tracks: [
      ['Subway Signal', '6:58'],
    ],
  },
]

export const VOICINGS = [
  { id: 'flat', label: 'Flat', note: 'Uncoloured — the lathe reference curve.', led: '#F5A623', ledHi: '#FFCF6B' },
  { id: 'warm', label: 'Warm', note: 'Low shelf +5 dB, high shelf −5 dB.', led: '#2AA198', ledHi: '#6FD6CE' },
  { id: 'club', label: 'Club', note: 'Low shelf +7 dB, high shelf +3 dB.', led: '#EAEDF0', ledHi: '#FFFFFF' },
]

// Fader travel for the three voicing presets (LOW, MID, HIGH), 0 = cut, 1 = full.
export const VOICING_FADERS = {
  flat: [0.5, 0.5, 0.5],
  warm: [0.8, 0.45, 0.34],
  club: [0.84, 0.5, 0.8],
}

export const FADER_LABELS = ['Low', 'Mid', 'High']

export const RIG = {
  intro: 'Three rooms in a Shimokitazawa basement: the tape room, the mastering suite, and the lathe at the back where the lacquers are cut.',
  machines: [
    {
      name: 'Todoroki TR-2',
      kind: '2-inch 16-track tape machine · 1981',
      note: 'Relined heads in 2024. It has carried every full-length that left this building; the transport is loud enough that I stopped noticing it years ago.',
    },
    {
      name: 'Kogane Sum-8',
      kind: 'discrete Class-A summing console',
      note: 'Eight channels built from a 1970s broadcast schematic, one channel per card, no integrated circuits in the signal path.',
    },
    {
      name: 'Shimada VG-74',
      kind: 'stereo lacquer cutting lathe',
      note: 'A rebuilt head and a heated stylus on a stone table. 7, 10 and 12 inch lacquers, cut from the tape return or straight off the console.',
    },
  ],
  chain: [
    'Tape return or live console bus',
    'Kogane Sum-8 summing',
    'Nagase EQ-3 passive program EQ',
    'Sumida Comp-Two vari-mu compressor',
    'Shimada VG-74 lathe — or 24-bit / 96 kHz capture',
  ],
  outboard: [
    { name: 'Nagase EQ-3', note: 'Passive program equaliser, stepped in 0.5 dB, two bands of low and three of high' },
    { name: 'Kuroiwa 501', note: 'Valve spring reverb — one long tank, one short, both audible' },
    { name: 'Sumida Comp-Two', note: 'Vari-mu compressor, slowest attack I have ever liked' },
    { name: 'Yamane YR-2', note: 'Ribbon microphone pair for the live room and the horn sessions' },
    { name: 'Todoroki SM-911', note: '2-inch tape stock, bought before it disappeared' },
  ],
  room: [
    'Akiyama AM-12 monitors on sand-filled stands',
    'Yamane YH-3 planar headphones — coiled cable, one earcup ringed in teal tape',
    'Treated tape room, 4.2 × 3.8 m, a window that does not close',
    'No plug-ins in the mastering path. None.',
  ],
  roomNote: 'Everything on this desk can be booked: the suite, the tape room, or just the lathe for an afternoon.',
}

export const CREDITS = [
  { name: 'Lumen Yokochi', kind: 'Midnight Express 12" — mix & lacquer cut', years: '2024' },
  { name: 'Mina Tidal', kind: 'Harbor Dub — master & cut', years: '2025 — 26' },
  { name: 'Sora Amemiya', kind: 'Analog Rain — full-length master', years: '2023' },
  { name: 'Kei Kuroda', kind: 'Kuro Tape 04 — mix, tape master & dub', years: '2026' },
  { name: 'Seven Brass', kind: 'Brass Loops — live session & cut', years: '2022' },
  { name: 'Ginza Ghosts', kind: 'Subway Signal — master & cut', years: '2025' },
  { name: 'Kogane Editions', kind: 'House label — lacquer series, nine titles', years: '2019 — 26' },
  { name: 'Bayline Records', kind: 'Mastering and plating liaison', years: '2021 — 25' },
  { name: 'Platform Six', kind: 'Club 12" masters, four releases', years: '2023 — 25' },
  { name: 'Kuro Tapes', kind: 'Cassette dubbing & print', years: '2024 — 26' },
]

export const RATES = [
  { name: 'Single master', price: 'from ¥48,000', note: 'One track, two to three hours, two revision passes. 24-bit/96k WAV, DDP master and a streaming reference.' },
  { name: 'Album master', price: 'from ¥220,000', note: 'Up to ten tracks across two days in the mastering suite. Attended or unattended; two revision passes per track.' },
  { name: 'Lacquer cut', price: 'from ¥95,000', note: 'Cut on the Shimada VG-74 — 12", 10" or 7" — with a test pressing posted to you before the run.' },
  { name: 'Mix & dub session', price: '¥18,000 / hour', note: 'Eight-hour day minimum. Stems, a dub plate of one track, and the tape if you want to carry it home.' },
]

export const BOOKING_TYPES = ['Single master', 'Album master', 'Lacquer cut', 'Mix or dub session', 'Something else']
export const BOOKING_BUDGETS = ['Under ¥50,000', '¥50,000 — ¥150,000', '¥150,000 — ¥300,000', '¥300,000 and up', 'Not sure yet']

export const GEARLIST = {
  headline: 'Kogane Mastering — gear list',
  sub: 'Kenzo Sato · mastering engineer, vinyl producer & sound designer',
  contact: 'studio@kenzosato.example · 2-14-6 Shimokitazawa, Setagaya, Tokyo',
  rows: [
    ['Chain', 'Tape return / console bus → Kogane Sum-8 → Nagase EQ-3 → Sumida Comp-Two → Shimada VG-74 lathe or 24/96 capture'],
    ['Formats', '2-inch 16-track tape · 1/4" and 1/2" master tape · 24-bit/96k digital · lacquer 7", 10", 12"'],
    ['Deliverables', '24/96 WAV, 16/44.1 WAV, DDP 2.0 image, MP3 reference, lacquer test pressing'],
    ['Voicings', 'Flat — uncoloured · Warm — lows +5 dB, highs −5 dB · Club — lows +7 dB, highs +3 dB'],
    ['Turnaround', 'Single within five working days · album within three weeks · lacquer cut with plating three to four weeks'],
    ['Languages', 'Japanese (native), English (working)'],
  ],
  machines: RIG.machines.map((m) => `${m.name} — ${m.kind}`),
  outboard: RIG.outboard.map((o) => `${o.name} — ${o.note}`),
  room: RIG.room,
  credits: CREDITS.slice(0, 7).map((c) => `${c.name} (${c.years}) — ${c.kind}`),
  terms: [
    'Sessions are confirmed on a 50% deposit; the balance is due on delivery.',
    'Files arrive on a drive or by transfer the day the master is signed off.',
    'Test pressings are checked on this desk before you ever hear them.',
  ],
}

export const RELEASE_TOTAL = RELEASES.length
