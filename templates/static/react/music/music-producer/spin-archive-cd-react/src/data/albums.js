// SPIN ARCHIVE — all label content in one place.
// Every artist, pressing, liner note, studio note and catalogue number below is
// original and fictional. Nothing is drawn from a real label or musician.

export const BRAND = {
  name: 'SPIN ARCHIVE',
  category: 'Independent archival record label and sound-design studio',
  city: 'Rotterdam',
  email: 'archive@spinarchive.example',
  firstYear: 1996,
  lastYear: 2026,
  room: 'The label room',
};

export const NAV = [
  { href: '#index', label: 'Index' },
  { href: '#manifesto', label: 'Manifesto' },
  { href: '#press', label: 'Licensing' },
];

function toSeconds(mmss) {
  const [m, s] = mmss.split(':').map(Number);
  return m * 60 + s;
}

export function formatSeconds(total) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

const RAW = [
  {
    id: 'spn-001',
    catalog: 'SPN-001',
    title: 'Low Tide Broadcast',
    artist: 'Ivo Marchetti',
    year: 1996,
    genre: 'Field recording, ambient',
    format: 'CD, clear jewel case',
    pressing: 'First pressing 1996, 500 copies. Reissued 2021 from the original 24-bit transfer.',
    liner: 'Recorded over six mornings beside a harbour radio mast, with a shortwave set tuned to the low band and the tide writing the running order.',
    studio: 'Captured to a portable DAT on the Ghent docks and mixed in one afternoon. The hiss was left in.',
    tracks: [
      ['Harbour Band', '5:12'], ['Mast Light', '4:48'], ['Six Mornings', '6:02'], ['Sea Fret', '4:31'],
      ['Low Band', '5:20'], ['Tide Table', '4:56'], ['Channel Marker', '5:44'], ['Dawn Static', '4:10'],
      ['Sign Off', '3:35'],
    ],
    cover: { kind: 'tide', bg: '#0D2E2B', ink: '#F1EAD6', a: '#E4572E', b: '#8FD6C2', c: '#0A2422' },
    spine: { bg: '#16423C', fg: '#F1EAD6' },
    tone: { root: 98.0, chord: [0, 7, 12, 15], type: 'sine', bpm: 50 },
    hue: 0.56,
  },
  {
    id: 'spn-002',
    catalog: 'SPN-002',
    title: 'Copper Rooms',
    artist: 'Halden & Rusk',
    year: 1998,
    genre: 'Electroacoustic, minimal',
    format: 'CD, clear jewel case',
    pressing: 'CD, clear jewel case, 6-page booklet. Pressed 1998, 300 copies. Remastered 2019.',
    liner: 'Two friends wired an empty office building for contact microphones and played its lifts, pipes and radiators like a slow percussion section.',
    studio: 'Sources recorded at the Old Mint in Utrecht. Mixed through a modified reel-to-reel with the erase head lifted.',
    tracks: [
      ['Lift One', '4:22'], ['Radiator', '5:08'], ['Copper Skin', '5:46'], ['Stairwell', '4:58'],
      ['Mint Office', '6:14'], ['Contact', '4:44'], ['Pane', '5:02'], ['Room Tone', '4:52'],
    ],
    cover: { kind: 'rooms', bg: '#1A1310', ink: '#EADBC6', a: '#C06A34', b: '#E9A76A', c: '#5C8A7A' },
    spine: { bg: '#9A5226', fg: '#F6EBDD' },
    tone: { root: 82.4, chord: [0, 5, 10, 14], type: 'triangle', bpm: 58 },
    hue: 0.08,
  },
  {
    id: 'spn-003',
    catalog: 'SPN-003',
    title: 'Night Shipping',
    artist: 'Ada Venn',
    year: 2000,
    genre: 'Downtempo, trip-hop',
    format: 'CD, clear jewel case',
    pressing: 'CD, clear jewel case, 12-page booklet. Pressed 2000, 1,000 copies.',
    liner: 'Ten slow-motion postcards from the overnight freight lanes, built from dusty drum loops, upright bass and a borrowed Rhodes.',
    studio: 'Tracked in a converted harbour shed in Le Havre with a broken spring reverb that stayed broken on purpose.',
    tracks: [
      ['Quay', '4:36'], ['Night Shipping', '5:04'], ['Container Blue', '4:42'], ['Dockside', '4:58'],
      ['Freight', '4:24'], ['Low Lamp', '5:12'], ['Harbour Shed', '4:48'], ['Signal Yellow', '4:30'],
      ['Last Ferry', '5:26'], ['Aft', '5:12'],
    ],
    cover: { kind: 'radar', bg: '#0A1E38', ink: '#E8EDF2', a: '#F2C14E', b: '#E2574C', c: '#2C7C8C' },
    spine: { bg: '#0E2A4A', fg: '#F2C14E' },
    tone: { root: 73.4, chord: [0, 3, 7, 10], type: 'triangle', bpm: 72 },
    hue: 0.14,
  },
  {
    id: 'spn-004',
    catalog: 'SPN-004',
    title: 'Paper Choir',
    artist: 'The Serein Quartet',
    year: 2003,
    genre: 'Chamber, neoclassical',
    format: 'CD, clear jewel case',
    pressing: 'CD, clear jewel case, 16-page booklet. Pressed 2003, 400 copies.',
    liner: 'A string quartet, a church piano and the sound of turning pages, arranged so softly the room feels louder than the music.',
    studio: 'Recorded live to two microphones in the Serein chapel over a single night. The final three movements have no edits.',
    tracks: [
      ['First Page', '4:12'], ['Folded', '5:18'], ['Paper Choir', '6:04'], ['Margin', '4:46'],
      ['Quiet Pulpit', '5:52'], ['Three Movements', '6:10'], ['Colophon', '4:22'],
    ],
    cover: { kind: 'paper', bg: '#EDE9DF', ink: '#1C2B4A', a: '#C8442E', b: '#B99B4A', c: '#F7F4EC' },
    spine: { bg: '#EDE9DF', fg: '#1C2B4A' },
    tone: { root: 130.8, chord: [0, 4, 7, 11], type: 'sine', bpm: 46 },
    hue: 0.36,
  },
  {
    id: 'spn-005',
    catalog: 'SPN-005',
    title: 'Signal Garden',
    artist: 'Juno Pak',
    year: 2006,
    genre: 'IDM, glitch',
    format: 'CD, clear jewel case',
    pressing: 'CD, clear jewel case, 8-page booklet. Pressed 2006, 500 copies. Reissued 2022.',
    liner: 'Twelve short pieces grown from one broken sampler and a patch bay left wired overnight, each one a slightly different flower.',
    studio: 'Built in Seoul on a stack of mismatched gear. Every click and dropout was kept in the master.',
    tracks: [
      ['Seed', '2:18'], ['Waterline', '4:06'], ['Signal Garden', '4:52'], ['Lattice', '3:48'],
      ['Broken Sampler', '4:24'], ['Bloom Error', '5:10'], ['Patch Bay', '4:36'], ['Night Watering', '4:58'],
      ['Fern', '4:12'], ['Glasshouse', '5:24'], ['Pollinate', '4:10'], ['Overgrowth', '4:12'],
    ],
    cover: { kind: 'glitch', bg: '#221A3B', ink: '#F5F0E4', a: '#B8F23C', b: '#FF6BD6', c: '#6C5CE7' },
    spine: { bg: '#2C2150', fg: '#B8F23C' },
    tone: { root: 146.8, chord: [0, 2, 7, 9, 14], type: 'square', bpm: 96 },
    hue: 0.78,
  },
  {
    id: 'spn-006',
    catalog: 'SPN-006',
    title: 'Concrete Lullaby',
    artist: 'Mara Oduya',
    year: 2008,
    genre: 'Dub techno',
    format: 'CD, clear jewel case',
    pressing: 'CD, clear jewel case, 8-page booklet. Pressed 2008, 700 copies.',
    liner: 'Long shadows of echo and chord, recorded at night on the eighth floor of a half-built tower block.',
    studio: 'Recorded live in one take at the Kaduna tower site, with a generator for power and the lift shaft as a reverb chamber.',
    tracks: [
      ['Foundation', '6:42'], ['Eighth Floor', '7:04'], ['Concrete Lullaby', '7:48'], ['Rebar', '6:18'],
      ['Lift Shaft', '6:56'], ['Night Pour', '7:12'], ['Echo Chamber', '6:44'], ['Top Floor', '6:18'],
    ],
    cover: { kind: 'concrete', bg: '#1B1D20', ink: '#D8D6CF', a: '#B44A2E', b: '#8C8F8E', c: '#EDEAE2' },
    spine: { bg: '#3A3C3E', fg: '#EDEAE2' },
    tone: { root: 65.4, chord: [0, 7, 10, 14], type: 'sine', bpm: 60 },
    hue: 0.02,
  },
  {
    id: 'spn-007',
    catalog: 'SPN-007',
    title: 'Glass Ferry',
    artist: 'Nils Aaberg',
    year: 2011,
    genre: 'Modern classical, piano',
    format: 'CD, clear jewel case',
    pressing: 'CD, clear jewel case, 12-page booklet. Pressed 2011, 400 copies.',
    liner: 'Solo piano pieces written on a Baltic ferry, where the cabin upright was tuned a quarter-tone flat and left that way.',
    studio: 'Recorded in a single morning in Turku on a 1912 upright. The ferry horn on the second track is real.',
    tracks: [
      ['Cabin Upright', '3:58'], ['Quarter Tone', '4:42'], ['Glass Ferry', '5:24'], ['Deck Rail', '4:06'],
      ['Baltic Light', '4:48'], ['Turku Morning', '4:22'], ['Low Horn', '4:14'], ['Wake', '4:12'],
      ['Arrival', '3:49'],
    ],
    cover: { kind: 'horizon', bg: '#D3E7EE', ink: '#153A52', a: '#F0B24A', b: '#153A52', c: '#7FAFC4' },
    spine: { bg: '#BFDCE6', fg: '#153A52' },
    tone: { root: 110.0, chord: [0, 5, 7, 12], type: 'sine', bpm: 54 },
    hue: 0.52,
  },
  {
    id: 'spn-008',
    catalog: 'SPN-008',
    title: 'Soft Static',
    artist: 'Reva Lune',
    year: 2014,
    genre: 'Dream pop, shoegaze',
    format: 'CD, clear jewel case',
    pressing: 'CD, clear jewel case, 8-page booklet. Pressed 2014, 600 copies.',
    liner: 'Ten songs wrapped in warm tape hiss and blurred guitars, sung as if through a wall of pillows.',
    studio: 'Recorded in a bedroom in Marseille straight onto cassette, then bounced to a second cassette for the master.',
    tracks: [
      ['Pillow', '3:48'], ['Soft Static', '4:32'], ['Cassette Sun', '4:12'], ['Wall of Air', '4:26'],
      ['Marseille', '4:44'], ['Warm Hiss', '3:56'], ['Blur', '4:18'], ['Second Bounce', '4:06'],
      ['Undertow', '5:02'], ['Goodnight', '4:23'],
    ],
    cover: { kind: 'bloom', bg: '#1E2340', ink: '#F4EFE6', a: '#C9B8E8', b: '#F3B7A6', c: '#7A6BD6' },
    spine: { bg: '#6E5FB8', fg: '#F8F3EC' },
    tone: { root: 87.3, chord: [0, 4, 7, 14], type: 'triangle', bpm: 66 },
    hue: 0.72,
  },
  {
    id: 'spn-009',
    catalog: 'SPN-009',
    title: 'Tidal Index',
    artist: 'Oskar Lindqvist',
    year: 2017,
    genre: 'Ambient techno',
    format: 'CD, clear jewel case',
    pressing: 'CD, clear jewel case, 8-page booklet. Pressed 2017, 500 copies.',
    liner: 'Eight patient pulses mapped to a month of tide charts, made for the hour when the club empties and the coast road clears.',
    studio: 'Sketched in Gothenburg on a modular rig, then finished in one pass at the label room in Rotterdam.',
    tracks: [
      ['Spring Tide', '6:04'], ['Index', '6:22'], ['Neap', '7:10'], ['Coast Road', '5:58'],
      ['Tidal Index', '6:46'], ['Ebb', '5:44'], ['Low Water', '6:12'], ['Flood', '5:58'],
    ],
    cover: { kind: 'contour', bg: '#0F1F1D', ink: '#E9E4D4', a: '#7ED9B8', b: '#F0785A', c: '#16302C' },
    spine: { bg: '#122825', fg: '#7ED9B8' },
    tone: { root: 92.5, chord: [0, 7, 12, 19], type: 'sine', bpm: 64 },
    hue: 0.42,
  },
  {
    id: 'spn-010',
    catalog: 'SPN-010',
    title: 'Microclimate',
    artist: 'Yara Solis',
    year: 2020,
    genre: 'Experimental, modular',
    format: 'CD, clear jewel case',
    pressing: 'CD, clear jewel case, 10-page booklet of patch diagrams. Pressed 2020, 400 copies.',
    liner: 'A set of small weather systems patched on a modular rack, each one named after the room it was born in.',
    studio: 'Recorded across three apartments in Mexico City during a wet summer. No two tracks share the same patch.',
    tracks: [
      ['Wet Season', '4:12'], ['Kitchen Window', '4:48'], ['Microclimate', '5:26'], ['Humidity', '4:16'],
      ['Small Storm', '4:52'], ['Patch Notes', '4:44'], ['Balcony', '4:38'], ['Dry Air', '4:36'],
      ['Front', '4:37'],
    ],
    cover: { kind: 'patch', bg: '#3B2148', ink: '#F3F1EC', a: '#D7F26A', b: '#9FC4EA', c: '#E9A6C9' },
    spine: { bg: '#5A2F6B', fg: '#F3F1EC' },
    tone: { root: 103.8, chord: [0, 3, 8, 12, 15], type: 'square', bpm: 78 },
    hue: 0.84,
  },
  {
    id: 'spn-011',
    catalog: 'SPN-011',
    title: 'Second Draft',
    artist: 'Foss & Kettle',
    year: 2023,
    genre: 'Indie folk, tape',
    format: 'CD, clear jewel case',
    pressing: 'CD, clear jewel case, 8-page booklet. Pressed 2023, 300 copies.',
    liner: 'Home demos, kitchen percussion and two guitars, kept close to the first idea on purpose.',
    studio: 'Cut to 4-track reel in a summer house outside Bergen, with the window open for the rain on the last three songs.',
    tracks: [
      ['First Idea', '3:12'], ['Kitchen Percussion', '3:44'], ['Second Draft', '4:06'], ['Summer House', '3:38'],
      ['Two Guitars', '4:12'], ['Rain on the Window', '3:52'], ['Bergen', '3:46'], ['4-Track', '3:24'],
      ['Open Window', '3:58'], ['Close to the Bone', '3:44'], ['Keep It', '3:20'],
    ],
    cover: { kind: 'staff', bg: '#F1EEE6', ink: '#3A5A78', a: '#B9533A', b: '#E4C97E', c: '#27405A' },
    spine: { bg: '#E4C97E', fg: '#27405A' },
    tone: { root: 123.5, chord: [0, 4, 9, 12], type: 'triangle', bpm: 88 },
    hue: 0.1,
  },
  {
    id: 'spn-012',
    catalog: 'SPN-012',
    title: 'Afterimage',
    artist: 'Sona Mirel',
    year: 2026,
    genre: 'Synth, contemporary',
    format: 'CD, clear jewel case',
    pressing: 'CD, clear jewel case, 12-page booklet. Pressed 2026, 500 copies. First pressing.',
    liner: 'A record about what stays in the eye after the light has gone: bright synths, long tails, and a voice mostly held back.',
    studio: 'Written in Yerevan and finished in the label room in Rotterdam, mastered for a clean top end that lasts.',
    tracks: [
      ['Light Source', '4:24'], ['Afterimage', '4:58'], ['Retina', '4:12'], ['Long Tail', '4:46'],
      ['Yerevan', '5:04'], ['Held Back', '4:28'], ['Bright Room', '4:36'], ['Persistence', '4:52'],
      ['Top End', '4:18'], ['Gone Quiet', '4:52'],
    ],
    cover: { kind: 'prism', bg: '#0E0E12', ink: '#F4F4F6', a: '#FF4D8D', b: '#59E1FF', c: '#FFD447' },
    spine: { bg: '#121218', fg: '#F4F4F6' },
    tone: { root: 123.5, chord: [0, 7, 12, 16, 19], type: 'sine', bpm: 70 },
    hue: 0.3,
  },
];

