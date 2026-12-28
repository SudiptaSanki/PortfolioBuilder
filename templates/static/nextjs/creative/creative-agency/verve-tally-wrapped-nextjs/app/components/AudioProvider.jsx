'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

/* Opt-in Web Audio for Verve & Tally.
   Off by default. On enable: a quiet studio room tone (filtered noise + a low
   two-note pad), and small UI voices — a tick for tabs, a ping for sliders, a
   card-flip swish, and an E–B–E chime on confirmation. Exactly one AudioContext
   is created on enable and closed on disable or unmount. */

const AudioCtx = createContext({ enabled: false, toggle: () => {}, play: () => {} });

export const useAudio = () => useContext(AudioCtx);

export default function AudioProvider({ children }) {
  const [enabled, setEnabled] = useState(false);
  const ref = useRef(null);
  const enabledRef = useRef(false);

  const teardown = useCallback(() => {
    const h = ref.current;
    if (!h) return;
    ref.current = null;
    try {
      if (h.timer) clearInterval(h.timer);
      h.sources.forEach((s) => {
        try { s.stop(); } catch (e) { /* already stopped */ }
        try { s.disconnect(); } catch (e) { /* already disconnected */ }
      });
      if (h.ctx.state !== 'closed') h.ctx.close().catch(() => {});
    } catch (e) { /* ignore teardown races */ }
  }, []);

  const boot = useCallback(() => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    const ctx = new AC();
    ctx.resume?.().catch(() => {});

    const master = ctx.createGain();
    master.gain.value = 0.85;
    master.connect(ctx.destination);

    /* Studio air: 2.2 s loop of soft brown noise through a low-pass */
    const len = Math.floor(ctx.sampleRate * 2.2);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i += 1) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    const air = ctx.createBufferSource();
    air.buffer = buf;
    air.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 320;
    const airGain = ctx.createGain();
    airGain.gain.value = 0.022;
    air.connect(lp); lp.connect(airGain); airGain.connect(master);
    air.start();

    /* Low two-note pad — A2 + E3, slow breathing LFO */
    const padGain = ctx.createGain();
    padGain.gain.value = 0.018;
    padGain.connect(master);
    const padOsc = [];
    [110, 164.81, 220].forEach((freq, i) => {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = i === 2 ? 0.35 : 1;
      o.connect(g); g.connect(padGain);
      o.start();
      padOsc.push(o);
    });
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.09;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.009;
    lfo.connect(lfoGain); lfoGain.connect(padGain.gain);
    lfo.start();

    /* A faint tally-mark chime every 7.5 s while ambience is on */
    const breath = () => {
      const t0 = ctx.currentTime + 0.02;
      [659.25, 987.77].forEach((freq, i) => {
        const o = ctx.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, t0 + i * 0.28);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0 + i * 0.28);
        g.gain.exponentialRampToValueAtTime(i ? 0.006 : 0.009, t0 + i * 0.28 + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + i * 0.28 + 1.6);
        o.connect(g); g.connect(master);
        o.start(t0 + i * 0.28); o.stop(t0 + i * 0.28 + 1.8);
      });
    };
    const timer = setInterval(breath, 7500);

    ref.current = { ctx, master, sources: [...padOsc, air, lfo], timer };
    return ref.current;
  }, []);

  const play = useCallback((kind = 'click') => {
    const h = ref.current;
    if (!h || !h.ctx || h.ctx.state === 'closed') return;
    const ctx = h.ctx;
    const now = ctx.currentTime;
    const tone = (t0, freq, gain, decay, type = 'sine') => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(freq, t0);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain, t0 + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);
      o.connect(g); g.connect(h.master);
      o.start(t0); o.stop(t0 + decay + 0.02);
    };
    if (kind === 'chime') {
      tone(now, 659.25, 0.05, 0.55, 'triangle');
      tone(now + 0.14, 987.77, 0.04, 0.65, 'triangle');
      tone(now + 0.3, 1318.51, 0.032, 0.9, 'sine');
    } else if (kind === 'ping') {
      tone(now, 880, 0.022, 0.14);
    } else if (kind === 'flip') {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(300, now);
      o.frequency.exponentialRampToValueAtTime(720, now + 0.09);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.03, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      o.connect(g); g.connect(h.master);
      o.start(now); o.stop(now + 0.18);
    } else if (kind === 'stamp') {
      tone(now, 196, 0.06, 0.22, 'triangle');
      tone(now + 0.02, 392, 0.03, 0.3, 'sine');
    } else if (kind === 'tick') {
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(460, now);
      o.frequency.exponentialRampToValueAtTime(230, now + 0.045);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.036, now + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      o.connect(g); g.connect(h.master);
      o.start(now); o.stop(now + 0.095);
    } else {
      tone(now, 523.25, 0.026, 0.09);
    }
  }, []);

  const toggle = useCallback(() => {
    if (enabledRef.current) {
      enabledRef.current = false;
      teardown();
      setEnabled(false);
    } else {
      enabledRef.current = true;
      boot();
      setEnabled(true);
    }
  }, [boot, teardown]);

  useEffect(() => () => teardown(), [teardown]);

  return (
    <AudioCtx.Provider value={{ enabled, toggle, play }}>
      {children}
    </AudioCtx.Provider>
  );
}
