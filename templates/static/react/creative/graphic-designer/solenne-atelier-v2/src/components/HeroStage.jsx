import { useEffect, useRef } from 'react';
import { HERO, STUDIO, photo } from '../data/projects.js';
import { HERO_CUTOUT, HERO_CUTOUT_W, HERO_CUTOUT_H } from '../data/cutout.js';

/* Stepped 3-column diagonal staircase stage — full-bleed, four depth planes.
   L1  Z far      Pexels #29893062 furnace gather, full bleed (slowest)
   L2  Z mid      three stepped photo columns (Gather / Shape / Flame) + step hairlines
   L3  Z front    oversized Michroma SOLENNE / ATELIER + one-line lede
   L4  Z nearest  transparent rembg cut-out of Pexels #4258560 blown-glass sculpture
   Pointer movement, idle drift and scroll each move the planes at their own depth. */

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
    let lastX = 9;
    let lastY = 9;
    let lastS = 9;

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
          st.tx = Math.sin(t / 5800) * 0.15;
          st.ty = Math.cos(t / 6600) * 0.09;
        }
        st.cx += (st.tx - st.cx) * 0.11;
        st.cy += (st.ty - st.cy) * 0.11;
        if (Math.abs(st.tx - st.cx) < 0.003) st.cx = st.tx;
        if (Math.abs(st.ty - st.cy) < 0.003) st.cy = st.ty;
        st.sy = clamp(window.scrollY / Math.max(1, window.innerHeight), 0, 1);
        /* only touch style/dataset when the value actually moved — lets the
           layer settle (and stay cheap) once the pointer stops or drift is tiny */
        if (Math.abs(st.cx - lastX) > 0.001 || Math.abs(st.cy - lastY) > 0.001 || Math.abs(st.sy - lastS) > 0.001) {
          lastX = st.cx;
          lastY = st.cy;
          lastS = st.sy;
          el.style.setProperty('--px', st.cx.toFixed(4));
          el.style.setProperty('--py', st.cy.toFixed(4));
          el.style.setProperty('--sy', st.sy.toFixed(4));
          el.dataset.px = st.cx.toFixed(3);
          el.dataset.py = st.cy.toFixed(3);
          el.dataset.idle = st.idle ? '1' : '0';
        }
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
      {/* L1 — full-bleed furnace photograph */}
      <div className="stage__l1" aria-hidden="true" data-testid="plane-l1">
        <img
          className="stage__bg"
          src={photo(HERO.bg.id, HERO.bg.w)}
          alt=""
          width="2200"
          height="1467"
          fetchpriority="high"
          decoding="async"
          data-testid="stage-bg"
        />
      </div>
      <div className="stage__veil" aria-hidden="true" />

      {/* L2 — stepped 3-column diagonal staircase */}
      <div className="stage__l2" aria-hidden="true" data-testid="plane-l2">
        <div className="stair" data-testid="stair">
          {HERO.stair.map((col, i) => (
            <div className={`stair__col stair__col--${i + 1}`} key={col.id} data-testid={`stair-col-${i}`}>
              <img
                className="stair__img"
                src={photo(col.id, col.w)}
                alt=""
                width="760"
                height="1080"
                fetchpriority={i === 0 ? 'high' : 'low'}
                decoding="async"
                draggable="false"
              />
              <span className="stair__shade" />
              <span className="stair__label">
                <b>{col.label}</b>
                <em>{col.meta}</em>
              </span>
              <span className="stair__no">{String(i + 1).padStart(2, '0')}</span>
            </div>
          ))}
        </div>
      </div>

      {/* L3 — oversized display typography + one-line lede */}
      <div className="stage__l3" data-testid="plane-l3">
        <div className="stage__copy">
          <p className="stage__kicker">
            <i aria-hidden="true" />{STUDIO.role} — {STUDIO.place} — since {STUDIO.since}
          </p>
          <h1 className="stage__title" id="hero-title" data-testid="stage-title" aria-label="Solenne Atelier">
            <span className="stage__word">SOLENNE</span>
            <span className="stage__word stage__word--outline">ATELIER</span>
          </h1>
          <p className="stage__lede" data-testid="stage-lede">{STUDIO.tagline}</p>
        </div>
        <span className="stage__side" aria-hidden="true">N° 06 — 2022 / 2025</span>
      </div>

      {/* L4 — transparent rembg cut-out sculpture */}
      <div className="stage__l4" data-testid="plane-l4">
        <div className="stage__cut-wrap">
          <span className="stage__cut-glow" aria-hidden="true" />
          <img
            className="stage__cutout"
            src={HERO_CUTOUT}
            alt=""
            width={HERO_CUTOUT_W}
            height={HERO_CUTOUT_H}
            decoding="async"
            draggable="false"
            data-testid="stage-cutout"
          />
        </div>
      </div>

      {/* Bottom editorial bar */}
      <div className="stage__bar" data-testid="stage-bar">
        <div className="stage__bar-cell">
          <span>Portfolio</span>
          <strong>06 pieces · 2022—2025</strong>
        </div>
        <div className="stage__bar-cell stage__bar-cell--hide">
          <span>Material</span>
          <strong>Hand-blown glass</strong>
        </div>
        <div className="stage__bar-cell stage__bar-cell--hide">
          <span>Studio</span>
          <strong>Biot · est. {STUDIO.since}</strong>
        </div>
        <a className="stage__cue" href="#work" data-testid="stage-cue">
          <span>Selected work</span>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
      </div>
    </section>
  );
}
