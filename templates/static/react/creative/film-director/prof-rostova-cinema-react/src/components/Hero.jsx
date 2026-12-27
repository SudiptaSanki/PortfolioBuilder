import { useEffect, useRef, useState } from 'react';
import { CHAPTERS, PHOTOS, photo } from '../data/content.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { useAudio } from '../hooks/useAudio.jsx';
import FilmHud from './FilmHud.jsx';
import { ArrowUpRight, ArrowRight, ArrowDown } from './Icons.jsx';

export default function Hero({ onScrollTo }) {
  const [activeId, setActiveId] = useState('01');
  const active = CHAPTERS.find((c) => c.id === activeId) || CHAPTERS[0];
  const sectionRef = useRef(null);
  const barRef = useRef(null);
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

  const onBarKey = (e) => {
    const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
    if (!keys.includes(e.key)) return;
    const idx = CHAPTERS.findIndex((c) => c.id === activeId);
    let next = idx;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % CHAPTERS.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx - 1 + CHAPTERS.length) % CHAPTERS.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = CHAPTERS.length - 1;
    e.preventDefault();
    const id = CHAPTERS[next].id;
    activate(id);
    const btns = barRef.current ? barRef.current.querySelectorAll('.chap-btn') : [];
    if (btns[next]) btns[next].focus();
  };

  return (
    <section className="hero" id="hero" ref={sectionRef} aria-labelledby="hero-title" data-chapter={active.id}>
      <div className="hero-3d">
        <div className="hero-3d__inner">
          {/* L1 — four real Pexels plates at Z −180px, one per editorial chapter */}
          <div className="hero-layer layer-photo" aria-hidden="true">
            {CHAPTERS.map((c) => (
              <div key={c.id} className={`plate${active.id === c.id ? ' is-on' : ''}`}>
                <img
                  src={photo(c.plate)}
                  alt=""
                  width={PHOTOS[c.plate].w}
                  height={PHOTOS[c.plate].h}
                  loading="eager"
                  decoding="async"
                  fetchpriority={c.id === '01' ? 'high' : undefined}
                  data-plate-img={c.id}
                />
              </div>
            ))}
            <div className="plate-veil" />
            <div className="scanlines" />
          </div>

          {/* L2 — anamorphic frame-lines, halation bloom + optical timecode HUD at Z −90px */}
          <div className="hero-layer layer-hud" aria-hidden="true">
            <div className="hud-glow hud-glow--amber" />
            <div className="hud-glow hud-glow--cyan" />
            <FilmHud />
            <div className="hud-frame">
              <span className="hud-corner hud-corner--tl" />
              <span className="hud-corner hud-corner--tr" />
              <span className="hud-corner hud-corner--bl" />
              <span className="hud-corner hud-corner--br" />
              <span className="hud-label hud-label--a">REEL 02 · 24 FPS</span>
              <span className="hud-label hud-label--b">T2.0 · 180°</span>
              <span className="hud-label hud-label--c">5600 K / 3200 K</span>
              <span className="hud-label hud-label--d">2.39 : 1</span>
            </div>
          </div>

          {/* L3 — bold ROSTOVA · 2.39 display typography at Z +40px */}
          <div className="hero-layer layer-type">
            <p className="hero-overline">
              <span className="hero-overline__line" aria-hidden="true" />
              Prof. Elena Rostova · Lecturer in Cinema &amp; Documentary Cinematography
            </p>
            <h1 className="hero-h1" id="hero-title">
              <span className="h1-word">ROSTOVA</span>
              <span className="h1-tail"><span className="h1-dot" aria-hidden="true">·</span><span className="h1-239">2.39</span></span>
            </h1>
            <p className="hero-figure" aria-hidden="true">FIG. 01 — 35mm T1.4 large-format prime · alpha cut-out 1417 × 816</p>
          </div>

          {/* L4 — rembg transparent cinema-lens cut-out at Z +145px */}
          <div className="hero-layer layer-cut" aria-hidden="true">
            <div className="cut-halo" />
            <div className="cut-in">
              <img src="./rostova-35mm-cut.webp" alt="" width="1417" height="816" decoding="async" />
            </div>
            <span className="cut-tag">L4 · Z +145px</span>
          </div>
        </div>
      </div>

      <div className="hero-in">
        <div className="hero-top">
          <span className="kicker kicker--dark">Lumen Academy of Film &amp; Media · Dept. of Cinematography &amp; Documentary Practice · est. 1948</span>
          <div className="hero-tags">
            <span className="tag"><i className="led led--amber" /> Autumn 2026 · Week 12</span>
            <span className="tag">Frame 0112 · 24 fps</span>
          </div>
        </div>

        <div className="hero-mid">
          <p className="hero-lede">
            Lighting, lenses and the long documentary take.
            <span> Twelve seminars, a thirteen-week screening ledger and a live anamorphic grade bench — from the Cutting Room, Tallinn.</span>
          </p>
        </div>

        {/* Bottom editorial bar — four chapters, one plate each */}
        <div className="hero-bar">
          <div className="bar-lead">
            <p className="bar-lead__kicker">The chair · four chapters</p>
            <p className="bar-lead__copy">Pick a chapter to change the plate, or follow its cue into the term.</p>
          </div>
          <div className="hero-bar__chapters" ref={barRef} role="group" aria-label="Four chapters of the chair" onKeyDown={onBarKey}>
            {CHAPTERS.map((c) => {
              const isOn = active.id === c.id;
              return (
                <div key={c.id} className={`chap${isOn ? ' is-on' : ''}`} data-chapter={c.id}>
                  <button
                    type="button"
                    className="chap-btn"
                    aria-expanded={isOn}
                    aria-controls={`chap-body-${c.id}`}
                    onClick={() => activate(c.id)}
                  >
                    <span className="chap-no">{c.id}</span>
                    <span className="chap-head">
                      <span className="chap-tag">{c.tag}</span>
                      <span className="chap-title">{c.title}</span>
                    </span>
                    <span className="chap-arrow"><ArrowUpRight size={15} /></span>
                  </button>
                  <div className="chap-body" id={`chap-body-${c.id}`} hidden={!isOn}>
                    <p className="chap-lead">{c.lead}</p>
                    <p className="chap-copy">{c.body}</p>
                    {c.cta.kind === 'scroll' ? (
                      <button
                        type="button"
                        className="link-arrow"
                        onClick={() => { play('ping'); onScrollTo(c.cta.target); }}
                      >
                        {c.cta.label} <ArrowDown size={14} />
                      </button>
                    ) : (
                      <a className="link-arrow" href={c.cta.to} onClick={() => play('nav')}>
                        {c.cta.label} <ArrowRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="hero-foot">
          <span className="hero-readout"><i className="led led--amber" /> <span>{active.plateLabel}</span></span>
          <span className="hero-foot__mid">Tallinn · 59.44° N 24.75° E</span>
          <span className="hero-foot__scroll">Scroll <b aria-hidden="true">↓</b></span>
        </div>
      </div>
    </section>
  );
}
