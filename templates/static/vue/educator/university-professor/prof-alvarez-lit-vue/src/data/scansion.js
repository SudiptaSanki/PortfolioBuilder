// Scansion Lab data — seven public-domain lines, hand-scored.
// Each syllable: [text, stress (0 = unstressed ˘, 1 = stressed /), wordIndex]
// gaps: syntactic break strength 0..1 after syllable 1, 2, ... n-1.

const mk = (arr) => arr.map(([t, s, w]) => ({ t, s, w }))

export const LINES = [
  {
    id: 'son18',
    author: 'William Shakespeare',
    work: 'Sonnet 18',
    short: 'Sonnet 18',
    seminarId: 'poe-275',
    seminarCode: 'POE 275',
    text: 'Shall I compare thee to a summer’s day?',
    meter: 'Iambic pentameter',
    footSize: 2,
    basePattern: '01',
    syllables: mk([
      ['Shall', 0, 0],
      ['I', 1, 1],
      ['com', 0, 2],
      ['pare', 1, 2],
      ['thee', 0, 3],
      ['to', 1, 4],
      ['a', 0, 5],
      ['sum', 1, 6],
      ['mer’s', 0, 6],
      ['day', 1, 7],
    ]),
    gaps: [
      { b: 0.08 },
      { b: 0.15 },
      { b: 0.05 },
      { b: 0.85 },
      { b: 0.35 },
      { b: 0.1 },
      { b: 0.1 },
      { b: 0.12 },
      { b: 0.45 },
    ],
    gloss: 'The cleanest pentameter in the sequence: five iambs, no substitution, and a syntax that pauses exactly where we expect.',
  },
  {
    id: 'son130',
    author: 'William Shakespeare',
    work: 'Sonnet 130',
    short: 'Sonnet 130',
    seminarId: 'poe-275',
    seminarCode: 'POE 275',
    text: 'My mistress’ eyes are nothing like the sun',
    meter: 'Iambic pentameter',
    footSize: 2,
    basePattern: '01',
    syllables: mk([
      ['My', 0, 0],
      ['mis', 1, 1],
      ['tress’', 0, 1],
      ['eyes', 1, 2],
      ['are', 0, 3],
      ['no', 1, 4],
      ['thing', 0, 4],
      ['like', 1, 5],
      ['the', 0, 6],
      ['sun', 1, 7],
    ]),
    gaps: [
      { b: 0.2 },
      { b: 0.04 },
      { b: 0.35 },
      { b: 0.85 },
      { b: 0.15 },
      { b: 0.04 },
      { b: 0.5 },
      { b: 0.22 },
      { b: 0.12 },
    ],
    gloss: 'Five iambs carrying an anti-love-poem: the meter stays silky while the vocabulary refuses every cliché.',
  },
  {
    id: 'son116',
    author: 'William Shakespeare',
    work: 'Sonnet 116',
    short: 'Sonnet 116',
    seminarId: 'poe-275',
    seminarCode: 'POE 275',
    text: 'Let me not to the marriage of true minds',
    meter: 'Iambic pentameter',
    footSize: 2,
    basePattern: '01',
    syllables: mk([
      ['Let', 1, 0],
      ['me', 0, 1],
      ['not', 1, 2],
      ['to', 0, 3],
      ['the', 0, 4],
      ['mar', 1, 5],
      ['riage', 0, 5],
      ['of', 0, 6],
      ['true', 1, 7],
      ['minds', 1, 8],
    ]),
    gaps: [
      { b: 0.15 },
      { b: 0.2 },
      { b: 0.55 },
      { b: 0.2 },
      { b: 0.05 },
      { b: 0.03 },
      { b: 0.12 },
      { b: 0.1 },
      { b: 0.25 },
    ],
    gloss: 'A famously rough line: two trochees to open, a pyrrhic in the middle, and a spondee at the end that lands like a door closing.',
  },
  {
    id: 'browning43',
    author: 'Elizabeth Barrett Browning',
    work: 'Sonnet 43',
    short: 'Sonnet 43',
    seminarId: 'poe-275',
    seminarCode: 'POE 275',
    text: 'How do I love thee? Let me count the ways.',
    meter: 'Iambic pentameter',
    footSize: 2,
    basePattern: '01',
    syllables: mk([
      ['How', 1, 0],
      ['do', 0, 1],
      ['I', 0, 2],
      ['love', 1, 3],
      ['thee', 0, 4],
      ['Let', 1, 5],
      ['me', 0, 6],
      ['count', 1, 7],
      ['the', 0, 8],
      ['ways', 1, 9],
    ]),
    gaps: [
      { b: 0.15 },
      { b: 0.1 },
      { b: 0.1 },
      { b: 0.2 },
      { b: 0.95 },
      { b: 0.2 },
      { b: 0.15 },
      { b: 0.15 },
      { b: 0.05 },
    ],
    gloss: 'One trochaic inversion at the door, then four iambs — and a question that breaks the line exactly at its midpoint.',
  },
  {
    id: 'frostWoods',
    author: 'Robert Frost',
    work: 'Stopping by Woods on a Snowy Evening',
    short: 'Stopping by Woods',
    seminarId: 'poe-210',
    seminarCode: 'POE 210',
    text: 'The woods are lovely, dark and deep',
    meter: 'Iambic tetrameter',
    footSize: 2,
    basePattern: '01',
    syllables: mk([
      ['The', 0, 0],
      ['woods', 1, 1],
      ['are', 0, 2],
      ['love', 1, 3],
      ['ly', 0, 3],
      ['dark', 1, 4],
      ['and', 0, 5],
      ['deep', 1, 6],
    ]),
    gaps: [
      { b: 0.1 },
      { b: 0.2 },
      { b: 0.1 },
      { b: 0.03 },
      { b: 0.6 },
      { b: 0.45 },
      { b: 0.05 },
    ],
    gloss: 'Four iambs, each one a step further into the trees; the comma after “lovely” invites a pause off the centre.',
  },
  {
    id: 'blakeTyger',
    author: 'William Blake',
    work: 'The Tyger',
    short: 'The Tyger',
    seminarId: 'poe-210',
    seminarCode: 'POE 210',
    text: 'Tyger Tyger, burning bright',
    meter: 'Trochaic tetrameter, catalectic',
    footSize: 2,
    basePattern: '10',
    syllables: mk([
      ['Ty', 1, 0],
      ['ger', 0, 0],
      ['Ty', 1, 1],
      ['ger', 0, 1],
      ['burn', 1, 2],
      ['ing', 0, 2],
      ['bright', 1, 3],
    ]),
    gaps: [
      { b: 0.03 },
      { b: 0.7 },
      { b: 0.03 },
      { b: 0.3 },
      { b: 0.03 },
      { b: 0.25 },
    ],
    gloss: 'Three falling feet and a single hammer-blow: the line ends one syllable short on purpose, and that is the sound of the hammer.',
  },
  {
    id: 'dickinsonDeath',
    author: 'Emily Dickinson',
    work: 'Because I could not stop for Death',
    short: 'Because I could not stop',
    seminarId: 'poe-210',
    seminarCode: 'POE 210',
    text: 'Because I could not stop for Death',
    meter: 'Iambic tetrameter',
    footSize: 2,
    basePattern: '01',
    syllables: mk([
      ['Be', 0, 0],
      ['cause', 1, 0],
      ['I', 0, 1],
      ['could', 1, 2],
      ['not', 0, 3],
      ['stop', 1, 4],
      ['for', 0, 5],
      ['Death', 1, 6],
    ]),
    gaps: [
      { b: 0.03 },
      { b: 0.15 },
      { b: 0.15 },
      { b: 0.2 },
      { b: 0.3 },
      { b: 0.4 },
      { b: 0.15 },
    ],
    gloss: 'A carriage-ride in iambs: four even feet, and a caesura that only opens near the end, where the sentence finally stops.',
  },
].map((line) => ({
  ...line,
  naturalGap: (() => {
    let best = 0
    line.gaps.forEach((g, i) => {
      if (g.b > line.gaps[best].b) best = i
    })
    return best + 1
  })(),
}))

