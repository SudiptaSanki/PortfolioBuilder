export const NAV = [
  { id: 'advisory', index: '01', label: 'Advisory', note: '1:1, board prep, offsites' },
  { id: 'notes', index: '02', label: 'Client Notes', note: 'Short essays on the work' },
  { id: 'voices', index: '03', label: 'Voices', note: 'Owners on working together' },
  { id: 'about', index: '04', label: 'About', note: 'Background and approach' },
  { id: 'consult', index: '05', label: 'Private Consultation', note: 'A first conversation, 45 minutes' }
];

export const FORMATS = [
  {
    id: 'founder-advisory',
    index: '01',
    title: '1:1 Founder Advisory',
    tagline: 'A steady thinking partner for the decisions that sit with you alone.',
    meta: 'Six-month engagement',
    cadenceShort: '75 min · every 2 or 4 weeks',
    lede:
      'Most founders I work with are not short on advice. They are short on one person who knows the whole story and has no stake in the room. This is that relationship: a standing conversation about the company, the seat, and the person holding it.',
    workOn: [
      'The CEO seat and what it keeps asking of you',
      'Conversations you have been putting off — a co-founder, a lead, a client',
      'Hiring, letting go, and the shape of the team you actually need',
      'How you spend attention when everything looks urgent',
      'The version of you that the company has outgrown'
    ],
    cadence:
      'A 75-minute session every two or four weeks, by video or voice. Weekday voice-note access between sessions for the small things that will not wait.',
    engagement:
      'Six months to begin. Most people extend for a second or third stretch. Fee shared after the first conversation.',
    fit: 'You are the person everyone brings the hard question to, and you would like somewhere to put it down.'
  },
  {
    id: 'board-prep',
    index: '02',
    title: 'Board Prep',
    tagline: 'Walk into the room with a narrative you can defend and a short list you actually want to cover.',
    meta: '2–4 sessions per meeting',
    cadenceShort: 'Built around your board calendar',
    lede:
      'Board and investor meetings go better when they are a working session rather than a verdict. We build yours that way, starting from the story the numbers tell and the questions you are least looking forward to.',
    workOn: [
      'The opening: what you say in the first five minutes, out loud, in your own words',
      'The numbers story — what moved, why, and what you are doing about it',
      'Two or three real decisions you want the room to weigh in on',
      'Rehearsal of the questions you are dreading, including the ones about you',
      'A one-page pre-read outline you can hand to your team'
    ],
    cadence: 'Two to four sessions across the month before the meeting, plus a short debrief after.',
    engagement:
      'Booked per meeting cycle. Many clients pair it with Founder Advisory; it also works on its own.',
    fit: 'Your board meetings feel like a performance review, and you want them to feel like a working session.'
  },
  {
    id: 'leadership-offsites',
    index: '03',
    title: 'Leadership Offsites',
    tagline: 'A day or two away that ends with decisions, not sticky notes.',
    meta: 'Founder teams of 5–25',
    cadenceShort: 'Planning starts six weeks out',
    lede:
      'I design and facilitate offsites for founder teams who get along fine and still keep circling the same two problems. The agenda is built around the decisions you need to make, not around a list of themes.',
    workOn: [
      'Short interviews with every attendee before the day, including the quiet ones',
      'An agenda anchored on two or three real decisions',
      'Facilitation that keeps the room honest without making anyone the problem',
      'A written summary of what was agreed and who owns the next step',
      'A 60-day follow-up session to see what held'
    ],
    cadence: 'One or two days on site, with a planning call and pre-interviews in the six weeks before.',
    engagement:
      'Priced per engagement; travel outside Mexico City billed at cost. The 60-day follow-up is included.',
    fit: 'Your senior team respects each other and keeps re-litigating the same decision.'
  }
];

