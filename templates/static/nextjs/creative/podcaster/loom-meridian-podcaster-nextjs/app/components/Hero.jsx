'use client';

import { useEffect, useRef } from 'react';
import { HERO } from '../lib/data';
import HairlineFrame from './HairlineFrame';

export default function Hero({ onOpenIndex, reduced }) {
  const heroRef = useRef(null);

  // Gentle pointer parallax on the hairline frame layers. Fine pointers only, off under reduced motion.
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;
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
        g.style.transform = `translate3d(${(cx * d * 6.5).toFixed(2)}px, ${(cy * d * 4.2).toFixed(2)}px, 0)`;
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
      <HairlineFrame />

      <header className="topbar">
        <a className="wordmark" href="#top" data-testid="wordmark" aria-label="Loom and Meridian, back to top">
          Loom <span className="wordmark__amp">&amp;</span> Meridian
        </a>
        <button
          type="button"
          className="index-btn"
          data-testid="index-open"
          onClick={onOpenIndex}
          aria-haspopup="dialog"
        >
          Index
        </button>
      </header>

      <div className="hero__type">
        <h1 className="hero__title" aria-label="Stories shaped by silence">
          <span className="hero__script" data-testid="hero-script" aria-hidden="true">
            {HERO.script}
          </span>
          <span className="hero__caps" data-testid="hero-caps" aria-hidden="true">
            {HERO.caps.map((word) => (
              <span key={word}>{word}</span>
            ))}
          </span>
        </h1>
      </div>

      <img
        className="hero__portrait"
        data-testid="portrait"
        src="/loom-meridian-cutout.webp"
        width={HERO.width}
        height={HERO.height}
        alt={HERO.portraitAlt}
        decoding="async"
        fetchPriority="high"
        draggable="false"
      />

      <a className="scroll-cue" href="#show" data-testid="scroll-cue">
        <span>{HERO.scroll}</span>
        <span className="scroll-cue__track" aria-hidden="true">
          <span className="scroll-cue__dot" />
        </span>
      </a>
    </section>
  );
}
