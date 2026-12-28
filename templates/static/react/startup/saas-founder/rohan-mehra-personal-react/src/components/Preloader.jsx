import { useEffect, useRef, useState } from 'react';

/* Fast 0→100 counter + split-curtain reveal (~760ms). Skipped under reduced motion. */
export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState('load'); // load → split → gone
  const doneRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    document.body.classList.add('preloading');
    const start = performance.now();
    const DUR = 380;
    let raf = 0;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / DUR);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = window.requestAnimationFrame(tick);
      } else {
        setCount(100);
        setPhase('split');
        if (!doneRef.current) {
          doneRef.current = true;
          document.body.classList.remove('preloading');
          onDoneRef.current?.();
        }
      }
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (phase !== 'split') return undefined;
    const t = window.setTimeout(() => setPhase('gone'), 390);
    return () => window.clearTimeout(t);
  }, [phase]);

  if (phase === 'gone') return null;

  return (
    <div
      className={`preloader ${phase === 'split' ? 'is-split' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      data-preloader
    >
      <span className="preloader__curtain preloader__curtain--l" aria-hidden="true" />
      <span className="preloader__curtain preloader__curtain--r" aria-hidden="true" />
      <div className="preloader__content" aria-hidden="true">
        <div className="preloader__top">
          <span>Rohan Mehra</span>
          <span>Portfolio / 2026</span>
        </div>
        <div className="preloader__center">
          <span className="preloader__num">{String(count).padStart(3, '0')}</span>
          <span className="preloader__pct">%</span>
        </div>
        <div className="preloader__bar">
          <span style={{ width: `${count}%` }} />
        </div>
        <div className="preloader__bottom">
          <span>Assembling the work</span>
          <span>Bengaluru · 12.97°N</span>
        </div>
      </div>
    </div>
  );
}
