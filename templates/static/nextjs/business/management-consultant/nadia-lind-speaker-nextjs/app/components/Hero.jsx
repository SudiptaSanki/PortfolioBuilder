'use client';

import { useEffect, useRef } from 'react';
import { HERO } from '../lib/data';
import HairlineThreads from './HairlineThreads';

export default function Hero({ onOpenMenu, reduced }) {
  const heroRef = useRef(null);

  // Gentle pointer parallax on the hairline tracking layers. Fine pointers only, off under reduced motion.
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const layers = Array.from(hero.querySelectorAll('[data-depth]'));

    if (reduced || !window.matchMedia('(pointer: fine)').matches) {
      layers.forEach((g) => {
        g.style.transform = '';
      });
      return undefined;
    }

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    let running = false;

    const apply = () => {
      for (const g of layers) {
        const d = parseFloat(g.getAttribute('data-depth')) || 1;
        g.style.transform = `translate3d(${(cx * d * 7).toFixed(2)}px, ${(cy * d * 4.6).toFixed(2)}px, 0)`;
      }
    };

    const loop = () => {
      cx += (tx - cx) * 0.085;
      cy += (ty - cy) * 0.085;
      apply();
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
        raf = requestAnimationFrame(loop);
      } else {
        running = false;
      }
    };

    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };

    const onMove = (e) => {
      const r = hero.getBoundingClientRect();
      tx = Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / r.width - 0.5));
      ty = Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / r.height - 0.5));
      kick();
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
      kick();
    };

    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, [reduced]);

  return (
    <section className="hero" id="top" ref={heroRef} data-testid="hero" aria-label="Introduction">
      <div className="hero__grain" aria-hidden="true" />
      <HairlineThreads />

      <header className="topbar">
        <a className="wordmark" href="#top" data-testid="wordmark" aria-label="Nadia Lind, back to top">
          Nadia Lind<span className="wordmark__dot">.</span>
        </a>
        <button
          type="button"
          className="menu-btn"
          data-testid="menu-open"
          onClick={onOpenMenu}
          aria-haspopup="dialog"
        >
          Menu
        </button>
      </header>

      <div className="hero__type">
        <h1 className="hero__title" aria-label="Clarity builds what lasts">
          <span className="hero__script" data-testid="hero-script" aria-hidden="true">
            {HERO.script}
          </span>
          <span className="hero__caps" data-testid="hero-caps" aria-hidden="true">
            {HERO.caps.map((word) => (
              <span key={word}>{word}</span>
            ))}
          </span>
        </h1>
        <p className="hero__role" data-testid="hero-role">
          {HERO.roleLine}
        </p>
      </div>

      <img
        className="hero__portrait"
        data-testid="portrait"
        src="/nadia-lind-cutout.webp"
        width="888"
        height="1200"
        alt={HERO.portraitAlt}
        decoding="async"
        fetchPriority="high"
        draggable="false"
      />

      <a className="scroll-cue" href="#practice" data-testid="scroll-cue">
        <span>{HERO.scroll}</span>
        <span className="scroll-cue__track" aria-hidden="true">
          <span className="scroll-cue__dot" />
        </span>
      </a>
    </section>
  );
}
