'use client';

import { useRef } from 'react';

const clamp01 = (v) => Math.max(0, Math.min(1, v));

function polar(cx, cy, r, deg) {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

function arc(cx, cy, r, a0, a1) {
  const [x0, y0] = polar(cx, cy, r, a0);
  const [x1, y1] = polar(cx, cy, r, a1);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}

// Rotary cutoff knob: drag up/down (or left/right), arrow keys when focused,
// Home/End jump to min/max. Exposed to assistive tech as role="slider".
export default function Knob({ label, value, display, onChange, color = '#20E3B2', testId }) {
  const dragRef = useRef(null);
  const v = clamp01(value);
  const angle = -135 + v * 270;

  const onPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    const el = e.currentTarget;
    try {
      el.setPointerCapture(e.pointerId);
    } catch (err) {
      /* noop */
    }
    el.focus({ preventScroll: true });
    dragRef.current = { x: e.clientX, y: e.clientY, v };
  };
  const onPointerMove = (e) => {
    const d = dragRef.current;
    if (!d) return;
    const dy = d.y - e.clientY;
    const dx = e.clientX - d.x;
    const delta = (dy + dx * 0.6) / 140;
    onChange(clamp01(d.v + delta));
  };
  const onPointerUp = (e) => {
    dragRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch (err) {
      /* noop */
    }
  };
  const onKeyDown = (e) => {
    let next = null;
    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') next = clamp01(v + (e.shiftKey ? 0.1 : 0.04));
    else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') next = clamp01(v - (e.shiftKey ? 0.1 : 0.04));
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = 1;
    else if (e.key === 'PageUp') next = clamp01(v + 0.15);
    else if (e.key === 'PageDown') next = clamp01(v - 0.15);
    if (next !== null) {
      e.preventDefault();
      onChange(next);
    }
  };

  return (
    <div className="dw-knob" style={{ '--stem': color }}>
      <div
        className="knob-dial"
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(v * 100)}
        aria-valuetext={display}
        data-testid={testId}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
          <path d={arc(32, 32, 26, 135, 405)} className="knob-track" />
          <path d={arc(32, 32, 26, 135, 135 + Math.max(0.01, v) * 270)} className="knob-fill" />
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const [tx, ty] = polar(32, 32, 31, 135 + t * 270);
            return <circle key={t} cx={tx} cy={ty} r="1.3" className="knob-tick" />;
          })}
          <circle cx="32" cy="32" r="17.5" className="knob-cap" />
          <line
            x1="32"
            y1="32"
            x2="32"
            y2="18.5"
            className="knob-pointer"
            transform={`rotate(${angle.toFixed(2)} 32 32)`}
          />
          <circle cx="32" cy="32" r="3.2" className="knob-hub" />
        </svg>
      </div>
      <span className="knob-value">{display}</span>
    </div>
  );
}
