'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import PointCloud from './PointCloud';
import { COLORWAYS, LAYERS } from '../lib/content';

const MODES = ['Assembled', 'Exploded', 'Terrain'];
const MODE_TARGET_P = [0.03, 0.5, 0.86];

export default function Stage({ reduced, colorway, navRef }) {
  const wrapRef = useRef(null);
  const ctrlRef = useRef({
    phase: 0,
    highlight: -1,
    pointerX: 0,
    pointerY: 0,
    pointerK: 0,
    colorway: 0,
    modeOverride: 0,
  });
  const apiRef = useRef(null);
  const [active, setActive] = useState(0); // 0 hero, 1 anatomy, 2 terrain
  const [highlight, setHighlight] = useState(-1);
  const [modeOverride, setModeOverride] = useState(0); // prefers-reduced-motion only

  const cw = COLORWAYS[colorway] || COLORWAYS[0];

  // colorway -> cloud tint
  useEffect(() => {
    ctrlRef.current.colorway = colorway;
    if (reduced) apiRef.current?.renderOnce?.();
  }, [colorway, reduced]);

  // layer highlight (exploded view only)
  useEffect(() => {
    ctrlRef.current.highlight = active === 1 ? highlight : -1;
    if (reduced) apiRef.current?.renderOnce?.();
  }, [highlight, active, reduced]);

  // pointer vortex on hover-capable devices
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mm = window.matchMedia('(hover: hover)');
    if (!mm.matches) return undefined;
    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      const c = ctrlRef.current;
      c.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      c.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
      c.pointerK = 1;
    };
    const onLeave = () => {
      ctrlRef.current.pointerK = 0;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // Scroll drives the morph. Normal vertical scrolling always passes straight through.
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return undefined;
    let raf = 0;
    const apply = () => {
      raf = 0;
      if (reduced) return;
      const dist = wrap.offsetHeight - window.innerHeight;
      const top = wrap.getBoundingClientRect().top;
      const p = dist > 0 ? Math.min(1, Math.max(0, -top / dist)) : 0;
      ctrlRef.current.phase = p;
      const st = p < 0.27 ? 0 : p < 0.69 ? 1 : 2;
      setActive((a) => (a === st ? a : st));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const goMode = useCallback(
    (m) => {
      if (reduced) {
        ctrlRef.current.modeOverride = m;
        ctrlRef.current.highlight = m === 1 ? highlight : -1;
        setModeOverride(m);
        setActive(m);
        apiRef.current?.renderOnce?.();
        return;
      }
      const wrap = wrapRef.current;
      if (!wrap) return;
      const dist = wrap.offsetHeight - window.innerHeight;
      const docTop = wrap.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: docTop + MODE_TARGET_P[m] * dist, behavior: 'smooth' });
    },
    [reduced, highlight]
  );

  // let the header and sibling overlays reach the stage controls (mutate, never replace: Site keeps other helpers here)
  useEffect(() => {
    if (navRef) navRef.current.goMode = goMode;
  }, [goMode, navRef]);

  const modeNow = reduced ? modeOverride : active;

  const onRowEnter = (i) => (e) => {
    if (e.pointerType === 'mouse') setHighlight(i);
  };
  const onRowLeave = (i) => (e) => {
    if (e.pointerType === 'mouse') setHighlight((h) => (h === i ? -1 : h));
  };
  const onRowBlur = (i) => () => setHighlight((h) => (h === i ? -1 : h));

  const cwVars = {
    '--cw-base': cw.cloud.base,
    '--cw-foam': cw.cloud.foam,
    '--cw-accent': cw.cloud.accent,
    '--cw-outsole': cw.cloud.outsole,
  };

  return (
    <section
      className="stage"
      id="stage"
      ref={wrapRef}
      data-stage={active}
      style={cwVars}
      aria-label="Velox Ridge VR-01 Summit — point cloud shoe"
    >
      <div className="stage-sticky">
        <div className="stage-visual">
          <PointCloud variant="stage" ctrlRef={ctrlRef} apiRef={apiRef} />
          <div className="cloud-fallback" role="img" aria-label="Dotted side profile of the VR-01 Summit trail shoe">
            <svg viewBox="0 0 340 150" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
              <defs>
                <pattern id="vr-dots" width="7" height="7" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1.25" fill="var(--cw-base)" />
                </pattern>
                <radialGradient id="vr-hole" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#0E1114" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#0E1114" stopOpacity="0" />
                </radialGradient>
              </defs>
              <path
                d="M22 104 C10 104 6 88 12 74 C20 54 44 46 64 36 C74 30 84 30 96 38 C108 46 118 48 134 44 C148 40 158 28 176 28 C192 28 204 38 220 44 C246 52 280 54 314 58 C328 60 334 72 330 86 L324 102 C230 100 110 106 22 104 Z"
                fill="url(#vr-dots)"
                stroke="var(--cw-base)"
                strokeOpacity="0.5"
                strokeWidth="1"
              />
              <ellipse cx="96" cy="42" rx="26" ry="7" fill="url(#vr-hole)" />
              <path d="M16 108 H328 V118 H16 Z" fill="var(--cw-foam)" opacity="0.75" />
              <path d="M16 118 H328 V128 H16 Z" fill="var(--cw-outsole)" opacity="0.85" />
              <path d="M30 108 H310 V112 H30 Z" fill="var(--cw-accent)" opacity="0.8" />
              <g fill="var(--cw-outsole)">
                {Array.from({ length: 16 }, (_, i) => (
                  <rect key={i} x={28 + i * 18.5} y="128" width="10" height="7" rx="2" />
                ))}
              </g>
              <g stroke="var(--cw-accent)" strokeWidth="2.4" fill="none" strokeLinecap="round">
                <path d="M180 46 L196 56 L180 66" />
                <path d="M190 46 L206 56 L190 66" />
                <path d="M200 46 L216 56 L200 66" />
              </g>
            </svg>
          </div>
        </div>
        <div className="stage-scrim stage-scrim-top" aria-hidden="true" />
        <div className="stage-scrim stage-scrim-bottom" aria-hidden="true" />

        {/* ---------- hero overlay (assembled) ---------- */}
        <div className={`stage-layer hero${active === 0 ? ' is-active' : ''}`} aria-hidden={active !== 0}>
          <h1 className="hero-title">
            <span className="hero-title-a">Velox</span>
            <span className="hero-title-b">Ridge</span>
          </h1>
          <div className="hero-foot">
            <p className="hero-line">Carbon-plated grip built for loose granite.</p>
            <div className="hero-actions">
              <a
                className="text-link hero-link"
                href="#anatomy"
                onClick={(e) => {
                  e.preventDefault();
                  goMode(1);
                }}
              >
                See anatomy
              </a>
              <span className="hero-cue" aria-hidden="true">
                <ArrowDown size={14} strokeWidth={1.75} />
                <span>Scroll</span>
              </span>
            </div>
          </div>
        </div>

        {/* ---------- anatomy overlay (exploded) ---------- */}
        <div id="anatomy" className={`stage-layer anatomy${active === 1 ? ' is-active' : ''}`} aria-hidden={active !== 1}>
          <div className="anatomy-head">
            <h2>Four layers, one stride.</h2>
            <p>Hover or tap a layer to pick it out of the cloud.</p>
          </div>
          <ul className="layer-list">
            {LAYERS.map((l, i) => (
              <li key={l.id}>
                <button
                  type="button"
                  className="layer-row"
                  aria-pressed={highlight === i}
                  onClick={() => setHighlight(i)}
                  onFocus={() => setHighlight(i)}
                  onBlur={onRowBlur(i)}
                  onPointerEnter={onRowEnter(i)}
                  onPointerLeave={onRowLeave(i)}
                >
                  <span className="layer-dot" data-key={l.key} aria-hidden="true" />
                  <span className="layer-copy">
                    <span className="layer-name-line">
                      <span className="layer-name">{l.name}</span>
                      <span className="layer-meta">{l.meta}</span>
                    </span>
                    <span className="layer-body">{l.body}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- terrain overlay (topographic relief) ---------- */}
        <div className={`stage-layer terrain${active === 2 ? ' is-active' : ''}`} aria-hidden={active !== 2}>
          <div className="terrain-copy">
            <h2>Tested where the ground gives way.</h2>
            <p>Loose granite, wet scree, frozen ridgelines. The VR-01 was tuned on those, not on a treadmill.</p>
            <a
              className="text-link"
              href="#colorways"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('colorways')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
              }}
            >
              See the colorways
            </a>
          </div>
        </div>

        {/* ---------- quiet view selectors ---------- */}
        <div className="stage-modes" role="group" aria-label="Point cloud view">
          {MODES.map((label, i) => (
            <button
              key={label}
              type="button"
              className="mode-btn"
              aria-pressed={modeNow === i}
              onClick={() => goMode(i)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
