import React, { useEffect, useRef } from 'react';
import { TIMES } from '../data/content.js';
import { paintPondScene } from '../lib/art.js';

// A complete Canvas-2D impressionist pond used for ?no3d, WebGL-disabled
// browsers and while a lost WebGL context is restoring. It repaints when the
// hour changes and keeps a quiet CSS shimmer layer for life.
export default function PondFallback({ time = 'dawn', onPainted }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const paintedRef = useRef(onPainted);
  paintedRef.current = onPainted;

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;
    let cancelled = false;
    let rafId = 0;

    const draw = () => {
      if (cancelled) return;
      const w = Math.max(320, Math.round(wrap.clientWidth || window.innerWidth));
      const h = Math.max(420, Math.round(wrap.clientHeight || window.innerHeight));
      const aspect = w / h;
      const portrait = aspect < 0.82;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
      const W = Math.min(1600, Math.round(w * dpr));
      const H = Math.min(1700, Math.round(h * dpr));
      const palette = TIMES[time] || TIMES.dawn;
      try {
        paintPondScene(canvas, {
          palette,
          width: W,
          height: H,
          config: {
            seed: 977 + (time === 'noon' ? 3 : time === 'dusk' ? 6 : time === 'mist' ? 9 : 0),
            horizon: portrait ? 0.27 : 0.3,
            bridge: true,
            bridgeSpan: portrait ? [0.3, 0.8] : [0.035, 0.36],
            bridgeHeight: portrait ? 0.075 : 0.055,
            willow: 'both',
            willowReach: portrait ? 0.58 : 0.54,
            sun: time !== 'mist',
            sunPos: portrait ? [0.24, 0.18] : [0.23, 0.18],
            reflectionColumn: time !== 'mist',
            padCount: portrait ? 0.95 : 1.16,
            padBias: 'balanced',
            blossomRate: 0.46,
            density: 1.06,
            vignette: 0.2,
            mistVeil: time === 'mist' ? 0.16 : 0,
          },
        });
        if (paintedRef.current) paintedRef.current();
      } catch (e) {
        // canvas 2d unavailable — the CSS pond ground below still holds
        if (paintedRef.current) paintedRef.current();
      }
    };

    const schedule = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(draw);
    };

    draw();
    const ro = new ResizeObserver(schedule);
    ro.observe(wrap);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [time]);

  return (
    <div className="pond-fallback" ref={wrapRef}>
      <canvas
        ref={canvasRef}
        className="pond-fallback-canvas"
        role="img"
        aria-label={`Painted view of the water-lily pond at ${(TIMES[time] || TIMES.dawn).label.toLowerCase()}`}
      />
      <span className="fallback-shimmer" aria-hidden="true" />
    </div>
  );
}
