import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

/* --------------------------------------------------------------------------
   Opt-in Web Audio. Nothing is created until the visitor presses the sound
   toggle. One AudioContext; closed on toggle-off and on unmount.
   Two voices: a telemetry "ping" and a mechanical key-switch "clack".
   -------------------------------------------------------------------------- */

const AudioCtx = createContext(null);

function makeNoise(ctx) {
  const len = Math.floor(ctx.sampleRate * 0.08);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i += 1) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  return buf;
}

export function AudioProvider({ children }) {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef(null);
  const enabledRef = useRef(false);
  const masterRef = useRef(null);
  const noiseRef = useRef(null);

  const ping = useCallback((freq = 880, dur = 0.09, vol = 0.06) => {
    const ctx = ctxRef.current;
    if (!ctx || !enabledRef.current) return;
    try {
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, t + dur);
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

  const clack = useCallback(() => {
    const ctx = ctxRef.current;
    if (!ctx || !enabledRef.current) return;
    try {
      const t = ctx.currentTime;
      if (!noiseRef.current) noiseRef.current = makeNoise(ctx);
      const src = ctx.createBufferSource();
      src.buffer = noiseRef.current;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 2100;
      bp.Q.value = 1.1;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.2, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
      src.connect(bp);
      bp.connect(g);
      g.connect(masterRef.current);
      src.start(t);
      src.stop(t + 0.06);
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(150, t);
      osc.frequency.exponentialRampToValueAtTime(70, t + 0.05);
      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.11, t);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      osc.connect(g2);
      g2.connect(masterRef.current);
      osc.start(t);
      osc.stop(t + 0.07);
      src.onended = () => {
        try { src.disconnect(); bp.disconnect(); g.disconnect(); } catch (e) { /* gone */ }
      };
      osc.onended = () => {
        try { osc.disconnect(); g2.disconnect(); } catch (e) { /* gone */ }
      };
    } catch (e) { /* ignore */ }
  }, []);

  const play = useCallback((kind = 'ping') => {
    if (!enabledRef.current) return;
    if (kind === 'clack') clack();
    else if (kind === 'ok') {
      ping(660, 0.08, 0.055);
      window.setTimeout(() => ping(990, 0.12, 0.055), 90);
    } else if (kind === 'err') ping(210, 0.16, 0.055);
    else if (kind === 'nav') ping(520, 0.06, 0.035);
    else ping(880, 0.07, 0.04);
  }, [ping, clack]);

  const toggle = useCallback(() => {
    if (!enabledRef.current) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        const ctx = new AC();
        ctxRef.current = ctx;
        const master = ctx.createGain();
        master.gain.value = 0.9;
        master.connect(ctx.destination);
        masterRef.current = master;
        enabledRef.current = true;
        setEnabled(true);
        if (ctx.state === 'suspended') ctx.resume();
        clack();
        window.setTimeout(() => ping(880, 0.08, 0.045), 110);
      } catch (e) {
        enabledRef.current = false;
        setEnabled(false);
      }
    } else {
      enabledRef.current = false;
      setEnabled(false);
      const ctx = ctxRef.current;
      ctxRef.current = null;
      masterRef.current = null;
      noiseRef.current = null;
      if (ctx) {
        try { ctx.close(); } catch (e) { /* already closed */ }
      }
    }
  }, [clack, ping]);

  /* Clean teardown on unmount — never leave an AudioContext open. */
  useEffect(() => () => {
    enabledRef.current = false;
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
