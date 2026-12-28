// Driftwave Synth — Template #179. All studio, scene, pack and licensing data lives here.
// Everything is fictional and original: client names, catalog codes, rates and copy.

export const STEM_ORDER = ['drums', 'bass', 'pad', 'lead'];

export const STEMS = {
  drums: {
    id: 'drums',
    name: 'Drums',
    role: 'Kick, snare, hats',
    color: '#FF6B35',
    cutMin: 220,
    cutMax: 11000,
  },
  bass: {
    id: 'bass',
    name: 'Bass',
    role: 'Sub pulse and saw line',
    color: '#20E3B2',
    cutMin: 70,
    cutMax: 9000,
  },
  pad: {
    id: 'pad',
    name: 'Pad',
    role: 'Detuned chords and reverb',
    color: '#8B5CF6',
    cutMin: 160,
    cutMax: 10500,
  },
  lead: {
    id: 'lead',
    name: 'Lead',
    role: 'Arp with dotted delay',
    color: '#F0F2F5',
    cutMin: 260,
    cutMax: 12000,
  },
};

export const BPMS = [96, 116, 128];

// Three curated remix scenes. Each one sets tempo, stem levels, filter positions,
// stage accent lights and the audio program in lib/audioEngine.js.
export const SCENES = [
  {
    id: 'night-drive',
    name: 'Night Drive',
    bpm: 96,
    key: 'A minor',
    mood: 'Dub four-on-the-floor, round bass, wide pads.',
    accent: ['#20E3B2', '#8B5CF6', '#FF6B35'],
    sim: { drums: 1.0, bass: 1.25, pad: 0.85, lead: 0.62, master: 1.0 },
    stems: {
      drums: { gain: 0.8, cut: 0.58, mute: false, solo: false },
      bass: { gain: 0.78, cut: 0.42, mute: false, solo: false },
      pad: { gain: 0.64, cut: 0.58, mute: false, solo: false },
      lead: { gain: 0.38, cut: 0.62, mute: false, solo: false },
    },
  },
  {
    id: 'glass-echo',
    name: 'Glass Echo',
    bpm: 116,
    key: 'D dorian',
    mood: 'Airy chords, light kit, long dotted echoes.',
    accent: ['#8B5CF6', '#20E3B2', '#F0F2F5'],
    sim: { drums: 0.72, bass: 0.78, pad: 1.35, lead: 1.2, master: 1.0 },
    stems: {
      drums: { gain: 0.58, cut: 0.72, mute: false, solo: false },
      bass: { gain: 0.66, cut: 0.5, mute: false, solo: false },
      pad: { gain: 0.84, cut: 0.74, mute: false, solo: false },
      lead: { gain: 0.62, cut: 0.8, mute: false, solo: false },
    },
  },
  {
    id: 'peak-pulse',
    name: 'Peak Pulse',
    bpm: 128,
    key: 'F# minor',
    mood: 'Rolling bass, open filters, full kit.',
    accent: ['#FF6B35', '#20E3B2', '#8B5CF6'],
    sim: { drums: 1.2, bass: 1.12, pad: 0.75, lead: 1.05, master: 1.06 },
    stems: {
      drums: { gain: 0.92, cut: 0.78, mute: false, solo: false },
      bass: { gain: 0.86, cut: 0.68, mute: false, solo: false },
      pad: { gain: 0.6, cut: 0.66, mute: false, solo: false },
      lead: { gain: 0.58, cut: 0.86, mute: false, solo: false },
    },
  },
];

export const SCENE_MAP = Object.fromEntries(SCENES.map((s) => [s.id, s]));

// --- Studio profile -------------------------------------------------------

export const STUDIO = {
  name: 'Driftwave Synth',
  owner: 'Ines Varga',
  role: 'Sound designer and composer',
  city: 'Porto, Portugal',
  since: 2017,
  email: 'studio@driftwavesynth.example',
  responseTime: 'Replies within two working days, Monday to Friday, Lisbon time.',
  availability: 'Booking for February 2027. Two production slots open.',
};

export const CREDITS = [
  {
    year: '2025',
    client: 'Kiteboat Games',
    project: 'Tidewalk, original score and adaptive stems',
    role: 'Composer, mix',
  },
  {
    year: '2025',
    client: 'Fieldnote Films',
    project: 'Afterlight short film, score and final mix',
    role: 'Composer, sound mix',
  },
  {
    year: '2024',
    client: 'Northline Rail',
    project: 'Station sound identity, six departure chimes',
    role: 'Sound design',
  },
  {
    year: '2024',
    client: 'Orbital Field',
    project: 'Low Orbit installation, four-channel loop',
    role: 'Composition, spatial mix',
  },
  {
    year: '2023',
    client: 'Papergrain Books',
    project: 'Audio series theme and chapter stings',
    role: 'Composer, sound design',
  },
];

