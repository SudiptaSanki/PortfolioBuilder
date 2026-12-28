import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

/* --------------------------------------------------------------------------
   Opt-in Web Audio — the open hearth.
   Nothing is created until the visitor presses the ambience toggle. One
   AudioContext; on toggle-off and on unmount it is stopped and closed.

   A 2.2-second loop buffer is baked on creation:
     · a brown-ish filtered noise roar with a slow double swell (the fire)
     · 46 short bright ember crackles with exponential decay
     · a low 55 Hz / 82.5 Hz ember bed hum
   No third-party audio, no autoplay, no request on load.
   -------------------------------------------------------------------------- */

const AudioCtx = createContext(null);

function buildHearthLoop(ctx) {
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * 2.2);
  const buf = ctx.createBuffer(1, len, sr);
  const d = buf.getChannelData(0);
  let seed = 1974;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  /* hearth roar: one-pole low-passed noise with a slow double swell */
  let lp = 0;
  for (let i = 0; i < len; i += 1) {
    const w = rnd() * 2 - 1;
    lp += (w - lp) * 0.02;
    const swell =
      0.62 +
      0.25 * Math.sin((2 * Math.PI * i) / len) +
      0.13 * Math.sin((4 * Math.PI * i) / len + 1.1);
    d[i] += lp * 1.7 * swell;
  }

  /* ember crackles: short, bright, exponentially decaying noise pops */
  for (let k = 0; k < 46; k += 1) {
    const start = Math.floor(rnd() * (len - sr * 0.08));
    const dur = Math.floor(sr * (0.006 + rnd() * 0.03));
    const amp = 0.11 + rnd() * 0.3;
    const hp = 0.55 + rnd() * 0.4;
    let prev = 0;
    for (let i = 0; i < dur; i += 1) {
      const n = rnd() * 2 - 1;
      const hpn = n - prev * hp;
      prev = n;
      const env = Math.exp(-i / (dur * 0.28));
      d[start + i] += hpn * env * amp;
    }
  }

  /* low ember bed hum */
  for (let i = 0; i < len; i += 1) {
    const t = i / sr;
    d[i] += Math.sin(2 * Math.PI * 55 * t) * 0.03 + Math.sin(2 * Math.PI * 82.5 * t) * 0.012;
  }

  /* fade the loop seam so the buffer wraps without a tick */
  const fade = Math.floor(sr * 0.06);
  for (let i = 0; i < fade; i += 1) {
    const k = i / fade;
    d[i] *= k;
    d[len - 1 - i] *= k;
  }
  return buf;
}

export function AudioProvider({ children }) {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef(null);
  const enabledRef = useRef(false);
  const masterRef = useRef(null);
  const loopRef = useRef(null);

  const teardown = useCallback(() => {
    enabledRef.current = false;
    const loop = loopRef.current;
    loopRef.current = null;
    if (loop) {
      try { loop.src.stop(); } catch (e) { /* already stopped */ }
      try { loop.src.disconnect(); loop.gain.disconnect(); loop.filter.disconnect(); } catch (e) { /* gone */ }
    }
    const ctx = ctxRef.current;
    ctxRef.current = null;
    masterRef.current = null;
    if (ctx) {
      try { ctx.close(); } catch (e) { /* already closed */ }
    }
  }, []);

  const toggle = useCallback(() => {
    if (!enabledRef.current) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        const ctx = new AC();
        ctxRef.current = ctx;
        const master = ctx.createGain();
        master.gain.value = 0.72;
        master.connect(ctx.destination);
        masterRef.current = master;

        const loopSrc = ctx.createBufferSource();
        loopSrc.buffer = buildHearthLoop(ctx);
        loopSrc.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 1600;
        filter.Q.value = 0.6;
        const loopGain = ctx.createGain();
        loopGain.gain.value = 0.55;
        loopSrc.connect(filter);
        filter.connect(loopGain);
        loopGain.connect(master);
        loopSrc.start();
        loopRef.current = { src: loopSrc, filter, gain: loopGain };

        enabledRef.current = true;
        setEnabled(true);
        if (ctx.state === 'suspended') {
          try { ctx.resume(); } catch (e) { /* resume on next gesture */ }
        }
      } catch (e) {
        enabledRef.current = false;
        setEnabled(false);
      }
    } else {
      setEnabled(false);
      teardown();
    }
  }, [teardown]);

  /* Clean teardown on unmount — never leave an AudioContext open. */
  useEffect(() => () => { teardown(); }, [teardown]);

  const value = useMemo(() => ({ enabled, toggle }), [enabled, toggle]);
  return <AudioCtx.Provider value={value}>{children}</AudioCtx.Provider>;
}

export function useAudio() {
  return useContext(AudioCtx) || { enabled: false, toggle() {} };
}
