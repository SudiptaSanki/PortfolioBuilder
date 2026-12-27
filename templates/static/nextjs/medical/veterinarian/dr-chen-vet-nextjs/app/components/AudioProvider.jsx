'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

/* Opt-in Web Audio for CHEN · VET.
   On enable: a quiet clinic room tone (filtered air noise) plus a gentle
   92 bpm lub-dub heartbeat scheduled on a timer. Controls play a soft wooden
   tick, a two-note chime and a slider ping. One AudioContext is created on
   enable and fully closed on disable or unmount. Off by default. */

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

    /* Clinic air: 2 s loop of soft brown noise through a low-pass */
    const len = Math.floor(ctx.sampleRate * 2);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i += 1) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.018 * white) / 1.018;
      data[i] = last * 3.0;
    }
    const air = ctx.createBufferSource();
    air.buffer = buf;
    air.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 220;
    const airGain = ctx.createGain();
    airGain.gain.value = 0.028;
    air.connect(lp); lp.connect(airGain); airGain.connect(master);
    air.start();

    /* Gentle lub-dub heartbeat at 92 bpm */
    const thump = (t0, freq, gain, decay) => {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, t0);
      o.frequency.exponentialRampToValueAtTime(freq * 0.72, t0 + decay);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain, t0 + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);
      o.connect(g); g.connect(master);
      o.start(t0); o.stop(t0 + decay + 0.02);
    };
    const beat = () => {
      const now = ctx.currentTime + 0.02;
      thump(now, 58, 0.055, 0.13);
      thump(now + 0.17, 50, 0.034, 0.12);
    };
    beat();
    const timer = setInterval(beat, 652);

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
      tone(now, 659.25, 0.045, 0.55);
      tone(now + 0.14, 987.77, 0.036, 0.65);
    } else if (kind === 'ping') {
      tone(now, 783.99, 0.03, 0.12);
    } else if (kind === 'tick') {
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(520, now);
      o.frequency.exponentialRampToValueAtTime(260, now + 0.045);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.04, now + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
      o.connect(g); g.connect(h.master);
      o.start(now); o.stop(now + 0.085);
    } else {
      tone(now, 440, 0.035, 0.07);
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
