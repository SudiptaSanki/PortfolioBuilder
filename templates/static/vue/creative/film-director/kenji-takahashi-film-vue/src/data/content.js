// Kenji Takahashi — site content.
// Fictional filmmaker persona for a portfolio template; every film, festival
// selection, credit and fee note below is sample content written for the layout.
// Stills are real, licence-free Pexels photographs (IDs in the README) graded to
// the Midnight Cobalt palette; the hero portrait is Pexels photo 13324936.

import stillFerry from '../assets/stills/ferry.webp'
import stillSharpener from '../assets/stills/sharpener.webp'
import stillSalt from '../assets/stills/salt.webp'
import stillNightbus from '../assets/stills/nightbus.webp'
import stillProjector from '../assets/stills/projector.webp'
import stillLighthouse from '../assets/stills/lighthouse.webp'

export const studio = {
  name: 'Kenji Takahashi',
  role: 'Documentary filmmaker & cinematographer',
  place: 'Kanazawa, Japan',
  email: 'studio@kenjitakahashi.film',
  tagline: ['Quiet', 'Frames', 'Hold', 'Longer'],
}

export const films = [
  {
    id: 'the-5-40-ferry',
    n: '01',
    title: 'The 5:40 Ferry',
    year: 2024,
    runtime: '28 min',
    ratio: '1.85:1',
    format: '16mm to 2K DCP',
    sound: 'Stereo',
    language: 'Japanese, burned-in English subtitles',
    still: stillFerry,
    stillAlt: 'A small commuter ferry crossing a misty sea at first light with gulls low over the water',
    frameNote: 'still 04 / crossing 61',
    synopsis: [
      'The 5:40 from the mainland is the only boat that gets people to work on the island before the school opens. Kenji filmed the same crossing for one winter, sitting in the same seat with one 40mm lens. The regulars stop noticing him by the second week: a nurse who eats the same rice ball every morning, two schoolboys who bet on the gulls, the ticket punch that has been repaired with brass wire.',
      'Near the end, the captain explains why the route is dropping to three days a week. Then the horn sounds and nobody says anything.',
    ],
    note: 'Eleven crossings went into the edit. Most of what I kept is people waiting.',
    festivals: [
      { name: 'Yamagata International Documentary Film Festival', section: 'New Asian Currents', award: 'Special Mention' },
      { name: 'Hot Docs', section: 'Short to Mid-length' },
      { name: 'Sheffield DocFest', section: 'Shorts' },
    ],
    credits: [
      ['Direction, cinematography', 'Kenji Takahashi'],
      ['Editing', 'Yui Nakamura'],
      ['Location sound', 'Mika Arai'],
      ['Sound design and mix', 'Taro Fujii'],
      ['Colour', 'Hana Mori, Sora Lab Kyoto'],
      ['Producer', 'Rena Okabe'],
      ['Production', 'Hokuriku Film Office'],
    ],
  },
  {
    id: 'sharpener',
    n: '02',
    title: 'Sharpener',
    year: 2023,
    runtime: '19 min',
    ratio: '1.66:1',
    format: 'Digital, black and white',
    sound: 'Mono',
    language: 'Japanese, burned-in English subtitles',
    still: stillSharpener,
    stillAlt: 'Close-up of weathered hands sharpening a knife blade against a grinding wheel, sparks crossing the frame',
    frameNote: 'still 02 / 11:14',
    synopsis: [
      'Hiroshi Ueda has ground blades in the same six-mat room in Sakai for forty-one years. The film covers one working day: whetstones soaking in a plastic basin, the water going grey, a regular customer who brings in her mother\'s kitchen knife and stays to talk.',
      'Ueda talks about steel the way other people talk about weather. Nothing much happens, and then the last blade is done.',
    ],
    note: 'Shot in black and white because the sparks looked better without colour in the way.',
    festivals: [
      { name: 'IDFA', section: 'Short Documentary Competition' },
      { name: 'DOK Leipzig', section: 'Golden Dove, Short Documentary', award: 'Nominated' },
      { name: 'Palm Springs ShortFest', section: 'Official Selection' },
    ],
    credits: [
      ['Direction, cinematography', 'Kenji Takahashi'],
      ['Editing', 'Yui Nakamura'],
      ['Location sound', 'Mika Arai'],
      ['Sound mix', 'Taro Fujii'],
      ['Colour', 'Hana Mori, Sora Lab Kyoto'],
      ['Producer', 'Rena Okabe'],
    ],
  },
  {
    id: 'salt-hours',
    n: '03',
    title: 'Salt Hours',
    year: 2021,
    runtime: '34 min',
    ratio: '1.85:1',
    format: 'Digital',
    sound: 'Stereo',
    language: 'Japanese, burned-in English subtitles',
    still: stillSalt,
    stillAlt: 'Salt farmers raking white salt pans at sunrise, their figures mirrored in the shallow brine',
    frameNote: 'still 07 / pan 19',
    synopsis: [
      'On a small island in the Seto Inland Sea, three families still rake salt by hand. The cooperative that has bought their harvest for sixty years shuts down in the spring. Kenji stayed through one production season, from the first morning the brine went onto the sand until the pans turned white.',
      'The farmers talk about the weather, their backs and the price per sack, in that order.',
    ],
    note: 'Salt is in every frame. The film is about what happens to a place when the buyer stops coming.',
    festivals: [
      { name: 'Cinéma du Réel', section: 'International Competition', award: 'Special Jury Mention' },
      { name: 'Visions du Réel', section: 'Burning Lights' },
      { name: 'Taiwan International Documentary Festival', section: 'Asian Vision' },
    ],
    credits: [
      ['Direction, cinematography', 'Kenji Takahashi'],
      ['Editing', 'Yui Nakamura'],
      ['Sound', 'Taro Fujii'],
      ['Colour', 'Hana Mori, Sora Lab Kyoto'],
      ['Producer', 'Rena Okabe'],
    ],
  },
  {
    id: 'night-bus-to-wakkanai',
    n: '04',
    title: 'Night Bus to Wakkanai',
    year: 2020,
    runtime: '42 min',
    ratio: '1.85:1',
    format: 'Digital',
    sound: 'Stereo',
    language: 'Japanese, burned-in English subtitles',
    still: stillNightbus,
    stillAlt: 'Passengers seated in a dimly lit night bus, rain on the windows and city lights blurred outside',
    frameNote: 'still 12 / route 40',
    synopsis: [
      'The overnight bus from Sapporo to Wakkanai takes six hours and ten minutes. Kenji rode it four times in February with a small camera and a window seat. The passengers keep the film company: a teacher going home to her parents, two fishermen heading north for the herring season, a man who wakes with a start somewhere past Otoineppu and gets off two stops late.',
      'The window does most of the talking.',
    ],
    note: 'No tripod. The bus shakes enough that the footage breathes.',
    festivals: [
      { name: 'International Film Festival Rotterdam', section: 'Short & Mid-length' },
      { name: 'Busan International Film Festival', section: 'Wide Angle' },
      { name: 'DMZ International Documentary Film Festival', section: 'International Competition' },
    ],
    credits: [
      ['Direction, cinematography', 'Kenji Takahashi'],
      ['Additional camera', 'Sora Ito'],
      ['Editing', 'Yui Nakamura'],
      ['Sound', 'Taro Fujii'],
      ['Colour', 'Hana Mori, Sora Lab Kyoto'],
      ['Producer', 'Rena Okabe'],
    ],
  },
  {
    id: 'a-projectionist',
    n: '05',
    title: 'A Projectionist',
    year: 2019,
    runtime: '15 min',
    ratio: '1.85:1',
    format: 'Digital',
    sound: 'Stereo',
    language: 'Japanese, burned-in English subtitles',
    still: stillProjector,
    stillAlt: 'The glass lens of a film projector throwing a bright beam of light into a dark booth',
    frameNote: 'still 03 / reel 2',
    synopsis: [
      'The last single-screen cinema in a town of nine thousand closes in March. Its projectionist, Mr. Sakai, has threaded 35mm prints in that booth since 1978. The film watches one evening\'s screening from the back row, then stays for the rewinding, the spliced trailer reel and the walk home past the lit marquee.',
    ],
    note: 'Mr. Sakai asked me not to put his first name in the credits. I am respecting that.',
    festivals: [
      { name: 'International Short Film Festival Oberhausen', section: 'Documentary' },
      { name: 'Kurzfilm Festival Hamburg', section: 'Shorts' },
      { name: 'Hong Kong International Film Festival', section: 'Shorts' },
    ],
    credits: [
      ['Direction, cinematography, editing', 'Kenji Takahashi'],
      ['Sound', 'Taro Fujii'],
      ['Colour', 'Hana Mori, Sora Lab Kyoto'],
      ['Producer', 'Rena Okabe'],
    ],
  },
  {
    id: 'lantern',
    n: '06',
    title: 'Lantern',
    year: 2018,
    runtime: '12 min',
    ratio: '16:9',
    format: 'Digital',
    sound: 'Stereo',
    language: 'Japanese, burned-in English subtitles',
    still: stillLighthouse,
    stillAlt: 'A white lighthouse standing on a low island in thick blue fog, its lamp just visible',
    frameNote: 'still 01 / log entry 19',
    synopsis: [
      'A lighthouse keeper on a small island off the Noto Peninsula writes down every ship that passes his light. He has filled nineteen notebooks. Kenji shot this graduation film over two weekends with a borrowed camera and one zoom lens, sleeping in the ferry waiting room on the second night.',
    ],
    note: 'First film. I still like its mistakes.',
    festivals: [
      { name: 'Kyoto Filmmakers Day', section: 'New Voices' },
      { name: 'Yebisu International Festival for Art & Alternative Visions', section: 'Moving Images' },
    ],
    credits: [
      ['Direction, cinematography, editing', 'Kenji Takahashi'],
      ['Sound', 'Taro Fujii'],
      ['Thanks', 'Kiyoshi Sato, Noto Ferry Line'],
    ],
  },
]

