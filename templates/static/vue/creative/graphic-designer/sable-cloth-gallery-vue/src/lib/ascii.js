// A compact 3 × 5 ASCII font for the studio telemetry's "ASCII reveal" mode.
// Only the glyphs the telemetry needs, so the bundle stays tiny. Every glyph is
// five rows of three characters; `#` is ink and `.` is empty paper.
const G = {
  '0': ['###', '#.#', '#.#', '#.#', '###'],
  '1': ['.#.', '##.', '.#.', '.#.', '###'],
  '2': ['###', '..#', '###', '#..', '###'],
  '3': ['###', '..#', '###', '..#', '###'],
  '4': ['#.#', '#.#', '###', '..#', '..#'],
  '5': ['###', '#..', '###', '..#', '###'],
  '6': ['###', '#..', '###', '#.#', '###'],
  '7': ['###', '..#', '..#', '..#', '..#'],
  '8': ['###', '#.#', '###', '#.#', '###'],
  '9': ['###', '#.#', '###', '..#', '###'],
  A: ['###', '#.#', '###', '#.#', '#.#'],
  B: ['##.', '#.#', '##.', '#.#', '##.'],
  C: ['###', '#..', '#..', '#..', '###'],
  D: ['##.', '#.#', '#.#', '#.#', '##.'],
  E: ['###', '#..', '##.', '#..', '###'],
  F: ['###', '#..', '##.', '#..', '#..'],
  G: ['###', '#..', '#.#', '#.#', '###'],
  H: ['#.#', '#.#', '###', '#.#', '#.#'],
  I: ['###', '.#.', '.#.', '.#.', '###'],
  J: ['..#', '..#', '..#', '#.#', '###'],
  K: ['#.#', '#.#', '##.', '#.#', '#.#'],
  L: ['#..', '#..', '#..', '#..', '###'],
  M: ['#.#', '###', '###', '#.#', '#.#'],
  N: ['#.#', '##.', '#.#', '#.#', '#.#'],
  O: ['###', '#.#', '#.#', '#.#', '###'],
  P: ['###', '#.#', '###', '#..', '#..'],
  Q: ['###', '#.#', '#.#', '###', '..#'],
  R: ['###', '#.#', '##.', '#.#', '#.#'],
  S: ['###', '#..', '###', '..#', '###'],
  T: ['###', '.#.', '.#.', '.#.', '.#.'],
  U: ['#.#', '#.#', '#.#', '#.#', '###'],
  V: ['#.#', '#.#', '#.#', '#.#', '.#.'],
  W: ['#.#', '#.#', '###', '###', '#.#'],
  X: ['#.#', '#.#', '.#.', '#.#', '#.#'],
  Y: ['#.#', '#.#', '.#.', '.#.', '.#.'],
  Z: ['###', '..#', '.#.', '#..', '###'],
  '.': ['...', '...', '...', '...', '.#.'],
  ':': ['...', '.#.', '...', '.#.', '...'],
  '%': ['#.#', '..#', '.#.', '#..', '#.#'],
  '/': ['..#', '..#', '.#.', '#..', '#..'],
  '-': ['...', '...', '###', '...', '...'],
  '+': ['...', '.#.', '###', '.#.', '...'],
  '=': ['...', '###', '...', '###', '...'],
  '°': ['.#.', '#.#', '.#.', '...', '...'],
  '·': ['...', '...', '.#.', '...', '...'],
  ' ': ['...', '...', '...', '...', '...'],
}

// Returns five rows of text rendered in the ASCII font. Unknown glyphs fall back
// to a small hollow box so a readout never breaks the layout.
export function asciiRows(text, gap = 1) {
  const rows = ['', '', '', '', '']
  const str = String(text).toUpperCase()
  for (let i = 0; i < str.length; i++) {
    const glyph = G[str[i]] || ['###', '#.#', '#.#', '#.#', '###']
    for (let r = 0; r < 5; r++) {
      rows[r] += (i ? ' '.repeat(gap) : '') + glyph[r]
    }
  }
  return rows
}

// A small column chart drawn entirely in characters. Values are scaled against
// `max`; each column is two characters wide with one space between columns.
export function asciiBars(values, max = 6) {
  const cap = Math.max(1, ...values)
  const rows = []
  for (let r = max; r >= 1; r--) {
    let line = ''
    for (let i = 0; i < values.length; i++) {
      const on = values[i] / cap >= r / max - 0.0001
      line += (on ? '##' : '..') + (i < values.length - 1 ? ' ' : '')
    }
    rows.push(line)
  }
  return rows
}

// A glyph noise character for the reveal scramble.
const NOISE = '01#%&/\\<>+=*'
export function noiseChar(i) {
  return NOISE[(i * 7 + 3) % NOISE.length]
}
