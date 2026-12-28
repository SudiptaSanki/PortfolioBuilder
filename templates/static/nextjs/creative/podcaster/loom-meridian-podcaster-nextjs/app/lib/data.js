/* Loom & Meridian — editorial content for the show.
   Every person, episode, chapter and line of transcript here is fictional and written for this template. */

export const SHOW = {
  name: 'Loom & Meridian',
  host: 'Mara Okafor',
  role: 'Host and writer',
  email: 'hello@loomandmeridian.fm',
  city: 'Glasgow',
  season: 'Season 3',
  nextSeason: 'Season 4 begins 8 January 2027',
};

export const HERO = {
  script: 'Stories',
  caps: ['SHAPED', 'BY', 'SILENCE'],
  scroll: 'Scroll',
  portraitAlt:
    'Mara Okafor, host of Loom & Meridian, smiling with her arms crossed in a black tee',
  width: 882,
  height: 1165,
};

export const EPISODES = [
  {
    id: 'the-loom-doesnt-hurry',
    no: '01',
    title: 'The Loom Doesn\u2019t Hurry',
    guest: 'Marguerite Osei',
    role: 'Handloom weaver, Kirkcudbright',
    minutes: 54,
    date: '8 October 2026',
    dateShort: '8 Oct 2026',
    tag: 'Craft',
    note: 'Marguerite Osei has woven on the same 1962 Swedish floor loom for thirty-one years. She works at about a metre a day and refuses to speed up. We talk about selvedges, why she keeps every failed warp in a drawer, and what a cloth knows about the person who made it.',
    chapters: [
      ['0:00', 'A loom with one owner'],
      ['12:40', 'Why the reed decides the rhythm'],
      ['27:15', 'The drawer of failed warps'],
      ['44:50', 'What she has kept'],
    ],
    transcript: [
      ['Mara', 'You said the loom doesn\u2019t like being rushed. Is that the loom, or you?'],
      ['Marguerite', 'Both. If I sit down angry, I can hear it in the beat. The beater comes down hard and the cloth goes tight.'],
      ['Mara', 'So you wait.'],
      ['Marguerite', 'I make tea. Sometimes I go home and come back the next morning. The warp keeps.'],
      ['Mara', 'What have you kept?'],
      ['Marguerite', 'A blanket my mother wove. And the first selvedge I ever got right, which is five centimetres long and ugly to anyone else.'],
    ],
  },
  {
    id: 'listening-to-a-broken-note',
    no: '02',
    title: 'Listening to a Broken Note',
    guest: 'Ewan McCall',
    role: 'Piano tuner and restorer, Aberdeen',
    minutes: 48,
    date: '22 October 2026',
    dateShort: '22 Oct 2026',
    tag: 'Sound',
    note: 'Ewan McCall tunes pianos in churches, school halls and living rooms across the north east of Scotland. He explains how a single flat note led him to a 1911 Bechstein that had been underwater in a cellar, and why he tunes a piano to the room before he tunes it to itself.',
    chapters: [
      ['0:00', 'Forty years of A440'],
      ['9:55', 'What a cracked soundboard sounds like'],
      ['21:30', 'Tuning the room first'],
      ['37:10', 'The Bechstein comes home'],
    ],
    transcript: [
      ['Mara', 'You say a piano is never out of tune. It is in a different tune.'],
      ['Ewan', 'Every room pulls a piano off pitch. The curtains, the radiators, the number of people in the pews. You tune for where you are.'],
      ['Mara', 'And the Bechstein from the cellar?'],
      ['Ewan', 'Three winters to bring it back. The first time I played a chord, one string let go. That is a note you remember.'],
      ['Mara', 'What have you kept?'],
      ['Ewan', 'The broken string. It hangs on the wall above my bench.'],
    ],
  },
  {
    id: 'what-paper-remembers',
    no: '03',
    title: 'What Paper Remembers',
    guest: 'Ines Varela',
    role: 'Book and paper conservator, Lisbon',
    minutes: 61,
    date: '5 November 2026',
    dateShort: '5 Nov 2026',
    tag: 'Archive',
    note: 'Ines Varela repairs books that have been dropped in baths, chewed by dogs and singed at the edge of a 1920s kitchen fire. She walks us through the tools on her bench, the difference between a repair and a disguise, and the one book she has refused to fix.',
    chapters: [
      ['0:00', 'A bench of small brushes'],
      ['14:20', 'Wheat starch and patience'],
      ['29:45', 'A repair is not a disguise'],
      ['49:00', 'The book she turned away'],
    ],
    transcript: [
      ['Mara', 'You don\u2019t try to make the damage disappear.'],
      ['Ines', 'No. A repair should be honest. If you hide it, the next person cannot read what happened to the book.'],
      ['Mara', 'What happened to the book you refused?'],
      ['Ines', 'It was a diary the owner wanted rewritten. He asked me to lift the ink. I said the paper stays as it is, and so does he.'],
      ['Mara', 'What have you kept?'],
      ['Ines', 'A blank sheet from a 1780 account book. It still smells of the shop.'],
    ],
  },
  {
    id: 'the-voice-between-stations',
    no: '04',
    title: 'The Voice Between Stations',
    guest: 'Yusuf Adeyemi',
    role: 'Radio essayist, Lagos',
    minutes: 45,
    date: '19 November 2026',
    dateShort: '19 Nov 2026',
    tag: 'Radio',
    note: 'Yusuf Adeyemi writes and voices four-minute radio essays for a late-night slot: the market at dawn, a taxi that only takes one route, a letter that arrived thirty years late. He talks about writing for the ear, the trick of reading a sentence until it stops sounding like a sentence, and keeping a recorder by the bed.',
    chapters: [
      ['0:00', 'Four minutes is a long time'],
      ['8:50', 'Writing for people who are driving'],
      ['19:35', 'The bedside recorder'],
      ['33:05', 'A sentence that sounds like breathing'],
    ],
    transcript: [
      ['Mara', 'Four minutes. Is that a cage or a comfort?'],
      ['Yusuf', 'A cage that teaches you to pack properly. I cut everything the listener can see for themselves.'],
      ['Mara', 'Do you write at the microphone?'],
      ['Yusuf', 'Never. I read it out loud in the kitchen, and wherever I stumble, that is the sentence that needs work.'],
      ['Mara', 'What have you kept?'],
      ['Yusuf', 'Tapes of my father\u2019s voice. Two cassettes. I have never played them.'],
    ],
  },
  {
    id: 'the-vat-that-never-sleeps',
    no: '05',
    title: 'The Vat That Never Sleeps',
    guest: 'Hana Mori',
    role: 'Indigo dyer, Tokushima',
    minutes: 57,
    date: '3 December 2026',
    dateShort: '3 Dec 2026',
    tag: 'Cloth',
    note: 'Hana Mori tends a living indigo vat that has been fed every day for eleven years. She walks us through the smell, the careful feeding schedule, the ten dips it takes to reach a true blue, and why she talks to the vat when nobody else is in the studio.',
    chapters: [
      ['0:00', 'A vat old enough to have a name'],
      ['11:05', 'Feeding the bacteria'],
      ['26:40', 'Ten dips to true blue'],
      ['45:30', 'Dyeing in the dark'],
    ],
    transcript: [
      ['Mara', 'You feed it every morning. What happens if you miss a day?'],
      ['Hana', 'It sulks. The blue turns grey and flat. You can bring it back with bran and warmth, but it has lost a little depth.'],
      ['Mara', 'And does it have a name?'],
      ['Hana', 'Aoba. Blue leaf. My teacher named it before she gave it to me.'],
      ['Mara', 'What have you kept?'],
      ['Hana', 'A scarf I dyed in the first week. It is a bad blue. I wear it every winter.'],
    ],
  },
  {
    id: 'weather-you-can-hear',
    no: '06',
    title: 'Weather You Can Hear',
    guest: 'Colm Brennan',
    role: 'Field recordist, Donegal',
    minutes: 49,
    date: '17 December 2026',
    dateShort: '17 Dec 2026',
    tag: 'Field notes',
    note: 'Colm Brennan records wind, rain and tide along the coast of Donegal with microphones he waterproofs himself. He plays two recordings of the same bay six weeks apart, explains how he learned to stop cleaning up the sound, and why the best wind he ever caught was recorded from inside a parked car.',
    chapters: [
      ['0:00', 'The bay in October'],
      ['10:35', 'Microphones in sandwich bags'],
      ['22:50', 'Leaving the hiss in'],
      ['38:15', 'The night the wind stopped'],
    ],
    transcript: [
      ['Mara', 'You used to cut out the noise.'],
      ['Colm', 'Everyone does, at first. Then a listener wrote to say the hiss was her childhood, and I stopped.'],
      ['Mara', 'The recording in the car?'],
      ['Colm', 'A gale outside, rain hammering the roof, and the radio still warm. It is the only thing that sounds like waiting.'],
      ['Mara', 'What have you kept?'],
      ['Colm', 'A tape of my daughter singing on the walk home from school. Wind everywhere. I would never clean that one up.'],
    ],
  },
];

