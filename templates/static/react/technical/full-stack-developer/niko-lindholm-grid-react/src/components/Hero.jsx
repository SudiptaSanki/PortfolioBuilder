import { useEffect, useLayoutEffect, useRef } from 'react';
import { HERO_TOKENS, PROFILE } from '../data/content.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { useFinePointer } from '../hooks/useFinePointer.js';

/* Hero — the coordinate void's front plate.
   1. Scattered kinetic type tokens anchored to hero percentages. Each one is a
      spring: the pointer pushes nearby tokens away and tilts them, then they
      settle home. A slow sway keeps the field alive.
   2. Double-outline LINDHOLM wordmark drawn as SVG stroke text. Stroke dashoffset
      draws the outline in after the preloader, scroll retracts the vermilion
      echo and splits the two layers apart (parallax split), and the pointer skews
      the whole plate left or right.
   Under prefers-reduced-motion everything is static: outlines fully drawn, no
   sway, no repel, no skew. */

const DASH = 16000;
const REACH = 250;

export default function Hero({ ready }) {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const heroRef = useRef(null);
  const markRef = useRef(null);
  const boneRef = useRef(null);
  const redRef = useRef(null);

  /* Reduced motion: outlines fully drawn immediately, nothing else runs. */
  useLayoutEffect(() => {
    if (!reduce) return;
    const texts = Array.from(document.querySelectorAll('.hero .wm'));
    texts.forEach((t) => {
      t.style.strokeDashoffset = '0';
    });
    if (markRef.current) markRef.current.style.transform = 'none';
  }, [reduce]);

  useEffect(() => {
    if (reduce || !ready) return undefined;
    const hero = heroRef.current;
    const mark = markRef.current;
    if (!hero || !mark) return undefined;
    const boneGroup = boneRef.current;
    const redGroup = redRef.current;
    const boneTexts = boneGroup ? Array.from(boneGroup.querySelectorAll('text')) : [];
    const redTexts = redGroup ? Array.from(redGroup.querySelectorAll('text')) : [];

    const tokens = Array.from(hero.querySelectorAll('[data-token]')).map((el, i) => ({
      el,
      i,
      rot: parseFloat(el.dataset.rot || '0'),
      depth: ((i % 3) - 1) * 0.1,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      tilt: 0,
      vt: 0,
      hx: 0,
      hy: 0
    }));

    const measure = () => {
      tokens.forEach((tk) => {
        tk.hx = tk.el.offsetLeft + tk.el.offsetWidth / 2;
        tk.hy = tk.el.offsetTop + tk.el.offsetHeight / 2;
      });
    };

    const mouse = { x: -9999, y: -9999, active: false };
    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    let raf = 0;
    let running = true;
    let skewCur = 0;
    let skewTarget = 0;
    const startAt = performance.now();

    measure();
    const measureT = window.setTimeout(measure, 350);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', measure);

    const tick = (now) => {
      if (!running) return;
      raf = window.requestAnimationFrame(tick);

      const t = now - startAt;
      const scrollY = window.scrollY || 0;
      const heroRect = hero.getBoundingClientRect();
      const heroH = hero.offsetHeight || window.innerHeight;
      const w = window.innerWidth;
      const p = Math.max(0, Math.min(1, scrollY / heroH));
      const onScreen = heroRect.bottom > -60 && heroRect.top < heroH * 1.2;

      /* draw-in: strokes trace on once the preloader lifts */
      const drawP = Math.max(0, Math.min(1, t / 1400));
      const drawE = 1 - Math.pow(1 - drawP, 3);
      const boneOff = DASH * (1 - drawE);
      const redOff = Math.min(DASH * 1.9, DASH * (1 - drawE) + p * DASH * 0.85);
      for (let i = 0; i < boneTexts.length; i += 1) boneTexts[i].style.strokeDashoffset = boneOff.toFixed(1);
      for (let i = 0; i < redTexts.length; i += 1) redTexts[i].style.strokeDashoffset = redOff.toFixed(1);

      /* parallax split */
      if (boneGroup) {
        boneGroup.style.transform = `translate(${(-2 - p * 70).toFixed(2)}px, ${(-3 - p * 34).toFixed(2)}px)`;
      }
      if (redGroup) {
        redGroup.style.transform = `translate(${(4 + p * 86).toFixed(2)}px, ${(5 + p * 44).toFixed(2)}px)`;
      }

      /* cursor-reactive skew */
      if (mouse.active) skewTarget = (mouse.x / w - 0.5) * 9;
      else skewTarget = 0;
      skewCur += (skewTarget - skewCur) * 0.07;
      mark.style.transform = `skewX(${skewCur.toFixed(2)}deg) translate3d(${(skewCur * 1.6).toFixed(1)}px, 0, 0)`;

      if (!onScreen) return;

      /* kinetic tokens */
      const mx = mouse.x - heroRect.left;
      const my = mouse.y - heroRect.top;
      const inZone = mouse.active && mx > -60 && mx < w + 60 && my > -60 && my < heroH + 60;
      for (let i = 0; i < tokens.length; i += 1) {
        const tk = tokens[i];
        let tx = 0;
        let ty = 0;
        let tt = 0;
        if (inZone) {
          const cx = tk.hx + tk.x;
          const cy = tk.hy + tk.y;
          const dx = cx - mx;
          const dy = cy - my;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < REACH) {
            const f = 1 - dist / REACH;
            const push = f * f * 30;
            tx = (dx / dist) * push;
            ty = (dy / dist) * push;
            tt = Math.max(-10, Math.min(10, (dx / REACH) * 13 * f));
          }
        }
        tk.vx = (tk.vx + (tx - tk.x) * 0.13) * 0.8;
        tk.vy = (tk.vy + (ty - tk.y) * 0.13) * 0.8;
        tk.vt = (tk.vt + (tt - tk.tilt) * 0.13) * 0.8;
        tk.x += tk.vx;
        tk.y += tk.vy;
        tk.tilt += tk.vt;

        const swayX = Math.sin(t * 0.00085 + tk.i * 1.7) * 2.4;
        const swayY = Math.cos(t * 0.00105 + tk.i * 2.3) * 2.8;
        const parY = p * 130 * (0.45 + tk.depth * 3);
        tk.el.style.transform = `translate3d(${(tk.x + swayX).toFixed(2)}px, ${(tk.y + swayY - parY).toFixed(2)}px, 0) rotate(${(tk.rot + tk.tilt + swayX * 0.35).toFixed(2)}deg)`;
      }
    };

    raf = window.requestAnimationFrame(tick);

    return () => {
      running = false;
      window.cancelAnimationFrame(raf);
      window.clearTimeout(measureT);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', measure);
    };
  }, [reduce, ready, fine]);

  return (
    <section className="hero" id="top" ref={heroRef} aria-labelledby="hero-title">
      <h1 id="hero-title" className="sr-only">
        {PROFILE.name} — {PROFILE.role}, {PROFILE.location}
      </h1>

      <div className="hero__tokens" aria-hidden="true">
        {HERO_TOKENS.map((tok) => (
          <span
            key={tok.id}
            data-token={tok.id}
            data-rot={tok.rot}
            className={`token token--${tok.size} token--${tok.tone}`}
            style={{
              left: tok.x,
              right: tok.right,
              top: tok.y,
              '--rot': `${tok.rot}deg`,
              textAlign: tok.align
            }}
          >
            {tok.text}
          </span>
        ))}
      </div>

      <div className="hero__mark" ref={markRef} aria-hidden="true">
        <svg className="wordmark" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax meet" focusable="false">
          <g ref={boneRef} className="wordmark__layer wordmark__layer--bone">
            <text
              className="wm wm--bone-outer"
              x="720"
              y="262"
              textAnchor="middle"
              textLength="1408"
              lengthAdjust="spacingAndGlyphs"
              strokeDasharray={DASH}
              strokeDashoffset={reduce ? 0 : DASH}
            >
              LINDHOLM
            </text>
            <text
              className="wm wm--bone-inner"
              transform="translate(720 150) scale(0.982) translate(-720 -150)"
              x="720"
              y="262"
              textAnchor="middle"
              textLength="1408"
              lengthAdjust="spacingAndGlyphs"
              strokeDasharray={DASH}
              strokeDashoffset={reduce ? 0 : DASH}
            >
              LINDHOLM
            </text>
          </g>
          <g ref={redRef} className="wordmark__layer wordmark__layer--red">
            <text
              className="wm wm--red-outer"
              x="720"
              y="262"
              textAnchor="middle"
              textLength="1408"
              lengthAdjust="spacingAndGlyphs"
              strokeDasharray={DASH}
              strokeDashoffset={reduce ? 0 : DASH}
            >
              LINDHOLM
            </text>
            <text
              className="wm wm--red-inner"
              transform="translate(720 150) scale(0.982) translate(-720 -150)"
              x="720"
              y="262"
              textAnchor="middle"
              textLength="1408"
              lengthAdjust="spacingAndGlyphs"
              strokeDasharray={DASH}
              strokeDashoffset={reduce ? 0 : DASH}
            >
              LINDHOLM
            </text>
          </g>
        </svg>
      </div>
    </section>
  );
}
