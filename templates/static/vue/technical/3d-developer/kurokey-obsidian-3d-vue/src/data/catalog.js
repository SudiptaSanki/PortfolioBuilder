// KuroKey Studio — demo catalogue data (fictional workshop, original copy).
// Everything the page renders lives here so it can be swapped for real stock.

export const NAV_LINKS = [
  { label: 'Editions', href: '#editions' },
  { label: 'Switches', href: '#switches' },
  { label: 'Craft', href: '#craft' },
  { label: 'Commission', href: '#commission' },
]

export const STUDIO_EMAIL = 'hello@kurokey.studio'

export const BACKLIGHT_MODES = [
  { id: 'ice', label: 'Ice', hex: '#38BDF8' },
  { id: 'amber', label: 'Amber', hex: '#FFB454' },
  { id: 'off', label: 'Off', hex: '#D5DBE6' },
]

// ---------------------------------------------------------------------------
// Orthographic key layouts used by the <EditionLayout> SVG drawings.
// A key is [label, width]; a null label is a spacer. Widths are in key units.
// ---------------------------------------------------------------------------
export const LAYOUTS = {
  k65: {
    width: 15,
    rows: [
      [['esc', 1], ['1', 1], ['2', 1], ['3', 1], ['4', 1], ['5', 1], ['6', 1], ['7', 1], ['8', 1], ['9', 1], ['0', 1], ['-', 1], ['=', 1], ['bksp', 2]],
      [['tab', 1.5], ['q', 1], ['w', 1], ['e', 1], ['r', 1], ['t', 1], ['y', 1], ['u', 1], ['i', 1], ['o', 1], ['p', 1], ['[', 1], [']', 1], ['\\', 1.5]],
      [['caps', 1.75], ['a', 1], ['s', 1], ['d', 1], ['f', 1], ['g', 1], ['h', 1], ['j', 1], ['k', 1], ['l', 1], [';', 1], ["'", 1], ['enter', 2.25]],
      [['shift', 2.25], ['z', 1], ['x', 1], ['c', 1], ['v', 1], ['b', 1], ['n', 1], ['m', 1], [',', 1], ['.', 1], ['/', 1], ['shift', 1.75], ['up', 1]],
      [['ctrl', 1.25], ['win', 1.25], ['alt', 1.25], ['space', 6.25], ['alt', 1], ['fn', 1], ['left', 1], ['down', 1], ['right', 1]],
    ],
  },
  k75: {
    width: 16,
    rows: [
      [['esc', 1], [null, 0.25], ['F1', 1], ['F2', 1], ['F3', 1], ['F4', 1], [null, 0.25], ['F5', 1], ['F6', 1], ['F7', 1], ['F8', 1], [null, 0.25], ['F9', 1], ['F10', 1], ['F11', 1], ['F12', 1], [null, 0.25], ['prt', 1], ['del', 1]],
      [['~', 1], ['1', 1], ['2', 1], ['3', 1], ['4', 1], ['5', 1], ['6', 1], ['7', 1], ['8', 1], ['9', 1], ['0', 1], ['-', 1], ['=', 1], ['bksp', 2], ['pgup', 1]],
      [['tab', 1.5], ['q', 1], ['w', 1], ['e', 1], ['r', 1], ['t', 1], ['y', 1], ['u', 1], ['i', 1], ['o', 1], ['p', 1], ['[', 1], [']', 1], ['\\', 1.5], ['pgdn', 1]],
      [['caps', 1.75], ['a', 1], ['s', 1], ['d', 1], ['f', 1], ['g', 1], ['h', 1], ['j', 1], ['k', 1], ['l', 1], [';', 1], ["'", 1], ['enter', 2.25], ['home', 1]],
      [['shift', 2.25], ['z', 1], ['x', 1], ['c', 1], ['v', 1], ['b', 1], ['n', 1], ['m', 1], [',', 1], ['.', 1], ['/', 1], ['shift', 1.75], ['up', 1], ['end', 1]],
      [['ctrl', 1.25], ['win', 1.25], ['alt', 1.25], ['space', 6.25], ['alt', 1], ['fn', 1], ['ctrl', 1], ['left', 1], ['down', 1], ['right', 1]],
    ],
  },
  k40: {
    width: 13,
    rows: [
      [['esc', 1], ['q', 1], ['w', 1], ['e', 1], ['r', 1], ['t', 1], ['y', 1], ['u', 1], ['i', 1], ['o', 1], ['p', 1], ['bksp', 2]],
      [['tab', 1.5], ['a', 1], ['s', 1], ['d', 1], ['f', 1], ['g', 1], ['h', 1], ['j', 1], ['k', 1], ['l', 1], ['enter', 2.5]],
      [['shift', 1.75], ['z', 1], ['x', 1], ['c', 1], ['v', 1], ['b', 1], ['n', 1], ['m', 1], [',', 1], ['.', 1], ['/', 1], ['shift', 1.25]],
      [['ctrl', 1.25], ['win', 1], ['alt', 1.25], ['space', 5.5], ['fn', 1], ['left', 1], ['down', 1], ['right', 1]],
    ],
  },
  k80: {
    width: 18.25,
    rows: [
      [['esc', 1], [null, 0.5], ['F1', 1], ['F2', 1], ['F3', 1], ['F4', 1], [null, 0.5], ['F5', 1], ['F6', 1], ['F7', 1], ['F8', 1], [null, 0.5], ['F9', 1], ['F10', 1], ['F11', 1], ['F12', 1], [null, 0.75], ['prt', 1], ['scr', 1], ['pause', 1]],
      [['~', 1], ['1', 1], ['2', 1], ['3', 1], ['4', 1], ['5', 1], ['6', 1], ['7', 1], ['8', 1], ['9', 1], ['0', 1], ['-', 1], ['=', 1], ['bksp', 2], [null, 0.25], ['ins', 1], ['home', 1], ['pgup', 1]],
      [['tab', 1.5], ['q', 1], ['w', 1], ['e', 1], ['r', 1], ['t', 1], ['y', 1], ['u', 1], ['i', 1], ['o', 1], ['p', 1], ['[', 1], [']', 1], ['\\', 1.5], [null, 0.25], ['del', 1], ['end', 1], ['pgdn', 1]],
      [['caps', 1.75], ['a', 1], ['s', 1], ['d', 1], ['f', 1], ['g', 1], ['h', 1], ['j', 1], ['k', 1], ['l', 1], [';', 1], ["'", 1], ['enter', 2.25]],
      [['shift', 2.25], ['z', 1], ['x', 1], ['c', 1], ['v', 1], ['b', 1], ['n', 1], ['m', 1], [',', 1], ['.', 1], ['/', 1], ['shift', 2.75], [null, 0.25], [null, 1], ['up', 1], [null, 1]],
      [['ctrl', 1.25], ['win', 1.25], ['alt', 1.25], ['space', 6.25], ['alt', 1.25], ['fn', 1.25], ['menu', 1.25], ['ctrl', 1.25], [null, 0.25], ['left', 1], ['down', 1], ['right', 1]],
    ],
  },
}

