import { useEffect, useState } from 'react';

// Warm oven-temperature counter (20°C → 485°C) + split-shutter reveal.
// Skipped entirely under prefers-reduced-motion.
export default function Preloader({ reduced, onDone }) {
  const [phase, setPhase] = useState(reduced ? 'gone' : 'count');
  const [temp, setTemp] = useState(20);

  useEffect(() => {
    if (reduced) {
      setPhase('gone');
      document.documentElement.classList.remove('is-loading');
      if (onDone) onDone();
      return undefined;
    }
    document.documentElement.classList.add('is-loading');
    let raf = 0;
    let t0 = null;
    const timers = [];
    const COUNT_MS = 860;

    const tick = (now) => {
      // Start the clock on the first frame that actually paints, so a slow
      // WebGL warm-up never skips the counter.
      if (t0 === null) t0 = now;
      const p = Math.min(1, (now - t0) / COUNT_MS);
      const eased = 1 - Math.pow(1 - p, 3);
      setTemp(Math.round(20 + eased * 465));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timers.push(window.setTimeout(() => setPhase('reveal'), 110));
        timers.push(
          window.setTimeout(() => {
            setPhase('gone');
            document.documentElement.classList.remove('is-loading');
            if (onDone) onDone();
          }, 110 + 690)
        );
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach((id) => clearTimeout(id));
      document.documentElement.classList.remove('is-loading');
    };
  }, [reduced, onDone]);

  if (reduced || phase === 'gone') return null;

  const ratio = Math.max(0, Math.min(1, (temp - 20) / 465));
  const digits = String(temp).padStart(3, ' ').split('');

  return (
    <div className={`preloader${phase === 'reveal' ? ' is-reveal' : ''}`} data-preloader={phase} aria-hidden="true">
      <div className="preloader-shutter preloader-shutter-top" />
      <div className="preloader-shutter preloader-shutter-bottom" />
      <div className="preloader-content">
        <span className="preloader-label">Preheating the stone — Forno Nove</span>
        <div className="preloader-temp" aria-label={`${temp} degrees Celsius`}>
          <span className="preloader-digits" data-temp>
            {digits.map((d, i) => (
              <span className="preloader-digit" key={i}>
                {d === ' ' ? '' : d}
              </span>
            ))}
          </span>
          <span className="preloader-deg">°C</span>
        </div>
        <div className="preloader-bar">
          <span style={{ transform: `scaleX(${ratio})` }} />
        </div>
        <div className="preloader-scale">
          <span>20°</span>
          <span>185°</span>
          <span>350°</span>
          <span>485°</span>
        </div>
      </div>
    </div>
  );
}