export const NOTES = [
  {
    id: 'answer-to-every-question',
    index: 'N.01',
    title: 'The quiet cost of being the answer to every question',
    year: '2026',
    minutes: '4 min',
    dek: 'What happens to a founder who becomes the routing layer for the company.',
    paragraphs: [
      'Somewhere along the way, you became the routing layer for your company. Every ambiguous decision finds its way to your desk. Every disagreement between two people who like each other ends with one of them saying, “Let’s just ask.” It feels efficient, and for a while it is. It also quietly teaches your team that the answer lives somewhere other than their own judgement.',
      'The first thing to go is your mornings. Then the work you actually like. Then the habit of thinking slowly about anything, because the queue does not allow it. The company gets faster at asking and slower at deciding.',
      'One founder I worked with counted the questions that came to him in a single week: forty-one. We sorted them into three piles — pricing, hiring, and an old argument between two departments that had never been named. Nine of them needed him. The rest needed a decision the team already had permission to make, and did not believe it.',
      'The practice is small and uncomfortable: answer the question with a question, then wait. Say, “What would you do?” and mean it. Let one or two things be decided differently from how you would have done it. The cost of that is real, and it is temporary. The cost of staying the answer is a company that cannot move without you.'
    ]
  },
  {
    id: 'board-meetings',
    index: 'N.02',
    title: 'What founders actually want from a board meeting',
    year: '2025',
    minutes: '5 min',
    dek: 'Less approval, more use. A short field guide to changing the room.',
    paragraphs: [
      'Ask a founder what they want from their next board meeting and the honest answer is usually “not to be surprised.” That is a survival wish, not an agenda. Boards are not much use as a jury. They are useful as experienced people who can think with you about the next twelve months.',
      'The shift starts with the pre-read. Most founder decks are a tour of everything that happened, with the difficult question on slide 14. Put the difficult question second. Say, in your own words, what you need from the room before anyone opens a laptop.',
      'Then shorten the list. Three things you actually want discussed, written as questions, beat nine updates. If a topic is informational, write it down and send it; do not spend twenty minutes reading it aloud.',
      'The last part is harder: decide what you will do before the room decides for you. Walk in with a point of view. A board can help you sharpen a plan. It cannot care about the company on your behalf, and it should not be the place where your thinking finally begins.'
    ]
  },
  {
    id: 'saying-no',
    index: 'N.03',
    title: 'Saying no without shrinking',
    year: '2025',
    minutes: '3 min',
    dek: 'For founders who learned that being agreeable was the way to stay safe.',
    paragraphs: [
      'A lot of first-time founders were, once, the person who made everything easy. They said yes to the extra scope, the early meeting, the favor. It worked. So saying no now feels like taking something away from people who liked them exactly as they were.',
      'What changes is less about volume than tone. A clear no said plainly sounds like respect. A soft no wrapped in three reasons sounds like a negotiation, and it invites people to keep pushing until they find the version where you cave.',
      'Try one sentence with a period at the end: “We are not taking that on this quarter.” If it helps, add what you are doing instead. Leave out the apology and the nine-minute explanation. People can handle a boundary; what hurts them is not knowing where you stand.',
      'The founders who get comfortable with this do not become colder. They become easier to work with, because their yes starts to mean something.'
    ]
  }
];

export const VOICES = [
  {
    quote:
      'Camila helped me see that I had been running the company from a place of keeping everyone happy. Six months later, my leadership team runs without me in the room — and they are better for it.',
    name: 'Maya Okafor',
    role: 'Founder & CEO, Halden Studio'
  },
  {
    quote:
      'I stopped dreading board meetings. We walk in with a point of view now, and the room can feel the difference.',
    name: 'Jules Verbeek',
    role: 'CEO, Fathom Labs'
  },
  {
    quote:
      'She asks the question you have been walking around for months, then she waits. That patience changed how I lead.',
    name: 'Priya Raman',
    role: 'Co-founder, Northlight Health'
  }
];

export const ABOUT_FACTS = [
  ['Based in', 'Mexico City, working worldwide'],
  ['Languages', 'English · Español'],
  ['Training', 'Certified professional coach (PCC) · Somatic Experiencing Practitioner'],
  ['Before coaching', 'COO and co-founder, 2007–2019']
];
