// Opt-in Web Audio preview tone. Nothing plays until the visitor presses the
// button; each pressing gets its own quiet chord grown from its root note,
// chord intervals, waveform and tempo (see ALBUMS[].tone).

export const TONE_SECONDS = 8;

export function audioSupported() {
  return typeof window !== 'undefined' && !!(window.AudioContext || window.webkitAudioContext);
}

export async function startPreviewTone(album, onDone) {
  const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
  if (!AC) return null;
  let ctx;
  try {
    ctx = new AC();
  } catch (e) {
    return null;
  }
  try {
    if (ctx.state === 'suspended') await ctx.resume();
  } catch (e) {
    // ignore: the context will still attempt to run after the gesture
  }
  const seconds = TONE_SECONDS;
  const t0 = ctx.currentTime + 0.04;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, t0);
  master.gain.linearRampToValueAtTime(0.07, t0 + 0.45);
  master.gain.setValueAtTime(0.07, t0 + seconds - 1.1);
  master.gain.linearRampToValueAtTime(0.0001, t0 + seconds - 0.04);
  master.connect(ctx.destination);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  const baseCut = Math.max(620, album.tone.root * 7.5);
  filter.frequency.setValueAtTime(baseCut, t0);
  filter.Q.value = 0.8;
  filter.connect(master);

  const oscs = [];
  // gentle amplitude pulse at the album tempo
  const lfo = ctx.createOscillator();
  lfo.type = 'sine';
  lfo.frequency.value = album.tone.bpm / 60;
  const lfoDepth = ctx.createGain();
  lfoDepth.gain.value = 0.017;
  lfo.connect(lfoDepth);
  lfoDepth.connect(master.gain);
  lfo.start(t0);
  lfo.stop(t0 + seconds);
  oscs.push(lfo);

  // slow filter breathing
  const lfo2 = ctx.createOscillator();
  lfo2.frequency.value = album.tone.bpm / 120;
  const lfo2Depth = ctx.createGain();
  lfo2Depth.gain.value = baseCut * 0.34;
  lfo2.connect(lfo2Depth);
  lfo2Depth.connect(filter.frequency);
  lfo2.start(t0);
  lfo2.stop(t0 + seconds);
  oscs.push(lfo2);

  album.tone.chord.forEach((semi, idx) => {
    const voice = ctx.createOscillator();
    voice.type = album.tone.type;
    voice.frequency.value = album.tone.root * Math.pow(2, semi / 12);
    voice.detune.value = idx % 2 ? 5 : -4;
    const g = ctx.createGain();
    g.gain.value = (0.34 / Math.sqrt(album.tone.chord.length)) * (idx === 0 ? 1.25 : 0.82);
    voice.connect(g);
    g.connect(filter);
    voice.start(t0);
    voice.stop(t0 + seconds);
    oscs.push(voice);
  });

  let closed = false;
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    clearTimeout(timer);
    try {
      oscs.forEach((o) => {
        try {
          o.stop();
        } catch (e) {}
      });
    } catch (e) {}
    try {
      ctx.close();
    } catch (e) {}
    if (typeof onDone === 'function') onDone();
  };
  const timer = setTimeout(finish, seconds * 1000 + 60);
  const stop = () => {
    if (closed) return;
    closed = true;
    finish();
  };
  return stop;
}
