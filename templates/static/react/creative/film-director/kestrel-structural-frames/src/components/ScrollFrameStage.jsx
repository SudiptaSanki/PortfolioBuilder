import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CHAPTERS,
  EDITORIAL_CELLS,
  FRAME_COUNT,
  TICKER_ITEMS,
  TRACK_VH
} from '../data/site.js';
import hookImg from '../assets/hook.webp';
import useReducedMotion from '../hooks/useReducedMotion.js';

const KEYFRAMES = [1, 9, 18, 27, 36, 45, 54, 63, 72]; // 1-based, loaded first
const PRELOAD_ORDER = [
  ...KEYFRAMES.map((n) => n - 1),
  ...Array.from({ length: FRAME_COUNT }, (_, i) => i).filter((i) => !KEYFRAMES.includes(i + 1))
];

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function chapterForProgress(p) {
  if (p < CHAPTERS[1].from) return 0;
  if (p < CHAPTERS[2].from) return 1;
  if (p < CHAPTERS[3].from) return 2;
  return 3;
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

export default function ScrollFrameStage({ onBid }) {
  const reduced = useReducedMotion();
  const trackRef = useRef(null);
  const canvasRef = useRef(null);
  const hookRef = useRef(null);
  const blueprintRef = useRef(null);
  const frameLabelRef = useRef(null);
  const pctRef = useRef(null);
  const rangeRef = useRef(null);
  const progressFillRef = useRef(null);

  const imagesRef = useRef([]);
  const loadedFlagsRef = useRef([]);
  const loadedCountRef = useRef(0);
  const lastDrawnRef = useRef(-1);
  const wantFrameRef = useRef(0);
  const displayRef = useRef({ p: 0, target: 0, frameIdx: -1, canvasFi: -1, chapter: 0 });
  const playingRef = useRef(false);
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const tfCacheRef = useRef({ canvas: '', hook: '', bp: '' });
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  const [loaded, setLoaded] = useState(0);
  const [status, setStatus] = useState('loading');
  const [chapter, setChapter] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [staticFrame, setStaticFrame] = useState(CHAPTERS[0].frame - 1);

  const debug = useCallback((patch) => {
    window.__kestrel = Object.assign(window.__kestrel || {}, patch);
  }, []);

  const applyHud = useCallback((fi, p) => {
    if (frameLabelRef.current) {
      frameLabelRef.current.textContent = `FRAME ${pad2(fi + 1)} / ${FRAME_COUNT}`;
    }
    if (pctRef.current) pctRef.current.textContent = `${pad2(Math.round(p * 100))}%`;
    if (rangeRef.current) {
      let active = false;
      try {
        active = rangeRef.current.matches(':active');
      } catch (err) {
        active = false;
      }
      if (!active) rangeRef.current.value = String(fi + 1);
    }
    if (progressFillRef.current) progressFillRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
  }, []);

  // ---- Canvas draw: object-fit: cover math, DPR-aware, nearest-loaded fallback ----
  // A 2-frame cross-dissolve spans the scene cut at frames 14 → 15 (progress 18.3% → 19.7%)
  // so the camera change lands on the chapter 01 → 02 boundary (20%) as an intentional wipe.
  const DISSOLVE_FROM = 13; // 0-based index of frame 14
  const DISSOLVE_TO = 14; // 0-based index of frame 15
  const drawFrame = useCallback(
    (idx, fpos) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const images = imagesRef.current;
      const flags = loadedFlagsRef.current;
      if (!images || !images.length) return;

      const target = clamp(idx, 0, FRAME_COUNT - 1);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.clientWidth || window.innerWidth;
      const ch = canvas.clientHeight || window.innerHeight;
      const w = Math.max(1, Math.round(cw * dpr));
      const h = Math.max(1, Math.round(ch * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      const paintCover = (img, alpha) => {
        const iw = img.naturalWidth || img.width;
        const ih = img.naturalHeight || img.height;
        const scale = Math.max(w / iw, h / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        const dx = (w - dw) / 2;
        const dy = (h - dh) / 2;
        ctx.globalAlpha = alpha;
        ctx.drawImage(img, dx, dy, dw, dh);
        ctx.globalAlpha = 1;
      };

      // 2-frame canvas cross-dissolve across frame 14 → frame 15
      if (
        typeof fpos === 'number' &&
        fpos >= DISSOLVE_FROM &&
        fpos < DISSOLVE_TO &&
        flags[DISSOLVE_FROM] &&
        flags[DISSOLVE_TO] &&
        images[DISSOLVE_FROM] &&
        images[DISSOLVE_TO]
      ) {
        const t = clamp(fpos - DISSOLVE_FROM, 0, 1);
        const eased = t * t * (3 - 2 * t);
        ctx.clearRect(0, 0, w, h);
        paintCover(images[DISSOLVE_FROM], 1);
        paintCover(images[DISSOLVE_TO], eased);
        const dip = 0.34 * Math.sin(Math.PI * t);
        if (dip > 0.004) {
          ctx.fillStyle = `rgba(10, 13, 18, ${dip.toFixed(3)})`;
          ctx.fillRect(0, 0, w, h);
        }
        lastDrawnRef.current = t < 0.5 ? DISSOLVE_FROM : DISSOLVE_TO;
        debug({
          frames: FRAME_COUNT,
          loaded: loadedCountRef.current,
          drawn: target + 1,
          target: target + 1,
          fallback: false,
          dissolve: Number(t.toFixed(3))
        });
        return;
      }

      let use = target;
      if (!flags[use] || !images[use]) {
        let best = -1;
        let bestDist = Infinity;
        for (let i = 0; i < FRAME_COUNT; i += 1) {
          if (flags[i] && images[i]) {
            const d = Math.abs(i - target);
            if (d < bestDist) {
              bestDist = d;
              best = i;
            }
          }
        }
        if (best === -1) return;
        use = best;
      }

      ctx.clearRect(0, 0, w, h);
      paintCover(images[use], 1);

      lastDrawnRef.current = use;
      debug({
        frames: FRAME_COUNT,
        loaded: loadedCountRef.current,
        drawn: target + 1,
        target: target + 1,
        fallback: use !== target,
        dissolve: 0
      });
    },
    [debug]
  );

  // ---- Preload 72 WebP frames: keyframes first, then the rest in small batches ----
  useEffect(() => {
    let alive = true;
    const images = new Array(FRAME_COUNT).fill(null);
    const flags = new Array(FRAME_COUNT).fill(false);
    imagesRef.current = images;
    loadedFlagsRef.current = flags;
    loadedCountRef.current = 0;
    debug({ frames: FRAME_COUNT, loaded: 0, drawn: 0, target: 1, reduced: reducedRef.current });

    (async () => {
      let mod;
      try {
        mod = await import('../data/framesInline.js');
      } catch (err) {
        if (alive) setStatus('error');
        return;
      }
      if (!alive) return;
      const urls = mod.FRAME_URLS;

      const loadOne = (idx) =>
        new Promise((resolve) => {
          const img = new Image();
          // No explicit img.decode() here: onload marks the frame ready and drawImage
          // decodes it into the canvas backing store. Keeping decode implicit avoids a
          // headless-Chromium decoder crash when many data-URI frames decode at once.
          const finish = () => {
            if (!alive) return resolve();
            images[idx] = img;
            flags[idx] = true;
            loadedCountRef.current += 1;
            const count = loadedCountRef.current;
            setLoaded(count);
            debug({ loaded: count });
            drawFrame(wantFrameRef.current);
            resolve();
          };
          img.onload = finish;
          img.onerror = () => resolve();
          img.src = urls[idx];
        });

      // Phase 1: keyframes (first, mid, last chapters) in parallel
      await Promise.all(PRELOAD_ORDER.slice(0, KEYFRAMES.length).map(loadOne));
      if (!alive) return;
      drawFrame(wantFrameRef.current);
      // Phase 2: the remaining 63 frames, bounded batches so the main thread stays free
      const rest = PRELOAD_ORDER.slice(KEYFRAMES.length);
      const BATCH = 8;
      for (let i = 0; i < rest.length; i += BATCH) {
        // eslint-disable-next-line no-await-in-loop
        await Promise.all(rest.slice(i, i + BATCH).map(loadOne));
        if (!alive) return;
      }
      if (alive) {
        setStatus('ready');
        debug({ loaded: FRAME_COUNT, status: 'ready' });
      }
    })();

    return () => {
      alive = false;
    };
  }, [drawFrame, debug]);

  // ---- Resize: redraw current frame crisp at new DPR/size ----
  useEffect(() => {
    const onResize = () => drawFrame(wantFrameRef.current);
    window.addEventListener('resize', onResize);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    if (ro && canvasRef.current) ro.observe(canvasRef.current);
    return () => {
      window.removeEventListener('resize', onResize);
      if (ro) ro.disconnect();
    };
  }, [drawFrame]);

  // ---- Scroll-scrubbed rAF loop (disabled under prefers-reduced-motion) ----
  useEffect(() => {
    if (reduced) return undefined;
    let raf = 0;
    let lastT = 0;

    const tick = (t) => {
      raf = requestAnimationFrame(tick);
      const track = trackRef.current;
      if (!track) return;
      const dt = Math.min(60, t - (lastT || t));
      lastT = t;
      const vh = window.innerHeight;
      const total = Math.max(1, track.offsetHeight - vh);

      if (playingRef.current) {
        const speed = total / 22000; // one full pass in ~22 s
        const trackTopAbs = track.getBoundingClientRect().top + window.scrollY;
        const maxScroll = trackTopAbs + total;
        const next = Math.min(maxScroll, window.scrollY + speed * dt);
        window.scrollTo(0, next);
        if (next >= maxScroll - 0.5) {
          playingRef.current = false;
          setIsPlaying(false);
        }
      }

      const targetProp = clamp(-track.getBoundingClientRect().top / total, 0, 1);
      const d = displayRef.current;
      d.target = targetProp;
      d.p = Math.abs(targetProp - d.p) < 0.0006 ? targetProp : d.p + (targetProp - d.p) * 0.28;

      // Canvas draws the smoothly interpolated position (frame 14 → 15 cross-dissolve inside)
      const canvasFpos = d.p * (FRAME_COUNT - 1);
      const canvasFi = Math.round(canvasFpos);
      const inDissolve = canvasFpos >= 13 && canvasFpos < 14;
      const settling = Math.abs(targetProp - d.p) > 0.0006;
      if (canvasFi !== d.canvasFi || inDissolve || settling) {
        d.canvasFi = canvasFi;
        wantFrameRef.current = canvasFi;
        drawFrame(canvasFi, canvasFpos);
      }

      // HUD read-outs follow the scroll target immediately (no lag on slow devices)
      const fi = Math.round(targetProp * (FRAME_COUNT - 1));
      if (fi !== d.frameIdx || settling) {
        d.frameIdx = fi;
        applyHud(fi, targetProp);
        debug({ progress: Number(targetProp.toFixed(4)), frame: fi + 1 });
      }
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${targetProp.toFixed(4)})`;
      }

      const ch = chapterForProgress(targetProp);
      if (ch !== d.chapter) {
        d.chapter = ch;
        setChapter(ch);
        debug({ chapter: ch });
      }

      // Pointer-driven 3D perspective/parallax on the canvas stage, the crane-hook
      // cutout and the HEB 220 blueprint overlay (all lerped, rAF-gated, off for reduced motion)
      const ptr = pointerRef.current;
      ptr.x += (ptr.tx - ptr.x) * 0.08;
      ptr.y += (ptr.ty - ptr.y) * 0.08;
      const cache = tfCacheRef.current;
      if (canvasRef.current) {
        const tf = `perspective(1300px) translate3d(${(-ptr.x * 16).toFixed(
          2
        )}px, ${(-ptr.y * 10).toFixed(2)}px, 0) rotateX(${(ptr.y * 1.9).toFixed(
          2
        )}deg) rotateY(${(-ptr.x * 2.4).toFixed(2)}deg) scale(1.075)`;
        if (tf !== cache.canvas) {
          cache.canvas = tf;
          canvasRef.current.style.transform = tf;
        }
      }
      if (hookRef.current) {
        const shiftY = -d.p * 28;
        const shiftX = d.p * 20;
        const tf = `translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(
          2
        )}px, 0) rotateX(${(-ptr.y * 11).toFixed(2)}deg) rotateY(${(ptr.x * 15).toFixed(2)}deg)`;
        if (tf !== cache.hook) {
          cache.hook = tf;
          hookRef.current.style.transform = tf;
        }
      }
      if (blueprintRef.current) {
        const tf = `translate3d(${(ptr.x * -10).toFixed(2)}px, ${(ptr.y * -8 - d.p * 16).toFixed(
          2
        )}px, 0) rotateX(${(ptr.y * -5).toFixed(2)}deg) rotateY(${(ptr.x * 8).toFixed(2)}deg)`;
        if (tf !== cache.bp) {
          cache.bp = tf;
          blueprintRef.current.style.transform = tf;
        }
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, applyHud, drawFrame, debug]);

  // ---- Reduced-motion: crisp static keyframe per chapter ----
  useEffect(() => {
    if (!reduced) return;
    const fi = clamp(staticFrame, 0, FRAME_COUNT - 1);
    wantFrameRef.current = fi;
    drawFrame(fi);
    applyHud(fi, fi / (FRAME_COUNT - 1));
    // No forced motion under reduced motion: pin every 3D transform to a still plate
    if (canvasRef.current) canvasRef.current.style.transform = 'none';
    if (hookRef.current) hookRef.current.style.transform = 'none';
    if (blueprintRef.current) blueprintRef.current.style.transform = 'none';
    tfCacheRef.current = { canvas: 'none', hook: 'none', bp: 'none' };
    debug({ reduced: true, staticFrame: fi + 1, drawn: fi + 1, chapter });
  }, [reduced, staticFrame, chapter, drawFrame, applyHud, debug]);

  // Entering / leaving reduced motion: hand control cleanly to the scroll-scrubbed rAF loop
  useEffect(() => {
    if (reduced) return;
    const track = trackRef.current;
    if (!track) return;
    const total = Math.max(1, track.offsetHeight - window.innerHeight);
    const p = clamp(-track.getBoundingClientRect().top / total, 0, 1);
    const d = displayRef.current;
    d.p = p;
    d.target = p;
    d.frameIdx = -1;
    d.canvasFi = -1;
    d.chapter = chapterForProgress(p);
    setChapter(d.chapter);
    wantFrameRef.current = Math.round(p * (FRAME_COUNT - 1));
    tfCacheRef.current = { canvas: '', hook: '', bp: '' };
  }, [reduced]);

  useEffect(() => {
    debug({ reduced });
  }, [reduced, debug]);

  // ---- Controls ----
  const stopPlaying = useCallback(() => {
    if (playingRef.current) {
      playingRef.current = false;
      setIsPlaying(false);
    }
  }, []);

  const scrollToProgress = useCallback(
    (p, behavior) => {
      const track = trackRef.current;
      if (!track) return;
      const total = Math.max(1, track.offsetHeight - window.innerHeight);
      const top = track.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + clamp(p, 0, 1) * total, behavior: behavior === 'smooth' ? 'smooth' : 'instant' });
    },
    []
  );

  const jumpToChapter = useCallback(
    (i) => {
      stopPlaying();
      if (reduced) {
        setChapter(i);
        setStaticFrame(CHAPTERS[i].frame - 1);
        return;
      }
      const targetP = i === 0 ? 0 : CHAPTERS[i].from + 0.012;
      scrollToProgress(targetP, 'smooth');
    },
    [reduced, scrollToProgress, stopPlaying]
  );

  const togglePlay = useCallback(() => {
    if (reduced) return;
    if (playingRef.current) {
      stopPlaying();
      return;
    }
    const track = trackRef.current;
    if (!track) return;
    const total = Math.max(1, track.offsetHeight - window.innerHeight);
    const p = clamp(-track.getBoundingClientRect().top / total, 0, 1);
    if (p > 0.985) scrollToProgress(0, 'auto');
    playingRef.current = true;
    setIsPlaying(true);
  }, [reduced, scrollToProgress, stopPlaying]);

  const onRangeInput = useCallback(
    (e) => {
      const v = Number(e.target.value);
      const fi = clamp(v - 1, 0, FRAME_COUNT - 1);
      const p = fi / (FRAME_COUNT - 1);
      stopPlaying();
      if (reduced) {
        setStaticFrame(fi);
        setChapter(chapterForProgress(p));
        applyHud(fi, p);
        drawFrame(fi);
        return;
      }
      scrollToProgress(p, 'auto');
      if (displayRef.current.canvasFi === -1) {
        displayRef.current.p = p;
        displayRef.current.target = p;
      }
    },
    [reduced, applyHud, drawFrame, scrollToProgress, stopPlaying]
  );

  const onPointerMove = useCallback((e) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    pointerRef.current.tx = clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1);
    pointerRef.current.ty = clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1);
  }, [reduced]);

  const onPointerLeave = useCallback(() => {
    pointerRef.current.tx = 0;
    pointerRef.current.ty = 0;
  }, []);

  const scrollToId = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, [reduced]);

  const loadedPct = (loaded / FRAME_COUNT) * 100;

  return (
    <section
      id="timeline"
      className={`stage-track ${reduced ? 'is-reduced' : ''}`}
      ref={trackRef}
      style={reduced ? undefined : { height: `${TRACK_VH}vh` }}
      aria-label="Kestrel · 72 — construction time-lapse timeline"
    >
      <div
        className="stage-sticky"
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        <canvas ref={canvasRef} className="stage-canvas" aria-hidden="true" data-canvas />
        <div className="stage-scrim" aria-hidden="true" />
        <div className="stage-grid" aria-hidden="true" />

        <div className="stage-top">
          <div className="stage-top-row">
            <div className="stage-kicker mono">
              <span>KESTREL STRUCTURAL</span>
              <span className="sep">/</span>
              <span>EST. 2004</span>
              <span className="sep">/</span>
              <span>LONDON · ROTTERDAM · SINGAPORE</span>
            </div>
            <div className="stage-telemetry mono" role="status" aria-live="polite">
              <span className="telemetry-label">FRAMES {pad2(loaded)}/{FRAME_COUNT}</span>
              <span className="telemetry-bar" aria-hidden="true">
                <span className="telemetry-fill" style={{ width: `${loadedPct}%` }} />
              </span>
              <span className="telemetry-state">{status === 'ready' ? 'READY' : 'LOADING'}</span>
            </div>
          </div>
          <h1 className="stage-wordmark" aria-label="Kestrel Structural, 72 frames">
            <span className="wordmark-main">KESTREL</span>
            <span className="wordmark-dot" aria-hidden="true">·</span>
            <span className="wordmark-num">72</span>
          </h1>
        </div>

        <div className="stage-hook-wrap" aria-hidden="true">
          <div className="stage-hook-lift" ref={hookRef}>
            <img src={hookImg} className="stage-hook" alt="" draggable="false" />
            <span className="hook-tag mono">5 T HOOK BLOCK · RIGGING REF 04</span>
          </div>
        </div>

        <div className="stage-blueprint" ref={blueprintRef} aria-hidden="true">
          <svg viewBox="0 0 240 190" className="bp-svg" role="presentation">
            <g fill="none" stroke="currentColor" strokeWidth="1.2">
              {/* HEB 220 I-section outline: h 220, b 220, tf 16, tw 9.5 (scaled ~0.52) */}
              <path d="M52 26 H188 V34 H128 V155 H188 V163 H52 V155 H112 V34 H52 Z" fill="rgba(56,189,248,0.08)" />
              <path d="M52 26 H188 M52 26 V34 M188 26 V34 M52 163 H188 M52 155 V163 M188 155 V163" />
              <line x1="22" y1="26" x2="22" y2="163" strokeDasharray="3 3" />
              <line x1="14" y1="26" x2="52" y2="26" strokeDasharray="2 3" />
              <line x1="14" y1="163" x2="52" y2="163" strokeDasharray="2 3" />
              <line x1="52" y1="180" x2="188" y2="180" />
              <line x1="52" y1="174" x2="52" y2="186" />
              <line x1="188" y1="174" x2="188" y2="186" />
              {/* centre lines */}
              <line x1="120" y1="10" x2="120" y2="172" strokeDasharray="8 4 2 4" opacity="0.55" />
              <line x1="38" y1="94" x2="202" y2="94" strokeDasharray="8 4 2 4" opacity="0.55" />
              {/* leader to hero hook */}
              <path d="M188 34 L214 22 L236 22" stroke="#F97316" />
              <circle cx="188" cy="34" r="2.6" fill="#F97316" stroke="none" />
            </g>
            <g fill="currentColor" className="bp-text">
              <text x="26" y="98" transform="rotate(-90 26 98)" textAnchor="middle">h = 220 mm</text>
              <text x="120" y="184" textAnchor="middle">b = 220 mm</text>
              <text x="200" y="58">tf 16</text>
              <text x="132" y="98">tw 9.5</text>
              <text x="8" y="14">HEB 220</text>
            </g>
          </svg>
          <div className="bp-caption mono">
            <span>HEB 220 — S355</span>
            <span>A = 9,100 mm² · Iy = 8,091 cm⁴</span>
          </div>
        </div>

        <div className="stage-chapters">
          {CHAPTERS.map((c, i) => {
            const active = chapter === i;
            return (
              <article
                key={c.id}
                className={`chapter-copy ${active ? 'is-active' : ''}`}
                data-chapter-copy={i}
                aria-hidden={!active}
              >
                <p className="chapter-eyebrow mono">{c.eyebrow}</p>
                <h2 className="chapter-title">{c.title}</h2>
                <p className="chapter-body">{c.body}</p>
                {c.chips && (
                  <ul className="chapter-chips mono">
                    {c.chips.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                )}
                {c.stats && (
                  <dl className="chapter-stats mono">
                    {c.stats.map((s) => (
                      <div key={s.k}>
                        <dt>{s.k}</dt>
                        <dd>{s.v}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {c.cta && (
                  <div className="chapter-cta">
                    <button
                      type="button"
                      className="btn btn-amber"
                      onClick={() => scrollToId('systems')}
                      tabIndex={active ? 0 : -1}
                      data-cta-specs
                    >
                      Explore specs ↓
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={onBid}
                      tabIndex={active ? 0 : -1}
                      data-cta-bid
                    >
                      Request a structural bid
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="stage-hud" data-stage-hud>
          <div className="hud-chapters" role="group" aria-label="Jump to timeline chapter">
            {CHAPTERS.map((c, i) => (
              <button
                key={c.id}
                type="button"
                className={`chapter-pill ${chapter === i ? 'is-active' : ''}`}
                aria-pressed={chapter === i}
                onClick={() => jumpToChapter(i)}
                data-chapter={i}
              >
                <span className="pill-num">{c.num}</span>
                <span className="pill-label">{c.short}</span>
              </button>
            ))}
          </div>
          <div className="hud-telemetry">
            <span className="hud-frame" ref={frameLabelRef} data-frame-label>
              FRAME 01 / {FRAME_COUNT}
            </span>
            <span className="hud-pct" ref={pctRef} data-pct>
              00%
            </span>
            {!reduced && (
              <button
                type="button"
                className="hud-play"
                onClick={togglePlay}
                aria-pressed={isPlaying}
                aria-label={isPlaying ? 'Pause auto-scrub' : 'Play auto-scrub'}
                data-play
              >
                {isPlaying ? '|| Pause' : '▶ Play'}
              </button>
            )}
            <label className="hud-range-wrap">
              <span className="sr-only">Scrub through the 72 frames</span>
              <input
                ref={rangeRef}
                type="range"
                className="hud-range"
                min="1"
                max={FRAME_COUNT}
                step="1"
                defaultValue="1"
                onChange={onRangeInput}
                data-range
              />
            </label>
            {reduced && (
              <span className="hud-reduced mono" data-reduced-note>
                STATIC KEYFRAMES
              </span>
            )}
          </div>
        </div>

        <div className="stage-editorial">
          <div className="editorial-bar">
            {EDITORIAL_CELLS.map((cell) => (
              <div className="editorial-cell" key={cell.label}>
                <span className="cell-label mono">{cell.label}</span>
                <span className="cell-value">{cell.value}</span>
              </div>
            ))}
          </div>
          <div className="stage-ticker" aria-hidden="true">
            <div className="ticker-track">
              {[0, 1].map((rep) => (
                <div className="ticker-group" key={rep}>
                  {TICKER_ITEMS.map((item) => (
                    <span key={`${rep}-${item}`}>
                      {item}
                      <i>◆</i>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="stage-progress-rail" aria-hidden="true">
          <span className="progress-fill" ref={progressFillRef} />
        </div>
      </div>
    </section>
  );
}
