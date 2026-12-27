'use client';

import { useEffect, useRef } from 'react';
import TelemetryHud from './TelemetryHud.jsx';
import useReducedMotion from './useReducedMotion.js';
import { useAudio } from './AudioProvider.jsx';
import { img, PHOTOS, BRAND } from '../lib/data.js';

const STEPS = [
  {
    n: '01',
    label: 'Courses',
    href: '/research/economist/prof-nair-econ-nextjs/courses/',
    line: 'Twelve modules across macroeconomics, econometrics and urban policy.',
    meta: '12 modules · 3 tracks',
  },
  {
    n: '02',
    label: 'Policy Lab',
    href: '/research/economist/prof-nair-econ-nextjs/policy-lab/',
    line: 'Turn the tax, carbon and Gini knobs. Watch who actually pays.',
    meta: '3 benches · 4 light presets',
  },
  {
    n: '03',
    label: 'Office Hours',
    href: '/research/economist/prof-nair-econ-nextjs/office-hours/',
    line: 'Bring a one-page question and a draft you are willing to break.',
    meta: 'Tue–Fri · Room E-204',
  },
];

/* Home hero — a Stepped Diagonal 3-Column Staircase over a 4-plane stage:
   L1  Z −180px  real-licence Pexels lecture-hall photograph
   L2  Z  −90px  canvas Lorenz + output-gap telemetry HUD
   L3  Z  +40px  NAIR · ECON display type + stepped policy staircase
   L4  Z +145px  rembg cut-out of a Walther mechanical calculator          */

export default function HeroStage() {
  const heroRef = useRef(null);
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
    const onMove = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--px', Math.max(-0.5, Math.min(0.5, x)).toFixed(3));
        el.style.setProperty('--py', Math.max(-0.5, Math.min(0.5, y)).toFixed(3));
      });
    };
    const onLeave = () => {
      el.style.setProperty('--px', '0');
      el.style.setProperty('--py', '0');
    };
    const onScroll = () => {
      const sy = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)));
      el.style.setProperty('--sy', sy.toFixed(3));
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced]);

  return (
    <section className="hero" ref={heroRef} aria-labelledby="hero-title">
      <div className="hero__stage">
        <div className="hero__l1 layer-photo" aria-hidden="true">
          <div className="plate is-on">
            <img
              src={img('heroHall', 2000)}
              alt=""
              width={PHOTOS.heroHall.w}
              height={PHOTOS.heroHall.h}
              fetchPriority="high"
            />
          </div>
          <div className="hero__wash" />
        </div>

        <div className="hero__l2">
          <TelemetryHud />
        </div>

        <div className="hero__l3">
          <p className="hero__kicker">
            <span>KIPE · Dept. of Economics</span>
            <span className="hero__kicker-dot" aria-hidden="true">◆</span>
            <span>Autumn 2026 · Week 10</span>
          </p>

          <h1 className="hero-title" id="hero-title">
            <span className="hero-title__nair">NAIR</span>
            <span className="hero-title__dot" aria-hidden="true">·</span>
            <span className="hero-title__econ">ECON</span>
          </h1>

          <p className="hero-lede">
            <strong>Prof. Priya Nair</strong> — Chair of Urban &amp; Public Economics. Econometrics,
            macroeconomics and urban policy, taught through live data, incidence models and the
            question every brief has to answer: <em>who pays?</em>
          </p>

          <div className="stairs" role="navigation" aria-label="Three doors into the semester">
            {STEPS.map((s) => (
              <a key={s.href} href={s.href} className="step" onClick={() => play('register')}>
                <span className="step__top">
                  <span className="step__n">{s.n}</span>
                  <span className="step__arrow" aria-hidden="true">↗</span>
                </span>
                <span className="step__label">{s.label}</span>
                <span className="step__line">{s.line}</span>
                <span className="step__meta">{s.meta}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="hero__l4 cut-in">
          <img
            src="/research/economist/prof-nair-econ-nextjs/nair-calc-cut.webp"
            alt="A vintage Walther mechanical calculator with numbered keys and a red lever, cut out from a Pexels photograph"
            width={925}
            height={793}
            fetchPriority="high"
          />
        </div>
      </div>

      <div className="hero__bar">
        <div className="hero__bar-cell">
          <span className="hero__bar-k">Chair</span>
          <span className="hero__bar-v">Urban &amp; Public Economics</span>
        </div>
        <div className="hero__bar-cell">
          <span className="hero__bar-k">Term</span>
          <span className="hero__bar-v">{BRAND.term}</span>
        </div>
        <div className="hero__bar-cell">
          <span className="hero__bar-k">Rooms</span>
          <span className="hero__bar-v">E-204 · Policy Studio E-11</span>
        </div>
        <a className="hero__scroll" href="#statement">
          <span>Read the semester</span>
          <i aria-hidden="true">↓</i>
        </a>
      </div>
    </section>
  );
}
