'use client';

import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import {
  PRESETS,
  RAMP,
  MORPH_MS,
  HOLD_MS,
  inkAt,
  easeInOutCubic,
} from '../lib/asciiField';

const INK = '#141819';

// One small offscreen canvas per glyph, so a frame is only drawImage calls.
function makeAtlases(cw, ch, dpr, fontSize) {
  const list = [null];
  for (let i = 1; i < RAMP.length; i += 1) {
    const cv = document.createElement('canvas');
    cv.width = Math.max(1, Math.round(cw * dpr));
    cv.height = Math.max(1, Math.round(ch * dpr));
    const c2 = cv.getContext('2d');
    c2.setTransform(dpr, 0, 0, dpr, 0, 0);
    c2.font = `500 ${fontSize}px "Geist Mono", ui-monospace, "SFMono-Regular", Menlo, monospace`;
    c2.textAlign = 'center';
    c2.textBaseline = 'middle';
    c2.fillStyle = INK;
    c2.fillText(RAMP[i], cw / 2, ch / 2 + 0.5);
    list.push(cv);
  }
  return list;
}

export default function AsciiHero({ form, setForm, reduced }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  // Everything the rAF loop reads lives here, so the loop never re-subscribes.
  const engine = useRef({
    form: form,
    setForm: setForm,
    reduced: reduced,
    anim: { from: form, to: form, start: 0 },
    morphing: false,
    holdUntil: 0,
    ptr: { x: 0, y: 0, strength: 0 },
    ptrTarget: { x: 0, y: 0, strength: 0, active: false },
    geom: null,
    raf: 0,
    running: false,
    visible: true,
    t0: 0,
    lastDraw: 0,
    staticT: 0.9,
    draw: null,
    start: null,
    stop: null,
  });

  engine.current.setForm = setForm;
  engine.current.reduced = reduced;

  // React to preset changes (header toggle or auto-advance).
  useEffect(() => {
    const e = engine.current;
    if (e.form === form) return;
    e.form = form;
    if (e.reduced) {
      e.anim = { from: form, to: form, start: 0 };
      e.morphing = false;
      if (e.draw) e.draw(e.staticT, 1, { x: 0, y: 0, strength: 0 });
      return;
    }
    e.anim = { from: e.anim.to, to: form, start: performance.now() };
    e.morphing = true;
    e.holdUntil = 0;
  }, [form]);

  useEffect(() => {
    const e = engine.current;
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    let resizeObs = null;
    let interObs = null;
    let mq = null;

    e.t0 = performance.now();
    e.lastDraw = 0;
    e.form = form;
    e.anim = { from: form, to: form, start: 0 };
    e.morphing = false;
    e.holdUntil = performance.now() + HOLD_MS;

    const buildGeometry = () => {
      const w = Math.max(120, Math.floor(wrap.clientWidth));
      const h = Math.max(120, Math.floor(wrap.clientHeight));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const fontSize = w < 520 ? 13 : w < 900 ? 15 : 16;
      const cw = Math.round(fontSize * 0.62);
      const ch = Math.round(fontSize * 1.05);
      const cols = Math.ceil(w / cw);
      const rows = Math.ceil(h / ch);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const atlases = makeAtlases(cw, ch, dpr, fontSize);
      e.geom = { w, h, dpr, fontSize, cw, ch, cols, rows, atlases };
    };

    const draw = (t, ease, ptr) => {
      const g = e.geom;
      if (!g) return;
      ctx.clearRect(0, 0, g.w, g.h);
      const pointer = ptr && ptr.strength > 0.012 ? { x: ptr.x, y: ptr.y, r: g.h * 0.34, strength: ptr.strength } : null;
      const from = e.anim.from;
      const to = e.anim.to;
      for (let r = 0; r < g.rows; r += 1) {
        const py = (r + 0.5) * g.ch - g.h / 2;
        const y = r * g.ch;
        for (let c = 0; c < g.cols; c += 1) {
          const px = (c + 0.5) * g.cw - g.w / 2;
          const f = inkAt(px, py, g.w, g.h, t, from, to, ease, pointer);
          if (f <= 0.02) continue;
          const gi = Math.min(RAMP.length - 1, Math.floor(f * RAMP.length));
          if (gi < 1) continue;
          ctx.drawImage(g.atlases[gi], c * g.cw, y, g.cw, g.ch);
        }
      }
    };
    e.draw = draw;

    const renderStatic = () => {
      draw(e.staticT, 1, null);
    };

    const frame = (now) => {
      if (!e.running) return;
      e.raf = requestAnimationFrame(frame);
      if (now - e.lastDraw < 32) return;
      e.lastDraw = now;
      if (!e.visible || document.hidden) return;
      const t = (now - e.t0) / 1000;
      let ease = 1;
      if (e.morphing) {
        const p = Math.min(1, (now - e.anim.start) / MORPH_MS);
        ease = easeInOutCubic(p);
        if (p >= 1) {
          e.morphing = false;
          e.anim.from = e.anim.to;
          ease = 1;
          e.holdUntil = now + HOLD_MS;
        }
      } else if (e.holdUntil === 0) {
        e.holdUntil = now + HOLD_MS;
      }
      if (!e.morphing && e.holdUntil && now >= e.holdUntil && !e.reduced) {
        const next = (e.form + 1) % PRESETS.length;
        e.holdUntil = now + 1400;
        if (typeof e.setForm === 'function') e.setForm(next);
      }
      // damp the pointer so the field parts and settles smoothly
      const p = e.ptr;
      const tg = e.ptrTarget;
      p.x += (tg.x - p.x) * 0.2;
      p.y += (tg.y - p.y) * 0.2;
      p.strength += ((tg.active ? 1 : 0) - p.strength) * 0.1;
      draw(t, ease, p);
    };

    const start = () => {
      if (e.running) return;
      e.running = true;
      e.lastDraw = 0;
      e.raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      e.running = false;
      cancelAnimationFrame(e.raf);
    };
    e.start = start;
    e.stop = stop;

    const onResize = () => {
      buildGeometry();
      if (e.reduced || !e.running) renderStatic();
    };

    buildGeometry();
    renderStatic();

    // Rebuild glyph atlases once the self-hosted mono face is ready.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        buildGeometry();
        if (e.reduced || !e.running) renderStatic();
      });
    }

    if (typeof ResizeObserver !== 'undefined') {
      resizeObs = new ResizeObserver(onResize);
      resizeObs.observe(wrap);
    }
    window.addEventListener('resize', onResize);

    if (typeof IntersectionObserver !== 'undefined') {
      interObs = new IntersectionObserver(
        (entries) => {
          e.visible = entries[0].isIntersecting;
          if (e.visible && !e.reduced) start();
        },
        { rootMargin: '40px' }
      );
      interObs.observe(wrap);
    }

    const onVisibility = () => {
      if (!document.hidden && e.visible && !e.reduced) start();
    };
    document.addEventListener('visibilitychange', onVisibility);

    // Pointer: parts the field only for fine pointers with hover.
    mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onMove = (ev) => {
      if (e.reduced || !mq.matches) return;
      const g = e.geom;
      if (!g) return;
      const rect = canvas.getBoundingClientRect();
      const x = ev.clientX - rect.left;
      const y = ev.clientY - rect.top;
      const pad = g.h * 0.2;
      if (x < -pad || y < -pad || x > rect.width + pad || y > rect.height + pad) {
        e.ptrTarget.active = false;
        return;
      }
      e.ptrTarget.x = x - rect.width / 2;
      e.ptrTarget.y = y - rect.height / 2;
      e.ptrTarget.active = true;
    };
    const onLeave = () => {
      e.ptrTarget.active = false;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);

    if (!e.reduced) start();
    else renderStatic();

    return () => {
      stop();
      if (resizeObs) resizeObs.disconnect();
      if (interObs) interObs.disconnect();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
      e.draw = null;
      e.start = null;
      e.stop = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // OS reduced-motion setting changed at runtime: halt the loop and hold a still frame.
  useEffect(() => {
    const e = engine.current;
    if (reduced) {
      if (e.stop) e.stop();
      if (e.draw) e.draw(e.staticT, 1, { x: 0, y: 0, strength: 0 });
    } else if (e.start && e.visible) {
      e.start();
    }
  }, [reduced]);

  const next = PRESETS[(form + 1) % PRESETS.length];

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div
        className="ascii-wrap"
        ref={wrapRef}
        data-form={PRESETS[form]}
        data-reduced={reduced ? 'true' : 'false'}
      >
        <canvas
          ref={canvasRef}
          className="ascii-canvas"
          role="img"
          aria-label={`Live ASCII field: a ${PRESETS[form].toLowerCase()} composition drawn in monospace characters. Use the form control in the header to switch between ${PRESETS.join(', ')}.`}
          data-next={next}
        />
      </div>

      <div className="hero-copy">
        <h1 id="hero-title" className="hero-title">
          A design and engineering studio building calm online stores for independent brands.
        </h1>
        <div className="hero-links">
          <a className="hero-link" href="#work">
            Selected work
            <ArrowDown size={15} strokeWidth={1.6} aria-hidden="true" />
          </a>
          <a className="hero-link" href="#services">
            Our services
          </a>
        </div>
      </div>
    </section>
  );
}
