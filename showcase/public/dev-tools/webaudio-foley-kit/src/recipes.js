/* ==========================================================================
   Foley — sound recipes
   Each sound is a set of layers. A layer is one oscillator or one burst of
   filtered noise with its own gain envelope. No sample data, no files: the
   whole kit is parameter data plus a 40-line scheduler.
   ========================================================================== */

const round = (x, d = 2) => {
  const f = 10 ** d;
  return Math.round(x * f) / f;
};

const clampMs = (v) => Math.max(4, round(v, 2));
const clampHz = (v) => Math.min(16000, Math.max(20, round(v, 2)));

export const FAMILIES = [
  { id: 'controls', label: 'Controls', note: 'switch, toggle, detent' },
  { id: 'feedback', label: 'Feedback', note: 'success, failure, confirmation' },
  { id: 'navigation', label: 'Navigation', note: 'drawer and dialog travel' },
  { id: 'system', label: 'System', note: 'alerts and timers' },
];

/* --------------------------------------------------------------------------
   The twelve recipes.
   `ref` is the sound at rest: the sliders in the rack start here. `build`
   turns the current tuning into absolute layers (Hz, ms, gain), applying the
   pitch / decay / gain ratios and any playback variant (a switch going the
   other way, a drawer closing, the final beat of a countdown).
   -------------------------------------------------------------------------- */

