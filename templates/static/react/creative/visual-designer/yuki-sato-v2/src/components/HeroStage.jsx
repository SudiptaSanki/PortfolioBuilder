import { useEffect, useRef } from 'react';
import { HERO, STUDIO, photo } from '../data/projects.js';
import { HERO_CUTOUT } from '../data/cutout.js';

/* Four-plane real-photo 3D parallax stage — full-bleed, never a two-column split.
   L1  Z far      Pexels #8811551 glass facade at full bleed (slowest)
   L2  Z mid      cobalt blueprint grid, orbit rings, side legend, coordinates
   L3  Z front    oversized Panchang YUKI / SATO display type + one-line lede
   L4  Z nearest  transparent rembg cut-out of Pexels #2225322 cobalt spiral stair
   Pointer movement, hover tilt and scroll each move the planes at their own depth. */

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export default function HeroStage({ reduced }) {
  const stageRef = useRef(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;

    if (reduced) {
      el.style.setProperty('--px', '0');
      el.style.setProperty('--py', '0');
      el.style.setProperty('--sy', '0');
      el.dataset.px = '0';
      el.dataset.py = '0';
      el.dataset.idle = '1';
      return undefined;
    }

    const st = { tx: 0, ty: 0, cx: 0, cy: 0, idle: true, sy: 0 };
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
          /* quiet ambient drift while nobody is pointing — keeps depth alive on touch */
          st.tx = Math.sin(t / 5600) * 0.16;
          st.ty = Math.cos(t / 6400) * 0.10;
        }
        st.cx += (st.tx - st.cx) * 0.11;
        st.cy += (st.ty - st.cy) * 0.11;
        st.sy = clamp(window.scrollY / Math.max(1, window.innerHeight), 0, 1);
        el.style.setProperty('--px', st.cx.toFixed(4));
        el.style.setProperty('--py', st.cy.toFixed(4));
        el.style.setProperty('--sy', st.sy.toFixed(4));
        el.dataset.px = st.cx.toFixed(3);
        el.dataset.py = st.cy.toFixed(3);
        el.dataset.idle = st.idle ? '1' : '0';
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
      className={`stage${reduced ? ' is-reduced' : ''}`}
      ref={stageRef}
      aria-labelledby="hero-title"
      data-testid="stage"
      data-reduced={reduced ? '1' : '0'}
    >
      {/* L1 — full-bleed real photograph */}
      <div className="stage__l1" aria-hidden="true" data-testid="plane-l1">
        <img
          className="stage__bg"
          src={photo(HERO.bg.id, HERO.bg.w)}
          alt=""
          width="2600"
          height="1733"
          fetchpriority="high"
          decoding="async"
          data-testid="stage-bg"
        />
      </div>
      <div className="stage__veil" aria-hidden="true" />

      {/* L2 — blueprint grid, orbit rings, side legend */}
      <div className="stage__l2" aria-hidden="true" data-testid="plane-l2">
        <div className="stage__grid" />
        <div className="stage__orbit">
          <span className="stage__ring stage__ring--a" />
          <span className="stage__ring stage__ring--b" />
          <span className="stage__cross stage__cross--v" />
          <span className="stage__cross stage__cross--h" />
        </div>
        <span className="stage__legend">GLASS — STEEL — LIGHT — ICE</span>
      </div>

      {/* L3 — oversized display typography + one-line lede */}
      <div className="stage__l3" data-testid="plane-l3">
        <p className="stage__kicker">
          <i aria-hidden="true" />{STUDIO.role} — {STUDIO.place}
        </p>
        <h1 className="stage__title" id="hero-title" data-testid="stage-title" aria-label="Yuki Sato">
          <span className="stage__word">YUKI</span>
          <span className="stage__word stage__word--outline">SATO</span>
        </h1>
        <p className="stage__lede" data-testid="stage-lede">
          {STUDIO.tagline}
        </p>
      </div>

      {/* L4 — transparent rembg cut-out centrepiece */}
      <div className="stage__l4" data-testid="plane-l4">
        <div className="stage__cut-wrap">
          <span className="stage__cut-glow" aria-hidden="true" />
          <img
            className="stage__cutout"
            src={HERO_CUTOUT}
            alt=""
            width="374"
            height="1480"
            decoding="sync"
            loading="eager"
            draggable="false"
            data-testid="stage-cutout"
          />
        </div>
      </div>

      {/* Bottom editorial bar */}
      <div className="stage__bar" data-testid="stage-bar">
        <div className="stage__bar-cell">
          <span>Portfolio</span>
          <strong>06 projects · 2022—2025</strong>
        </div>
        <div className="stage__bar-cell stage__bar-cell--hide">
          <span>Coordinates</span>
          <strong>{STUDIO.coords}</strong>
        </div>
        <div className="stage__bar-cell stage__bar-cell--hide">
          <span>Studio</span>
          <strong>{STUDIO.place} · est. {STUDIO.since}</strong>
        </div>
        <a className="stage__bar-cue" href="#work" data-testid="stage-cue">
          <span>Selected work</span>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
      </div>
    </section>
  );
}
