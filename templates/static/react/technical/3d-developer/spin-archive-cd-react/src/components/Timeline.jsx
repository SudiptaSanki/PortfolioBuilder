import { useEffect, useRef } from 'react';
import { BRAND } from '../data/albums.js';

// Quiet curved timeline axis, 1996 to 2026, with one clickable tick per pressing.
// Years are mapped linearly along a quadratic arc; the active tick's year sits
// above it and the arc highlights from the start up to that year.
const VB_W = 1000;
const X0 = 44;
const X1 = 956;
const Y0 = 66;
const CY = -18;
const SPAN = BRAND.lastYear - BRAND.firstYear;

function pointAt(t) {
  const x = X0 + t * (X1 - X0);
  const y = (1 - t) * (1 - t) * Y0 + 2 * (1 - t) * t * CY + t * t * Y0;
  return { x, y };
}

export default function Timeline({ albums, focus, onFocus, reduced }) {
  const railRef = useRef(null);
  const tickRefs = useRef([]);
  const tFocus = (albums[focus].year - BRAND.firstYear) / SPAN;

  useEffect(() => {
    const rail = railRef.current;
    const tick = tickRefs.current[focus];
    if (!rail || !tick) return;
    if (rail.scrollWidth > rail.clientWidth + 4) {
      const left = Math.max(0, tick.offsetLeft - rail.clientWidth / 2 + 22);
      if (rail.scrollTo) rail.scrollTo({ left, behavior: reduced ? 'auto' : 'smooth' });
    }
  }, [focus, reduced]);

  return (
    <div className="timeline" data-timeline>
      <div className="timeline__rail" ref={railRef}>
        <div className="timeline__inner">
          <svg className="timeline__svg" viewBox={`0 0 ${VB_W} 100`} preserveAspectRatio="none" aria-hidden="true">
            <path d={`M ${X0} ${Y0} Q ${VB_W / 2} ${CY} ${X1} ${Y0}`} fill="none" stroke="currentColor" strokeOpacity="0.26" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            <path
              className="timeline__fill"
              d={`M ${X0} ${Y0} Q ${VB_W / 2} ${CY} ${X1} ${Y0}`}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.92"
              strokeWidth="1.8"
              pathLength="1"
              strokeDasharray={`${tFocus} 1`}
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {albums.map((a, i) => {
            const t = (a.year - BRAND.firstYear) / SPAN;
            const p = pointAt(t);
            const active = i === focus;
            return (
              <button
                key={a.id}
                ref={(el) => {
                  tickRefs.current[i] = el;
                }}
                type="button"
                className={`tl-tick${active ? ' is-active' : ''}`}
                style={{ left: `${(p.x / VB_W) * 100}%`, top: `${p.y}%` }}
                onClick={() => onFocus(i)}
                aria-label={`${a.catalog}, ${a.title} by ${a.artist}, ${a.year}`}
                aria-pressed={active}
                data-tick={i}
                data-year={a.year}
              >
                <span className="tl-tick__mark" aria-hidden="true" />
                {active && (
                  <span className="tl-tick__year" aria-hidden="true">
                    {a.year}
                  </span>
                )}
              </button>
            );
          })}
          <span className="timeline__end timeline__end--start" aria-hidden="true">{BRAND.firstYear}</span>
          <span className="timeline__end timeline__end--end" aria-hidden="true">{BRAND.lastYear}</span>
        </div>
      </div>
    </div>
  );
}
