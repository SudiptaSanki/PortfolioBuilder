import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

// "60 FPS // WORLD READY" progress bar + split-curtain reveal.
// Runs ~0.7s, skipped and unmounted entirely under prefers-reduced-motion.
export default function Preloader({ reduced, onDone }) {
  const [phase, setPhase] = useState(reduced ? 'gone' : 'boot');
  const [progress, setProgress] = useState(0);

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
    const COUNT_MS = 430;

    const tick = (now) => {
      if (t0 === null) t0 = now;
      const p = Math.min(1, (now - t0) / COUNT_MS);
      const eased = 1 - Math.pow(1 - p, 3);
      setProgress(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timers.push(
          window.setTimeout(() => {
            flushSync(() => setPhase('reveal'));
          }, 60)
        );
        timers.push(
          window.setTimeout(() => {
            flushSync(() => setPhase('gone'));
            document.documentElement.classList.remove('is-loading');
            if (onDone) onDone();
          }, 60 + 300)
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

  const ratio = Math.max(0, Math.min(1, progress / 100));
  const frames = Math.round((progress / 100) * 60);

  return (
    <div
      className={`preloader${phase === 'reveal' ? ' is-reveal' : ''}`}
      data-preloader={phase}
      aria-hidden="true"
    >
      <div className="preloader-grid" />
      <div className="preloader-shutter preloader-shutter-top" />
      <div className="preloader-shutter preloader-shutter-bottom" />
      <div className="preloader-content">
        <div className="preloader-top">
          <span className="preloader-brand">NYX &amp; VOXEL // WORLD_BOOT</span>
          <span className="preloader-meta">SEQ 0x2F · ISO-3D</span>
        </div>
        <div className="preloader-mid">
          <div className="preloader-headline">
            <span className="preloader-fps">
              <span data-preloader-fps>{String(frames).padStart(2, '0')}</span> FPS
            </span>
            <span className="preloader-slashes">//</span>
            <span className="preloader-ready">WORLD READY</span>
          </div>
          <div className="preloader-bar" role="presentation">
            <span className="preloader-bar-fill" style={{ transform: `scaleX(${ratio})` }} />
            <span className="preloader-bar-ticks" />
          </div>
          <div className="preloader-scale">
            <span>MESH 144</span>
            <span>LIGHT 03</span>
            <span>WEATHER 03</span>
            <span className="preloader-pct" data-progress-num>
              {String(progress).padStart(3, '0')}%
            </span>
          </div>
        </div>
        <div className="preloader-bottom">
          <span className="preloader-tag">Indie Game &amp; Interactive Worlds Studio</span>
        </div>
      </div>
    </div>
  );
}
