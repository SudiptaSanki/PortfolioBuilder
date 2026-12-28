import { useEffect, useRef, useState } from 'react';

/**
 * Tailor thread-stitch SVG draw (ATELIER SORAIA) + split curtain.
 * The split waits for the GLSL cloth's first rendered frame (or a safety fallback)
 * so the curtain never uncovers an empty stage on slow devices.
 */
export default function Preloader({ onDone, ready }) {
  const [reveal, setReveal] = useState(false);
  const [pct, setPct] = useState(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  const startRef = useRef(0);
  if (!startRef.current) startRef.current = performance.now();
  const scheduledRef = useRef(false);
  const finishedRef = useRef(false);
  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    if (doneRef.current) doneRef.current();
  };

  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const stitchMs = 760;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / stitchMs);
      setPct(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    let revealTimer = 0;
    let doneTimer = 0;
    let fallbackTimer = 0;
    let rafA = 0;
    let rafB = 0;
    const schedule = () => {
      if (scheduledRef.current) return;
      scheduledRef.current = true;
      const elapsed = performance.now() - startRef.current;
      const wait = Math.max(0, 820 - elapsed);
      revealTimer = setTimeout(() => setReveal(true), wait);
      // Normally finishes on the curtain's transitionend (~0.62s); this is the safety net
      // for environments that pause transitions (throttled tabs, headless without frames).
      doneTimer = setTimeout(finish, wait + 2200);
    };
    // Wait two paint frames after the first cloth frame so the warmed stage is ready beneath the curtain.
    const scheduleAfterPaint = () => {
      let n = 0;
      const step = () => {
        n += 1;
        if (n >= 2) schedule();
        else rafB = requestAnimationFrame(step);
      };
      rafA = requestAnimationFrame(step);
    };
    if (ready) scheduleAfterPaint();
    else fallbackTimer = setTimeout(schedule, 2800);
    return () => {
      cancelAnimationFrame(rafA);
      cancelAnimationFrame(rafB);
      clearTimeout(revealTimer);
      clearTimeout(doneTimer);
      clearTimeout(fallbackTimer);
    };
  }, [ready]);

  return (
    <div
      className={`preloader${reveal ? ' is-reveal' : ''}`}
      data-preloader={reveal ? 'reveal' : 'stitch'}
      role="status"
      aria-live="polite"
      aria-label="Atelier Soraia is threading the cloth"
    >
      <div className="preloader-panels" aria-hidden="true">
        <span
          className="preloader-panel preloader-panel-l"
          onTransitionEnd={(e) => {
            if (e.propertyName === 'transform') finish();
          }}
        />
        <span className="preloader-panel preloader-panel-r" />
      </div>
      <div className="preloader-stage">
        <svg className="preloader-mark" viewBox="0 0 900 230" role="img" aria-label="Atelier Soraia">
          <text className="preloader-text" x="450" y="126" textAnchor="middle">
            ATELIER SORAIA
          </text>
          <path className="preloader-stitchline" d="M132 172 H768" />
          <path className="preloader-thread" d="M132 172 H768" />
          <g className="preloader-needle" aria-hidden="true">
            <path d="M0 0 L58 0" stroke="#F97316" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M58 0 l-7 -4 v8 z" fill="#FB7185" />
            <circle cx="0" cy="0" r="3.4" fill="none" stroke="#FAF8F5" strokeWidth="1.4" />
          </g>
        </svg>
        <div className="preloader-meta">
          <span>COMPUTATIONAL KNITWEAR — LISBON</span>
          <span className="preloader-count" data-progress-num>
            STITCH {String(pct).padStart(3, '0')}
          </span>
        </div>
      </div>
    </div>
  );
}
