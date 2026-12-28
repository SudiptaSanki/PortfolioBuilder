'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

/* Opt-in Web Audio for Solvay & Bloom.
   Off by default. On enable: a quiet atelier room tone (filtered brown air),
   a slow crystal harmonic breath every few seconds, and small UI voices — a
   lacquered tick, a glass ping for sliders, and a two-note amber chime on
   confirmation. Exactly one AudioContext is created on enable and closed on
   disable or unmount. */

const AudioCtx = createContext({ enabled: false, toggle: () => {}, play: () => {} });

export const useAudio = () => useContext(AudioCtx);

export default function AudioProvider({ children }) {
  const [enabled, setEnabled] = useState(false);
  const ref = useRef(null);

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
    master.gain.value = 0.9;
    master.connect(ctx.destination);

    /* Atelier air: 2.4 s loop of soft brown noise through a low-pass */
    const len = Math.floor(ctx.sampleRate * 2.4);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i += 1) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.015 * white) / 1.015;
      data[i] = last * 3.1;
    }
    const air = ctx.createBufferSource();
    air.buffer = buf;
    air.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 260;
    const airGain = ctx.createGain();
    airGain.gain.value = 0.024;
    air.connect(lp); lp.connect(airGain); airGain.connect(master);
    air.start();

    /* Slow crystal harmonic — a faint high breath every 5.5 s */
    const breath = () => {
      const t0 = ctx.currentTime + 0.02;
      [1318.51, 1975.53].forEach((freq, i) => {
        const o = ctx.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, t0);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(i ? 0.008 : 0.013, t0 + 0.9);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.4 + i * 0.4);
        o.connect(g); g.connect(master);
        o.start(t0); o.stop(t0 + 4.2);
      });
    };
    breath();
    const timer = setInterval(breath, 5500);

    ref.current = { ctx, master, sources: [air], timer };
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
      tone(now, 783.99, 0.05, 0.7);
      tone(now + 0.16, 1174.66, 0.038, 0.85);
    } else if (kind === 'ping') {
      tone(now, 880, 0.026, 0.16);
    } else if (kind === 'tick') {
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(480, now);
      o.frequency.exponentialRampToValueAtTime(220, now + 0.05);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.042, now + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
      o.connect(g); g.connect(h.master);
      o.start(now); o.stop(now + 0.1);
    } else {
      tone(now, 523.25, 0.03, 0.08);
    }
  }, []);

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      if (prev) {
        teardown();
        return false;
      }
      boot();
      return true;
    });
  }, [boot, teardown]);

  useEffect(() => () => teardown(), [teardown]);

  return (
    <AudioCtx.Provider value={{ enabled, toggle, play }}>
      {children}
    </AudioCtx.Provider>
  );
}
