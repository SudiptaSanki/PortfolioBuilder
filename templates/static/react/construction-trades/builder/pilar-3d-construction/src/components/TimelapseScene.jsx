import { useCallback, useEffect, useRef, useState } from 'react';
import { FRAME_COUNT, LEVELS, PHASES, STAGE } from '../data/site.js';
import { clamp, damp, pad2, pad3, phaseIndexForDay, segment } from '../lib/math.js';

const debug = (patch) => {
  if (typeof window === 'undefined') return;
  window.__pilar = Object.assign(window.__pilar || {}, patch);
};

const KEYFRAMES = [1, 9, 18, 27, 36, 45, 54, 63, 72];
const PRELOAD_ORDER = [
  ...KEYFRAMES.map((n) => n - 1),
  ...Array.from({ length: FRAME_COUNT }, (_, i) => i).filter((i) => !KEYFRAMES.includes(i + 1))
];
const DISSOLVE_FROM = 13; // frame 14 -> frame 15 scene cut wipe
const DISSOLVE_TO = 14;

function coverBox(cw, ch) {
  // Frames are 960x540. Return the object-fit: cover rectangle relative to the stage.
  const scale = Math.max(cw / 960, ch / 540);
  const width = 960 * scale;
  const height = 540 * scale;
  return {
    left: (cw - width) / 2,
    top: (ch - height) / 2,
    width,
    height,
    scale
  };
}

