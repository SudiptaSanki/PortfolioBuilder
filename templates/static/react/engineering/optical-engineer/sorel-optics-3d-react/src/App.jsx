import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { HERO } from './data/content.js';
import { SorelStage } from './lib/stage.js';
import TopBar from './components/TopBar.jsx';
import HeroFallback from './components/HeroFallback.jsx';
import WorkSection from './components/WorkSection.jsx';
import CraftSection from './components/CraftSection.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import BookSection from './components/BookSection.jsx';
import Footer from './components/Footer.jsx';

const QUERY = new URLSearchParams(window.location.search);
const NO3D = QUERY.has('no3d') && QUERY.get('no3d') !== '0';
const SECTIONS = ['work', 'craft', 'services', 'book'];

function webglAvailable() {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl') || probe.getContext('experimental-webgl');
    if (!gl) return false;
    const lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    return true;
  } catch (err) {
    return false;
  }
}

export default function App() {
  const mountRef = useRef(null);
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const scrollRef = useRef(0);

  const [mode, setMode] = useState(NO3D ? 'fallback' : 'loading');
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  // ---------------------------------------------------- scroll → hero progress
  const onScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const vh = window.innerHeight;
    const total = Math.max(1, track.offsetHeight - vh);
    const y = -track.getBoundingClientRect().top;
    const p = Math.min(1, Math.max(0, y / total));
    scrollRef.current = p;
    track.style.setProperty('--hp', p.toFixed(4));
    if (stageRef.current) stageRef.current.setScroll(p);
    setScrolled(y > 24);

    // which section sits at the reading line?
    let current = '';
    for (const id of SECTIONS) {
      const el = document.getElementById(id);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (r.top <= vh * 0.46 && r.bottom > vh * 0.46) {
        current = id;
        break;
      }
    }
    setActive((prev) => (prev === current ? prev : current));
  }, []);

  useEffect(() => {
    let raf = 0;
    const handler = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        onScroll();
      });
    };
    window.addEventListener('scroll', handler, { passive: true });
    window.addEventListener('resize', handler);
    onScroll();
    return () => {
      window.removeEventListener('scroll', handler);
      window.removeEventListener('resize', handler);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [onScroll]);

  // ------------------------------------------------------------- boot the stage
  useEffect(() => {
    if (NO3D) return undefined;
    let cancelled = false;
    let rebuilt = 0;

    const boot = () => {
      const mount = mountRef.current;
      if (!mount || cancelled) return;
      if (!webglAvailable()) {
        setMode('fallback');
        return;
      }
      const hadStage = !!stageRef.current;
      const prevLatch = hadStage ? stageRef.current.latch : false;
      try {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const stage = new SorelStage(mount, {
          reducedMotion: reduced,
          onContextRestored: () => {
            window.setTimeout(() => {
              if (!cancelled) rebuild();
            }, 0);
          },
        });
        if (prevLatch) stage.latch = true;
        stage.setScroll(scrollRef.current);
        stageRef.current = stage;
        setMode('live');
        if (rebuilt > 0) window.__SOREL_STAGE_REBUILDS__ = rebuilt;
      } catch (err) {
        console.warn('Sorel Optics: WebGL unavailable, showing the elevation drawing.', err);
        setMode('fallback');
      }
    };

    const rebuild = () => {
      const prev = stageRef.current;
      stageRef.current = null;
      const mount = mountRef.current;
      if (prev) prev.dispose();
      if (mount) {
        while (mount.firstChild) mount.removeChild(mount.firstChild);
      }
      rebuilt += 1;
      boot();
    };

    let started = false;
    const go = () => {
      if (started) return;
      started = true;
      boot();
    };

    // Let the embedded fonts settle so the engraved label texture is drawn in Fragment Mono.
    const waitFonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    const t = window.setTimeout(go, 1400);
    waitFonts.then(
      () => {
        window.clearTimeout(t);
        go();
      },
      () => {
        window.clearTimeout(t);
        go();
      }
    );

    return () => {
      cancelled = true;
      window.clearTimeout(t);
      if (stageRef.current) {
        stageRef.current.dispose();
        stageRef.current = null;
      }
    };
  }, []);

  // ------------------------------------------- pause the 3D while off screen
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (stageRef.current) stageRef.current.setActive(en.isIntersecting);
        });
      },
      { threshold: 0.01 }
    );
    io.observe(track);
    return () => io.disconnect();
  }, [mode]);

  // --------------------------------------------------------- mobile menu state
  useEffect(() => {
    document.documentElement.classList.toggle('is-menu-open', menuOpen);
    if (!menuOpen) return undefined;
    const onResize = () => {
      if (window.innerWidth >= 900) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [menuOpen]);

  useEffect(
    () => () => {
      document.documentElement.classList.remove('is-menu-open');
    },
    []
  );

  return (
    <div className="app" data-mode={mode}>
      <a className="skip-link" href="#work">
        Skip to work
      </a>

      <TopBar scrolled={scrolled} active={active} menuOpen={menuOpen} onMenu={setMenuOpen} />

      <main>
        <section className="hero" id="top" aria-label="Sorel Optics introduction">
          <div className="hero-track" ref={trackRef}>
            <div className="hero-pin">
              <div className="hero-stage" ref={mountRef} data-stage />
              {mode === 'fallback' && <HeroFallback />}
              {mode === 'loading' && (
                <div className="hero-boot" aria-hidden="true">
                  <span className="boot-ring" />
                  <span className="boot-text">Focussing the lens</span>
                </div>
              )}
              <div className="hero-veil" aria-hidden="true" />

              <div className="hero-copy">
                <h1 className="hero-title">
                  <span className="line">
                    <span className="line-in">{HERO.lineA}</span>
                  </span>
                  <span className="line">
                    <span className="line-in">
                      {HERO.lineB}
                      <span className="dot">.</span>
                    </span>
                  </span>
                </h1>
                <p className="hero-sub">{HERO.sub}</p>
                <div className="hero-actions">
                  <a className="btn-amber hero-cta" href="#work" data-cta="work">
                    {HERO.cta}
                    <ArrowDown size={17} strokeWidth={2.4} />
                  </a>
                </div>
              </div>

              <div className="hero-cues" aria-hidden="true">
                <span className="hero-cue">
                  <span className="cue-dot" />
                  {HERO.scrollCue}
                </span>
                <span className="hero-cue hero-cue-dim">{HERO.clickCue}</span>
              </div>
              <span className="hero-rule" aria-hidden="true" />
            </div>
          </div>
        </section>

        <WorkSection />
        <CraftSection />
        <ServicesSection />
        <BookSection />
      </main>

      <Footer />
    </div>
  );
}
