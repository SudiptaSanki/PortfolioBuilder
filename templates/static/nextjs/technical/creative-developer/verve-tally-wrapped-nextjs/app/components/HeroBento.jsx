'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { HERO_PHOTO, TICKER, px } from '../lib/data.js';
import { useAudio } from './AudioProvider.jsx';
import { useBooking } from './BookingProvider.jsx';

const TARGET = Date.UTC(2027, 0, 1, 0, 0, 0); // 31 Dec 2026, 23:59 WET → year turns at UTC midnight

const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

export default function HeroBento() {
  const stageRef = useRef(null);
  const { openBooking } = useBooking();
  const { play } = useAudio();
  const [left, setLeft] = useState({ d: '00', h: '00', m: '00', s: '00' });
  const [tally, setTally] = useState(48204118);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const tick = () => {
      const diff = Math.max(0, TARGET - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      const p = (x) => String(x).padStart(2, '0');
      setLeft({ d: p(d), h: p(h), m: p(m), s: p(s) });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setTally((t) => t + Math.floor(2 + Math.random() * 9));
    }, 2400);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const sc = Math.min(window.scrollY || 0, 900);
        el.style.setProperty('--sc', sc.toFixed(1));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const onMove = useCallback((e) => {
    const el = stageRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const mx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
    const my = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
    el.style.setProperty('--mx', mx.toFixed(3));
    el.style.setProperty('--my', my.toFixed(3));
  }, []);

  const onLeave = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--mx', '0');
    el.style.setProperty('--my', '0');
  }, []);

  const cells = [
    ['d', 'days', left.d],
    ['h', 'hrs', left.h],
    ['m', 'min', left.m],
    ['s', 'sec', left.s],
  ];

  return (
    <section className="hero" aria-labelledby="hero-title" data-testid="hero">
      <div className="hero__bento">
        <article
          className="tile tile--stage"
          ref={stageRef}
          data-testid="hero-stage"
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          aria-label="2026 Wrapped stage — a vintage stopwatch over a confetti-lit crowd"
        >
          <div className="stage__plane">
            <div className="stage__photo-wrap" aria-hidden="true">
              <img
                className="stage__photo"
                src={px(HERO_PHOTO.id, HERO_PHOTO.w)}
                alt=""
                width="1600"
                height="1067"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className="stage__atmo" aria-hidden="true">
              <span className="stage__glow stage__glow--emerald" />
              <span className="stage__glow stage__glow--amber" />
              <span className="stage__beam" />
              <span className="stage__grain" />
            </div>
            <div className="stage__type" aria-hidden="true">
              <span className="stage__kicker">Verve &amp; Tally — wrap studio</span>
              <span className="stage__year">2026</span>
              <span className="stage__word">WRAPPED</span>
            </div>
            <div className="stage__cut-wrap">
              <span className="stage__cut-ring" aria-hidden="true" />
              <img
                className="stage__cut"
                src="/verve-chronograph-cut.webp"
                alt="A vintage mechanical Heuer stopwatch with a silver dial, cut out on a transparent background"
                width="789"
                height="815"
                fetchPriority="high"
                decoding="async"
                data-testid="hero-cutout"
              />
            </div>
          </div>

          <div className="stage__hud stage__hud--tl">
            <span className="stage__dot" aria-hidden="true" />
            Wrap season · 2026
          </div>
          <div className="stage__tally" data-testid="stage-tally">
            <span className="stage__tally-n">{fmt(tally)}</span>
            <span className="stage__tally-l">moments tallied this week</span>
          </div>
          <p className="stage__tag">Twelve months in. One thing worth sharing.</p>
        </article>

        <article className="tile tile--headline">
          <p className="tile__kicker">Year-end creative studio · since 2019</p>
          <h1 id="hero-title" className="tile__h1">Your year, <em>tallied</em> with verve.</h1>
          <p className="tile__sub">We turn a year of receipts, plays, laps and late nights into a Wrapped recap people finish — and share.</p>
          <div className="tile__meta">
            <a className="tile__link" href="/recaps/" onClick={() => play('tick')}>
              See 12 recent wraps <span aria-hidden="true">→</span>
            </a>
            <span className="tile__meta-dot" aria-hidden="true">·</span>
            <a className="tile__link tile__link--quiet" href="/recap-lab/" onClick={() => play('tick')}>
              Run the numbers
            </a>
          </div>
        </article>

        <button
          type="button"
          className="tile tile--cta"
          onClick={() => { play('tick'); openBooking(); }}
          data-testid="hero-book"
        >
          <span className="tile__cta-top">
            <span className="tile__cta-pulse" aria-hidden="true" />
            2026 season · 4 slots left
          </span>
          <span className="tile__cta-main">
            Book a wrap kickoff
            <span className="tile__cta-arrow" aria-hidden="true">↗</span>
          </span>
          <span className="tile__cta-sub">30 minutes, free. We reply within one working day.</span>
        </button>

        <article className="tile tile--telemetry" data-testid="hero-telemetry">
          <p className="tile__tele-k">Countdown to year end</p>
          <div className="countdown" data-testid="countdown" data-live={mounted ? '1' : '0'}>
            {cells.map(([k, label, v]) => (
              <div className={`countdown__cell countdown__cell--${k}`} key={k}>
                <span className="countdown__v" data-testid={`cd-${k}`}>{v}</span>
                <span className="countdown__l">{label}</span>
              </div>
            ))}
          </div>
          <p className="tile__tele-sub">31 Dec · 23:59 WET · Lisbon</p>
        </article>

        <article className="tile tile--ticker" aria-label="Studio facts">
          <div className="ticker">
            <div className="ticker__track">
              {TICKER.concat(TICKER).map((t, i) => (
                <span className="ticker__item" key={i}>
                  {t}
                  <b aria-hidden="true">✦</b>
                </span>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