// ---------------------------------------------------------------------------
// The 3D hero's 65% layout. `code` is the physical KeyboardEvent.code so a real
// keyboard maps 1:1 onto the keycaps. [code, legend, width]
// ---------------------------------------------------------------------------
export const HERO_LAYOUT = [
  [['Backquote', 'esc', 1], ['Digit1', '1', 1], ['Digit2', '2', 1], ['Digit3', '3', 1], ['Digit4', '4', 1], ['Digit5', '5', 1], ['Digit6', '6', 1], ['Digit7', '7', 1], ['Digit8', '8', 1], ['Digit9', '9', 1], ['Digit0', '0', 1], ['Minus', '-', 1], ['Equal', '=', 1], ['Backspace', 'bksp', 2]],
  [['Tab', 'tab', 1.5], ['KeyQ', 'q', 1], ['KeyW', 'w', 1], ['KeyE', 'e', 1], ['KeyR', 'r', 1], ['KeyT', 't', 1], ['KeyY', 'y', 1], ['KeyU', 'u', 1], ['KeyI', 'i', 1], ['KeyO', 'o', 1], ['KeyP', 'p', 1], ['BracketLeft', '[', 1], ['BracketRight', ']', 1], ['Backslash', '\\', 1.5]],
  [['CapsLock', 'caps', 1.75], ['KeyA', 'a', 1], ['KeyS', 's', 1], ['KeyD', 'd', 1], ['KeyF', 'f', 1], ['KeyG', 'g', 1], ['KeyH', 'h', 1], ['KeyJ', 'j', 1], ['KeyK', 'k', 1], ['KeyL', 'l', 1], ['Semicolon', ';', 1], ['Quote', "'", 1], ['Enter', 'enter', 2.25]],
  [['ShiftLeft', 'shift', 2.25], ['KeyZ', 'z', 1], ['KeyX', 'x', 1], ['KeyC', 'c', 1], ['KeyV', 'v', 1], ['KeyB', 'b', 1], ['KeyN', 'n', 1], ['KeyM', 'm', 1], ['Comma', ',', 1], ['Period', '.', 1], ['Slash', '/', 1], ['ShiftRight', 'shift', 1.75], ['ArrowUp', '↑', 1]],
  [['ControlLeft', 'ctrl', 1.25], ['MetaLeft', 'win', 1.25], ['AltLeft', 'alt', 1.25], ['Space', '', 6.25], ['AltRight', 'alt', 1], ['Fn', 'fn', 1], ['ArrowLeft', '←', 1], ['ArrowDown', '↓', 1], ['ArrowRight', '→', 1]],
]

