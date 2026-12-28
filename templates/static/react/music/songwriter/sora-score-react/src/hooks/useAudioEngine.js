import { useCallback, useRef } from 'react';

/* Eight original voicings, one per project — a gentle D-major / pentatonic
   cycle that sounds like plucked strings in a small room. Off by default;
   the AudioContext is only created inside the SOUND toggle click (user gesture). */
export const CHORDS = [
  [146.83, 220.0, 277.18, 329.63, 369.99, 440.0], // 01 Dmaj9
  [123.47, 185.0, 220.0, 293.66, 369.99],          // 02 Bm7
  [98.0, 146.83, 185.0, 246.94, 293.66],           // 03 Gmaj7
  [110.0, 164.81, 185.0, 246.94, 277.18],          // 04 A6/9
  [92.5, 138.59, 164.81, 207.65, 220.0, 329.63],   // 05 F#m9
  [82.41, 123.47, 146.83, 185.0, 196.0, 246.94],   // 06 Em9
  [73.42, 110.0, 123.47, 164.81, 185.0, 246.94],   // 07 D6/9
  [110.0, 146.83, 164.81, 220.0, 277.18]           // 08 Asus4
];

export default function useAudioEngine() {
  const ctxRef = useRef(null);
  const masterRef = useRef(null);
  const lastRef = useRef({ i: -1, t: 0 });
  const countRef = useRef(0);

  const ensure = useCallback(() => {
    if (typeof window === 'undefined') return null;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctxRef.current) {
      const ctx = new AC();
      const master = ctx.createGain();
      master.gain.value = 0.52;

      // soft room tail — a short feedback delay, no external audio files
      const delay = ctx.createDelay(0.8);
      delay.delayTime.value = 0.29;
      const fb = ctx.createGain();
      fb.gain.value = 0.16;
      const wet = ctx.createGain();
      wet.gain.value = 0.2;
      master.connect(delay);
      delay.connect(fb);
      fb.connect(delay);
      delay.connect(wet);
      wet.connect(ctx.destination);
      master.connect(ctx.destination);

      ctx.onstatechange = () => {
        if (typeof document !== 'undefined') {
          document.documentElement.dataset.audio = ctx.state;
        }
      };
      ctxRef.current = ctx;
      masterRef.current = master;
    }
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current
        .resume()
        .then(() => {
          if (typeof document !== 'undefined' && ctxRef.current) {
            document.documentElement.dataset.audio = ctxRef.current.state;
          }
        })
        .catch(() => {});
    }
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.audio = ctxRef.current.state;
    }
    return ctxRef.current;
  }, []);

  const suspend = useCallback(() => {
    const ctx = ctxRef.current;
    if (ctx && ctx.state === 'running') {
      ctx
        .suspend()
        .then(() => {
          if (typeof document !== 'undefined' && ctxRef.current) {
            document.documentElement.dataset.audio = ctxRef.current.state;
          }
        })
        .catch(() => {});
    }
    if (typeof document !== 'undefined' && ctx) {
      document.documentElement.dataset.audio = ctx.state;
    }
  }, []);

  const playChord = useCallback(
    (index) => {
      const ctx = ensure();
      if (!ctx) return false;
      const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
      if (lastRef.current.i === index && nowMs - lastRef.current.t < 320) return false;
      lastRef.current = { i: index, t: nowMs };

      const chord = CHORDS[((index % CHORDS.length) + CHORDS.length) % CHORDS.length];
      const t0 = ctx.currentTime + 0.025;
      const peak = 0.08 / Math.sqrt(chord.length);

      chord.forEach((freq, n) => {
        const t = t0 + n * 0.05;
        const osc = ctx.createOscillator();
        osc.type = n === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, t);

        const shimmer = ctx.createOscillator();
        shimmer.type = 'sine';
        shimmer.frequency.setValueAtTime(freq * 2, t);
        shimmer.detune.setValueAtTime(n % 2 ? 5 : -5, t);
        const shimmerGain = ctx.createGain();
        shimmerGain.gain.value = 0.16;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1550 + n * 140, t);
        filter.Q.value = 0.55;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(peak, t + 0.035 + n * 0.009);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.65);

        osc.connect(filter);
        shimmer.connect(shimmerGain);
        shimmerGain.connect(filter);
        filter.connect(gain);
        gain.connect(masterRef.current);

        osc.start(t);
        shimmer.start(t + 0.008);
        osc.stop(t + 1.82);
        shimmer.stop(t + 1.35);
        osc.onended = () => {
          try {
            osc.disconnect();
            shimmer.disconnect();
            shimmerGain.disconnect();
            filter.disconnect();
            gain.disconnect();
          } catch (e) {
            /* already disconnected */
          }
        };
      });

      countRef.current += 1;
      if (typeof document !== 'undefined') {
        document.documentElement.dataset.chords = String(countRef.current);
        document.documentElement.dataset.audio = ctx.state;
      }
      return true;
    },
    [ensure]
  );

  const playTick = useCallback(() => {
    const ctx = ensure();
    if (!ctx) return;
    const t = ctx.currentTime + 0.01;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(760, t);
    osc.frequency.exponentialRampToValueAtTime(520, t + 0.12);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.05, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
    osc.connect(gain);
    gain.connect(masterRef.current);
    osc.start(t);
    osc.stop(t + 0.28);
    osc.onended = () => {
      try {
        osc.disconnect();
        gain.disconnect();
      } catch (e) {
        /* already disconnected */
      }
    };
  }, [ensure]);

  return { ensure, suspend, playChord, playTick };
}
