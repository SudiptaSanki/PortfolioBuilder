import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { createDuneStage } from '../lib/duneStage.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

function HeroFallback() {
  return (
    <div className="hero__fallback" aria-hidden="true">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <linearGradient id="alba-fb-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#93ACC7" />
            <stop offset="0.52" stopColor="#D3DFEB" />
            <stop offset="1" stopColor="#EDF2F7" />
          </linearGradient>
          <linearGradient id="alba-fb-ball" x1="0.2" y1="0.1" x2="0.8" y2="0.95">
            <stop offset="0" stopColor="#E05A55" />
            <stop offset="0.5" stopColor="#C42B2B" />
            <stop offset="1" stopColor="#7E1518" />
          </linearGradient>
        </defs>
        <rect width="1440" height="900" fill="url(#alba-fb-sky)" />
        <path d="M0 540 C 220 476 440 506 660 548 S 1110 612 1440 528 V900 H0 Z" fill="#BCCBDD" />
        <path d="M0 628 C 260 580 520 612 760 636 S 1180 586 1440 632 V900 H0 Z" fill="#D6E1EC" />
        <path d="M0 734 C 300 684 560 724 900 714 S 1250 684 1440 716 V900 H0 Z" fill="#EDF2F7" />
        <path
          d="M560 690 C 650 640 760 606 880 596"
          fill="none"
          stroke="#C42B2B"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx="988" cy="548" r="86" fill="url(#alba-fb-ball)" />
        <g fill="none" stroke="#E9807C" strokeWidth="4" strokeLinecap="round" opacity="0.7">
          <path d="M918 512 C 962 484 1024 492 1058 530" />
          <path d="M912 566 C 956 598 1022 606 1066 578" />
          <path d="M940 604 C 972 624 1012 632 1044 618" />
          <path d="M938 480 C 972 462 1014 462 1046 482" />
          <path d="M934 540 C 980 520 1016 530 1042 552" />
        </g>
        <ellipse cx="1006" cy="642" rx="106" ry="18" fill="#9EB0C6" opacity="0.55" />
      </svg>
    </div>
  );
}

// The pinned snow-dune hero. A 230vh section holds a 100svh sticky stage; the
// Three.js scene owns the canvas and scroll progress, React renders the quiet
// editorial copy and the CSS/SVG fallback used when WebGL is unavailable.
export default function HeroStage({ reduced }) {
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const canvasRef = useRef(null);
  const copyRef = useRef(null);
  const stageRef = useRef(null);
  const [mode, setMode] = useState('loading');

  const compute = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const p = total > 0 ? clamp(-el.getBoundingClientRect().top / total, 0, 1) : 0;
    if (stageRef.current) stageRef.current.setProgress(p);
    const copy = copyRef.current;
    if (copy) {
      const fade = smooth(0.52, 0.86, p);
      copy.style.opacity = (1 - fade).toFixed(3);
      copy.style.transform = `translate3d(0, ${(-20 * fade).toFixed(1)}px, 0)`;
      copy.style.pointerEvents = fade > 0.82 ? 'none' : '';
    }
  }, []);

  // Scroll + resize drive the stage (rAF-throttled; never hijacks the wheel).
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        compute();
      });
    };
    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [compute]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = stickyRef.current;
    const hero = sectionRef.current;
    if (!canvas || !host || !hero) return undefined;
    let stage = null;
    try {
      stage = createDuneStage(canvas, host, {
        reduced,
        rootEl: hero,
        onReady: (m) => setMode(m),
        onFail: () => setMode('fallback')
      });
    } catch (err) {
      console.warn('Alba & Yarn: WebGL is unavailable, using the drawn snow fallback.', err);
      setMode('fallback');
      return undefined;
    }
    if (!stage) return undefined;
    stageRef.current = stage;
    window.__albaStage = stage;
    compute();
    return () => {
      if (window.__albaStage === stage) delete window.__albaStage;
      stageRef.current = null;
      stage.dispose();
    };
  }, [reduced, compute]);

  return (
    <section id="top" className="hero" ref={sectionRef} data-stage={mode}>
      <div className="hero__sticky" ref={stickyRef}>
        <div
          className="hero__stage"
          role="img"
          aria-label="A wound ball of cardinal-red merino wool rests on a sculpted snow dune, a single strand of yarn trailing behind it across the crest. Scroll to roll the ball along the ridge."
        >
          <canvas
            ref={canvasRef}
            className="hero__canvas"
            data-ready={mode === 'loading' ? '0' : '1'}
            aria-hidden="true"
          />
          {mode === 'fallback' && <HeroFallback />}
          <div className="hero__scrim" aria-hidden="true" />
        </div>

        <div className="hero__copy" ref={copyRef}>
          <h1 className="hero__title">
            Alba <em className="hero__amp">&amp;</em> Yarn
          </h1>
          <p className="hero__lede">Heavy merino spun for still winter mornings.</p>
          <a className="hero__cta" href="#line">
            <span>See winter line</span>
            <ArrowDown size={16} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
