/* Signal & Noise — all copy lives here. Every name, show and episode is fictional. */

export const SHOW = {
  name: 'Signal & Noise',
  short: 'S&N',
  tagline: 'Two microphones, one honest hour.',
  host: 'Theo Marchetti',
  hostRole: 'Host',
  season: 4,
  email: 'studio@signalandnoise.fm',
  studio: 'Studio B, a converted printworks on Quarry Street',
  schedule: 'Every other Thursday',
  heroReply: 'Yes',
  heroDisplay: 'Absolutely'
};

export const NAV = [
  { id: 'host', no: '01', label: 'The host' },
  { id: 'episodes', no: '02', label: 'Episodes' },
  { id: 'guests', no: '03', label: 'Guests' },
  { id: 'format', no: '04', label: 'The format' },
  { id: 'inquire', no: '05', label: 'Inquire' }
];

export const EPISODES = [
  {
    no: 14,
    season: 4,
    date: '18 Dec 2026',
    duration: 62,
    title: 'Salt, Smoke, and Patience',
    guest: 'Mei Solano',
    role: 'Chef and author of The Long Simmer',
    note: 'Mei runs a fourteen-seat counter kitchen and still tastes every stock herself. She talks about the first menu she got wrong, why she keeps a notebook of failures by the pass, and what a cook learns in the ten quiet minutes before service.',
    chapters: [
      ['0:00', 'Cold open — the ten quiet minutes'],
      ['0:06', 'One burner, one pot, one rule'],
      ['0:24', 'The menu she got wrong'],
      ['0:49', 'What she tells new cooks']
    ],
    transcript: [
      ['Theo', 'You told me the kitchen is loudest when nobody is talking. What does that mean at six o’clock?'],
      ['Mei', 'It means the room is about to decide something. You can hear it in the pans. Nobody is asking me a question yet.'],
      ['Theo', 'And you do not step in.'],
      ['Mei', 'Not until someone looks at the clock twice. Then they already know. They just want company.'],
      ['Theo', 'So your first menu — what was wrong with it?'],
      ['Mei', 'It was a wish list. Twelve dishes I had eaten somewhere else. I had not cooked a single one a hundred times.'],
      ['Theo', 'How did you find out?'],
      ['Mei', 'Nobody came back. Not one table asked for the second thing. That is feedback you can trust.']
    ]
  },
  {
    no: 13,
    season: 4,
    date: '4 Dec 2026',
    duration: 54,
    title: 'What the Wood Wants',
    guest: 'Dagny Holt',
    role: 'Violin maker',
    note: 'Dagny works alone in a workshop that smells of spruce and spirit varnish. We talk about the plate that takes a year to finish, saying no to musicians who ask for a loud instrument, and why she never builds a violin for herself.',
    chapters: [
      ['0:00', 'Cold open — a plane pulled across spruce'],
      ['0:05', 'Why the back comes first'],
      ['0:21', 'Loud is the wrong question'],
      ['0:42', 'The violin she never finished']
    ],
    transcript: [
      ['Theo', 'You say a violin is not finished when you varnish it. When is it finished?'],
      ['Dagny', 'Three winters later, when the owner comes back for the first tuning and forgets to mention it is new.'],
      ['Theo', 'You mean they stop being careful with it.'],
      ['Dagny', 'They stop handling it like a museum object. They bring it to a pub. That is the day my work is done.'],
      ['Theo', 'And the instrument you never finished?'],
      ['Dagny', 'I set the back on the bench and looked at it and felt no need to hear it. It is still there. I am not sorry.']
    ]
  },
  {
    no: 12,
    season: 4,
    date: '20 Nov 2026',
    duration: 68,
    title: 'The Quiet Between Alarms',
    guest: 'Arun Bhat',
    role: 'Emergency nurse',
    note: 'Arun has spent eleven years on the night shift in a county emergency department. He describes how a ward decides who is most urgent without saying a word aloud, what he keeps in his locker, and the short conversation he has with every first-year nurse at the start of their second month.',
    chapters: [
      ['0:00', 'Cold open — 3:40 a.m. in triage'],
      ['0:08', 'Reading a room in ten seconds'],
      ['0:27', 'The locker with three things in it'],
      ['0:55', 'What he tells new nurses']
    ],
    transcript: [
      ['Theo', 'You said nobody raises their voice on a good night. What is a bad night like, then?'],
      ['Arun', 'Quiet. Too quiet. Everyone is looking at the same door. That is how I know before I know.'],
      ['Theo', 'You read the staff, not the monitors.'],
      ['Arun', 'The monitors are late. They have to be. A person is usually wrong for a while before the machine admits it.'],
      ['Theo', 'What do you tell the new nurses?'],
      ['Arun', 'Drink something before your shift, not during it. And when you need help, ask early enough to be useful.']
    ]
  },
  {
    no: 11,
    season: 4,
    date: '6 Nov 2026',
    duration: 47,
    title: 'A Letter That Says Nothing',
    guest: 'Lucia Ferrante',
    role: 'Type designer',
    note: 'Lucia draws letterforms for a living and spends most of her day looking at the space between them. She explains why the best lowercase letters disappear on the page, how she spots a bad ampersand from a moving train, and why she keeps an old set of road signs in her studio for reference.',
    chapters: [
      ['0:00', 'Cold open — a lowercase g, drawn badly on purpose'],
      ['0:04', 'Looking at the space, not the letter'],
      ['0:19', 'The ampersand test'],
      ['0:39', 'Road signs and other accidents']
    ],
    transcript: [
      ['Theo', 'When you look at a page, what do you see first?'],
      ['Lucia', 'The gaps. If the gaps are uneven, the words start to whisper at me.'],
      ['Theo', 'Whisper how?'],
      ['Lucia', 'Like a chair with one short leg. You cannot say what is wrong from across the room. You just know it rocks.'],
      ['Theo', 'You keep road signs in your studio. Why those?'],
      ['Lucia', 'Because a road sign has one job and no budget for vanity. And the person who made it was probably in a hurry.']
    ]
  },
  {
    no: 10,
    season: 4,
    date: '23 Oct 2026',
    duration: 60,
    title: 'Counting What You Can’t See',
    guest: 'Sam Ochieng',
    role: 'Urban field biologist',
    note: 'Sam counts bats under bridges, in church roofs and above car parks. He walks us through one night on the river path with a detector that turns echoes into clicks, and argues that a city can be measured by which animals stay when the lights come on.',
    chapters: [
      ['0:00', 'Cold open — clicks over a bridge'],
      ['0:07', 'How to count something that moves in the dark'],
      ['0:28', 'The church that keeps its roof open'],
      ['0:50', 'What cities let stay']
    ],
    transcript: [
      ['Theo', 'You do not see them at all. So what does the detector give you?'],
      ['Sam', 'A name, if I am lucky. Each species calls in its own little accent. After a few years you know them like voices in a hallway.'],
      ['Theo', 'And if the count is low?'],
      ['Sam', 'Then I ask the building what changed. A new light, a closed gap, a roofer who did not know. Usually it is something small.'],
      ['Theo', 'You never argue that the animals are worth more than the building.'],
      ['Sam', 'I argue the building is already theirs. We are just deciding whether to leave the door open.']
    ]
  },
  {
    no: 9,
    season: 4,
    date: '9 Oct 2026',
    duration: 73,
    title: 'The Meeting After the Meeting',
    guest: 'Priya Raman',
    role: 'Union organizer',
    note: 'Priya has organized laundry workers, warehouse staff and a hospital canteen. She talks about the vote that fails by two, the months spent in car parks listening, and the lesson she repeats to every committee: a contract is the least a group can agree on, not the most.',
    chapters: [
      ['0:00', 'Cold open — a car park at 5 a.m.'],
      ['0:09', 'Listening before the vote'],
      ['0:31', 'Losing by two'],
      ['0:58', 'What a contract actually says']
    ],
    transcript: [
      ['Theo', 'What is the first thing you ask people when you meet them?'],
      ['Priya', 'What did they tell you was not possible. Then I ask who told them.'],
      ['Theo', 'And the answer is usually a manager?'],
      ['Priya', 'Usually it is nobody. It is just the way the place is. Those are the hardest to move.'],
      ['Theo', 'You lost a vote by two. What did you do the next morning?'],
      ['Priya', 'I went back to the same car park with better coffee. That was the whole plan. It worked a year later.']
    ]
  }
];

export const GUESTS = EPISODES.map((e) => ({
  name: e.guest,
  role: e.role,
  episodeNo: e.no,
  episodeTitle: e.title
}));

export const FORMAT_ROWS = [
  ['Format', 'Two microphones, one guest, no clip reel in the middle'],
  ['Runtime', '45 to 75 minutes, released every other Thursday'],
  ['Recorded', 'Studio B, a converted printworks on Quarry Street'],
  ['Language', 'English. Translations stay in the episode where the guest gives them'],
  ['Editing', 'Trimmed for time and clarity. Nothing is cut to make a disagreement'],
  ['Sponsorship', 'One host-read spot before the midpoint. No inserted ad breaks']
];

export const INQUIRY_TYPES = [
  { id: 'guest', label: 'Guest pitch', hint: 'Someone you would like to hear on the show.' },
  { id: 'sponsor', label: 'Sponsorship', hint: 'One host-read spot, read by Theo.' },
  { id: 'press', label: 'Press or syndication', hint: 'Reprints, radio, classrooms.' }
];

export const PREVIEW_BARS = 52;
export const PREVIEW_SECONDS = 20;
