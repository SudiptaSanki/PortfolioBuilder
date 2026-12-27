import { useEffect, useRef, useState } from 'react';
import { useAudio } from '../hooks/useAudio.jsx';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { PHOTOS, photo } from '../data/content.js';
import { ArrowRight } from './Icons.jsx';

/* --------------------------------------------------------------------------
   The Grade Lab — anamorphic exposure & colour-grade bench.
   One real Pexels portrait (window light) rendered on a DPR-aware canvas
   inside a true 2.39:1 frame, graded live by:
     · shutter angle 45°–360°   → shutter speed + exposure (stops)
     · T-stop 1.4–22            → exposure (stops) + depth of field
     · film stock (4 emulsions) → contrast, saturation, grain bias, black lift
     · grain 0–100              → animated film-grain overlay
     · 4 lighting presets       → grade filter, tint, halation + UI tokens
   Timecode runs at 24 fps; Pause freezes the frame. Under reduced motion the
   bench renders one static frame (no flicker, no grain shimmer, no timecode).
   -------------------------------------------------------------------------- */

const T_STOPS = [1.4, 1.8, 2, 2.8, 4, 5.6, 8, 11, 16, 22];

const STOCKS = [
  { id: 't250', label: 'Rostova 250T', grain: 34, contrast: 1.10, sat: 0.96, lift: 0.02, desc: 'Tungsten-balanced colour negative · medium grain, warm shadows' },
  { id: 'd50', label: 'Daylight 50D', grain: 14, contrast: 1.06, sat: 1.02, lift: 0, desc: 'Fine-grain daylight stock · clean highlights, tight grain' },
  { id: 'p800', label: 'Push 800T', grain: 70, contrast: 1.22, sat: 0.90, lift: 0.055, desc: 'Pushed two stops · heavy grain, lifted milky blacks' },
  { id: 's400', label: 'Silver 400 B&W', grain: 48, contrast: 1.26, sat: 0, lift: 0.01, desc: 'Monochrome silver halide · deep blacks, coarse grain' }
];

const PRESETS = {
  tungsten: {
    label: 'Tungsten Nocturne', swatch: '#F59E0B', kelvin: 3200, halation: 0.30,
    filter: 'sepia(0.34) saturate(1.28) hue-rotate(-12deg) contrast(1.08) brightness(1.04)',
    tint: 'rgba(245,158,11,0.30)', tintMode: 'soft-light', bloomTint: '245,158,11'
  },
  cyan: {
    label: 'Anamorphic Cyan', swatch: '#06B6D4', kelvin: 5600, halation: 0.32,
    filter: 'saturate(1.12) contrast(1.14) brightness(0.98) hue-rotate(6deg)',
    tint: 'rgba(6,182,212,0.34)', tintMode: 'soft-light', bloomTint: '6,182,212'
  },
  daylight: {
    label: 'Daylight 5600K', swatch: '#F1F5F9', kelvin: 5600, halation: 0.12,
    filter: 'saturate(1.03) contrast(1.03) brightness(1.05)',
    tint: 'rgba(241,245,249,0.10)', tintMode: 'soft-light', bloomTint: '241,245,249'
  },
  silver: {
    label: 'Silver Halide', swatch: '#CBD5E1', kelvin: 5000, halation: 0.22,
    filter: 'grayscale(1) contrast(1.24) brightness(1.03)',
    tint: 'rgba(200,210,220,0.08)', tintMode: 'soft-light', bloomTint: '200,210,220'
  }
};

const PRESET_KEYS = ['tungsten', 'cyan', 'daylight', 'silver'];

function makeNoiseCanvas(seed) {
  const c = document.createElement('canvas');
  c.width = 160;
  c.height = 160;
  const x = c.getContext('2d');
  const img = x.createImageData(160, 160);
  let s = seed >>> 0;
  for (let i = 0; i < img.data.length; i += 4) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const v = (s >>> 24);
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 34 + ((s >>> 16) & 63);
  }
  x.putImageData(img, 0, 0);
  return c;
}