export function footName(pattern) {
  if (pattern.length === 1) return 'catalectic'
  const names = {
    '01': 'iamb',
    '10': 'trochee',
    '11': 'spondee',
    '00': 'pyrrhic',
    '100': 'dactyl',
    '001': 'anapest',
    '010': 'amphibrach',
  }
  return names[pattern] || 'mixed'
}

export function scanLine(line) {
  const feet = []
  const syls = line.syllables
  for (let i = 0; i < syls.length; i += line.footSize) {
    const slice = syls.slice(i, i + line.footSize)
    const pattern = slice.map((s) => s.s).join('')
    feet.push({
      index: feet.length,
      start: i,
      len: slice.length,
      pattern,
      name: footName(pattern),
      complete: slice.length === line.footSize,
    })
  }
  const substitutions = feet.filter((f) => f.complete && f.pattern !== line.basePattern).length
  const stresses = syls.filter((s) => s.s === 1).length
  return { feet, substitutions, stresses }
}

// Tension rises when the pause drifts away from the midline AND when the
// syntax does not really want to break there.
export function tensionAt(line, gap) {
  const n = line.syllables.length
  const mid = n / 2
  const dist = Math.abs(gap - mid) / mid
  const brk = line.gaps[gap - 1] ? line.gaps[gap - 1].b : 0.5
  return Math.max(0, Math.min(100, Math.round(100 * (0.62 * dist + 0.38 * (1 - brk)))))
}