// Festival ledger, newest first.
export const festivals = [
  { year: 2024, name: 'Yamagata International Documentary Film Festival', city: 'Yamagata', film: 'The 5:40 Ferry', section: 'New Asian Currents', award: 'Special Mention' },
  { year: 2024, name: 'Hot Docs', city: 'Toronto', film: 'The 5:40 Ferry', section: 'Short to Mid-length' },
  { year: 2024, name: 'Sheffield DocFest', city: 'Sheffield', film: 'The 5:40 Ferry', section: 'Shorts' },
  { year: 2023, name: 'IDFA', city: 'Amsterdam', film: 'Sharpener', section: 'Short Documentary Competition' },
  { year: 2023, name: 'DOK Leipzig', city: 'Leipzig', film: 'Sharpener', section: 'Golden Dove, Short Documentary', award: 'Nominated' },
  { year: 2023, name: 'Palm Springs ShortFest', city: 'Palm Springs', film: 'Sharpener', section: 'Official Selection' },
  { year: 2022, name: 'Cinéma du Réel', city: 'Paris', film: 'Salt Hours', section: 'International Competition', award: 'Special Jury Mention' },
  { year: 2022, name: 'Visions du Réel', city: 'Nyon', film: 'Salt Hours', section: 'Burning Lights' },
  { year: 2022, name: 'Taiwan International Documentary Festival', city: 'Taipei', film: 'Salt Hours', section: 'Asian Vision' },
  { year: 2021, name: 'International Film Festival Rotterdam', city: 'Rotterdam', film: 'Night Bus to Wakkanai', section: 'Short & Mid-length' },
  { year: 2020, name: 'Busan International Film Festival', city: 'Busan', film: 'Night Bus to Wakkanai', section: 'Wide Angle' },
  { year: 2020, name: 'DMZ International Documentary Film Festival', city: 'Goyang', film: 'Night Bus to Wakkanai', section: 'International Competition' },
  { year: 2020, name: 'Hong Kong International Film Festival', city: 'Hong Kong', film: 'A Projectionist', section: 'Shorts' },
  { year: 2019, name: 'International Short Film Festival Oberhausen', city: 'Oberhausen', film: 'A Projectionist', section: 'Documentary' },
  { year: 2019, name: 'Kurzfilm Festival Hamburg', city: 'Hamburg', film: 'A Projectionist', section: 'Shorts' },
  { year: 2019, name: 'Yebisu International Festival for Art & Alternative Visions', city: 'Tokyo', film: 'Lantern', section: 'Moving Images' },
  { year: 2018, name: 'Kyoto Filmmakers Day', city: 'Kyoto', film: 'Lantern', section: 'New Voices' },
]