export const SERVICES = [
  {
    title: 'Original score',
    detail:
      'Series, film and games. Written to picture or to a level map, delivered as stereo masters plus loopable stems per cue.',
    from: '$3,200',
    unit: 'per episode or level suite',
    includes: ['Two revision rounds', 'Adaptive or looped stems', 'Cue sheet and metadata'],
  },
  {
    title: 'Sound design and mix',
    detail:
      'Brand films, titles and installations. Recorded and synthesised layers built from scratch, then mixed and mastered to your target loudness.',
    from: '$1,600',
    unit: 'per finished minute',
    includes: ['Stereo, 5.1 or binaural', 'Foley and field recording', 'Loudness report'],
  },
  {
    title: 'Stem packs and remixes',
    detail:
      'Licensed multitrack stems from the release archive, or a bespoke remix of your track in the Driftwave palette.',
    from: '$480',
    unit: 'per pack',
    includes: ['Drums, bass, pad, lead stems', '24-bit / 48 kHz WAV', 'Written sample clearance'],
  },
];

export const LICENSES = [
  {
    name: 'Personal and education',
    price: 'Free with credit',
    terms: 'Preview streams, student films and non-commercial edits. Credit "Driftwave Synth" with the track title.',
    covers: 'Non-commercial only. No paid distribution or client work.',
  },
  {
    name: 'Single release',
    price: '$120 per track',
    terms: 'Streaming, social video and up to 5,000 physical or digital units. One artist or brand.',
    covers: 'Includes stereo master and instrumental. Stems available as an add-on.',
  },
  {
    name: 'Studio and sync',
    price: 'Quoted per scope',
    terms: 'Broadcast, film, game and installations. Priced by territory, term and media, usually $600 to $4,000 per track.',
    covers: 'Includes stems, 24-bit / 48 kHz WAV, cue sheet and license certificate.',
  },
  {
    name: 'Exclusive buyout',
    price: 'From $6,500',
    terms: 'Full transfer of the composition and master for one track. The piece is retired from the archive once the sale closes.',
    covers: 'All media, worldwide, in perpetuity. Negotiable for series packages.',
  },
];

export const PROCESS = [
  {
    title: 'Send the brief',
    detail: 'Use the form below or email the studio. Rough footage, references and a deadline are enough to start.',
  },
  {
    title: 'Quote and two call slots',
    detail: 'Within two working days you get a fixed quote, a delivery calendar and two times for a 20-minute scope call.',
  },
  {
    title: 'Deposit and first cues',
    detail: 'A 30% deposit books the slot. First sketches or a sound direction reel arrive inside the first week.',
  },
];

// --- Release archive ------------------------------------------------------

