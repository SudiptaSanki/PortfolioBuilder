import { useEffect, useRef, useState } from 'react';

const BAR_COUNT = 36;
const FIXED_PHASE = 0.22;

function barHeight(mode, i, phase) {
  const frac = phase - Math.floor(phase);
  const kick = Math.exp(-frac * 4.2);
  if (mode === 'light') {
    const sweep = Math.pow(0.5 + 0.5 * Math.sin(i * 0.82 - phase * 3.2 + (i % 5) * 0.85), 2.0);
    const amp = 0.20 + 0.60 * sweep + 0.24 * kick * (i % 4 === 0 ? 1.0 : 0.35);
    return Math.max(0.08, Math.min(0.98, amp));
  }
  if (mode === 'led') {
    const group = Math.floor(i / 3);
    const wave = 0.5 + 0.5 * Math.sin(group * 0.78 + phase * 2.1);
    const amp = 0.28 + 0.42 * wave + 0.24 * kick * (0.55 + 0.45 * Math.cos(i * 0.47));
    return Math.max(0.08, Math.min(0.98, amp));
  }
  // audio: pronounced low / mid bands with a sub-heavy kick
  const band = 0.5 + 0.5 * Math.sin(i * 0.54 + phase * 2.6 + Math.sin(i * 0.22) * 1.6);
  const narrow = 0.5 + 0.5 * Math.sin(i * 1.12 + 1.3);
  const amp = 0.30 + 0.38 * band + 0.26 * kick * (0.45 + 0.55 * narrow);
  return Math.max(0.08, Math.min(0.98, amp));
}

export default function EqualizerBars({ mode, bpm, reduced, apiRef }) {
  const wrapRef = useRef(null);
  const barRefs = useRef([]);
  const [visible, setVisible] = useState(false);
  const bpmRef = useRef(bpm);
  bpmRef.current = bpm;
  const framesRef = useRef(0);
  const clockRef = useRef({
    bpm,
    base: FIXED_PHASE,
    start: typeof performance !== 'undefined' ? performance.now() : 0
  });

  // Pause the loop when the rig panel is off-screen.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setVisible(entry.isIntersecting));
      },
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Re-base the beat phase when the global tempo changes.
  useEffect(() => {
    const now = performance.now();
    const c = clockRef.current;
    if (!reduced) {
      const elapsed = Math.max(0, now - c.start) / 1000;
      c.base = c.base + (elapsed * c.bpm) / 60;
      c.start = now;
    }
    c.bpm = bpm;
  }, [bpm, reduced]);

  useEffect(() => {
    const bars = barRefs.current;
    const apply = (phase) => {
      for (let i = 0; i < bars.length; i += 1) {
        const el = bars[i];
        if (!el) continue;
        el.style.transform = `scaleY(${barHeight(mode, i, phase).toFixed(3)})`;
      }
    };

    if (reduced) {
      apply(FIXED_PHASE);
      if (apiRef) apiRef.current = { frames: framesRef.current, mode, bpm: bpmRef.current, reduced: true };
      return undefined;
    }

    // Draw a first frame right away so the panel never flashes empty.
    const clock = clockRef.current;
    const phaseAt = (now) => {
      if (reduced) return FIXED_PHASE;
      const elapsed = Math.max(0, now - clock.start) / 1000;
      return clock.base + (elapsed * clock.bpm) / 60;
    };
    apply(phaseAt(performance.now()));
    if (apiRef) apiRef.current = { frames: framesRef.current, mode, bpm: bpmRef.current, reduced: false };

    if (!visible) return undefined;

    let raf = 0;
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const phase = phaseAt(now);
      apply(phase);
      framesRef.current += 1;
      if (apiRef) apiRef.current = { frames: framesRef.current, mode, bpm: bpmRef.current, reduced: false };
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [mode, reduced, visible, apiRef]);

  return (
    <div
      className="eq-bars"
      data-mode={mode}
      ref={wrapRef}
      role="img"
      aria-label={`Animated equalizer bars for ${mode === 'audio' ? 'line array audio' : mode === 'light' ? 'kinetic DMX light' : 'real-time LED visuals'}`}
    >
      {Array.from({ length: BAR_COUNT }, (_, i) => (
        <span
          key={i}
          className="eq-bar"
          ref={(node) => {
            barRefs.current[i] = node;
          }}
          style={{ '--i': i }}
        />
      ))}
    </div>
  );
}
