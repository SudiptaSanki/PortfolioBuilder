import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

/* --------------------------------------------------------------------------
   Opt-in Web Audio — the Grade Lab's projector.
   Nothing is created until the visitor presses the projector toggle. One
   AudioContext; on toggle-off and on unmount it is stopped and closed.

   The loop is baked into a single 1-second AudioBuffer:
     · 24 shutter clicks per second — a short band-passed noise tick each 1/24 s
     · a 50 Hz + 100 Hz film-reel motor hum with a slow beat
     · a faint sprocket whirr riding under the clicks
   UI cues (ping / click / ok / err / nav) are short synthesised tones.
   -------------------------------------------------------------------------- */

const AudioCtx = createContext(null);

function buildProjectorLoop(ctx) {
  const sr = ctx.sampleRate;
  const len = sr; /* exactly one second = 24 frames */
  const buf = ctx.createBuffer(1, len, sr);
  const d = buf.getChannelData(0);
  let seed = 1974;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  /* 24 shutter clicks, one every 1/24 s */
  const frameLen = sr / 24;
  for (let f = 0; f < 24; f += 1) {
    const start = Math.floor(f * frameLen);
    const clickLen = Math.floor(sr * 0.012);
    for (let i = 0; i < clickLen && start + i < len; i += 1) {
      const env = Math.exp(-i / (sr * 0.0032));
      /* a mechanical tick: noise + a soft low thunk */
      const noise = (rnd() * 2 - 1) * 0.55;
      const thunk = Math.sin((2 * Math.PI * 170 * i) / sr) * 0.4;
      d[start + i] += (noise + thunk) * env * 0.36;
    }
  }

  /* film-reel motor hum + sprocket whirr across the whole second */
  for (let i = 0; i < len; i += 1) {
    const t = i / sr;
    const hum = Math.sin(2 * Math.PI * 50 * t) * 0.045
      + Math.sin(2 * Math.PI * 100 * t) * 0.022
      + Math.sin(2 * Math.PI * 150 * t) * 0.008;
    const beat = 0.72 + 0.28 * Math.sin(2 * Math.PI * 1 * t);
    const whirr = (rnd() * 2 - 1) * 0.012 * (0.65 + 0.35 * Math.sin(2 * Math.PI * 24 * t));
    d[i] += hum * beat + whirr;
  }
  /* soft fade at the loop seam so the buffer wraps without a tick */
  const fade = Math.floor(sr * 0.004);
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
  const noiseRef = useRef(null);

  const makeNoise = useCallback((ctx) => {
    const len = Math.floor(ctx.sampleRate * 0.07);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i += 1) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    return buf;
  }, []);

  const ping = useCallback((freq = 880, dur = 0.09, vol = 0.055) => {
    const ctx = ctxRef.current;
    if (!ctx || !enabledRef.current) return;
    try {
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.4, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g);
      g.connect(masterRef.current);
      osc.start(t);
      osc.stop(t + dur + 0.02);
      osc.onended = () => {
        try { osc.disconnect(); g.disconnect(); } catch (e) { /* already gone */ }
      };
    } catch (e) { /* audio is a garnish, never a blocker */ }
  }, []);

  const tick = useCallback(() => {
    const ctx = ctxRef.current;
    if (!ctx || !enabledRef.current) return;
    try {
      const t = ctx.currentTime;
      if (!noiseRef.current) noiseRef.current = makeNoise(ctx);
      const src = ctx.createBufferSource();
      src.buffer = noiseRef.current;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1900;
      bp.Q.value = 1.2;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.17, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
      src.connect(bp);
      bp.connect(g);
      g.connect(masterRef.current);
      src.start(t);
      src.stop(t + 0.05);
      src.onended = () => {
        try { src.disconnect(); bp.disconnect(); g.disconnect(); } catch (e) { /* gone */ }
      };
    } catch (e) { /* ignore */ }
  }, [makeNoise]);

  const play = useCallback((kind = 'ping') => {
    if (!enabledRef.current) return;
    if (kind === 'clack' || kind === 'shutter') tick();
    else if (kind === 'ok') {
      ping(660, 0.08, 0.05);
      window.setTimeout(() => ping(990, 0.12, 0.05), 90);
    } else if (kind === 'err') ping(200, 0.16, 0.05);
    else if (kind === 'nav') ping(540, 0.06, 0.03);
    else ping(880, 0.07, 0.038);
  }, [ping, tick]);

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
        masterRef.current = master;
        enabledRef.current = true;
        setEnabled(true);
        if (ctx.state === 'suspended') ctx.resume();
        /* looping projector: 24 fps shutter + reel hum */
        const loopSrc = ctx.createBufferSource();
        loopSrc.buffer = buildProjectorLoop(ctx);
        loopSrc.loop = true;
        const loopGain = ctx.createGain();
        loopGain.gain.value = 0.5;
        loopSrc.connect(loopGain);
        loopGain.connect(master);
        loopSrc.start();
        loopRef.current = { src: loopSrc, gain: loopGain };
        window.setTimeout(() => ping(880, 0.08, 0.04), 120);
      } catch (e) {
        enabledRef.current = false;
        setEnabled(false);
      }
    } else {
      enabledRef.current = false;
      setEnabled(false);
      const loop = loopRef.current;
      loopRef.current = null;
      if (loop) {
        try { loop.src.stop(); } catch (e) { /* already stopped */ }
        try { loop.src.disconnect(); loop.gain.disconnect(); } catch (e) { /* gone */ }
      }
      const ctx = ctxRef.current;
      ctxRef.current = null;
      masterRef.current = null;
      noiseRef.current = null;
      if (ctx) {
        try { ctx.close(); } catch (e) { /* already closed */ }
      }
    }
  }, [ping]);

  /* Clean teardown on unmount — never leave an AudioContext open. */
  useEffect(() => () => {
    enabledRef.current = false;
    const loop = loopRef.current;
    loopRef.current = null;
    if (loop) {
      try { loop.src.stop(); } catch (e) { /* already stopped */ }
      try { loop.src.disconnect(); loop.gain.disconnect(); } catch (e) { /* gone */ }
    }
    const ctx = ctxRef.current;
    ctxRef.current = null;
    masterRef.current = null;
    if (ctx) {
      try { ctx.close(); } catch (e) { /* already closed */ }
    }
  }, []);

  const value = useMemo(() => ({ enabled, toggle, play }), [enabled, toggle, play]);
  return <AudioCtx.Provider value={value}>{children}</AudioCtx.Provider>;
}

export function useAudio() {
  return useContext(AudioCtx) || { enabled: false, toggle() {}, play() {} };
}
