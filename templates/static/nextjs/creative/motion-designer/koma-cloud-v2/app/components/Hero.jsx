'use client';

import { useEffect, useRef } from 'react';
import { HERO, STUDIO, photo } from '../data.js';
import { CAM_CUT, CAM_W, CAM_H } from '../cutout.js';
import useReducedMotion from './useReducedMotion.js';

/* Flipped editorial hero — a left-bleed studio panorama (L1), blueprint grid +
   vertical outline word (L2), oversized Syne display title (L3) and a floating
   rembg sculptural studio camera cut-out (L4). Pointer, hover tilt and scroll
   move each plane at its own depth; reduced motion freezes all of it. */

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export default function Hero() {
  const heroRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return undefined;

    if (reduced) {
      el.style.setProperty('--px', '0');
      el.style.setProperty('--py', '0');
      el.style.setProperty('--sy', '0');
      el.dataset.px = '0';
      el.dataset.py = '0';
      el.dataset.sy = '0';
      return undefined;
    }

    const st = { tx: 0, ty: 0, cx: 0, cy: 0, sy: 0, idle: true };
    let raf = 0;
    let visible = true;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      st.tx = clamp((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5);
      st.ty = clamp((e.clientY - r.top) / r.height - 0.5, -0.5, 0.5);
      st.idle = false;
    };
    const onLeave = () => {
      st.idle = true;
    };

    const tick = (t) => {
      if (visible) {
        if (st.idle) {
          /* quiet ambient drift while nobody points — keeps the depth alive on touch */
          st.tx = Math.sin(t / 6200) * 0.14;
          st.ty = Math.cos(t / 7000) * 0.09;
        }
        st.cx += (st.tx - st.cx) * 0.1;
        st.cy += (st.ty - st.cy) * 0.1;
        st.sy = clamp(window.scrollY / Math.max(1, el.offsetHeight), 0, 1);
        el.style.setProperty('--px', st.cx.toFixed(4));
        el.style.setProperty('--py', st.cy.toFixed(4));
        el.style.setProperty('--sy', st.sy.toFixed(4));
        el.dataset.px = st.cx.toFixed(3);
        el.dataset.py = st.cy.toFixed(3);
        el.dataset.sy = st.sy.toFixed(3);
      }
      raf = window.requestAnimationFrame(tick);
    };

    let io;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver((entries) => {
        visible = entries.some((en) => en.isIntersecting);
      }, { threshold: 0.04 });
      io.observe(el);
    }

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    raf = window.requestAnimationFrame(tick);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      window.cancelAnimationFrame(raf);
      if (io) io.disconnect();
    };
  }, [reduced]);

  return (
    <section
      className={`hero${reduced ? ' is-reduced' : ''}`}
      ref={heroRef}
      data-testid="hero"
      data-reduced={reduced ? '1' : '0'}
      aria-labelledby="hero-title"
    >
      <header className="site-head">
        <a className="brand" href="#top" aria-label="Koma & Cloud, back to top" data-testid="brand">
          <span className="brand__seal" aria-hidden="true" />
          <span className="brand__text">
            <span className="brand__name">KOMA &amp; CLOUD</span>
            <span className="brand__sub">Motion Studio · Lisbon</span>
          </span>
        </a>
        <nav className="site-nav" aria-label="Primary">
          <a className="site-nav__link" href="#work" data-testid="nav-work">Reels</a>
          <a className="site-nav__link" href={`mailto:${STUDIO.email}`} data-testid="nav-contact">Contact</a>
        </nav>
      </header>

      {/* L1 — left-bleed kinetic panorama */}
      <div className="hero__pan" aria-hidden="true" data-testid="plane-panorama">
        <img
          className="hero__pan-img"
          data-testid="hero-pan-img"
          src={photo(HERO.panorama.id, HERO.panorama.w)}
          alt=""
          width="2400"
          height="1600"
          fetchPriority="high"
          decoding="async"
        />
        <span className="hero__pan-tint" aria-hidden="true" />
      </div>
      <div className="hero__shade" aria-hidden="true" />
      <div className="hero__seam" aria-hidden="true" />

      {/* L2 — blueprint grid, ruler ticks, vertical outline word */}
      <div className="hero__grid" aria-hidden="true" data-testid="plane-grid">
        <span className="hero__grid-word">KINETIC</span>
        <span className="hero__grid-axis">L1 — L4 · PARALLAX</span>
      </div>

      {/* L4 — floating sculptural studio camera cut-out */}
      <div className="hero__cam" aria-hidden="true" data-testid="plane-cutout">
        <span className="hero__cam-glow" aria-hidden="true" />
        <span className="hero__cam-ring" aria-hidden="true" />
        <div className="hero__cam-float">
          <img
            className="hero__cam-img"
            data-testid="hero-cutout"
            src={CAM_CUT}
            alt=""
            width={CAM_W}
            height={CAM_H}
            decoding="async"
            draggable="false"
          />
        </div>
      </div>

      {/* L3 — oversized editorial typography */}
      <div className="hero__type" data-testid="plane-type">
        <p className="hero__kicker"><i aria-hidden="true" />{HERO.kicker}</p>
        <h1 className="hero__title" id="hero-title" data-testid="hero-title" aria-label="Koma & Cloud">
          <span className="hero__title-top">{HERO.titleTop}</span>
          <span className="hero__title-amp">{HERO.titleAmp}</span>
          <span className="hero__title-bottom">{HERO.titleBottom}</span>
        </h1>
        <p className="hero__lede" data-testid="hero-lede">{STUDIO.tagline}</p>
        <div className="hero__actions">
          <a className="hero__cta" href="#work" data-testid="hero-cta">
            <span>{HERO.cta}</span>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <span className="hero__count">{STUDIO.meta}</span>
        </div>
      </div>

      {/* bottom editorial bar */}
      <div className="hero__bar" data-testid="hero-bar">
        <div className="hero__bar-cell">
          <span className="hero__bar-label">Studio</span>
          <strong className="hero__bar-value">{STUDIO.place} — est. {STUDIO.since}</strong>
        </div>
        <div className="hero__bar-cell hero__bar-cell--coords">
          <span className="hero__bar-label">Coordinates</span>
          <strong className="hero__bar-value">{STUDIO.coords}</strong>
        </div>
        <a className="hero__cue" href="#work" data-testid="hero-cue">
          <span>Selected reels — 06</span>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  );
}
