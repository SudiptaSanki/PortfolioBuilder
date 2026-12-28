import { useCallback, useEffect, useRef, useState } from 'react';

// Opt-in site ambience. One AudioContext is created when the visitor switches
// sound on and closed again when they switch it off or leave the page.
// No audio is created or fetched before an explicit click.
export default function useSiteAudio() {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef(null);

  const stop = useCallback(() => {
    const ctx = ctxRef.current;
    ctxRef.current = null;
    if (ctx) {
      try {
        ctx.close();
      } catch (err) {
        /* already closed */
      }
    }
    window.__kestrelAudio = 'closed';
    setEnabled(false);
  }, []);

  const start = useCallback(async () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC || ctxRef.current) return;
    const ctx = new AC();
    ctxRef.current = ctx;
    window.__kestrelAudioCount = (window.__kestrelAudioCount || 0) + 1;
    window.__kestrelAudio = ctx.state;
    try {
      if (ctx.state === 'suspended') await ctx.resume();
      window.__kestrelAudio = ctx.state;
    } catch (err) {
      /* state stays suspended until a later gesture */
    }

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.085, ctx.currentTime + 1.6);
    master.connect(ctx.destination);

    // Low site hum — two detuned oscillators through a low-pass
    const hum = ctx.createGain();
    hum.gain.value = 0.5;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 190;
    lp.Q.value = 0.7;
    const o1 = ctx.createOscillator();
    o1.type = 'sine';
    o1.frequency.value = 55;
    const o2 = ctx.createOscillator();
    o2.type = 'triangle';
    o2.frequency.value = 82.5;
    o2.detune.value = 6;
    const o2g = ctx.createGain();
    o2g.gain.value = 0.32;
    o1.connect(lp);
    o2.connect(o2g);
    o2g.connect(lp);
    lp.connect(hum);
    hum.connect(master);
    o1.start();
    o2.start();

    // Slow brown-noise air bed so the hum reads as wind across a high deck
    const len = Math.floor(ctx.sampleRate * 4);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i += 1) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 2.8;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;
    const nf = ctx.createBiquadFilter();
    nf.type = 'bandpass';
    nf.frequency.value = 420;
    nf.Q.value = 0.6;
    const ng = ctx.createGain();
    ng.gain.value = 0.32;
    noise.connect(nf);
    nf.connect(ng);
    ng.connect(master);
    noise.start();

    // Very slow swell on the hum
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.08;
    const lfoG = ctx.createGain();
    lfoG.gain.value = 0.14;
    lfo.connect(lfoG);
    lfoG.connect(hum.gain);
    lfo.start();

    setEnabled(true);
  }, []);

  const toggle = useCallback(() => {
    if (ctxRef.current) stop();
    else start();
  }, [start, stop]);

  useEffect(
    () => () => {
      if (ctxRef.current) {
        try {
          ctxRef.current.close();
        } catch (err) {
          /* noop */
        }
        ctxRef.current = null;
      }
    },
    []
  );

  return { enabled, toggle };
}
