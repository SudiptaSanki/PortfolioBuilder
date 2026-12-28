import { useEffect, useRef } from 'react';
import { photo } from '../data/content.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import HearthHud from './HearthHud.jsx';
import { ArrowRight, ArrowUpRight, ArrowDown } from './Icons.jsx';

/* --------------------------------------------------------------------------
   Hero — Flipped Editorial with Left-Bleed Panorama over a 4-plane 3D stage.
   L1  Z −180px  Pexels open-hearth photograph, left-bleed panorama
   L2  Z  −90px  Live canvas hearth ember & thermal reticle HUD
   L3  Z  +40px  Right-aligned editorial copy + EMBER · 74 wordmark
   L4  Z +145px  rembg transparent cut-out (hand-forged nakiri knife)
   -------------------------------------------------------------------------- */
export default function Hero({ onScrollTo }) {
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();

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
      targetX = Math.max(-1, Math.min(1, ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1));
      targetY = Math.max(-1, Math.min(1, ((e.clientY - r.top) / Math.max(1, r.height)) * 2 - 1));
    };
    const onLeave = () => { targetX = 0; targetY = 0; };
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      sy = Math.max(-0.3, Math.min(1.1, -r.top / Math.max(1, r.height)));
    };
    const tick = () => {
      curX += (targetX - curX) * 0.085;
      curY += (targetY - curY) * 0.085;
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

  return (
    <section className="hero" id="hero" ref={sectionRef} aria-labelledby="hero-title" data-testid="hero">
      <div className="hero-stage">
        <div className="hero-3d">
          {/* L1 — left-bleed panorama at Z -180px */}
          <figure className="hero-plate">
            <img
              src={photo('hero', 1600)}
              alt="A chef in a dim Kyoto kitchen tending a tall open flame at the hearth."
              width="1600"
              height="1067"
              fetchpriority="high"
              data-testid="hero-plate-img"
            />
            <figcaption className="hero-plate__cap">PL. 01 — OPEN HEARTH, KISHU BINCHŌTAN · 842°C</figcaption>
          </figure>

          {/* L2 — canvas ember & thermal reticle HUD at Z -90px */}
          <div className="hero-hud-layer" aria-hidden="true">
            <HearthHud reduced={reduced} />
            <p className="hud hud--tl">THERMAL RETICLE · EK-74 · LIVE</p>
            <p className="hud hud--bl">
              <span>KISHU BINCHŌTAN</span>
              <b>842°C</b>
              <span className="hud-bar"><i /></span>
            </p>
            <p className="hud hud--tr">35.0116° N · 135.7681° E</p>
          </div>

          {/* L3 — flipped right-aligned editorial copy at Z +40px */}
          <div className="hero-copy">
            <p className="hero-kicker">
              <span>01</span> Kyoto kaiseki &amp; open-hearth studio — est. 1974
            </p>
            <h1 id="hero-title" className="hero-title" aria-label="Ember 74">
              <span className="hero-title__ember">EMBER</span>
              <span className="hero-title__dot" aria-hidden="true">·</span>
              <span className="hero-title__yr">74</span>
            </h1>
            <p className="hero-lede">
              Twelve seats at a hinoki counter. Nine courses cooked over binchōtan.{' '}
              <em>One season at a time</em>, from Chef Kenji Takahashi’s kitchen in Nakagyō-ku, Kyoto.
            </p>
            <div className="hero-actions">
              <a className="btn btn--ember" href="#/bookings" data-testid="hero-cta-book">
                Reserve the counter <ArrowRight />
              </a>
              <a className="btn btn--ghost" href="#/courses" data-testid="hero-cta-courses">
                Twelve courses <ArrowUpRight />
              </a>
            </div>
            <dl className="hero-meta" aria-label="Studio at a glance">
              <div><dt>Seats</dt><dd>12</dd></div>
              <div><dt>Courses</dt><dd>09</dd></div>
              <div><dt>Hearth</dt><dd>842°</dd></div>
              <div><dt>Est.</dt><dd>1974</dd></div>
            </dl>
          </div>

          {/* L4 — rembg transparent knife cut-out at Z +145px */}
          <div className="hero-cut" aria-hidden="true">
            <img src="./ember-knife-cut.webp" alt="" width="507" height="1100" data-testid="hero-cutout-img" />
            <span className="hero-cut__tag">L4 · HAND-FORGED NAKIRI — SAKAI, 1972</span>
          </div>
        </div>
      </div>

      <a
        className="hero-scroll"
        href="#manifesto"
        onClick={(e) => {
          e.preventDefault();
          onScrollTo('manifesto');
        }}
      >
        <span>Scroll — the 1974 counter</span>
        <ArrowDown size={14} />
      </a>
    </section>
  );
}
