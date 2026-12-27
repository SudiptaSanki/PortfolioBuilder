'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

/* Opt-in Web Audio: a quiet room tone (filtered noise + low hum) and a short
   mechanical register click for controls. Off by default, one AudioContext
   created on enable, fully torn down on disable or unmount. */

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

    /* Room tone: 2 s loop of warm filtered noise */
    const len = Math.floor(ctx.sampleRate * 2);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i += 1) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 240;
    const tone = ctx.createGain();
    tone.gain.value = 0.05;
    noise.connect(lp); lp.connect(tone); tone.connect(master);
    noise.start();

    /* Low hum of the lecture-hall radiators */
    const hum = ctx.createOscillator();
    hum.type = 'sine';
    hum.frequency.value = 55;
    const humGain = ctx.createGain();
    humGain.gain.value = 0.012;
    hum.connect(humGain); humGain.connect(master);
    hum.start();

    ref.current = { ctx, master, sources: [noise, hum] };
    return ref.current;
  }, []);

  const click = useCallback((kind = 'click') => {
    const h = ref.current;
    if (!h || !h.ctx || h.ctx.state === 'closed') return;
    const ctx = h.ctx;
    const now = ctx.currentTime;
    const burst = (t0, freq, gain) => {
      const o = ctx.createOscillator();
      o.type = 'square';
      o.frequency.setValueAtTime(freq, t0);
      o.frequency.exponentialRampToValueAtTime(Math.max(60, freq * 0.45), t0 + 0.045);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain, t0 + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.06);
      o.connect(g); g.connect(h.master);
      o.start(t0); o.stop(t0 + 0.075);
    };
    if (kind === 'ping') {
      burst(now, 880, 0.035);
    } else if (kind === 'register') {
      /* two-stage mechanical register: lever then tooth */
      burst(now, 320, 0.06);
      burst(now + 0.042, 190, 0.045);
    } else {
      burst(now, 420, 0.05);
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
    <AudioCtx.Provider value={{ enabled, toggle, play: click }}>
      {children}
    </AudioCtx.Provider>
  );
}
