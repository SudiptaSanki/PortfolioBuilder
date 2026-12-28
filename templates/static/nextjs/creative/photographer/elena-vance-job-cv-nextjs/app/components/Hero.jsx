'use client';

import { useEffect, useRef } from 'react';
import { HERO_STATS, PROFILE } from '../lib/data';
import { ArrowDown, ArrowUpRight } from './Icons';
import TopologyCanvas from './TopologyCanvas';

const TICKER = [
  'STAFF SYSTEMS ENGINEER',
  'CONTROL PLANES',
  'STORAGE ENGINES',
  'OBSERVABILITY',
  '14 REGIONS',
  '9.6M OPS/S',
  'LONDON / REMOTE',
];

export default function Hero({ reduced, onOpenContact }) {
  const heroRef = useRef(null);

  /* Pointer-reactive kinetic typography: opposing horizontal shifts + tiny vertical drift. */
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return undefined;
    if (reduced) {
      el.style.setProperty('--mx', '0');
      el.style.setProperty('--my', '0');
      return undefined;
    }
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    const tick = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      el.style.setProperty('--mx', cx.toFixed(3));
      el.style.setProperty('--my', cy.toFixed(3));
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };
    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      tx = Math.max(-1, Math.min(1, ((e.clientX - window.innerWidth / 2) / (window.innerWidth / 2)) * 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - window.innerHeight / 2) / (window.innerHeight / 2)) * 1));
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section className="hero" id="top" ref={heroRef} aria-labelledby="hero-name">
      <div className="hero__grid-lines" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="hero__inner">
        <div className="hero__meta">
          <p className="hero__badge" data-testid="status-badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            <span>{PROFILE.status}</span>
          </p>
          <p className="hero__meta-right">
            <span>PORTFOLIO / EDITION 04</span>
            <span className="hero__meta-sep" aria-hidden="true">
              //
            </span>
            <span>LONDON · REMOTE · UTC+0</span>
          </p>
        </div>

        <div className="hero__headline">
          <h1 className="hero__name" id="hero-name">
            <span className="hero__line hero__line--a">
              <span className="hero__line-in" style={{ '--d': '80ms' }}>
                ELENA
              </span>
            </span>
            <span className="hero__line hero__line--b">
              <span className="hero__line-in" style={{ '--d': '170ms' }}>
                VANCE<span className="hero__dot">.</span>
              </span>
            </span>
          </h1>
          <div className="hero__role">
            <span className="hero__role-main">STAFF SYSTEMS ENGINEER</span>
            <span className="hero__role-sub">{PROFILE.discipline}</span>
          </div>
        </div>

        <div className="hero__ticker" aria-hidden="true">
          <div className="hero__ticker-track">
            {[0, 1].map((copy) => (
              <div className="hero__ticker-group" key={copy}>
                {TICKER.map((word) => (
                  <span key={`${copy}-${word}`}>
                    {word}
                    <i>✦</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="hero__lower">
          <div className="hero__intro" data-testid="hero-intro">
            <p className="hero__tagline">{PROFILE.tagline}</p>
            <div className="hero__ctas">
              <a className="btn btn--primary btn--lg" href="#experience" data-testid="cta-experience">
                <span>View CV / Experience</span>
                <ArrowDown />
              </a>
              <button
                type="button"
                className="btn btn--ghost btn--lg"
                onClick={onOpenContact}
                data-testid="cta-contact"
              >
                <span>Contact for Roles</span>
                <ArrowUpRight />
              </button>
            </div>
            <p className="hero__fineprint">
              <span>{PROFILE.availability}</span>
              <span aria-hidden="true">·</span>
              <span>Replies within 1 business day</span>
            </p>
            <ul className="hero__stats" aria-label="Career at a glance">
              {HERO_STATS.map((s) => (
                <li key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hero__topology" data-reveal>
            <TopologyCanvas reduced={reduced} />
          </div>
        </div>
      </div>
    </section>
  );
}