export const SOUNDS = [
  {
    id: 'switch-click',
    n: '01',
    name: 'Tactile Switch Click',
    family: 'controls',
    blurb: 'A rocker bottoming out: contact tick, a short square body, then the spring letting go.',
    ref: { wave: 'square', pitch: 1860, decay: 38, cutoff: 5200, gain: 0.34 },
    build(p, o = {}) {
      const k = (p.pitch / 1860) * (o.pitchScale || 1);
      const d = p.decay / 38;
      const g = (p.gain / 0.34) * (o.gainScale || 1);
      return [
        { type: 'noise', filter: 'highpass', hz: clampHz(3400 * k), q: 0.7, ms: clampMs(9 * d), gain: round(0.16 * g, 3), atk: 1 },
        { type: 'tone', wave: p.wave, hz: clampHz(1860 * k), to: clampHz(980 * k), glide: clampMs(7 * d), ms: clampMs(26 * d), gain: round(0.26 * g, 3), cut: clampHz(p.cutoff), atk: 0.6 },
        { type: 'noise', filter: 'highpass', hz: clampHz(5600 * k), q: 0.5, ms: clampMs(5 * d), gain: round(0.07 * g, 3), at: clampMs(5 * d), atk: 0.5 },
      ];
    },
  },
  {
    id: 'soft-toggle',
    n: '02',
    name: 'Soft Toggle',
    family: 'controls',
    blurb: 'A thumb settling into a groove. Sine glide, one quiet octave above, almost no attack.',
    ref: { wave: 'sine', pitch: 760, decay: 120, cutoff: 2600, gain: 0.30 },
    build(p, o = {}) {
      const k = (p.pitch / 760) * (o.pitchScale || 1);
      const d = p.decay / 120;
      const g = (p.gain / 0.30) * (o.gainScale || 1);
      return [
        { type: 'tone', wave: p.wave, hz: clampHz(760 * k), to: clampHz(880 * k), glide: clampMs(40 * d), ms: clampMs(120 * d), gain: round(0.24 * g, 3), cut: clampHz(p.cutoff), atk: 14 },
        { type: 'tone', wave: p.wave, hz: clampHz(1520 * k), ms: clampMs(90 * d), gain: round(0.045 * g, 3), at: clampMs(6 * d), atk: 10 },
        { type: 'noise', filter: 'lowpass', hz: clampHz(900 * k), q: 0.6, ms: clampMs(30 * d), gain: round(0.02 * g, 3), atk: 10 },
      ];
    },
  },
  {
    id: 'slider-tick',
    n: '03',
    name: 'Slider Tick',
    family: 'controls',
    blurb: 'One detent of a fader: a band-passed snap with a triangle tail, short enough to repeat.',
    ref: { wave: 'triangle', pitch: 2100, decay: 24, cutoff: 6200, gain: 0.28 },
    build(p, o = {}) {
      const k = (p.pitch / 2100) * (o.pitchScale || 1);
      const d = p.decay / 24;
      const g = (p.gain / 0.28) * (o.gainScale || 1);
      return [
        { type: 'noise', filter: 'bandpass', hz: clampHz(3200 * k), q: 3, ms: clampMs(6 * d), gain: round(0.08 * g, 3), atk: 0.5 },
        { type: 'tone', wave: p.wave, hz: clampHz(2100 * k), to: clampHz(1520 * k), glide: clampMs(8 * d), ms: clampMs(16 * d), gain: round(0.22 * g, 3), cut: clampHz(p.cutoff), atk: 0.5 },
      ];
    },
  },
  {
    id: 'success-chime',
    n: '04',
    name: 'Success Chime',
    family: 'feedback',
    blurb: 'C6, E6, G6 stacked 70 ms apart, with a quiet octave shimmer on top that fades first.',
    ref: { wave: 'sine', pitch: 1046, decay: 620, cutoff: 8200, gain: 0.30 },
    build(p, o = {}) {
      const k = (p.pitch / 1046) * (o.pitchScale || 1);
      const d = p.decay / 620;
      const g = (p.gain / 0.30) * (o.gainScale || 1);
      return [
        { type: 'tone', wave: p.wave, hz: clampHz(1046 * k), ms: clampMs(620 * d), gain: round(0.24 * g, 3), cut: clampHz(p.cutoff), atk: 5 },
        { type: 'tone', wave: p.wave, hz: clampHz(1318 * k), ms: clampMs(600 * d), gain: round(0.21 * g, 3), at: clampMs(72 * d), atk: 5 },
        { type: 'tone', wave: p.wave, hz: clampHz(1568 * k), ms: clampMs(700 * d), gain: round(0.19 * g, 3), at: clampMs(150 * d), atk: 6 },
        { type: 'tone', wave: p.wave, hz: clampHz(2093 * k), ms: clampMs(380 * d), gain: round(0.035 * g, 3), at: clampMs(150 * d), atk: 6 },
        { type: 'tone', wave: p.wave, hz: clampHz(3136 * k), ms: clampMs(240 * d), gain: round(0.012 * g, 3), at: clampMs(158 * d), atk: 6 },
      ];
    },
  },
  {
    id: 'error-thud',
    n: '05',
    name: 'Error Thud',
    family: 'feedback',
    blurb: 'A rejected action in the chest register: 128 Hz dropping to 60, with a dull noise knock.',
    ref: { wave: 'sine', pitch: 128, decay: 300, cutoff: 900, gain: 0.42 },
    build(p, o = {}) {
      const k = (p.pitch / 128) * (o.pitchScale || 1);
      const d = p.decay / 300;
      const g = (p.gain / 0.42) * (o.gainScale || 1);
      return [
        { type: 'tone', wave: p.wave, hz: clampHz(128 * k), to: clampHz(60 * k), glide: clampMs(90 * d), ms: clampMs(300 * d), gain: round(0.4 * g, 3), cut: clampHz(p.cutoff), atk: 2 },
        { type: 'noise', filter: 'lowpass', hz: clampHz(240 * k), q: 0.7, ms: clampMs(150 * d), gain: round(0.16 * g, 3), atk: 2 },
        { type: 'tone', wave: p.wave, hz: clampHz(190 * k), to: clampHz(92 * k), glide: clampMs(60 * d), ms: clampMs(160 * d), gain: round(0.1 * g, 3), at: clampMs(6 * d), atk: 4 },
      ];
    },
  },
  {
    id: 'copy-snap',
    n: '06',
    name: 'Copy Snap',
    family: 'feedback',
    blurb: 'Fingers leaving a keycap: a wide noise crack, a square blip, and a small sine tail.',
    ref: { wave: 'square', pitch: 2400, decay: 30, cutoff: 7000, gain: 0.30 },
    build(p, o = {}) {
      const k = (p.pitch / 2400) * (o.pitchScale || 1);
      const d = p.decay / 30;
      const g = (p.gain / 0.30) * (o.gainScale || 1);
      return [
        { type: 'noise', filter: 'highpass', hz: clampHz(4200 * k), q: 0.6, ms: clampMs(8 * d), gain: round(0.14 * g, 3), atk: 0.5 },
        { type: 'tone', wave: p.wave, hz: clampHz(2400 * k), to: clampHz(1500 * k), glide: clampMs(5 * d), ms: clampMs(18 * d), gain: round(0.22 * g, 3), cut: clampHz(p.cutoff), atk: 0.5 },
        { type: 'tone', wave: 'sine', hz: clampHz(3400 * k), ms: clampMs(46 * d), gain: round(0.04 * g, 3), at: clampMs(10 * d), atk: 2 },
      ];
    },
  },
  {
    id: 'drawer-whoosh',
    n: '07',
    name: 'Drawer Whoosh',
    family: 'navigation',
    blurb: 'Air pushed through a slot: band-pass noise sweeping 300 Hz to 2.4 kHz under a papery top layer.',
    ref: { wave: 'triangle', pitch: 620, decay: 460, cutoff: 3000, gain: 0.34 },
    build(p, o = {}) {
      const k = (p.pitch / 620) * (o.pitchScale || 1);
      const d = p.decay / 460;
      const g = (p.gain / 0.34) * (o.gainScale || 1);
      return [
        { type: 'noise', filter: 'bandpass', hz: clampHz(300 * k), to: clampHz(2400 * k), glide: clampMs(340 * d), q: 1.1, ms: clampMs(460 * d), gain: round(0.26 * g, 3), atk: 120 },
        { type: 'noise', filter: 'highpass', hz: clampHz(5200 * k), q: 0.6, ms: clampMs(320 * d), gain: round(0.035 * g, 3), at: clampMs(60 * d), atk: 60 },
        { type: 'tone', wave: p.wave, hz: clampHz(300 * k), to: clampHz(180 * k), glide: clampMs(300 * d), ms: clampMs(320 * d), gain: round(0.05 * g, 3), cut: clampHz(p.cutoff), atk: 80 },
      ];
    },
  },
  {
    id: 'modal-open',
    n: '08',
    name: 'Modal Open',
    family: 'navigation',
    blurb: 'A dialog arriving: triangle glide up a fifth, a glass partial landing after it, a breath of air.',
    ref: { wave: 'triangle', pitch: 392, decay: 260, cutoff: 5200, gain: 0.28 },
    build(p, o = {}) {
      const k = (p.pitch / 392) * (o.pitchScale || 1);
      const d = p.decay / 260;
      const g = (p.gain / 0.28) * (o.gainScale || 1);
      return [
        { type: 'tone', wave: p.wave, hz: clampHz(330 * k), to: clampHz(660 * k), glide: clampMs(200 * d), ms: clampMs(260 * d), gain: round(0.2 * g, 3), cut: clampHz(p.cutoff), atk: 10 },
        { type: 'tone', wave: 'sine', hz: clampHz(988 * k), ms: clampMs(170 * d), gain: round(0.055 * g, 3), at: clampMs(45 * d), atk: 4 },
        { type: 'noise', filter: 'highpass', hz: clampHz(2200 * k), q: 0.7, ms: clampMs(110 * d), gain: round(0.045 * g, 3), atk: 20 },
      ];
    },
  },
  {
    id: 'modal-close',
    n: '09',
    name: 'Modal Close',
    family: 'navigation',
    blurb: 'The same dialog leaving: a fast glide down, a low body under it, air closing behind.',
    ref: { wave: 'triangle', pitch: 392, decay: 220, cutoff: 3600, gain: 0.28 },
    build(p, o = {}) {
      const k = (p.pitch / 392) * (o.pitchScale || 1);
      const d = p.decay / 220;
      const g = (p.gain / 0.28) * (o.gainScale || 1);
      return [
        { type: 'tone', wave: p.wave, hz: clampHz(660 * k), to: clampHz(294 * k), glide: clampMs(150 * d), ms: clampMs(220 * d), gain: round(0.2 * g, 3), cut: clampHz(p.cutoff), atk: 3 },
        { type: 'tone', wave: 'sine', hz: clampHz(110 * k), ms: clampMs(130 * d), gain: round(0.09 * g, 3), at: clampMs(26 * d), atk: 3 },
        { type: 'noise', filter: 'lowpass', hz: clampHz(1400 * k), q: 0.6, ms: clampMs(170 * d), gain: round(0.06 * g, 3), atk: 70 },
      ];
    },
  },
  {
    id: 'notification-ping',
    n: '10',
    name: 'Notification Ping',
    family: 'system',
    blurb: 'A struck bell: E6 with its fifth partials, answered 130 ms later by a lower B5.',
    ref: { wave: 'sine', pitch: 1318, decay: 720, cutoff: 9000, gain: 0.28 },
    build(p, o = {}) {
      const k = (p.pitch / 1318) * (o.pitchScale || 1);
      const d = p.decay / 720;
      const g = (p.gain / 0.28) * (o.gainScale || 1);
      return [
        { type: 'tone', wave: p.wave, hz: clampHz(1318 * k), ms: clampMs(700 * d), gain: round(0.2 * g, 3), cut: clampHz(p.cutoff), atk: 3 },
        { type: 'tone', wave: 'sine', hz: clampHz(2637 * k), ms: clampMs(500 * d), gain: round(0.06 * g, 3), at: clampMs(1 * d), atk: 3 },
        { type: 'tone', wave: 'sine', hz: clampHz(3951 * k), ms: clampMs(260 * d), gain: round(0.025 * g, 3), at: clampMs(2 * d), atk: 3 },
        { type: 'noise', filter: 'highpass', hz: clampHz(6500 * k), q: 0.5, ms: clampMs(22 * d), gain: round(0.03 * g, 3), atk: 0.5 },
        { type: 'tone', wave: p.wave, hz: clampHz(988 * k), ms: clampMs(640 * d), gain: round(0.13 * g, 3), at: clampMs(130 * d), atk: 3 },
        { type: 'tone', wave: 'sine', hz: clampHz(1976 * k), ms: clampMs(420 * d), gain: round(0.04 * g, 3), at: clampMs(132 * d), atk: 3 },
      ];
    },
  },
  {
    id: 'hover-detent',
    n: '11',
    name: 'Hover Detent',
    family: 'system',
    blurb: 'The quietest sound in the kit: a 15 ms sine falling 160 Hz, felt more than heard.',
    ref: { wave: 'sine', pitch: 1140, decay: 15, cutoff: 4200, gain: 0.14 },
    build(p, o = {}) {
      const k = (p.pitch / 1140) * (o.pitchScale || 1);
      const d = p.decay / 15;
      const g = (p.gain / 0.14) * (o.gainScale || 1);
      return [
        { type: 'tone', wave: p.wave, hz: clampHz(1140 * k), to: clampHz(980 * k), glide: clampMs(5 * d), ms: clampMs(15 * d), gain: round(0.11 * g, 3), cut: clampHz(p.cutoff), atk: 0.6 },
        { type: 'noise', filter: 'bandpass', hz: clampHz(5200 * k), q: 2, ms: clampMs(4 * d), gain: round(0.03 * g, 3), atk: 0.5 },
      ];
    },
  },
  {
    id: 'countdown-pulse',
    n: '12',
    name: 'Countdown Pulse',
    family: 'system',
    blurb: 'A timer beat: A5 with a clean octave, 90 ms long, built to land once a second without fatigue.',
    ref: { wave: 'sine', pitch: 880, decay: 90, cutoff: 3000, gain: 0.26 },
    build(p, o = {}) {
      const k = (p.pitch / 880) * (o.pitchScale || 1);
      const d = p.decay / 90;
      const g = (p.gain / 0.26) * (o.gainScale || 1);
      return [
        { type: 'tone', wave: p.wave, hz: clampHz(880 * k), ms: clampMs(90 * d), gain: round(0.2 * g, 3), cut: clampHz(p.cutoff), atk: 3 },
        { type: 'tone', wave: 'sine', hz: clampHz(1760 * k), ms: clampMs(52 * d), gain: round(0.04 * g, 3), at: clampMs(1 * d), atk: 3 },
        { type: 'noise', filter: 'lowpass', hz: clampHz(700 * k), q: 0.6, ms: clampMs(18 * d), gain: round(0.03 * g, 3), atk: 1 },
      ];
    },
  },
];

export const SOUND_BY_ID = Object.fromEntries(SOUNDS.map((s) => [s.id, s]));

export const getSound = (id) => SOUND_BY_ID[id] || SOUNDS[0];

export const defaultTuning = (id) => ({ ...getSound(id).ref });

/** Absolute layers for a sound at a given tuning. */
export function layersFor(id, tuning, variant = {}) {
  const s = getSound(id);
  return s.build({ ...s.ref, ...tuning }, variant);
}

/** Longest layer tail, in ms — the length of the readout window. */
export function durationOf(layers) {
  return layers.reduce((max, l) => Math.max(max, (l.at || 0) + l.ms), 0);
}

export function nodeCount(layers) {
  return layers.reduce((n, l) => n + 2 + (l.cut ? 1 : 0) + (l.type === 'noise' ? 1 : 0), 0);
}