export const kit = [
  {
    label: 'Formats',
    items: [
      'DCP, SMPTE 2K Flat, 24 fps, 5.1 (1.66:1 for Sharpener)',
      'ProRes 422 HQ master with separate stereo mix',
      'H.264 screener with burn-in timecode, on request',
    ],
  },
  {
    label: 'Subtitles',
    items: [
      'Burned-in English on every DCP',
      'Sidecar SRT: EN, FR, ES, KO, ZH',
      'Dialogue lists and synopses: EN, JA, FR',
    ],
  },
  {
    label: 'Press pack',
    items: [
      'Six production stills at 300 dpi',
      'Director statement in English and Japanese',
      'Laurel artwork in SVG and PNG',
      'Full credits in plain text',
    ],
  },
  {
    label: 'Fees',
    items: [
      'Screening fees scale with venue size and ticket price',
      'Student film societies and non-profit archives: no fee',
      'Write with the venue, dates and expected audience',
    ],
  },
]

export const inquiryKinds = [
  'Documentary commission',
  'Cinematography for another director',
  'Branded or editorial short',
  'Festival screening or Q&A',
  'Something else',
]

export const inquiryTimelines = [
  'Within 3 months',
  '3 to 6 months',
  '6 to 12 months',
  'Next year',
  'Not sure yet',
]

export const inquiryBudgets = [
  'Under $10k',
  '$10k to $30k',
  '$30k to $80k',
  'Over $80k',
  'Rather not say',
]

export const navSections = [
  { id: 'films', n: '01', label: 'Filmography' },
  { id: 'festivals', n: '02', label: 'Festivals' },
  { id: 'kit', n: '03', label: 'Screening kit' },
]
