import { useCallback, useEffect, useRef } from 'react';
import { Ellipsis, LayoutGrid } from 'lucide-react';

const HOLD_MS = 520;
const RADIUS = 25;
const CIRC = 2 * Math.PI * RADIUS;

/* Hold-to-switch view control.
   Press and hold the dial (pointer, or Space/Enter while focused) for 520 ms to move between
   the Ledger and the Index Grid. Releasing early cancels and the ring eases back. Pressing G
   anywhere does the same thing instantly. */
export default function HoldSwitch({ view, onSwitch, reduced, holdDebug }) {
  const btnRef = useRef(null);
  const ringRef = useRef(null);
  const rafRef = useRef(0);
  const timerRef = useRef(0);
  const holdingRef = useRef(false);
  const doneRef = useRef(false);
  const progressRef = useRef(0);
  const startRef = useRef(0);
  const onSwitchRef = useRef(onSwitch);
  onSwitchRef.current = onSwitch;
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  const paint = useCallback(
    (p) => {
      const ring = ringRef.current;
      if (ring) ring.style.strokeDashoffset = String(CIRC * (1 - p));
      if (holdDebug) holdDebug.current.progress = +p.toFixed(3);
    },
    [holdDebug]
  );

  const clearPulse = useCallback(() => {
    const btn = btnRef.current;
    if (btn) btn.classList.remove('is-pulse');
  }, []);

  const cancel = useCallback(() => {
    if (!holdingRef.current) return;
    holdingRef.current = false;
    cancelAnimationFrame(rafRef.current);
    progressRef.current = 0;
    if (holdDebug) holdDebug.current.holding = false;
    const btn = btnRef.current;
    if (btn) btn.classList.remove('is-holding');
    const ring = ringRef.current;
    if (ring) {
      ring.style.transition = reducedRef.current ? 'none' : 'stroke-dashoffset 200ms cubic-bezier(0.22, 1, 0.36, 1)';
      ring.style.strokeDashoffset = String(CIRC);
      window.setTimeout(() => {
        if (ringRef.current) ringRef.current.style.transition = '';
      }, 230);
    }
    paint(0);
  }, [holdDebug, paint]);

  const tick = useCallback(() => {
    if (!holdingRef.current) return;
    const elapsed = performance.now() - startRef.current;
    const p = Math.min(1, elapsed / HOLD_MS);
    progressRef.current = p;
    paint(p);
    if (p >= 1) {
      holdingRef.current = false;
      doneRef.current = true;
      if (holdDebug) holdDebug.current.holding = false;
      const btn = btnRef.current;
      if (btn) {
        btn.classList.remove('is-holding');
        btn.classList.add('is-pulse');
        window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(clearPulse, 520);
      }
      const ring = ringRef.current;
      if (ring) {
        ring.style.transition = 'stroke-dashoffset 240ms cubic-bezier(0.22, 1, 0.36, 1)';
        ring.style.strokeDashoffset = String(CIRC);
        window.setTimeout(() => {
          if (ringRef.current) ringRef.current.style.transition = '';
        }, 260);
      }
      paint(0);
      onSwitchRef.current?.('hold');
      return;
    }
    rafRef.current = requestAnimationFrame(tick);
  }, [clearPulse, holdDebug, paint]);

  const start = useCallback(() => {
    if (holdingRef.current) return;
    doneRef.current = false;
    holdingRef.current = true;
    if (holdDebug) holdDebug.current.holding = true;
    startRef.current = performance.now();
    progressRef.current = 0;
    const btn = btnRef.current;
    if (btn) {
      btn.classList.remove('is-pulse');
      btn.classList.add('is-holding');
    }
    const ring = ringRef.current;
    if (ring) {
      ring.style.transition = 'none';
      ring.style.strokeDashoffset = String(CIRC);
    }
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  }, [holdDebug, tick]);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.clearTimeout(timerRef.current);
    };
  }, []);

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (err) {
      /* noop */
    }
    start();
  };

  const onPointerEnd = () => {
    if (holdingRef.current) cancel();
    if (doneRef.current) doneRef.current = false;
  };

  const onKeyDown = (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (!e.repeat && !holdingRef.current) start();
    }
  };

  const onKeyUp = (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (holdingRef.current) cancel();
    }
  };

  const isGrid = view === 'grid';

  return (
    <button
      ref={btnRef}
      type="button"
      className="view-hold"
      data-view={view}
      aria-label={
        isGrid
          ? 'Grid view is active. Press and hold to return to the ledger. Keyboard shortcut: press G.'
          : 'Ledger view is active. Press and hold to switch to the grid. Keyboard shortcut: press G.'
      }
      onPointerDown={onPointerDown}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onLostPointerCapture={onPointerEnd}
      onKeyDown={onKeyDown}
      onKeyUp={onKeyUp}
      onBlur={() => {
        if (holdingRef.current) cancel();
      }}
      onContextMenu={(e) => e.preventDefault()}
    >
      <span className="view-hold__text">
        <span className="view-hold__state">{isGrid ? 'Grid view' : 'Ledger view'}</span>
        <span className="view-hold__hint">{isGrid ? 'Hold to return to the ledger' : 'Hold to switch to the grid'}</span>
      </span>
      <span className="view-hold__dial" aria-hidden="true">
        <svg viewBox="0 0 56 56" className="hold-ring">
          <circle className="hold-ring__track" cx="28" cy="28" r={RADIUS} />
          <circle
            ref={ringRef}
            className="hold-ring__progress"
            cx="28"
            cy="28"
            r={RADIUS}
            style={{ strokeDasharray: CIRC, strokeDashoffset: CIRC }}
          />
        </svg>
        <span className="hold-icons">
          <Ellipsis
            className={`hold-icon hold-icon--ledger ${isGrid ? 'is-off' : 'is-on'}`}
            size={22}
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <LayoutGrid
            className={`hold-icon hold-icon--grid ${isGrid ? 'is-on' : 'is-off'}`}
            size={17}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </span>
      </span>
    </button>
  );
}