export default function TimelapseScene({ p, reduced }) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const dialogRef = useRef(null);

  const stageRef = useRef({ w: 1, h: 1, dpr: 1, box: { left: 0, top: 0, width: 960, height: 540 }, dirty: true });
  const imagesRef = useRef([]);
  const flagsRef = useRef([]);
  const loadedCountRef = useRef(0);
  const targetRef = useRef(0);
  const smoothRef = useRef({ p: 0, lastIdx: -1, lastFpos: -1 });
  const reducedRef = useRef(reduced);
  const activeRef = useRef(false);

  reducedRef.current = reduced;

  const tlP = segment(p, STAGE.timelapseStart, 1);
  targetRef.current = tlP;
  activeRef.current = p > STAGE.portalEnd - 0.045;
  const layerVisible = p >= STAGE.portalEnd - 0.03;

  const day = Math.round(1 + tlP * 639);
  const phaseIdx = phaseIndexForDay(day);
  const frameIdx = Math.round(tlP * (FRAME_COUNT - 1));
  const pickerVisible = day >= 501;
  const pickerOpacity = clamp((day - 495) / 24, 0, 1);

  const [loaded, setLoaded] = useState(0);
  const [frameBox, setFrameBox] = useState({ left: 0, top: 0, width: 960, height: 540 });
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState('loading');

  // Canvas draw: object-fit: cover, DPR-aware, nearest-loaded fallback, 2-frame dissolve at 14→15.
  const drawFrame = useCallback((idx, fpos) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const images = imagesRef.current;
    const flags = flagsRef.current;
    const st = stageRef.current;
    if (!images || !images.length || !flags) return;

    const w = Math.max(1, Math.round(st.w * st.dpr));
    const h = Math.max(1, Math.round(st.h * st.dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const paintCover = (img, alpha) => {
      const iw = img.naturalWidth || img.width || 960;
      const ih = img.naturalHeight || img.height || 540;
      const scale = Math.max(w / iw, h / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (w - dw) / 2;
      const dy = (h - dh) / 2;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.globalAlpha = 1;
    };

    const target = clamp(idx, 0, FRAME_COUNT - 1);

    if (
      typeof fpos === 'number' &&
      fpos >= DISSOLVE_FROM &&
      fpos < DISSOLVE_TO &&
      flags[DISSOLVE_FROM] &&
      flags[DISSOLVE_TO]
    ) {
      const t = clamp(fpos - DISSOLVE_FROM, 0, 1);
      const eased = t * t * (3 - 2 * t);
      ctx.clearRect(0, 0, w, h);
      paintCover(images[DISSOLVE_FROM], 1);
      paintCover(images[DISSOLVE_TO], eased);
      const dip = 0.34 * Math.sin(Math.PI * t);
      if (dip > 0.004) {
        ctx.fillStyle = `rgba(8, 11, 16, ${dip.toFixed(3)})`;
        ctx.fillRect(0, 0, w, h);
      }
      debug({
        timelapseFrames: FRAME_COUNT,
        timelapseLoaded: loadedCountRef.current,
        timelapseDrawn: target + 1,
        timelapseTarget: target + 1,
        timelapseFallback: false,
        timelapseDissolve: Number(t.toFixed(3))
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
    debug({
      timelapseFrames: FRAME_COUNT,
      timelapseLoaded: loadedCountRef.current,
      timelapseDrawn: target + 1,
      timelapseTarget: target + 1,
      timelapseFallback: use !== target,
      timelapseDissolve: 0
    });
  }, []);

  // Preload the 72 frames from the async data-URI chunk: keyframes first, then batches of 8.
  useEffect(() => {
    let alive = true;
    const images = new Array(FRAME_COUNT).fill(null);
    const flags = new Array(FRAME_COUNT).fill(false);
    imagesRef.current = images;
    flagsRef.current = flags;
    loadedCountRef.current = 0;
    debug({
      timelapseFrames: FRAME_COUNT,
      timelapseLoaded: 0,
      timelapseDrawn: 0,
      timelapseTarget: 1,
      timelapseReduced: reducedRef.current
    });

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
          const finish = () => {
            if (!alive) return resolve();
            images[idx] = img;
            flags[idx] = true;
            loadedCountRef.current += 1;
            const count = loadedCountRef.current;
            setLoaded(count);
            debug({
              timelapseLoaded: count,
              timelapseFrameLoaded: idx + 1,
              timelapseStatus: count === FRAME_COUNT ? 'ready' : 'loading'
            });
            // Redraw so a newly arrived frame can replace any nearest-loaded fallback.
            const cur = smoothRef.current.lastIdx;
            if (cur === idx || cur < 0 || smoothRef.current.lastFpos >= 0) {
              stageRef.current.dirty = true;
            }
            resolve();
          };
          img.onload = finish;
          img.onerror = finish;
          img.src = urls[idx];
        });

      // keyframes in parallel, then the remaining frames in small batches
      const keys = PRELOAD_ORDER.slice(0, KEYFRAMES.length);
      await Promise.all(keys.map((idx) => loadOne(idx)));
      if (!alive) return;
      stageRef.current.dirty = true;
      const rest = PRELOAD_ORDER.slice(KEYFRAMES.length);
      for (let i = 0; i < rest.length; i += 8) {
        if (!alive) return;
        // eslint-disable-next-line no-await-in-loop
        await Promise.all(rest.slice(i, i + 8).map((idx) => loadOne(idx)));
      }
      if (alive) {
        setStatus('ready');
        debug({ timelapseStatus: 'ready', timelapseLoaded: loadedCountRef.current });
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  // Resize / DPR / cover geometry + floor-hotspot alignment
  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return undefined;

    const measure = () => {
      const r = root.getBoundingClientRect();
      const w = Math.max(1, r.width);
      const h = Math.max(1, r.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const box = coverBox(w, h);
      stageRef.current.w = w;
      stageRef.current.h = h;
      stageRef.current.dpr = dpr;
      stageRef.current.box = box;
      stageRef.current.dirty = true;
      smoothRef.current.lastIdx = -1;
      smoothRef.current.lastFpos = -1;
      setFrameBox((prev) => {
        const next = { left: box.left, top: box.top, width: box.width, height: box.height };
        if (
          Math.abs(prev.left - next.left) < 0.25 &&
          Math.abs(prev.top - next.top) < 0.25 &&
          Math.abs(prev.width - next.width) < 0.25 &&
          Math.abs(prev.height - next.height) < 0.25
        ) {
          return prev;
        }
        return next;
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  // rAF canvas loop
  useEffect(() => {
    let raf = 0;
    let disposed = false;
    let lastTime = performance.now();
    let lastReportedIdx = -1;

    const loop = (now) => {
      if (disposed) return;
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!activeRef.current) return;

      const target = targetRef.current;
      const s = smoothRef.current;
      const st = stageRef.current;
      if (reducedRef.current) {
        s.p = target;
      } else {
        s.p = damp(s.p, target, 14, dt);
        if (Math.abs(s.p - target) < 0.0007) s.p = target;
      }
      const fpos = s.p * (FRAME_COUNT - 1);
      const idx = clamp(Math.round(fpos), 0, FRAME_COUNT - 1);
      const needDraw =
        st.dirty ||
        idx !== s.lastIdx ||
        (fpos >= DISSOLVE_FROM && fpos < DISSOLVE_TO && Math.abs(fpos - s.lastFpos) > 0.005);

      if (needDraw) {
        drawFrame(idx, fpos);
        s.lastIdx = idx;
        s.lastFpos = fpos;
        st.dirty = false;
      }

      if (idx !== lastReportedIdx) {
        lastReportedIdx = idx;
        debug({
          timelapseP: Number(target.toFixed(4)),
          timelapseSmoothedP: Number(s.p.toFixed(4)),
          timelapseFrame: idx + 1,
          timelapseDay: Math.round(1 + target * 639),
          timelapseActive: true
        });
      }
    };

    raf = requestAnimationFrame(loop);
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
    };
  }, [drawFrame]);

  const openFloor = (level) => {
    setHovered(level);
    setSelected(level);
  };

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (selected && !dlg.open) {
      if (typeof dlg.showModal === 'function') dlg.showModal();
      else dlg.setAttribute('open', '');
      const closeBtn = dlg.querySelector('[data-floor-close]');
      if (closeBtn) closeBtn.focus();
    }
  }, [selected]);

  const closeFloor = () => {
    const dlg = dialogRef.current;
    if (dlg && dlg.open) {
      if (typeof dlg.close === 'function') dlg.close();
      else dlg.removeAttribute('open');
    }
    setSelected(null);
  };

  const handleDialogClick = (e) => {
    if (e.target === dialogRef.current) closeFloor();
  };

  const hoveredLvl = hovered ? LEVELS[hovered - 1] : null;
  const selectedLvl = selected ? LEVELS[selected - 1] : null;
  const currentPhase = PHASES[phaseIdx];

  return (
    <section
      ref={rootRef}
      class="timelapse-scene"
      data-scene="timelapse"
      aria-label="PILAR — 640-day build time-lapse"
      style={{ opacity: layerVisible ? 1 : 0, visibility: layerVisible ? 'visible' : 'hidden' }}
    >
      <canvas ref={canvasRef} class="tl-canvas" data-canvas aria-hidden="true" />

      <div class="tl-scrim tl-scrim--top" aria-hidden="true" />
      <div class="tl-scrim tl-scrim--bottom" aria-hidden="true" />

      <div class="tl-top-tag">
        <span class="hud-kicker">03 / BUILD TIME-LAPSE</span>
        <b>72 FRAMES · DAY {pad3(day)} / 640</b>
      </div>

      <div
        class="tower-hotspots"
        style={{
          left: `${frameBox.left}px`,
          top: `${frameBox.top}px`,
          width: `${frameBox.width}px`,
          height: `${frameBox.height}px`,
          opacity: pickerVisible ? pickerOpacity : 0,
          pointerEvents: pickerVisible ? 'auto' : 'none'
        }}
      >
        <div class="tower-bounds" onPointerLeave={() => setHovered(null)}>
          {LEVELS.map((lvl) => {
            const active = hovered === lvl.level;
            return (
              <div class="floor-slot" key={lvl.level}>
                <div
                  class={`floor-glow ${active ? 'is-lit' : ''}`}
                  aria-hidden="true"
                  style={{ bottom: `${(lvl.level - 1) * (100 / 9)}%` }}
                >
                  <span class="floor-glow-tag">L{pad2(lvl.level)}</span>
                </div>
                <button
                  type="button"
                  class="floor-strip"
                  style={{ bottom: `${(lvl.level - 1) * (100 / 9)}%` }}
                  aria-label={`${lvl.label}. Open floor inspection`}
                  data-floor-strip={lvl.level}
                  onMouseEnter={() => setHovered(lvl.level)}
                  onFocus={() => setHovered(lvl.level)}
                  onClick={() => openFloor(lvl.level)}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div
        class={`floor-readout ${hoveredLvl ? 'is-visible' : ''}`}
        aria-live="polite"
        style={{ opacity: hoveredLvl ? 1 : 0 }}
      >
        <span class="floor-readout-kicker">
          <i class="hud-dot hud-dot--amber" />
          LEVEL {hoveredLvl ? pad2(hoveredLvl.level) : '—'} / 09
        </span>
        <b>{hoveredLvl ? hoveredLvl.label : 'Hover a floor on the tower'}</b>
        <span>{hoveredLvl ? `${hoveredLvl.slab} · clear height ${hoveredLvl.height}` : ''}</span>
      </div>

      <div
        class="floor-picker"
        style={{ opacity: pickerVisible ? pickerOpacity : 0, pointerEvents: pickerVisible ? 'auto' : 'none' }}
        aria-hidden={!pickerVisible}
      >
        <div class="floor-picker-head">
          <span>FLOOR PICKER</span>
          <b>LEVEL 01 — 09</b>
        </div>
        <div class="floor-pills" role="group" aria-label="Inspect a tower level">
          {LEVELS.map((lvl) => (
            <button
              type="button"
              key={lvl.level}
              class={`floor-pill ${hovered === lvl.level ? 'is-active' : ''}`}
              data-floor-pill={lvl.level}
              aria-label={lvl.label}
              aria-pressed={hovered === lvl.level}
              onMouseEnter={() => setHovered(lvl.level)}
              onFocus={() => setHovered(lvl.level)}
              onClick={() => openFloor(lvl.level)}
            >
              {pad2(lvl.level)}
            </button>
          ))}
        </div>
        <span class="floor-picker-hint">Tap a level or hover the tower</span>
      </div>

      <div class="tl-dock">
        <div class="tl-day">
          <span class="tl-kicker">BUILD TIME-LAPSE · DAY</span>
          <div class="tl-day-row">
            <strong data-day-counter>{pad3(day)}</strong>
            <span>/ 640</span>
          </div>
          <div class="tl-progress" role="progressbar" aria-label="Construction day" aria-valuemin="1" aria-valuemax="640" aria-valuenow={day}>
            <i style={{ width: `${(tlP * 100).toFixed(2)}%` }} />
          </div>
        </div>

        <div class="tl-phases" aria-label="Construction phases">
          {PHASES.map((ph, i) => {
            const state = i < phaseIdx ? 'done' : i === phaseIdx ? 'active' : 'todo';
            return (
              <div
                class={`tl-phase tl-phase--${state}`}
                key={ph.id}
                data-phase={ph.id}
                data-phase-state={state}
                aria-label={`${ph.id} ${ph.name}, day ${ph.startDay} to ${ph.endDay}`}
                title={`${ph.name} · Day ${ph.startDay}–${ph.endDay} · ${ph.note}`}
              >
                <span class="tl-phase-id">{state === 'done' ? '✓' : ph.id}</span>
                <div class="tl-phase-copy">
                  <b class="tl-phase-full">{ph.name}</b>
                  <b class="tl-phase-short">{ph.short}</b>
                  <span>
                    DAY {pad3(ph.startDay)}–{pad3(ph.endDay)}
                  </span>
                </div>
                <i class="tl-phase-bar" aria-hidden="true" />
              </div>
            );
          })}
        </div>

        <div class="tl-frame">
          <span class="tl-kicker">CURRENT PHASE</span>
          <b>{currentPhase.name.toUpperCase()}</b>
          <span class="tl-frame-meta">
            FRAME {pad2(frameIdx + 1)} / {FRAME_COUNT}
            {status !== 'ready' ? ` · LOADING ${loaded}/72` : ''}
          </span>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        class="floor-dialog"
        aria-labelledby="floor-dialog-title"
        onClick={handleDialogClick}
        onClose={() => setSelected(null)}
        onCancel={() => setSelected(null)}
      >
        {selectedLvl && (
          <div class="floor-dialog-card">
            <div class="floor-dialog-top">
              <span class="floor-dialog-kicker">
                <i class="hud-dot hud-dot--amber" />
                FLOOR INSPECTION · LEVEL {pad2(selectedLvl.level)} / 09
              </span>
              <button type="button" class="floor-dialog-close" data-floor-close aria-label="Close floor inspection" onClick={closeFloor}>
                ✕
              </button>
            </div>
            <h2 id="floor-dialog-title">{selectedLvl.label}</h2>
            <p class="floor-dialog-system">{selectedLvl.system}</p>

            <div class="floor-dialog-grid">
              <div>
                <span>GROSS AREA</span>
                <b>{selectedLvl.area}</b>
              </div>
              <div>
                <span>CLEAR HEIGHT</span>
                <b>{selectedLvl.height}</b>
              </div>
              <div>
                <span>LIVE LOAD</span>
                <b>{selectedLvl.load}</b>
              </div>
              <div>
                <span>STATUS</span>
                <b>{selectedLvl.status}</b>
              </div>
              <div class="span-2">
                <span>FLOOR SLAB</span>
                <b>{selectedLvl.slab}</b>
              </div>
              <div class="span-2">
                <span>PRIMARY FRAME</span>
                <b>{selectedLvl.frame}</b>
              </div>
            </div>

            <div class="floor-dialog-foot">
              <span>PILAR / MERIDIAN GATEWAY · 42,000 m² · 9 STOREYS · 640 DAYS</span>
              <button type="button" class="btn btn--amber" onClick={closeFloor}>
                Back to tower
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