export const GUESTS = [
  { name: 'Marguerite Osei', role: 'Handloom weaver', place: 'Kirkcudbright', ep: '01' },
  { name: 'Ewan McCall', role: 'Piano tuner and restorer', place: 'Aberdeen', ep: '02' },
  { name: 'Ines Varela', role: 'Book and paper conservator', place: 'Lisbon', ep: '03' },
  { name: 'Yusuf Adeyemi', role: 'Radio essayist', place: 'Lagos', ep: '04' },
  { name: 'Hana Mori', role: 'Indigo dyer', place: 'Tokushima', ep: '05' },
  { name: 'Colm Brennan', role: 'Field recordist', place: 'Donegal', ep: '06' },
];

export const FORMAT = {
  columns: [
    {
      title: 'The format',
      rows: [
        ['Episode length', '45 to 60 minutes. Long conversations are split into two parts, never cut short.'],
        ['Cadence', 'Every other Thursday. 18 episodes a season.'],
        ['Shape', 'A cold open from the tape, one long conversation, and the closing question: "What have you kept?"'],
        ['Transcripts', 'Full, human-edited transcript with every episode. Free, and never behind an email form.'],
        ['Language', 'English. Phrases in a guest\u2019s first language are left in and translated in the transcript.'],
      ],
    },
    {
      title: 'Recording notes',
      rows: [
        ['Room', 'A converted fabric store on Rose Street, Garnethill, Glasgow, lined with old wool felt.'],
        ['Microphones', 'Two ribbon mics on shock mounts, set about 30 cm apart across a small round table.'],
        ['Signal', 'Recorded flat at 24-bit / 48 kHz. Mixed to -16 LUFS for podcast delivery.'],
        ['Edit', 'Cut for time only. No scripted questions, and answers are never re-recorded.'],
        ['Theme music', 'A 19-second piano loop played and recorded by Ewan McCall (EP 02).'],
        ['Sleeves', 'Letterpress-printed by a different studio each season. Season 3 by Fieldnote Press, Leith.'],
      ],
    },
  ],
};

export const INQUIRY = {
  types: ['Pitch a guest', 'Sponsor an episode', 'Press & syndication', 'Something else'],
  note: 'Tell us who you would like to hear, or what you have in mind. Mara reads every note and replies within two weeks.',
  messageHint: 'A sentence or two about the person, the work, or the partnership.',
  demoNote: 'Template demo: nothing is sent. Connect the form to your inbox or a form service.',
};
