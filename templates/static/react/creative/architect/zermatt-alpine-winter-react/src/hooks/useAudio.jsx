import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

/* --------------------------------------------------------------------------
   Opt-in Web Audio — high-altitude wind and ice chimes.
   Nothing is created until the visitor presses the sound toggle. One
   AudioContext; on toggle-off and on unmount every node is stopped and the
   context is closed. No third-party audio, no autoplay, no request on load.

   · Wind bed: a 4-second baked loop of filtered noise with two slow gusts,
     pushed through a lowpass and a gently automated bandpass "whistle".
   · Chimes: a pentatonic set of sine/partial bells struck every ~6 s with a
     2.8 s exponential decay, plus one soft chime when the sound opens.
   -------------------------------------------------------------------------- */

const AudioCtx = createContext(null);

const CHIME_NOTES = [880, 987.77, 1174.66, 1318.51, 1567.98, 1760];

function buildWindLoop(ctx) {
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * 4.0);
  const buf = ctx.createBuffer(2, len, sr);
  let seed = 2588;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let ch = 0; ch < 2; ch += 1) {
    const d = buf.getChannelData(ch);
    let lp1 = 0;
    let lp2 = 0;
    const phase = ch * 1.9;
    for (let i = 0; i < len; i += 1) {
      const w = rnd() * 2 - 1;
      lp1 += (w - lp1) * 0.035;
      lp2 += (lp1 - lp2) * 0.12;
      const t = (i / len) * Math.PI * 2;
      const gust =
        0.55 + 0.28 * Math.sin(t + phase) + 0.17 * Math.sin(t * 2 + 0.8 + phase);
      d[i] = lp2 * 2.6 * gust;
    }
    const fade = Math.floor(sr * 0.12);
    for (let i = 0; i < fade; i += 1) {
      const k = i / fade;
      d[i] *= k;
      d[len - 1 - i] *= k;
    }
  }
  return buf;
}

export function AudioProvider({ children }) {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef(null);
  const enabledRef = useRef(false);
  const nodesRef = useRef([]);
  const timerRef = useRef(null);

  const teardown = useCallback(() => {
    enabledRef.current = false;
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    nodesRef.current.forEach((n) => {
      try {
        if (n.stop) n.stop();
      } catch (e) { /* already stopped */ }
      try {
        n.disconnect();
      } catch (e) { /* already disconnected */ }
    });
    nodesRef.current = [];
    const ctx = ctxRef.current;
    ctxRef.current = null;
    if (ctx) {
      try {
        ctx.close();
      } catch (e) { /* already closed */ }
    }
  }, []);

  const strikeChime = useCallback((noteIndex, when = 0, level = 0.14) => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    const now = ctx.currentTime + when;
    const f = CHIME_NOTES[noteIndex % CHIME_NOTES.length];
    const partials = [
      [1, 1, 2.9],
      [2.01, 0.32, 1.7],
      [3.98, 0.12, 0.9]
    ];
    partials.forEach(([mult, amp, decay]) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f * mult, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(level * amp, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + decay);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + decay + 0.08);
    });
  }, []);

  const toggle = useCallback(() => {
    if (!enabledRef.current) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        const ctx = new AC();
        ctxRef.current = ctx;

        const master = ctx.createGain();
        master.gain.value = 0.85;
        master.connect(ctx.destination);
        nodesRef.current.push(master);

        /* Wind bed */
        const src = ctx.createBufferSource();
        src.buffer = buildWindLoop(ctx);
        src.loop = true;
        const low = ctx.createBiquadFilter();
        low.type = 'lowpass';
        low.frequency.value = 560;
        low.Q.value = 0.5;
        const lowGain = ctx.createGain();
        lowGain.gain.value = 0.42;
        src.connect(low);
        low.connect(lowGain);
        lowGain.connect(master);

        /* Gust whistle: bandpass with a very slow LFO on its centre frequency */
        const band = ctx.createBiquadFilter();
        band.type = 'bandpass';
        band.frequency.value = 720;
        band.Q.value = 7.5;
        const bandGain = ctx.createGain();
        bandGain.gain.value = 0.16;
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 0.085;
        const lfoGain = ctx.createGain();
        lfoGain.gain.value = 380;
        lfo.connect(lfoGain);
        lfoGain.connect(band.frequency);
        src.connect(band);
        band.connect(bandGain);
        bandGain.connect(master);

        src.start();
        lfo.start();
        nodesRef.current.push(src, lfo, low, band, lowGain, bandGain, lfoGain);

        /* Ice chimes every ~6 seconds, plus one soft opening note */
        let step = Math.floor(Math.random() * CHIME_NOTES.length);
        window.setTimeout(() => {
          if (enabledRef.current) strikeChime(step, 0, 0.1);
        }, 450);
        timerRef.current = window.setInterval(() => {
          if (!enabledRef.current) return;
          step = (step + 1 + Math.floor(Math.random() * 2)) % CHIME_NOTES.length;
          strikeChime(step, 0, 0.085 + Math.random() * 0.05);
          if (Math.random() > 0.55) {
            strikeChime((step + 2) % CHIME_NOTES.length, 0.42, 0.06);
          }
        }, 6000);

        enabledRef.current = true;
        setEnabled(true);
        if (ctx.state === 'suspended') {
          try {
            ctx.resume();
          } catch (e) { /* resume on next gesture */ }
        }
      } catch (e) {
        enabledRef.current = false;
        setEnabled(false);
      }
    } else {
      setEnabled(false);
      teardown();
    }
  }, [strikeChime, teardown]);

  useEffect(() => () => { teardown(); }, [teardown]);

  const value = useMemo(() => ({ enabled, toggle }), [enabled, toggle]);
  return <AudioCtx.Provider value={value}>{children}</AudioCtx.Provider>;
}

export function useAudio() {
  return useContext(AudioCtx) || { enabled: false, toggle() {} };
}