export const ALBUMS = RAW.map((def) => {
  const tracks = def.tracks.map(([title, dur], i) => ({ n: i + 1, title, dur }));
  const runtimeSecs = tracks.reduce((sum, t) => sum + toSeconds(t.dur), 0);
  return {
    ...def,
    tracks,
    trackCount: tracks.length,
    runtime: formatSeconds(runtimeSecs),
    runtimeSecs,
    decade: Math.floor(def.year / 10) * 10,
  };
});

export const DECADES = [
  { key: 'all', label: 'All', test: () => true },
  { key: '1990', label: '1990s', test: (a) => a.decade === 1990 },
  { key: '2000', label: '2000s', test: (a) => a.decade === 2000 },
  { key: '2010', label: '2010s', test: (a) => a.decade === 2010 },
  { key: '2020', label: '2020s', test: (a) => a.decade === 2020 },
];

export const MANIFESTO = {
  heading: 'A small room, a short chain, twelve records.',
  paragraphs: [
    'SPIN ARCHIVE began in 1996 as a shelf in a shared studio on the Maas and has stayed close to that size ever since. We keep twelve pressings in print, one at a time, and we reissue a record only when the original transfer is better than the copy most people own.',
    'The label is also a mastering room. Artists arrive with tapes, hard drives and the occasional shoebox of DATs, and leave with one master that will not need to be touched again. Nothing here is remastered for loudness. We master for the quiet parts.',
    'Every sleeve is drawn in code in the label room and printed in one small run. When a run sells out, the catalogue entry says so until the next pressing is ready.',
  ],
  chainHeading: 'The mastering chain',
  chainNote: 'One chain, identical for every pressing, so a record from 1996 and a record from 2026 sit on the same shelf without apology.',
  chain: [
    {
      name: 'Transfer',
      text: 'Original carriers are played on restored machines and captured once at 24-bit / 96 kHz. A flat backup is archived before any work begins.',
    },
    {
      name: 'Restoration',
      text: 'Clicks, hum and dropouts are repaired by hand where it matters and by script where it does not. Noise reduction stays under 3 dB so the room stays in the recording.',
    },
    {
      name: 'Editing',
      text: 'Tracks are re-sequenced against the original running order, and the gaps between them are set to the artist\u2019s intention rather than the default.',
    },
    {
      name: 'Mastering',
      text: 'Passive EQ, a 4:1 optical compressor working gently, and a tape stage for the top end. No bus limiter is ever printed on a SPIN ARCHIVE master.',
    },
    {
      name: 'Cut and press',
      text: 'A reference disc is checked on three systems before the glass master is cut at 1\u00D7 speed. Booklets are printed on uncoated stock and assembled in the room.',
    },
  ],
  keeps: [
    'Two archive copies of every master, on separate drives in separate buildings.',
    'The untouched original transfer, kept beside the finished master.',
    'A short studio note for each pressing, published with the liner sheet.',
  ],
};

export const PRESS = {
  heading: 'Licensing, sync and press',
  lede: 'We handle sync, reissue and press requests ourselves. Tell us which pressing you have in mind and what you want to do with it, and we will reply with a rate and a plain-language licence.',
  details: [
    'Requests are read on Tuesdays and Fridays. Press copies ship within a week.',
    'Include the catalogue number, the territory, the length of use and where the work will appear. If you are unsure about any of it, say so and we will work it out together.',
  ],
  types: ['Sync licence', 'Press copy', 'Distribution', 'Reissue', 'Something else'],
  receiptNote: 'This form prepares an email draft in your own mail app. Nothing is sent from this page until you press send there.',
};

export const HERO_COPY = {
  scrollCue: 'Scroll for the index',
  inspect: 'Liner notes',
  layoutLabel: 'Stage layout',
  layoutWave: 'Wave',
  layoutShelf: 'Shelf',
};