// ---------------------------------------------------------------------------
// Editions — four boards, each selling a different reason to own a KuroKey.
// ---------------------------------------------------------------------------
export const EDITIONS = [
  {
    id: 'k65-obsidian',
    name: 'K65 Obsidian',
    sort: 'K65',
    layoutKey: 'k65',
    tagline: 'The 65% that started the workshop.',
    blurb:
      'Our first board and still the one we reach for. Smoked glass caps on a raw-chamfered aluminum case, tuned for a low, even thock that stays quiet in an open studio.',
    price: 489,
    specs: {
      Layout: '65% — 63 keys',
      Plate: 'POM, 1.5 mm',
      Mount: 'Gasket — eight silicone strips',
      Acoustics: 'Deep, dampened thock',
      Finish: 'Smoked borosilicate caps, raw chamfer',
      Weight: '1.18 kg',
      Lead: '3–4 weeks',
      Switches: 'Graphite T1, Glass L1 or Frost S1',
    },
    goodFor: 'Writers and developers who want the function row without giving up desk space.',
    includes: ['Machined 6063 aluminum case', '63 cast glass keycaps', 'Lubed stabilisers and springs', 'Braided USB-C cable, 1.8 m', 'Travel sleeve and key puller'],
    accent: '#38BDF8',
  },
  {
    id: 'k75-frosted',
    name: 'K75 Frosted',
    sort: 'K75',
    layoutKey: 'k75',
    tagline: 'A little more air, a little more board.',
    blurb:
      'Frosted glass caps scatter the backlight into a soft halo, and an FR4 plate lightens the note. The 75% keeps the function row and puts Page Up and Down within reach.',
    price: 559,
    specs: {
      Layout: '75% — 83 keys',
      Plate: 'FR4, 1.6 mm',
      Mount: 'Gasket — silicone socks',
      Acoustics: 'Soft clack, airy top end',
      Finish: 'Frosted glass caps, bead-blasted aluminum',
      Weight: '1.42 kg',
      Lead: '4 weeks',
      Switches: 'Graphite T1, Glass L1 or Frost S1',
    },
    goodFor: 'Anyone who spreads sheets across their desk and wants the navigation keys back.',
    includes: ['Machined 6063 aluminum case', '83 frosted glass keycaps', 'Lubed stabilisers and springs', 'Braided USB-C cable, 1.8 m', 'Travel sleeve and key puller'],
    accent: '#9BB8D6',
  },
  {
    id: 'k40-studio',
    name: 'K40 Studio',
    sort: 'K40',
    layoutKey: 'k40',
    tagline: 'The small one that lives next to the pen cup.',
    blurb:
      'A 40% with a brass plate and one etched glass bar above the arrow cluster. Tight, bright and built for shortcuts — layers are set in the firmware, not the case.',
    price: 329,
    specs: {
      Layout: '40% — 43 keys',
      Plate: 'C260 brass, 1.5 mm',
      Mount: 'Top mount — five screws',
      Acoustics: 'Bright, metallic tick',
      Finish: 'Graphite anodized aluminum, etched glass bar',
      Weight: '0.62 kg',
      Lead: '2–3 weeks',
      Switches: 'Graphite T1 or Glass L1',
    },
    goodFor: 'Shortcut-first desks, editors and anyone who wants a second board for the bag.',
    includes: ['Machined 6063 aluminum case', '43 glass keycaps', 'Pre-flashed 40% keymap with layers', 'Etched glass accent bar', 'Travel sleeve and key puller'],
    accent: '#C8A96B',
  },
  {
    id: 'k80-brass',
    name: 'K80 Brass',
    sort: 'K80',
    layoutKey: 'k80',
    tagline: 'Full-size feel, ten-key-free footprint.',
    blurb:
      'The heaviest board we make. A leaf-spring brass plate sits under smoked glass and a raw brass weight fills the pocket in the back of the case. Warm, resonant and very hard to move.',
    price: 689,
    specs: {
      Layout: '80% — 87 keys',
      Plate: 'C260 brass, 1.5 mm',
      Mount: 'Leaf spring — gasket set',
      Acoustics: 'Warm, resonant low end',
      Finish: 'Obsidian glass caps, hand-brushed brass weight',
      Weight: '1.86 kg',
      Lead: '5 weeks',
      Switches: 'Graphite T1 or Frost S1',
    },
    goodFor: 'Accountants, analysts and typists who want a dedicated navigation cluster.',
    includes: ['Machined 6063 aluminum case', '87 smoked glass keycaps', 'Hand-brushed brass weight', 'Lubed stabilisers and springs', 'Braided USB-C cable, 2 m and travel sleeve'],
    accent: '#E0B36A',
  },
]