export const PACKS = [
  {
    id: 'lowlight-corridor',
    catalog: 'DW-EP-01',
    title: 'Lowlight Corridor',
    year: 2025,
    bpm: 96,
    key: 'A minor',
    sceneId: 'night-drive',
    price: '$48',
    accent: ['#20E3B2', '#8B5CF6'],
    art: 'ridges',
    note: 'Four slow dub-techno tracks recorded late at night on a single modular rack. Long tails, soft kicks, patient chord changes.',
    tracks: [
      ['Idle Trio', '3:42'],
      ['Curb Light', '4:08'],
      ['Late Indicator', '3:27'],
      ['Lowlight Corridor', '5:14'],
    ],
  },
  {
    id: 'tidal-glass',
    catalog: 'DW-EP-02',
    title: 'Tidal Glass',
    year: 2025,
    bpm: 116,
    key: 'D dorian',
    sceneId: 'glass-echo',
    price: '$48',
    accent: ['#8B5CF6', '#20E3B2'],
    art: 'orbits',
    note: 'Bright pads and clipped arps, built around a slowed glass harmonica sample set recorded in a stairwell in Miragaia.',
    tracks: [
      ['Salt Halo', '4:12'],
      ['Glass Current', '3:46'],
      ['Breaker Line', '4:30'],
      ['Tidal Glass', '5:02'],
      ['Shore Static', '3:18'],
    ],
  },
  {
    id: 'voltage-bloom',
    catalog: 'DW-EP-03',
    title: 'Voltage Bloom',
    year: 2024,
    bpm: 128,
    key: 'F# minor',
    sceneId: 'peak-pulse',
    price: '$52',
    accent: ['#FF6B35', '#8B5CF6'],
    art: 'bloom',
    note: 'Peak-time material for the club floor: rolling bass, hard hats and filters that open wider on every second bar.',
    tracks: [
      ['Bloom Circuit', '3:58'],
      ['Relay Bloom', '4:22'],
      ['Copper Petal', '3:35'],
      ['Voltage Bloom', '4:51'],
    ],
  },
  {
    id: 'signal-orchard',
    catalog: 'DW-EP-04',
    title: 'Signal Orchard',
    year: 2024,
    bpm: 104,
    key: 'C lydian',
    sceneId: 'night-drive',
    price: '$44',
    accent: ['#20E3B2', '#F0F2F5'],
    art: 'grid',
    note: 'Six short studies made with one FM patch and a contact mic taped to an apple crate. Playful, bright and unusually dry.',
    tracks: [
      ['Windfall Tone', '3:08'],
      ['Orchard Relay', '3:52'],
      ['Ripe Signal', '4:04'],
      ['Lantern Wire', '3:29'],
      ['Branches Hum', '3:46'],
      ['Signal Orchard', '4:33'],
    ],
  },
  {
    id: 'afterimage-radio',
    catalog: 'DW-EP-05',
    title: 'Afterimage Radio',
    year: 2023,
    bpm: 120,
    key: 'G minor',
    sceneId: 'glass-echo',
    price: '$36',
    accent: ['#F0F2F5', '#FF6B35'],
    art: 'bars',
    note: 'A three-track radio transmission: shortwave noise, a single voice-like lead and a drum machine left slightly out of tune.',
    tracks: [
      ['Station Ghost', '4:01'],
      ['Afterimage Radio', '4:44'],
      ['Fade Out Notice', '3:55'],
    ],
  },
  {
    id: 'quiet-machines',
    catalog: 'DW-EP-06',
    title: 'Quiet Machines',
    year: 2023,
    bpm: 88,
    key: 'E dorian',
    sceneId: 'night-drive',
    price: '$40',
    accent: ['#8B5CF6', '#20E3B2'],
    art: 'steps',
    note: 'The first Driftwave release. Five ambient pieces for small rooms, built from tape hiss, electric hum and a detuned piano.',
    tracks: [
      ['Soft Relay', '3:20'],
      ['Quiet Machines', '4:16'],
      ['Room Tone No. 4', '2:58'],
      ['Bench Light', '3:44'],
      ['Last Bus Home', '4:26'],
    ],
  },
];

export const PACK_FORMATS = [
  ['Delivery', '24-bit / 48 kHz WAV, 320 kbps MP3 previews'],
  ['Stems', 'Drums, bass, pad and lead on every track'],
  ['Extras', 'Loop points, MIDI for melodic parts, cue sheet'],
];

export function packLicense(pack) {
  return [
    `Single-release studio license for streaming, social video and up to 5,000 units.`,
    `Credit "Driftwave Synth" and the track title. Not for broadcast, games or resale.`,
    `Sync upgrade from $120 per track. Exclusive buyout available from $6,500.`,
  ].join(' ');
}

// --- Booking form options -------------------------------------------------

export const ENGAGEMENTS = [
  'Original score',
  'Sound design and mix',
  'Stem pack or remix',
  'Something else',
];

export const BUDGETS = [
  'Under $1,500',
  '$1,500 to $4,000',
  '$4,000 to $10,000',
  '$10,000 and up',
  'Not sure yet',
];

export const TEMPO_OPTIONS = ['96 BPM', '116 BPM', '128 BPM', 'Flexible'];

// --- Helpers ---------------------------------------------------------------

export function audibleMap(stems) {
  const ids = STEM_ORDER;
  const anySolo = ids.some((id) => stems[id].solo);
  const out = {};
  for (const id of ids) {
    out[id] = anySolo ? stems[id].solo && !stems[id].mute : !stems[id].mute;
  }
  return out;
}

export function stemsFromScene(sceneId) {
  const sc = SCENE_MAP[sceneId] || SCENES[0];
  const out = {};
  for (const id of STEM_ORDER) out[id] = { ...sc.stems[id] };
  return out;
}

export function formatHz(v) {
  if (v >= 1000) return (v / 1000).toFixed(v >= 10000 ? 1 : 2) + ' kHz';
  return Math.round(v) + ' Hz';
}

export function cutoffHz(stemId, cut) {
  const s = STEMS[stemId];
  return s.cutMin * Math.pow(s.cutMax / s.cutMin, cut);
}