function coverDraw(ctx, img, fx, fy, fw, fh) {
  const ir = img.naturalWidth / img.naturalHeight;
  const ar = fw / fh;
  let dw;
  let dh;
  if (ir > ar) { dh = fh; dw = fh * ir; } else { dw = fw; dh = fw / ir; }
  ctx.drawImage(img, fx + (fw - dw) / 2, fy + (fh - dh) / 2, dw, dh);
}

function timecode(frames) {
  const total = Math.floor(frames / 24);
  const ff = Math.floor(frames) % 24;
  const ss = total % 60;
  const mm = Math.floor(total / 60) % 60;
  return `01:12:${String(ss).padStart(2, '0')}:${String(ff).padStart(2, '0')}`;
}

export default function GradeLab() {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const dimsRef = useRef({ w: 900, h: 440, dpr: 1 });
  const imgRef = useRef(null);
  const noiseRef = useRef(null);
  const frameRef = useRef(0);
  const drawOnceRef = useRef(null);
  const reduced = useReducedMotion();

  const [angle, setAngle] = useState(180);
  const [tIdx, setTIdx] = useState(3);
  const [grain, setGrain] = useState(50);
  const [stockIdx, setStockIdx] = useState(0);
  const [presetKey, setPresetKey] = useState('tungsten');
  const [paused, setPaused] = useState(false);

  const tstop = T_STOPS[tIdx];
  const stock = STOCKS[stockIdx];
  const preset = PRESETS[presetKey];

  const evRaw = Math.log2(angle / 180) + Math.log2(2.8 / tstop);
  const evText = `${evRaw >= 0 ? '+' : ''}${evRaw.toFixed(1)}`;
  const brightness = Math.max(0.22, Math.min(2.15, Math.pow(2, evRaw)));
  const shutter = angle >= 360 ? '1/24' : `1/${Math.round((24 * 360) / angle)}`;
  const dof = (0.216 * tstop).toFixed(2);
  const halationPct = Math.round(preset.halation * 100);

  const stateRef = useRef({});
  stateRef.current = {
    angle, tstop, grain, stock, preset, paused, brightness, shutter, dof,
    stockIdx, presetKey: presetKey
  };

  const { play } = useAudio();

  /* load the still once (CORS-enabled Pexels JPEG, pinned with &fm=jpg) */
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => { imgRef.current = img; if (drawOnceRef.current) drawOnceRef.current(); };
    img.onerror = () => { imgRef.current = null; };
    img.src = photo('windowPortrait', 1600);
    noiseRef.current = [makeNoiseCanvas(11), makeNoiseCanvas(23), makeNoiseCanvas(47)];
    return () => { imgRef.current = null; };
  }, []);

  /* canvas loop */
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return undefined;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, r.width);
      const h = Math.max(240, r.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      dimsRef.current = { w, h, dpr };
    };
    resize();
    let ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(resize);
      ro.observe(wrap);
    } else {
      window.addEventListener('resize', resize);
    }
    let io = null;
    let inView = true;
    let raf = 0;
    let alive = true;
    let lastDraw = 0;
    if (window.IntersectionObserver) {
      io = new IntersectionObserver((entries) => {
        inView = entries[0] ? entries[0].isIntersecting : true;
        if (inView && !reduced && alive && !raf) { lastDraw = performance.now(); raf = requestAnimationFrame(loop); }
      }, { threshold: 0.02 });
      io.observe(wrap);
    }

    const draw = (now) => {
      const st = stateRef.current;
      const { w, h, dpr } = dimsRef.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#05060a';
      ctx.fillRect(0, 0, w, h);

      const small = w < 560;
      /* true 2.39:1 film frame inside the canvas */
      let fw; let fh; let fx; let fy;
      if (w / h > 2.39) { fh = h; fw = h * 2.39; fx = (w - fw) / 2; fy = 0; } else { fw = w; fh = w / 2.39; fx = 0; fy = (h - fh) / 2; }

      /* matte labels in the pillar/letterbox space */
      ctx.fillStyle = 'rgba(241,245,249,0.45)';
      ctx.font = '600 9px "JetBrains Mono", monospace';
      ctx.textBaseline = 'alphabetic';
      if (fx > 30) {
        ctx.save();
        ctx.translate(fx / 2, h / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.textAlign = 'center';
        ctx.fillText('ROSTOVA · GRADE LAB · 2.39 : 1', 0, 3);
        ctx.restore();
      }
      if (fy > 12) {
        ctx.textAlign = 'center';
        ctx.fillText('ROSTOVA · GRADE LAB · 2.39 : 1 FRAME', w / 2, fy - 4);
      }

      const img = imgRef.current;

      ctx.save();
      ctx.beginPath();
      ctx.rect(fx, fy, fw, fh);
      ctx.clip();

      if (img && img.complete && img.naturalWidth > 0) {
        const filter = [
          st.preset.filter,
          st.stock.sat === 0 ? 'grayscale(1)' : `saturate(${st.stock.sat})`,
          `contrast(${st.stock.contrast})`,
          `brightness(${st.brightness})`
        ].join(' ');
        /* shutter-angle motion smear: wider angle = longer ghost trail */
        const ghost = ((st.angle - 45) / 315) * fw * 0.014;
        ctx.filter = filter;
        if (ghost > 0.8) {
          ctx.globalAlpha = 0.15;
          coverDraw(ctx, img, fx - ghost, fy, fw, fh);
          coverDraw(ctx, img, fx + ghost, fy, fw, fh);
        }
        ctx.globalAlpha = 1;
        coverDraw(ctx, img, fx, fy, fw, fh);
        ctx.filter = 'none';

        /* lifted blacks for pushed stock */
        if (st.stock.lift > 0) {
          ctx.globalCompositeOperation = 'screen';
          ctx.fillStyle = `rgba(42,58,70,${st.stock.lift})`;
          ctx.fillRect(fx, fy, fw, fh);
        }
        /* lighting preset tint */
        ctx.globalCompositeOperation = st.preset.tintMode;
        ctx.fillStyle = st.preset.tint;
        ctx.fillRect(fx, fy, fw, fh);

        /* halation / bloom pass */
        const pulse = (st.paused || reduced) ? 1 : (0.86 + 0.14 * Math.sin(now / 420));
        ctx.globalCompositeOperation = 'screen';
        ctx.globalAlpha = st.preset.halation * pulse;
        ctx.filter = `blur(${Math.max(6, fh * 0.05)}px) brightness(1.6) saturate(1.5)`;
        coverDraw(ctx, img, fx, fy, fw, fh);
        ctx.filter = 'none';
        ctx.globalAlpha = 1;

        /* bloom tint kiss */
        ctx.fillStyle = `rgba(${st.preset.bloomTint},0.10)`;
        ctx.fillRect(fx, fy, fw, fh);
        ctx.globalCompositeOperation = 'source-over';
      } else {
        /* graceful fallback wash while the still loads */
        const g = ctx.createLinearGradient(fx, fy, fx + fw, fy + fh);
        g.addColorStop(0, '#3b2a12');
        g.addColorStop(0.5, '#1b2733');
        g.addColorStop(1, '#0c2c36');
        ctx.fillStyle = g;
        ctx.fillRect(fx, fy, fw, fh);
      }

      /* vignette */
      const vg = ctx.createRadialGradient(fx + fw / 2, fy + fh / 2, Math.min(fw, fh) * 0.28, fx + fw / 2, fy + fh / 2, Math.max(fw, fh) * 0.72);
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(1, 'rgba(0,0,0,0.50)');
      ctx.fillStyle = vg;
      ctx.fillRect(fx, fy, fw, fh);

      /* animated film grain */
      const noises = noiseRef.current;
      if (noises) {
        const eff = Math.min(1, (st.stock.grain * (0.35 + st.grain / 100)) / 100);
        const frameNo = Math.floor(frameRef.current);
        const pick = (st.paused || reduced) ? 0 : frameNo % 3;
        const pat = ctx.createPattern(noises[pick], 'repeat');
        const ox = (st.paused || reduced) ? 0 : (frameNo * 37) % 160;
        const oy = (st.paused || reduced) ? 0 : (frameNo * 53) % 160;
        ctx.save();
        ctx.globalCompositeOperation = 'overlay';
        ctx.globalAlpha = 0.10 + eff * 0.62;
        ctx.translate(ox, oy);
        ctx.fillStyle = pat;
        ctx.fillRect(fx - ox, fy - oy, fw, fh);
        ctx.restore();
      }

      /* frame line + ground-glass corners */
      ctx.strokeStyle = 'rgba(241,245,249,0.34)';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(fx + 0.5, fy + 0.5, fw - 1, fh - 1);
      const c = small ? 10 : 16;
      ctx.strokeStyle = 'rgba(241,245,249,0.78)';
      ctx.lineWidth = 1.6;
      [[fx, fy, 1, 1], [fx + fw, fy, -1, 1], [fx, fy + fh, 1, -1], [fx + fw, fy + fh, -1, -1]].forEach(([x, y, sx, sy]) => {
        ctx.beginPath();
        ctx.moveTo(x + sx * c, y);
        ctx.lineTo(x, y);
        ctx.lineTo(x, y + sy * c);
        ctx.stroke();
      });

      /* camera HUD inside the frame */
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.8)';
      ctx.shadowBlur = 6;
      ctx.font = `600 ${small ? 8.5 : 10}px "JetBrains Mono", monospace`;
      ctx.fillStyle = 'rgba(241,245,249,0.9)';
      ctx.textAlign = 'left';
      ctx.fillText('A-CAM · TAKE 04', fx + 16, fy + 22);
      ctx.textAlign = 'right';
      ctx.fillText(timecode(frameRef.current), fx + fw - 16, fy + 22);
      ctx.font = `500 ${small ? 8 : 9}px "JetBrains Mono", monospace`;
      ctx.fillStyle = 'rgba(241,245,249,0.62)';
      ctx.textAlign = 'left';
      ctx.fillText(`${st.stock.label.toUpperCase()} · 2.39:1`, fx + 16, fy + fh - 16);
      ctx.textAlign = 'right';
      ctx.fillText(`${st.preset.kelvin}K · T${st.tstop} · ${st.angle}° · ${st.shutter}s`, fx + fw - 16, fy + fh - 16);
      ctx.restore();

      ctx.restore();
      if (reduced) { /* static single frame */ }
    };
    drawOnceRef.current = () => draw(performance.now());

    /* 24 fps film loop — throttled, and paused while the bench is off-screen */
    const loop = (now) => {
      raf = 0;
      if (!alive || !inView) return;
      const elapsed = lastDraw ? now - lastDraw : 42;
      if (elapsed < 38) { raf = requestAnimationFrame(loop); return; }
      lastDraw = now;
      const dt = Math.min(120, elapsed);
      if (!stateRef.current.paused) frameRef.current += (dt / 1000) * 24;
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    if (reduced) draw(performance.now());
    else raf = requestAnimationFrame(loop);
    if (document.fonts && document.fonts.ready) document.fonts.ready.catch(() => {});

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      drawOnceRef.current = null;
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', resize);
      if (io) io.disconnect();
    };
  }, [reduced]);

  /* when reduced motion is on, redraw on every control change */
  useEffect(() => {
    if (reduced && drawOnceRef.current) drawOnceRef.current();
  }, [reduced, angle, tIdx, grain, stockIdx, presetKey, paused]);

  const sync = () => { /* readouts derive from state on render */ };

  const pickPreset = (k) => { setPresetKey(k); play('ping'); };
  const pickStock = (i) => { setStockIdx(i); play('shutter'); };
  const togglePause = () => { setPaused((p) => !p); play('shutter'); };
  const resetBench = () => {
    setAngle(180); setTIdx(3); setGrain(50); setStockIdx(0); setPresetKey('tungsten'); setPaused(false);
    play('clack'); sync();
  };

  let statusText;
  let statusState;
  if (evRaw > 1.2) {
    statusText = `Overexposed ${evText} EV — close down the T-stop or narrow the shutter`;
    statusState = 'over';
  } else if (evRaw < -1.2) {
    statusText = `Underexposed ${evText} EV — open up the T-stop or widen the shutter`;
    statusState = 'under';
  } else {
    statusText = `On the meter — ${evText} EV from the nominal exposure`;
    statusState = 'ok';
  }

  return (
    <div className="view view--lab">
      <section className="view-hero view-hero--lab" aria-labelledby="lab-title">
        <img className="view-hero__bg" src={photo('gradeStudio', 1600)} alt="" aria-hidden="true" />
        <div className="view-hero__veil" aria-hidden="true" />
        <div className="wrap view-hero__in">
          <p className="kicker kicker--dark">03 / Grade Lab · Grading Theatre B2</p>
          <h1 className="view-title" id="lab-title">The Grade Lab.<br /><em>Expose it. Push it.</em></h1>
          <p className="view-lede">Turn the shutter, open the T-stop, choose an emulsion and push the grain — an anamorphic exposure and colour-grade bench running a single real still inside a 2.39:1 frame. Every number below is live.</p>
        </div>
      </section>

      <section className="sec sec--lab" aria-label="Anamorphic exposure and grade bench">
        <div className="wrap">
          <div className="lab-shell" data-preset={presetKey}>
            <div className="lab-head">
              <div>
                <p className="lab-kicker">Anamorphic exposure bench · 2.39:1 · 24 fps</p>
                <h2 className="lab-title">Grade bench</h2>
              </div>
              <div className="lab-presets" role="group" aria-label="Cinematic lighting preset">
                <span className="lab-presets__label">Light</span>
                {PRESET_KEYS.map((k) => (
                  <button
                    key={k}
                    type="button"
                    className={`preset-btn${presetKey === k ? ' is-on' : ''}`}
                    aria-pressed={presetKey === k}
                    onClick={() => pickPreset(k)}
                    data-preset-btn={k}
                  >
                    <i style={{ background: PRESETS[k].swatch }} aria-hidden="true" />
                    {PRESETS[k].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-main">
              <div className="lab-canvas-wrap" ref={wrapRef}>
                <canvas
                  ref={canvasRef}
                  className="lab-canvas"
                  role="img"
                  aria-label={`Film frame preview: ${preset.label}, ${stock.label}, shutter ${angle} degrees, T${tstop}, exposure ${evText} EV.`}
                  data-testid="lab-canvas"
                />
                {paused && <span className="lab-badge lab-badge--pause">Paused</span>}
                <span className="lab-badge lab-badge--frame">2.39 : 1</span>
              </div>

              <div className="lab-side">
                <div className="lab-stats" aria-live="polite">
                  <div className="lab-stat"><span>Exposure</span><b>{evText} <small>EV</small></b></div>
                  <div className="lab-stat"><span>Shutter</span><b>{shutter} <small>s</small></b></div>
                  <div className="lab-stat"><span>T-stop</span><b>T{tstop}</b></div>
                  <div className="lab-stat"><span>Depth of field</span><b>{dof} <small>m</small></b></div>
                  <div className="lab-stat"><span>Colour temp</span><b>{preset.kelvin}<small>K</small></b></div>
                  <div className="lab-stat"><span>Emulsion</span><b className="lab-stat__txt">{stock.label}</b></div>
                  <div className="lab-stat"><span>Grain</span><b>{grain}<small>%</small></b></div>
                  <div className="lab-stat"><span>Halation</span><b>{halationPct}<small>%</small></b></div>
                </div>
                <p className="lab-status-line" data-state={statusState}>
                  <i aria-hidden="true" /> {statusText}
                </p>
              </div>
            </div>

            <div className="lab-controls">
              <div className="lab-sliders">
                <div className="lab-slider">
                  <label htmlFor="lab-angle">Shutter angle <b>{angle}°</b></label>
                  <input id="lab-angle" type="range" min="45" max="360" step="15" value={angle}
                    onChange={(e) => setAngle(Number(e.target.value))} data-testid="lab-angle" />
                </div>
                <div className="lab-slider">
                  <label htmlFor="lab-tstop">T-stop <b>T{tstop}</b></label>
                  <input id="lab-tstop" type="range" min="0" max="9" step="1" value={tIdx}
                    onChange={(e) => setTIdx(Number(e.target.value))}
                    aria-valuetext={`T${tstop}`} data-testid="lab-tstop" />
                </div>
                <div className="lab-slider">
                  <label htmlFor="lab-grain">Film grain <b>{grain}%</b></label>
                  <input id="lab-grain" type="range" min="0" max="100" step="5" value={grain}
                    onChange={(e) => setGrain(Number(e.target.value))} data-testid="lab-grain" />
                </div>
              </div>
              <div className="lab-btns">
                <button type="button" className="btn btn--primary btn--sm" id="lab-pause" onClick={togglePause} aria-pressed={paused}>
                  {paused ? 'Run film' : 'Pause film'}
                </button>
                <button type="button" className="btn btn--ghost-lab btn--sm" id="lab-reset" onClick={resetBench}>Reset bench</button>
              </div>
            </div>

            <div className="lab-stocks-wrap">
              <p className="lab-stocks__title">Film stock <span>{stock.desc}</span></p>
              <div className="lab-stocks" role="group" aria-label="Film stock">
                {STOCKS.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`stock-btn${stockIdx === i ? ' is-on' : ''}`}
                    aria-pressed={stockIdx === i}
                    onClick={() => pickStock(i)}
                    data-stock-btn={s.id}
                  >
                    <span className="stock-btn__id">{String(i + 1).padStart(2, '0')}</span>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lab-steps">
            <article className="lab-step">
              <span className="lab-step__no">01</span>
              <h3>Shutter angle</h3>
              <p>At 24 fps a <b>180°</b> shutter gives the familiar 1/48 s exposure. Widen toward 360° and light plus smearing motion build; narrow to 45° and the frame turns crisp, darker and slightly staccato. That trade — exposure against motion — is the first decision on every set.</p>
            </article>
            <article className="lab-step">
              <span className="lab-step__no">02</span>
              <h3>T-stop &amp; depth</h3>
              <p>Every full stop on the barrel halves or doubles the light. On a 50mm at 3 m, <b>T1.4</b> leaves roughly 30 cm in focus while <b>T22</b> stretches past four metres. The stat tiles show the circle-of-confusion depth as you turn the ring.</p>
            </article>
            <article className="lab-step">
              <span className="lab-step__no">03</span>
              <h3>Stock &amp; grain</h3>
              <p>A 50D is clean and fine; a 250T is fuller and warmer; push an <b>800T</b> two stops and the grain coarsens while the blacks lift. Silver 400 B&amp;W strips colour entirely. Grain slider multiplies the emulsion’s own character.</p>
            </article>
          </div>

          <div className="lab-note">
            <figure className="lab-note__fig filmstrip">
              <img src={photo('reel', 1200)} alt={PHOTOS.reel.alt} width="1400" height="934" loading="lazy" decoding="async" data-photo="reel" />
            </figure>
            <div className="lab-note__copy">
              <span className="kicker kicker--dark">From the course</span>
              <h2>ED-330 runs this bench in Week 04.</h2>
              <p>Students arrive with a grey card and a log profile, then use this bench to explain why a tungsten night exterior keeps its skin and loses its shadows to cyan. The exam question is always the same: which stop did you give up, and for what?</p>
              <a href="#/seminars" className="btn btn--primary">See ED-330 in the catalogue <ArrowRight size={14} /></a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
