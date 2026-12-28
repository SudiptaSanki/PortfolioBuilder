/* --------------------------------------------------------------------------
   Koma & Cloud v2 — Magenta & Midnight Kinetic Motion Studio — single content source.
   Every photograph is a real, licence-free Pexels image pinned to JPEG with
   &fm=jpg (Pexels otherwise serves AVIF to Chrome, which can fail to paint in
   headless Chromium). Six reels, three photographs each, plus one panorama.
   -------------------------------------------------------------------------- */

export const photo = (id, w = 1400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

export const STUDIO = {
  name: 'Koma & Cloud',
  short: 'KOMA & CLOUD',
  role: 'Kinetic Motion Studio',
  place: 'Lisbon, Portugal',
  coords: '38°43′N — 9°08′W',
  since: '2015',
  email: 'studio@komaandcloud.studio',
  tagline: 'Title sequences, brand motion and film identities — cut frame by frame in Lisbon.',
  meta: 'Six reels · 2024—2026',
};

export const HERO = {
  panorama: {
    id: 20728625,
    w: 2400,
    alt: 'A projector in a flight case casting a violet beam across a dark studio wall',
    credit: 'Natasha Latinovska',
  },
  kicker: 'Kinetic Motion Studio — Lisbon, Portugal',
  titleTop: 'KOMA',
  titleAmp: '&',
  titleBottom: 'CLOUD',
  cta: 'See the reels',
};

/* Six reels. `shape` drives the asymmetric editorial rhythm on desktop:
   wide = landscape plate, tall = portrait plate. */
export const PROJECTS = [
  {
    no: '01',
    title: 'Afterimage',
    program: 'Title sequence',
    place: 'Lisbon',
    year: '2026',
    shape: 'wide',
    brief: 'A main title cut in negative light — one frame held and burned.',
    note: 'Shot on 35 mm and scanned frame by frame, so each title holds for a single frame before the projector light re-exposes it.',
    photos: [
      {
        id: 32728014,
        cap: 'Film strip, close-up',
        alt: 'Black and white close-up of a 35mm film strip with perforated edges against soft bokeh',
      },
      {
        id: 34084909,
        cap: 'Reel in soft light',
        alt: 'Vintage film reel and projector arm catching soft window light',
      },
      {
        id: 3921045,
        cap: 'Silver reel, dark table',
        alt: 'Detailed close-up of a silver vintage film reel and spool on a dark background',
      },
    ],
  },
  {
    no: '02',
    title: 'Pulse Theory',
    program: 'Brand motion',
    place: 'Porto',
    year: '2025',
    shape: 'tall',
    brief: 'A moving identity that breathes to a 120-bpm grid.',
    note: 'A kinetic wordmark that pulses on the downbeat; every loop runs exactly eight bars so it cuts to any track.',
    photos: [
      {
        id: 30558537,
        cap: 'Magenta streak study',
        alt: 'Vibrant abstract neon light streaks in pink and purple hues',
      },
      {
        id: 11829358,
        cap: 'Pink and violet streaks',
        alt: 'Close-up of dynamic pink and purple light streaks across a dark frame',
      },
      {
        id: 14212241,
        cap: 'Beams, 120 bpm',
        alt: 'Symmetrical purple and pink light beams radiating from a dark centre',
      },
    ],
  },
  {
    no: '03',
    title: 'Prism Hours',
    program: 'Stage visuals',
    place: 'Madrid',
    year: '2025',
    shape: 'tall',
    brief: 'Refracted film loops for a concert hall at midnight.',
    note: 'Three projectors, a prism rig and one live camera; the room is lit entirely by the show itself.',
    photos: [
      {
        id: 41023023,
        cap: 'Rig, house lights down',
        alt: 'Stage spotlights and moving-head rigs throwing cool beams through haze',
      },
      {
        id: 5389619,
        cap: 'Purple wash, empty stage',
        alt: 'Moody theater stage washed in purple spotlights with a faint haze',
      },
      {
        id: 5405838,
        cap: 'House view, pink wash',
        alt: 'Large crowd watching a concert stage filled with pink and violet light beams',
      },
    ],
  },
  {
    no: '04',
    title: 'Cloud Index',
    program: 'Film identity',
    place: 'London',
    year: '2025',
    shape: 'wide',
    brief: 'A studio ident that stutters and reforms like weather.',
    note: 'Six seconds built from 1,200 scanned smoke frames, cut on a 24-frame pulse and scored inside the studio.',
    photos: [
      {
        id: 7676856,
        cap: 'Magenta plume',
        alt: 'Vivid magenta and red smoke swirling on a black background',
      },
      {
        id: 8339244,
        cap: 'Geometry in violet light',
        alt: 'Abstract purple and pink neon light shapes crossing in a dark space',
      },
      {
        id: 4486665,
        cap: 'Smoke, frame 0412',
        alt: 'Pink and purple smoke drifting across a black background',
      },
    ],
  },
  {
    no: '05',
    title: 'Ribbon Echo',
    program: 'Music video',
    place: 'Amsterdam',
    year: '2024',
    shape: 'wide',
    brief: 'One continuous light ribbon, folded through a night club.',
    note: 'A single long-exposure pass around the room — no cuts and no CG, only hand-held light and the crowd’s own motion.',
    photos: [
      {
        id: 10910560,
        cap: 'Light painting, one pass',
        alt: 'Purple and blue light painting streaks sweeping across a dark studio',
      },
      {
        id: 13696617,
        cap: 'Trails, long exposure',
        alt: 'Long-exposure light trails in purple, yellow and white curving through darkness',
      },
      {
        id: 33049091,
        cap: 'Streaks in motion',
        alt: 'Vibrant abstract magenta and violet light streaks crossing diagonally',
      },
    ],
  },
  {
    no: '06',
    title: 'Midnight Reel',
    program: 'Broadcast ident',
    place: 'Kyoto',
    year: '2024',
    shape: 'tall',
    brief: 'A 3 a.m. channel ident that never fully wakes up.',
    note: 'Broadcast on the hour, every hour, scored with one tape-stop tone and graded in the studio’s own projector light.',
    photos: [
      {
        id: 39587241,
        cap: 'Theater, projector beam',
        alt: 'Empty movie theater lit by a single teal projector beam cutting through the dark',
      },
      {
        id: 7991491,
        cap: 'Last row, 03:00',
        alt: 'A small cluster of red theater seats spotlighted in a dark auditorium',
      },
      {
        id: 8774464,
        cap: 'Suite after midnight',
        alt: 'Dark editing suite with computer monitors glowing in blue and red light',
      },
    ],
  },
];
