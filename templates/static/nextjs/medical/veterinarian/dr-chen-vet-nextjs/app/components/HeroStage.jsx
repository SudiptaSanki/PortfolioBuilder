'use client';

import { useEffect, useRef } from 'react';
import TelemetryHud from './TelemetryHud.jsx';
import useReducedMotion from './useReducedMotion.js';
import { useAudio } from './AudioProvider.jsx';
import { PHOTOS, px } from '../lib/data.js';

/* 4-plane real-photo 3D depth stage — no two-column split.
   L1  Z −180px  Pexels clinic photograph (vet + German Shepherd)
   L2  Z  −90px  canvas ECG trace + optical reticle HUD (TelemetryHud)
   L3  Z  +40px  oversized top-band CHEN · VET wordmark + stacked copy
   L4  Z +145px  rembg stethoscope cut-out, pointer tilt + scroll parallax */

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

  const hero = PHOTOS.heroClinic;

  return (
    <section className="hero" ref={heroRef} aria-labelledby="hero-title">
      <div className="hero__stage">
        <div className="hero__l1" aria-hidden="true">
          <img src={px(hero.id, 1600)} alt={hero.alt} width="2000" height="1334" fetchPriority="high" decoding="async" />
        </div>
        <div className="hero__wash" aria-hidden="true" />
        <div className="hero__l2" aria-hidden="true">
          <TelemetryHud />
        </div>

        <div className="hero__l3">
          <div className="hero__meta">
            <span className="hero__meta-item"><i aria-hidden="true" />Portland, OR · Alderbrook Lane</span>
            <span>Est. 2014</span>
            <span className="hero__meta-hide">Canine · Feline · Exotics</span>
          </div>

          <h1 className="hero__title" id="hero-title" aria-label="Chen · Vet">
            <span className="hero__title-word">CHEN</span>
            <span className="hero__title-dot" aria-hidden="true">·</span>
            <span className="hero__title-word hero__title-word--outline">VET</span>
          </h1>

          <div className="hero__sub">
            <div className="hero__copy">
              <p className="hero__kicker">Veterinary &amp; Companion Animal Hospital</p>
              <p className="hero__lede">
                A calm, evidence-led hospital for dogs, cats and exotic companions — led by Dr. Mira Chen, DVM,
                with in-house imaging, a full laboratory and a triage line that answers.
              </p>
              <div className="hero__cta">
                <a href="/medical/veterinarian/dr-chen-vet-nextjs/visit/" className="btn btn--amber" onClick={() => play('chime')}>
                  Book a visit <span aria-hidden="true">→</span>
                </a>
                <a href="/medical/veterinarian/dr-chen-vet-nextjs/triage-lab/" className="btn btn--ghost" onClick={() => play('tick')}>
                  Open Triage Lab
                </a>
              </div>
            </div>
            <div className="hero__pulse">
              <span className="hero__pulse-k">Triage line · live</span>
              <span className="hero__pulse-v">(503) 555-0199</span>
              <span className="hero__pulse-m"><i aria-hidden="true" />Answered 24 h · average pickup 18 s</span>
            </div>
          </div>
        </div>

        <div className="hero__l4">
          <img
            src="/medical/veterinarian/dr-chen-vet-nextjs/chen-stethoscope-cut.webp"
            alt="Cut-out of a black and chrome veterinary stethoscope"
            width="687"
            height="1227"
            decoding="async"
          />
        </div>
      </div>

      <div className="wrap">
        <div className="hero__bar">
          <div className="hero__bar-cell">
            <span>Clinic</span>
            <strong>Chen Veterinary &amp; Companion Animal Hospital</strong>
          </div>
          <div className="hero__bar-cell">
            <span>Today</span>
            <strong>07:30 – 19:00 · Open</strong>
          </div>
          <div className="hero__bar-cell">
            <span>Triage line</span>
            <strong>(503) 555-0199</strong>
          </div>
          <div className="hero__bar-cell hero__bar-cell--cue">
            <span>Scroll</span>
            <strong>Four care routes <i aria-hidden="true">↓</i></strong>
          </div>
        </div>
      </div>
    </section>
  );
}
