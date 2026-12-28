import { useCallback, useEffect, useRef, useState } from 'react';

// Opt-in Web Audio: a soft wood-block tick as the cord passes centre and a small
// three-note chime when a drag is released. Silent until the user switches it on.
export function useAudio() {
  const [enabled, setEnabled] = useState(false);
  const enabledRef = useRef(false);
  const ctxRef = useRef(null);

  const ensure = useCallback(() => {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctxRef.current) ctxRef.current = new AC();
      if (ctxRef.current.state === 'suspended') ctxRef.current.resume().catch(() => {});
      return ctxRef.current;
    } catch (e) {
      return null;
    }
  }, []);

  const tone = useCallback((freq, dur, type, gain, delay = 0) => {
    const ctx = ensure();
    if (!ctx) return;
    try {
      const t = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.03);
    } catch (e) {
      /* audio is optional */
    }
  }, [ensure]);

  const toggle = useCallback(() => {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);
    if (next) {
      ensure();
      tone(660, 0.2, 'sine', 0.045);
      tone(990, 0.26, 'sine', 0.03, 0.08);
    }
    return next;
  }, [ensure, tone]);

  const tick = useCallback((v = 1) => {
    if (!enabledRef.current) return;
    const level = Math.max(0.35, Math.min(1, v));
    tone(170 + 110 * level, 0.055, 'triangle', 0.04 * level);
  }, [tone]);

  const chime = useCallback(() => {
    if (!enabledRef.current) return;
    tone(523.25, 0.5, 'sine', 0.045);
    tone(784, 0.6, 'sine', 0.034, 0.08);
    tone(1046.5, 0.85, 'sine', 0.026, 0.16);
  }, [tone]);

  useEffect(() => () => {
    try {
      if (ctxRef.current && ctxRef.current.close) ctxRef.current.close();
    } catch (e) {
      /* noop */
    }
  }, []);

  return { enabled, toggle, tick, chime };
}
