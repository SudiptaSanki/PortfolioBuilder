import { useEffect, useRef } from 'react';
import { photo } from '../data/content.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import SnowHud from './SnowHud.jsx';
import { ArrowRight, ArrowUpRight, ArrowDown } from './Icons.jsx';

/* --------------------------------------------------------------------------
   Hero — Centered Floating Monolith on a Full-Bleed Stage.
   A 4-plane real-photo 3D parallax stack (perspective 1300px):

   L1  Z −180px  Pexels Matterhorn photograph, full-bleed plate
   L2  Z  −90px  Live canvas: contour lines + drifting snowfall HUD
   L3  Z  +40px  Centered floating monolith — display type ZERMATT · 26
   L4  Z +140px  rembg transparent cut-out — reflective ski goggles

   Pointer tilt (±7° / ±9°) and scroll parallax run through CSS custom
   properties --px / --py / --sy. Disabled under prefers-reduced-motion and
   collapsed to a flat stacked layout at ≤860px.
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
    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };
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
          {/* L1 — full-bleed Matterhorn plate at Z −180px */}
          <figure className="hero-plate">
            <img
              src={photo('hero', 1800)}
              alt="The snow-covered pyramid of the Matterhorn above a white alpine ridge under a pale winter sky."
              width="1800"
              height="1290"
              fetchpriority="high"
              data-testid="hero-plate-img"
            />
            <figcaption className="hero-plate__cap">PL. 01 — MATTERHORN, 4,478 M · FROM ZERMATT · PEXELS 34192223</figcaption>
          </figure>

          {/* L2 — contour & snowfall canvas at Z −90px */}
          <div className="hero-hud-layer" aria-hidden="true">
            <SnowHud reduced={reduced} />
            <p className="hud hud--tl">ALTIMETER · ZI-26 · LIVE</p>
            <p className="hud hud--tr">47.4206° N · 7.8590° E</p>
            <p className="hud hud--bl">
              <span>SNOWPACK @ 2,588 M</span>
              <b>2.4 m</b>
              <span className="hud-bar"><i /></span>
            </p>
            <p className="hud hud--br">O₂ −27% vs SEA LEVEL</p>
          </div>

          {/* L3 — centered floating monolith at Z +40px */}
          <div className="hero-mono" data-testid="hero-monolith">
            <i className="mono-brk mono-brk--tl" aria-hidden="true" />
            <i className="mono-brk mono-brk--tr" aria-hidden="true" />
            <i className="mono-brk mono-brk--bl" aria-hidden="true" />
            <i className="mono-brk mono-brk--br" aria-hidden="true" />
            <p className="hero-kicker">
              <span>47°42′N</span> · 2,588 m · Alpine architecture &amp; glacial engineering — est. 2012
            </p>
            <h1 id="hero-title" className="hero-title" aria-label="Zermatt 26">
              <span className="hero-title__word">ZERMATT</span>
              <span className="hero-title__dot" aria-hidden="true">·</span>
              <span className="hero-title__yr">26</span>
            </h1>
            <p className="hero-lede">
              Glacier vaults, summit stations and timber lodges above the tree line.{' '}
              <em>We build where the snowline moves.</em>
            </p>
            <div className="hero-actions">
              <a className="btn btn--cyan" href="#/projects" data-testid="hero-cta-projects">
                Twelve built sites <ArrowRight />
              </a>
              <a className="btn btn--ghost" href="#/lab" data-testid="hero-cta-lab">
                Snow-Load Lab <ArrowUpRight />
              </a>
            </div>
            <dl className="hero-meta" aria-label="Studio at a glance">
              <div><dt>Sites built</dt><dd>12</dd></div>
              <div><dt>Top station</dt><dd>4,478 m</dd></div>
              <div><dt>Snowpack</dt><dd>2.4 m</dd></div>
              <div><dt>Est.</dt><dd>2012</dd></div>
            </dl>
          </div>

          {/* L4 — rembg ski-goggle cut-out at Z +140px */}
          <div className="hero-cut" aria-hidden="true">
            <img
              src="./zermatt-goggles-cut.webp"
              alt=""
              width="913"
              height="607"
              data-testid="hero-cutout-img"
            />
            <span className="hero-cut__tag">L4 · REFLECTIVE FIELD GOGGLES — 3,400 M</span>
          </div>
        </div>
      </div>

      <a
        className="hero-scroll"
        href="#survey"
        onClick={(e) => {
          e.preventDefault();
          onScrollTo('survey');
        }}
      >
        <span>Scroll — the survey &amp; the built</span>
        <ArrowDown size={14} />
      </a>
    </section>
  );
}
