import { useEffect, useRef, useState } from 'react';

/* Coordinate-lock preloader: the readout runs 000,000 → 100,100 while the
   percentage ticks to 100%, then the whole plate lifts away (~1s total).
   Never mounted under prefers-reduced-motion. */
export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState('lock'); // lock → open → gone
  const doneRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    document.body.classList.add('preloading');
    const start = performance.now();
    const DUR = 560;
    let raf = 0;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / DUR);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = window.requestAnimationFrame(tick);
      } else {
        setCount(100);
        setPhase('open');
        if (!doneRef.current) {
          doneRef.current = true;
          document.body.classList.remove('preloading');
          onDoneRef.current?.();
        }
      }
    };
    raf = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(raf);
      document.body.classList.remove('preloading');
    };
  }, []);

  useEffect(() => {
    if (phase !== 'open') return undefined;
    const t = window.setTimeout(() => setPhase('gone'), 440);
    return () => window.clearTimeout(t);
  }, [phase]);

  if (phase === 'gone') return null;

  const x = String(count).padStart(3, '0');
  const y = String(count).padStart(3, '0');
  const pct = String(count).padStart(3, '0');

  return (
    <div
      className={`preloader ${phase === 'open' ? 'is-open' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Locking grid coordinates"
      data-preloader
    >
      <span className="preloader__axis preloader__axis--x" aria-hidden="true" />
      <span className="preloader__axis preloader__axis--y" aria-hidden="true" />
      <div className="preloader__top" aria-hidden="true">
        <span>NIKO LINDHOLM</span>
        <span>HELSINKI · 60.17°N · 24.94°E</span>
      </div>
      <div className="preloader__center" aria-hidden="true">
        <span className="preloader__label">COORDINATE LOCK</span>
        <span className="preloader__coords">
          {x}
          <i>,</i>
          {y}
        </span>
        <span className="preloader__arrow">
          → {pct}
          <i>%</i>
        </span>
        <span className="preloader__bar">
          <b style={{ transform: `scaleX(${count / 100})` }} />
        </span>
      </div>
      <div className="preloader__bottom" aria-hidden="true">
        <span>LOCKING GRID AXES</span>
        <span>000,000 → 100%</span>
      </div>
    </div>
  );
}
