import { useCallback, useEffect, useRef, useState } from 'react';
import { WatchEngine } from './three/engine.js';
import { COLOURWAYS, PARTS, RING_QUADRANTS } from './data/content.js';
import { EscapementAudio } from './lib/audio.js';
import TopBar from './components/TopBar.jsx';
import Footer from './components/Footer.jsx';
import WatchGlyph from './components/WatchGlyph.jsx';

const clamp01 = (v) => Math.max(0, Math.min(1, v));

export default function App() {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const audioRef = useRef(null);
  const heroRef = useRef(null);
  const typeRef = useRef(null);
  const heartRef = useRef(null);
  const expRef = useRef(null);
  const braceRef = useRef(null);
  const labelRefs = useRef([]);
  const closeBtnRef = useRef(null);

  const [cw, setCw] = useState(0);
  const [tone, setTone] = useState(false);
  const [active, setActive] = useState(0);
  const [inspect, setInspect] = useState(null);
  const [hoverRing, setHoverRing] = useState(-1);
  const [hoverPart, setHoverPart] = useState(-1);
  const [soundOn, setSoundOn] = useState(false);
  const [sec, setSec] = useState(() => new Date().getSeconds());
  const [webglFail, setWebglFail] = useState(false);
  const [liveMsg, setLiveMsg] = useState('');

  const activeRef = useRef(0);
  const inspectRef = useRef(null);

  useEffect(() => {
    inspectRef.current = inspect;
  }, [inspect]);

  useEffect(() => {
    document.documentElement.dataset.cw = '0';
    return () => {
      delete document.documentElement.dataset.cw;
      document.documentElement.classList.remove('tone-dark');
    };
  }, []);

  /* ------------------------------------------------------------- colourways */
  const applyColourway = useCallback((i) => {
    const idx = Math.max(0, Math.min(COLOURWAYS.length - 1, i));
    setCw(idx);
    document.documentElement.dataset.cw = String(idx);
    setLiveMsg(`Finish ${COLOURWAYS[idx].index}: ${COLOURWAYS[idx].name}`);
  }, []);

  const chooseColourway = useCallback(
    (i) => {
      if (engineRef.current) engineRef.current.setColourway(i);
      else applyColourway(i);
    },
    [applyColourway]
  );

  /* --------------------------------------------------------- exploded inspect */
  const openPart = useCallback((i) => {
    if (engineRef.current) engineRef.current.setInspect(i);
    setInspect(i);
  }, []);

  const closePart = useCallback(() => {
    const prev = inspectRef.current;
    if (engineRef.current) engineRef.current.setInspect(-1);
    setInspect(null);
    if (prev != null) {
      window.requestAnimationFrame(() => {
        const el = labelRefs.current[prev];
        if (el && el.focus) el.focus({ preventScroll: true });
      });
    }
  }, []);

  const stepPart = useCallback((dir) => {
    const cur = inspectRef.current;
    if (cur == null) return;
    const next = (cur + dir + PARTS.length) % PARTS.length;
    if (engineRef.current) engineRef.current.setInspect(next);
    setInspect(next);
  }, []);

  /* ---------------------------------------------------------------- keyboard */
  useEffect(() => {
    if (inspect == null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closePart();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepPart(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepPart(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    const t = window.setTimeout(() => {
      if (closeBtnRef.current) closeBtnRef.current.focus({ preventScroll: true });
    }, 70);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(t);
    };
  }, [inspect, closePart, stepPart]);

  /* ------------------------------------------------------------------ audio */
  useEffect(() => {
    audioRef.current = new EscapementAudio();
    return () => {
      if (audioRef.current) audioRef.current.dispose();
    };
  }, []);

  const toggleSound = useCallback(async () => {
    const a = audioRef.current;
    if (!a) return;
    const on = await a.toggle();
    setSoundOn(on);
  }, []);

  /* ---------------------------------------------------------- seconds counter */
  useEffect(() => {
    const id = window.setInterval(() => setSec(new Date().getSeconds()), 200);
    return () => window.clearInterval(id);
  }, []);

  /* -------------------------------------------------------------- scrolling */
  const scrollTopSmooth = useCallback(() => {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }, []);

  const footerPick = useCallback(
    (i) => {
      chooseColourway(i);
      window.setTimeout(() => scrollTopSmooth(), 40);
    },
    [chooseColourway, scrollTopSmooth]
  );

  /* ------------------------------------------------------------------ engine */
  useEffect(() => {
    const canvas = canvasRef.current;
    let engine = null;
    try {
      engine = new WatchEngine(canvas, {
        onColourway: (idx) => applyColourway(idx),
        onTone: (dark) => {
          setTone(dark);
          document.documentElement.classList.toggle('tone-dark', dark);
        },
        onPickRing: (i) => {
          if (engineRef.current) engineRef.current.setColourway(i);
        },
        onPickPart: (i) => setInspect(i),
        onHoverRing: (i) => setHoverRing(i),
        onHoverPart: (i) => setHoverPart(i),
        onFrame: (f) => {
          const st = document.documentElement.style;
          if (f.ringR > 0) st.setProperty('--ring-r', `${f.ringR.toFixed(1)}px`);
          st.setProperty('--dark', Math.max(0, Math.min(1, f.dark || 0)).toFixed(3));
          const labels = labelRefs.current;
          for (let i = 0; i < labels.length; i++) {
            const el = labels[i];
            if (!el) continue;
            const p = f.parts && f.parts[i];
            const show = f.active === 3 && !!p && f.labelOpacity > 0.04 && !f.inspect;
            el.classList.toggle('is-on', show);
            if (p) {
              el.style.left = `${p.x.toFixed(1)}px`;
              el.style.top = `${p.y.toFixed(1)}px`;
            }
          }
        }
      });
    } catch (err) {
      setWebglFail(true);
      return undefined;
    }
    engineRef.current = engine;
    window.__vespera = engine;

    const sections = [heroRef.current, typeRef.current, heartRef.current, expRef.current, braceRef.current];
    const computeScroll = () => {
      const vh = window.innerHeight;
      const st = document.documentElement.style;
      const progs = sections.map((el) => {
        if (!el) return 0;
        const r = el.getBoundingClientRect();
        return r.height > 0 ? clamp01(-r.top / r.height) : 0;
      });
      const [ph, pt, pht, pe, pb] = progs;
      st.setProperty('--ph', ph.toFixed(4));
      st.setProperty('--pt', pt.toFixed(4));
      st.setProperty('--pht', pht.toFixed(4));
      st.setProperty('--pe', pe.toFixed(4));
      st.setProperty('--pb', pb.toFixed(4));
      const fadeIO = (p, inK, outK) => Math.min(1, p / inK, (1 - p) / outK);
      st.setProperty('--oh', Math.min(1, (1 - ph) / 0.06).toFixed(3));
      st.setProperty('--ot', fadeIO(pt, 0.06, 0.06).toFixed(3));
      st.setProperty('--oht', fadeIO(pht, 0.06, 0.06).toFixed(3));
      st.setProperty('--oe', fadeIO(pe, 0.05, 0.06).toFixed(3));
      st.setProperty('--ob', fadeIO(pb, 0.05, 0.07).toFixed(3));

      let act = -1;
      for (let i = 0; i < sections.length; i++) {
        const el = sections[i];
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= 1 && r.bottom > 1) act = i;
      }
      if (act === -1) act = window.scrollY <= 1 ? 0 : 5;
      if (act !== activeRef.current) {
        activeRef.current = act;
        setActive(act);
        if (act !== 3 && inspectRef.current != null) {
          engineRef.current.setInspect(-1);
          setInspect(null);
        }
      }
      return { hero: ph, type: pt, heart: pht, exploded: pe, bracelet: pb, active: act };
    };

    engine.start(computeScroll);
    return () => {
      engine.destroy();
      engineRef.current = null;
      if (window.__vespera === engine) delete window.__vespera;
    };
  }, [applyColourway]);

  const inspecting = inspect != null ? PARTS[inspect] : null;

  return (
    <div className={`app ${webglFail ? 'no-webgl' : ''}`} data-tone={tone ? 'dark' : 'light'}>
      <div className="bg-layer" aria-hidden="true" />
      <div className="bg-dark" aria-hidden="true" />
      <canvas ref={canvasRef} className="stage-canvas" aria-hidden="true" />

      <TopBar soundOn={soundOn} onToggleSound={toggleSound} onHome={scrollTopSmooth} />

      <p className="sr-only" aria-live="polite" id="live-status">
        {liveMsg}
      </p>
      {webglFail && (
        <div className="webgl-fallback" role="status">
          <p className="kicker">VESPERA HOROLOGY — CALIBRE V58</p>
          <div className="webgl-fallback-glyph">
            <WatchGlyph cw={COLOURWAYS[cw]} uid="fallback" />
          </div>
          <p>The real-time 3D stage needs WebGL, which this browser has not enabled.</p>
        </div>
      )}

      <main className="flow">
        {/* ---------------------------------------------------------- HERO */}
        <section ref={heroRef} id="hero" className="act act-hero" aria-label="Vespera 58 — hero" data-act="hero">
          <div className={`layer layer-back hero-back ${active === 0 ? 'is-active' : ''}`} aria-hidden="true">
            <div className="hero-v58">V58</div>
          </div>
          <div className={`layer layer-front hero-front ${active === 0 ? 'is-active' : ''}`}>
            <div className="hero-top">
              <p className="kicker">VESPERA 58 — AUTOMATIC CHRONOMETER</p>
              <p className="kicker kicker--right">N° 058 / 138</p>
            </div>

            <div className="ring-labels" role="group" aria-label="Colourway ring — choose a finish">
              {RING_QUADRANTS.map(({ cw: qcw, pos }) => (
                <button
                  key={qcw}
                  type="button"
                  className={`ring-label ring-label--${pos} ${cw === qcw ? 'is-current' : ''} ${hoverRing === qcw ? 'is-hover' : ''}`}
                  data-cw={qcw}
                  aria-pressed={cw === qcw}
                  aria-label={`Finish ${COLOURWAYS[qcw].index}: ${COLOURWAYS[qcw].name}`}
                  onClick={() => chooseColourway(qcw)}
                  onPointerEnter={() => engineRef.current && engineRef.current.setHoverRing(qcw)}
                  onPointerLeave={() => engineRef.current && engineRef.current.setHoverRing(-1)}
                  onFocus={() => engineRef.current && engineRef.current.setHoverRing(qcw)}
                  onBlur={() => engineRef.current && engineRef.current.setHoverRing(-1)}
                >
                  <span className="rl-idx">{COLOURWAYS[qcw].index}</span>
                  <span className="rl-name">
                    <span className="rl-full">{COLOURWAYS[qcw].name}</span>
                    <span className="rl-short">{COLOURWAYS[qcw].short}</span>
                  </span>
                </button>
              ))}
            </div>

            <div className="hero-bottom">
              <div className="hero-cw" aria-live="off">
                <span className="hero-cw-idx">
                  {COLOURWAYS[cw].index} / 04
                </span>
                <span className="hero-cw-name">{COLOURWAYS[cw].name}</span>
                <span className="hero-cw-spec">{COLOURWAYS[cw].spec}</span>
              </div>
              <div className="hero-word" aria-hidden="true">
                CHRONO
              </div>
              <div className="hero-scroll" aria-hidden="true">
                <span>SCROLL</span>
                <i />
              </div>
            </div>

            <h1 className="sr-only">Vespera 58 Automatic Chronometer — Calibre V58 · V58 · 138G</h1>
          </div>
        </section>

        {/* -------------------------------------------------------- CALIBRE */}
        <section ref={typeRef} id="calibre" className="act act-type" aria-label="The Calibre V58 Automatic" data-act="type">
          <div className={`layer layer-back type-back ${active === 1 ? 'is-active' : ''}`} aria-hidden="true">
            <div className="marquee marquee--a">
              <div className="marquee-inner">
                <span>THE CALIBRE V58 — AUTOMATIC —&nbsp;</span>
                <span>THE CALIBRE V58 — AUTOMATIC —&nbsp;</span>
                <span>THE CALIBRE V58 — AUTOMATIC —&nbsp;</span>
              </div>
            </div>
            <div className="marquee marquee--b">
              <div className="marquee-inner">
                <span>28,800 VPH · 188 COMPONENTS · 42 HOURS ·&nbsp;</span>
                <span>28,800 VPH · 188 COMPONENTS · 42 HOURS ·&nbsp;</span>
                <span>28,800 VPH · 188 COMPONENTS · 42 HOURS ·&nbsp;</span>
              </div>
            </div>
            <div className="vert-type">AUTOMATIC · CHRONOMETER · V58</div>
          </div>
          <div className={`layer layer-front type-front ${active === 1 ? 'is-active' : ''}`}>
            <div className="type-copy">
              <p className="kicker">01 — THE CALIBRE</p>
              <h2 className="type-title">
                THE CALIBRE V58
                <br />
                <em>AUTOMATIC</em>
              </h2>
            </div>
            <dl className="type-stats">
              <div>
                <dt>Components</dt>
                <dd>188</dd>
              </div>
              <div>
                <dt>Frequency</dt>
                <dd>
                  28,800 <small>vph</small>
                </dd>
              </div>
              <div>
                <dt>Power reserve</dt>
                <dd>
                  42 <small>h</small>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* ---------------------------------------------------------- HEART */}
        <section ref={heartRef} id="heart" className="act act-heart" aria-label="Mechanical Heart — movement" data-act="heart">
          <div className={`layer layer-front heart-front ${active === 2 ? 'is-active' : ''}`}>
            <div className="heart-head">
              <p className="kicker">02 — MOVEMENT</p>
              <h2 className="heart-title">
                <span>MECHANICAL</span>
                <em>HEART</em>
              </h2>
            </div>
            <div className="seconds" aria-label="Live seconds counter">
              <div className="seconds-meta">
                <span className="kicker kicker--tiny">LOCAL SECONDS</span>
                <span className="seconds-beat" aria-hidden="true" />
              </div>
              <div className="seconds-digits" data-sec={sec}>
                {String(sec).padStart(2, '0')}
              </div>
              <div className="beat-bars" aria-hidden="true">
                {Array.from({ length: 8 }).map((_, i) => (
                  <i key={i} style={{ '--bi': i }} />
                ))}
              </div>
            </div>
            <div className="heart-foot">
              <span>28,800 VPH</span>
              <span>42 H RESERVE</span>
              <span>31 JEWELS</span>
              <span>CASEBACK SAPPHIRE</span>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------- EXPLODED */}
        <section ref={expRef} id="exploded" className="act act-exploded" aria-label="Exploded calibre inspection" data-act="exploded">
          <div className={`layer layer-front exploded-front ${active === 3 ? 'is-active' : ''}`}>
            <div className="exp-head">
              <p className="kicker">03 — EXPLODED CALIBRE</p>
              <h2 className="exp-title">
                SIX ASSEMBLIES <span>— ONE HEARTBEAT</span>
              </h2>
            </div>
            <div className="exp-hint" aria-hidden="true">
              <span className="hold-glyph" />
              <span>CLICK OR HOLD TO EXPLORE</span>
            </div>

            <div className="part-labels">
              {PARTS.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  ref={(el) => {
                    labelRefs.current[i] = el;
                  }}
                  className={`part-label ${hoverPart === i ? 'is-hover' : ''} ${inspect === i ? 'is-sel' : ''}`}
                  data-part={p.id}
                  onClick={() => openPart(i)}
                  onPointerEnter={() => engineRef.current && engineRef.current.setHoverPart(i)}
                  onPointerLeave={() => engineRef.current && engineRef.current.setHoverPart(-1)}
                  aria-label={`Inspect part ${p.num}: ${p.name}`}
                >
                  <span className="pl-num">{p.num}</span>
                  <span className="pl-name">{p.name}</span>
                </button>
              ))}
            </div>

            <aside
              className={`spec-panel ${inspecting ? 'is-open' : ''}`}
              role="dialog"
              aria-label="Part specification"
              aria-hidden={!inspecting}
            >
              {inspecting && (
                <>
                  <div className="spec-top">
                    <span className="spec-num">
                      {inspecting.num} <i>/ 06</i>
                    </span>
                    <button
                      type="button"
                      className="spec-close"
                      onClick={closePart}
                      aria-label="Close part details"
                      ref={closeBtnRef}
                    >
                      ×
                    </button>
                  </div>
                  <h3 className="spec-name">{inspecting.name}</h3>
                  <p className="spec-line">{inspecting.line1}</p>
                  <p className="spec-line">{inspecting.line2}</p>
                  <div className="spec-nav">
                    <button type="button" className="spec-arrow" onClick={() => stepPart(-1)} aria-label="Previous part">
                      ←
                    </button>
                    <span className="spec-count">{inspecting.num} / 06</span>
                    <button type="button" className="spec-arrow" onClick={() => stepPart(1)} aria-label="Next part">
                      →
                    </button>
                  </div>
                </>
              )}
            </aside>
          </div>
        </section>

        {/* -------------------------------------------------------- BRACELET */}
        <section ref={braceRef} id="bracelet" className="act act-bracelet" aria-label="Articulated bracelet" data-act="bracelet">
          <div className={`layer layer-front bracelet-front ${active === 4 ? 'is-active' : ''}`}>
            <div className="brace-head">
              <p className="kicker">04 — BRACELET</p>
              <h2 className="brace-title">
                ARTICULATED
                <br />
                <em>BRACELET</em>
              </h2>
            </div>
            <div className="brace-foot">
              <p>23 three-piece links · 69 parts · micro-adjust clasp · three-fold buckle</p>
              <p className="mono">V58 · 138G</p>
            </div>
          </div>
        </section>
      </main>

      <Footer cw={cw} onPick={footerPick} />
    </div>
  );
}