export function tensionBand(t) {
  if (t <= 25)
    return {
      key: 'restful',
      label: 'Restful',
      note: 'The pause sits near the midline and the syntax agrees: the line can breathe here without strain.',
    }
  if (t <= 50)
    return {
      key: 'leaning',
      label: 'Leaning',
      note: 'The pause pulls a little off centre. The line still holds, but you can feel it leaning on the next word.',
    }
  if (t <= 75)
    return {
      key: 'strained',
      label: 'Strained',
      note: 'Away from the midpoint and against the grain of the sentence: the pause tugs, and the meter has to carry the weight.',
    }
  return {
    key: 'unbridled',
    label: 'Unbridled',
    note: 'A pause near the edge with no syntactic break to rest on — the line tips forward and spills into the next.',
  }
}

export const LIGHTING_PRESETS = [
  {
    id: 'lamp',
    name: 'Lamp-light',
    clock: '22:40',
    kelvin: 2700,
    lux: 90,
    cri: 98,
    filter: 'brightness(0.78) saturate(1.12) sepia(0.28) contrast(1.06)',
    overlay: 'radial-gradient(ellipse at 62% 34%, rgba(255, 178, 92, 0.48), transparent 60%)',
    shade: 'linear-gradient(180deg, rgba(16,18,24,0.15), rgba(16,18,24,0.55))',
    note: 'A close pool of amber on the page while the room falls away. Good for one hour of close reading; hard on the eyes after two.',
  },
  {
    id: 'morning',
    name: 'Morning archive',
    clock: '08:15',
    kelvin: 5600,
    lux: 720,
    cri: 96,
    filter: 'brightness(1.1) saturate(0.95) contrast(1.02)',
    overlay: 'linear-gradient(115deg, rgba(214, 232, 255, 0.4), transparent 62%)',
    shade: 'linear-gradient(180deg, rgba(16,18,24,0.05), rgba(16,18,24,0.25))',
    note: 'Cool north-window light across the desk — even, wakeful, almost shadowless. The hour archivists ask for.',
  },
  {
    id: 'overcast',
    name: 'Overcast seminar',
    clock: '14:00',
    kelvin: 6500,
    lux: 430,
    cri: 94,
    filter: 'brightness(0.92) saturate(0.75) contrast(0.96)',
    overlay: 'linear-gradient(180deg, rgba(148, 163, 184, 0.3), rgba(16, 18, 24, 0.28))',
    shade: 'linear-gradient(180deg, rgba(16,18,24,0.12), rgba(16,18,24,0.35))',
    note: 'Flat, grey, democratic light for twelve readers around a table. No lamp is anyone’s favourite; every face is legible.',
  },
  {
    id: 'candle',
    name: 'Candle study',
    clock: '00:10',
    kelvin: 1900,
    lux: 32,
    cri: 82,
    filter: 'brightness(0.62) saturate(1.25) sepia(0.42) contrast(1.12)',
    overlay: 'radial-gradient(ellipse at 38% 66%, rgba(255, 120, 40, 0.58), transparent 52%)',
    shade: 'linear-gradient(180deg, rgba(16,18,24,0.3), rgba(16,18,24,0.62))',
    note: 'One flame, a small circle of legibility, and everything the page does not need kept in shadow.',
  },
]