export const EDITION_BY_ID = Object.fromEntries(EDITIONS.map((e) => [e.id, e]))

// ---------------------------------------------------------------------------
// Switches — the interaction curve is drawn from these real sample points
// (travel in mm, force in gram-force).
// ---------------------------------------------------------------------------
export const SWITCHES = [
  {
    id: 'graphite-t1',
    name: 'Graphite T1',
    type: 'Tactile',
    tagline: 'A crisp bump, then quiet authority.',
    blurb:
      'A rounded tactile peak at 1.15 mm tells your finger the press has started, then the force drops away into a smooth 50 gf actuation. It is the switch we tune every board around.',
    actuationForce: 50,
    preTravel: 1.3,
    totalTravel: 3.9,
    bottomOut: 68,
    actuationAt: 2.0,
    sound: 'Deep thock with a short tick',
    bestFor: 'Long typing sessions, code, email',
    curve: [[0, 0], [0.3, 20], [0.65, 36], [0.95, 47], [1.15, 58], [1.4, 44], [1.7, 46], [2.0, 50], [2.5, 52], [3.0, 55], [3.45, 61], [3.78, 73], [3.9, 66]],
  },
  {
    id: 'glass-l1',
    name: 'Glass L1',
    type: 'Linear',
    tagline: 'Straight through, smooth as cut glass.',
    blurb:
      'No bump, nothing to negotiate. Force rises almost in a straight line from 0 to a 45 gf actuation and keeps climbing to a clean, glassy clack. Fast, predictable and easy to game on.',
    actuationForce: 45,
    preTravel: 1.8,
    totalTravel: 4.0,
    bottomOut: 62,
    actuationAt: 2.0,
    sound: 'Dry, glassy clack',
    bestFor: 'Fast typing, gaming, switch-curious newcomers',
    curve: [[0, 0], [0.35, 17], [0.8, 32], [1.25, 40], [1.7, 44], [2.0, 46], [2.5, 49], [3.0, 53], [3.45, 58], [3.75, 66], [4.0, 68]],
  },
  {
    id: 'frost-s1',
    name: 'Frost S1',
    type: 'Silent',
    tagline: 'Damped at both ends, felt more than heard.',
    blurb:
      'Silicone dampeners catch the stem at the top and the bottom, so the curve stops short at 3.7 mm and the noise floor drops with it. In a shared room, this is the one people thank you for.',
    actuationForce: 42,
    preTravel: 1.6,
    totalTravel: 3.7,
    bottomOut: 55,
    actuationAt: 2.0,
    sound: 'Soft, muted thud',
    bestFor: 'Shared studios, open offices, late-night work',
    curve: [[0, 0], [0.35, 15], [0.75, 30], [1.15, 39], [1.6, 42], [2.0, 44], [2.5, 47], [3.0, 50], [3.35, 54], [3.55, 49], [3.68, 38], [3.7, 33]],
  },
]

