'use client';

import { useEffect, useRef } from 'react';
import OlfactoryHud from './OlfactoryHud.jsx';
import useReducedMotion from './useReducedMotion.js';
import { useAudio } from './AudioProvider.jsx';
import { PHOTOS, px, HERO_INDEX } from '../lib/data.js';

/* 4-plane real-photo 3D depth stage — index-first directory, no two-column split.
   L1  Z −180px  Pexels apothecary bottle rack (real photo)
   L2  Z  −90px  live canvas olfactory volatility + Art Deco reticle HUD
   L3  Z  +40px  SOLVAY · 26 display wordmark + index-first directory (01–06)
   L4  Z +145px  rembg cut-crystal flacon, pointer tilt + scroll parallax */

export default function HeroStage() {
  const heroRef = useRef(null);
  const flaconRef = useRef(null);
  const reduced = useReducedMotion();
  const { play } = useAudio();

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return undefined;
    if (reduced) {
      el.style.setProperty('--px', '0');
      el.style.setProperty('--py', '0');
      el.style.setProperty('--sy', '0');
      return undefined;
    }
    let raf = 0;
    const applyScroll = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const sy = Math.min(1, Math.max(0, -rect.top / Math.max(1, window.innerHeight)));
      el.style.setProperty('--sy', sy.toFixed(3));
    };
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const pxv = Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / Math.max(1, r.width) - 0.5));
      const pyv = Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / Math.max(1, r.height) - 0.5));
      el.style.setProperty('--px', pxv.toFixed(3));
      el.style.setProperty('--py', pyv.toFixed(3));
    };
    const onLeave = () => {
      el.style.setProperty('--px', '0');
      el.style.setProperty('--py', '0');
    };
    const onScroll = () => { if (!raf) raf = window.requestAnimationFrame(applyScroll); };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    applyScroll();
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const hero = PHOTOS.heroBench;

  return (
    <section className="hero" ref={heroRef} aria-labelledby="hero-title">
      <div className="hero__stage">
        <div className="hero__l1" aria-hidden="true">
          <img
            src={px(hero.id, 1600)}
            alt={hero.alt}
            width="1600"
            height="1067"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="hero__wash" aria-hidden="true" />
        <div className="hero__l2" aria-hidden="true">
          <OlfactoryHud targetRef={flaconRef} />
        </div>

        <div className="hero__l3">
          <div className="hero__meta">
            <span className="hero__meta-item"><i aria-hidden="true" />26 Rue de l’Iris · Le Marais, Paris</span>
            <span>Est. 1926</span>
            <span className="hero__meta-hide">Botanical Perfumery · Olfactory Lab</span>
          </div>

          <h1 className="hero__title" id="hero-title" aria-label="Solvay · 26">
            <span className="hero__title-a">SOLVAY</span>
            <span className="hero__title-dot" aria-hidden="true">·</span>
            <span className="hero__title-b">26</span>
          </h1>

          <div className="hero__body">
            <div className="hero__lead">
              <p className="hero__kicker mono">Maison de Parfum · Depuis 1926</p>
              <p className="hero__sub">
                Botanical perfumery &amp; olfactory lab, on the first floor above a Marais apothecary.
              </p>
              <p className="hero__lede">
                We cure, distil and compose in small lots — twelve botanical accords, three signature extraits,
                and one ledger of everything that came through the cellar door.
              </p>
              <div className="hero__ctas">
                <a href="/appointments/" className="btn btn--amber" onClick={() => play('chime')}>
                  Book a scent fitting <span aria-hidden="true">→</span>
                </a>
                <a href="/accord-lab/" className="btn btn--ghost" onClick={() => play('tick')}>
                  Open the Accord Lab
                </a>
              </div>
            </div>

            <nav className="hero__index" aria-label="Hero index">
              <span className="hero__index-head mono">Index — choose your way in</span>
              <ul>
                {HERO_INDEX.map((item) => (
                  <li key={item.n}>
                    <a href={item.href} onClick={() => play('tick')}>
                      <span className="hero__index-n mono">{item.n}</span>
                      <span className="hero__index-t">{item.title}</span>
                      <span className="hero__index-d">{item.note}</span>
                      <span className="hero__index-arrow" aria-hidden="true">{item.scroll ? '↓' : '↗'}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="hero__l4" ref={flaconRef}>
          <img
            src="/solvay-flacon-cut.webp"
            alt="A cut-crystal perfume flacon standing on a silver plinth"
            width="704"
            height="626"
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <div className="hero__bar">
          <div>
            <span className="mono">Atelier</span>
            <b>26 Rue de l’Iris, Le Marais · Paris 75003</b>
          </div>
          <div>
            <span className="mono">Today</span>
            <b>Sat 10:00–18:00 · Closed Sun &amp; Mon</b>
          </div>
          <div>
            <span className="mono">Fittings</span>
            <b>Bespoke · 90 min · €180</b>
          </div>
          <div>
            <span className="mono">Scroll</span>
            <b>N° 01 — Maison <i aria-hidden="true">↓</i></b>
          </div>
        </div>
      </div>
    </section>
  );
}
