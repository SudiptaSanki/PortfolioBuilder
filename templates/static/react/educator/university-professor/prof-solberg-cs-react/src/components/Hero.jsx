import { useEffect, useRef, useState } from 'react';
import { BANDS, PHOTOS, photo } from '../data/content.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { useAudio } from '../hooks/useAudio.jsx';
import TelemetryHud from './TelemetryHud.jsx';
import { ArrowUpRight, ArrowRight, ArrowDown } from './Icons.jsx';

export default function Hero({ onScrollTo }) {
  const [activeId, setActiveId] = useState('01');
  const active = BANDS.find((b) => b.id === activeId) || BANDS[0];
  const sectionRef = useRef(null);
  const accRef = useRef(null);
  const reduced = useReducedMotion();
  const { play } = useAudio();

  /* pointer tilt (±) + scroll parallax — written straight to CSS custom props */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    if (reduced) {
      el.style.setProperty('--px', '0');
      el.style.setProperty('--py', '0');
      el.style.setProperty('--sy', '0');
      return undefined;
    }
    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let sy = 0;

    const onPointer = (e) => {
      if (e.pointerType === 'touch') return;
      const r = el.getBoundingClientRect();
      targetX = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      targetY = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    };
    const onLeave = () => { targetX = 0; targetY = 0; };
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      sy = Math.max(-0.35, Math.min(1.15, -r.top / Math.max(1, r.height)));
    };
    const tick = () => {
      curX += (targetX - curX) * 0.09;
      curY += (targetY - curY) * 0.09;
      el.style.setProperty('--px', curX.toFixed(4));
      el.style.setProperty('--py', curY.toFixed(4));
      el.style.setProperty('--sy', sy.toFixed(4));
      raf = requestAnimationFrame(tick);
    };
    el.addEventListener('pointermove', onPointer);
    el.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', onPointer);
      el.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced]);

  const activate = (id) => {
    if (id === activeId) return;
    setActiveId(id);
    play('ping');
  };

  const onAccKey = (e) => {
    const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
    if (!keys.includes(e.key)) return;
    const idx = BANDS.findIndex((b) => b.id === activeId);
    let next = idx;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % BANDS.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx - 1 + BANDS.length) % BANDS.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = BANDS.length - 1;
    e.preventDefault();
    const id = BANDS[next].id;
    activate(id);
    const btns = accRef.current ? accRef.current.querySelectorAll('.band-btn') : [];
    if (btns[next]) btns[next].focus();
  };

  return (
    <section className="hero" id="hero" ref={sectionRef} aria-labelledby="hero-title" data-band={active.id}>
      <div className="hero-3d">
        <div className="hero-3d__inner">
          {/* L1 — four real Pexels plates at Z −180px, one per accordion band */}
          <div className="hero-layer layer-photo" aria-hidden="true">
            {BANDS.map((b) => (
              <div key={b.id} className={`plate${active.id === b.id ? ' is-on' : ''}`}>
                <img
                  src={photo(b.plate)}
                  alt=""
                  width={PHOTOS[b.plate].w}
                  height={PHOTOS[b.plate].h}
                  loading="eager"
                  decoding="async"
                  fetchpriority={b.id === '01' ? 'high' : undefined}
                  data-plate-img={b.id}
                />
              </div>
            ))}
            <div className="plate-veil" />
            <div className="scanlines" />
          </div>

          {/* L2 — canvas packet telemetry + scanline grid at Z −90px */}
          <div className="hero-layer layer-hud" aria-hidden="true">
            <TelemetryHud />
            <div className="hud-frame">
              <span className="hud-corner hud-corner--tl" />
              <span className="hud-corner hud-corner--tr" />
              <span className="hud-corner hud-corner--bl" />
              <span className="hud-corner hud-corner--br" />
              <span className="hud-label hud-label--a">TX 1.42 Gb/s</span>
              <span className="hud-label hud-label--b">RTT 12.4 ms</span>
              <span className="hud-label hud-label--c">LOSS 0.03 %</span>
              <span className="hud-label hud-label--d">TERM 14</span>
            </div>
          </div>

          {/* L3 — bold SOLBERG · CS display typography at Z +40px */}
          <div className="hero-layer layer-type">
            <p className="hero-overline">
              <span className="hero-overline__line" aria-hidden="true" />
              Prof. Henrik Solberg · Chair of Distributed Systems
            </p>
            <h1 className="hero-h1" id="hero-title">
              <span className="h1-word">SOLBERG</span>
              <span className="h1-tail"><span className="h1-dot" aria-hidden="true">·</span><span className="h1-cs">CS</span></span>
            </h1>
            <p className="hero-figure" aria-hidden="true">FIG. 01 — Vintage mechanical board, c. 1987 · alpha cut-out 1356 × 940</p>
          </div>

          {/* L4 — rembg transparent keyboard cut-out at Z +145px */}
          <div className="hero-layer layer-cut" aria-hidden="true">
            <div className="cut-halo" />
            <div className="cut-in">
              <img src="./solberg-keyboard-cut.webp" alt="" width="1356" height="940" decoding="async" />
            </div>
            <span className="cut-tag">L4 · Z +145px</span>
          </div>
        </div>
      </div>

      <div className="hero-in">
        <div className="hero-top">
          <span className="kicker kicker--dark">Nordhavn Institute of Technology · Dept. of Computer Science · est. 1829</span>
          <div className="hero-tags">
            <span className="tag"><i className="led led--sky" /> Autumn 2026 · Week 12</span>
            <span className="tag">Raft sim · v1.4</span>
          </div>
        </div>

        <div className="hero-mid">
          <p className="hero-lede">
            Consensus, networks and the systems that refuse to go down.
            <span> Twelve modules, a thirteen-week lecture ledger and a five-node Raft lab — from Room C4.12, Nordhavn.</span>
          </p>
        </div>

        <div className="hero-acc" ref={accRef} role="group" aria-label="Four chapters of the chair" onKeyDown={onAccKey}>
          {BANDS.map((b) => {
            const isOn = active.id === b.id;
            return (
              <div key={b.id} className={`band${isOn ? ' is-on' : ''}`} data-band={b.id}>
                <button
                  type="button"
                  className="band-btn"
                  aria-expanded={isOn}
                  aria-controls={`band-body-${b.id}`}
                  onClick={() => activate(b.id)}
                >
                  <span className="band-no">{b.id}</span>
                  <span className="band-head">
                    <span className="band-tag">{b.tag}</span>
                    <span className="band-title">{b.title}</span>
                  </span>
                  <span className="band-arrow"><ArrowUpRight size={16} /></span>
                </button>
                <div className="band-body" id={`band-body-${b.id}`} hidden={!isOn}>
                  <p className="band-lead">{b.lead}</p>
                  <p className="band-copy">{b.body}</p>
                  {b.cta.kind === 'scroll' ? (
                    <button
                      type="button"
                      className="link-arrow"
                      onClick={() => { play('ping'); onScrollTo(b.cta.target); }}
                    >
                      {b.cta.label} <ArrowDown size={14} />
                    </button>
                  ) : (
                    <a className="link-arrow" href={b.cta.to} onClick={() => play('nav')}>
                      {b.cta.label} <ArrowRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="hero-foot">
          <span className="hero-readout"><i className="led led--sky" /> <span>{active.plateLabel}</span></span>
          <span className="hero-foot__mid">Copenhagen · 55.71° N 12.59° E</span>
          <span className="hero-foot__scroll">Scroll <b aria-hidden="true">↓</b></span>
        </div>
      </div>
    </section>
  );
}