export const SWITCH_BY_ID = Object.fromEntries(SWITCHES.map((s) => [s.id, s]))

// ---------------------------------------------------------------------------
// Craft log — three stages of how a board is made, plus the bill of materials.
// ---------------------------------------------------------------------------
export const CRAFT_STEPS = [
  {
    id: 'casting',
    title: 'Glass casting',
    lede: 'Every keycap starts as a slab, not a moulding.',
    body:
      'We cast smoked borosilicate in graphite moulds in four-millimetre slabs and anneal each batch for six hours so it will not ring under a fingertip. The tops are lapped flat to 0.05 mm, then the chamfer is flame-polished by hand until the light sits on it like water.',
    note: 'One batch is twelve boards. A batch that rings is melted back down.',
  },
  {
    id: 'cnc',
    title: 'CNC chamfering',
    lede: 'Two point four kilograms go in. Six hundred and eighty grams come out.',
    body:
      'Each case is cut from a billet of 6063 aluminum in forty-one minutes of five-axis milling. The last pass is a 0.4 mm chamfer at 45 degrees, gone over by hand with a diamond file before bead-blasting and a twelve-micron anodise.',
    note: 'Chamfers are finished by hand because a tool never catches the edge of the light the way a person does.',
  },
  {
    id: 'gasket',
    title: 'Gasket mount',
    lede: 'The plate floats. Nothing rigid touches it.',
    body:
      'Eight silicone gaskets hold the plate between the top and bottom case, compressed 0.6 mm. No screw goes through the plate, so every key bottoms out on the same soft stop — that is where the even flex and the full, quiet low end come from.',
    note: 'We tune the gasket compression on every switch batch before a board is signed off.',
  },
]

export const MATERIALS = [
  ['Case', '6063-T5 aluminum, bead-blasted, anodized 12 µm'],
  ['Keycaps', 'Smoked borosilicate glass, cast, lapped and flame-polished'],
  ['Plate', 'POM, FR4 or C260 brass, 1.5 mm'],
  ['Gaskets', '55-durometer silicone, eight strips'],
  ['Springs', '22 mm gold-plated stainless steel'],
  ['Stabilisers', 'Screw-in, lubed with PTFE grease'],
]

export const FORM_BOARDS = [
  ...EDITIONS.map((e) => ({ value: e.id, label: e.name })),
  { value: 'undecided', label: 'Not sure yet — help me choose' },
]

export const FORM_SWITCHES = [
  ...SWITCHES.map((s) => ({ value: s.id, label: `${s.name} (${s.type})` })),
  { value: 'recommend', label: 'Recommend one for me' },
]
