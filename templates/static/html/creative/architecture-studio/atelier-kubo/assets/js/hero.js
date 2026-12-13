/* Atelier Kubo — opening trail.
   A full-bleed Canvas 2D field: the word Kubo drawn solid with outlined
   copies drifting behind it, then a trail of ghost glyphs that unrolls along
   curved paths into Frame and Volume as the page scrolls.

   The drawing adapts: if frames start costing too much (software raster, small
   phone), it thins the slices and the number of outlined copies rather than
   dropping frames. */

import { GlyphField, trailSegment, CHALK, COBALT } from './trace.js';

const section = document.getElementById('hero');
const canvas = document.getElementById('heroCanvas');
if (section && canvas) {
  const field = new GlyphField(canvas, { maxDpr: 1.4 });
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const ctx = field.ctx;

  let rows = [];
  let ghosts = [];
  let phase = 0;
  let last = performance.now();
  let lastResume = performance.now();
  let lastScroll = window.scrollY;
  let velocity = 0;
  let raf = 0;
  let visible = true;
  let sectionTop = 0;

  // 0 = full ribbon, 1 = thinned, 2 = bare
  let quality = 0;
  let gaps = [];

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (t) => t * t * (3 - 2 * t);

  function layout() {
    field.resize();
    const vw = field.w;
    const vh = field.h;
    const small = vw < 720;
    sectionTop = section.offsetTop;

    const defs = [
      { text: 'Kubo', y: vh * 0.46, size: Math.min(vw * 0.26, 252), x: 0.5 },
      { text: 'Frame', y: vh * 1.04, size: Math.min(vw * 0.19, 178), x: small ? 0.5 : 0.4 },
      { text: 'Volume', y: vh * 1.58, size: Math.min(vw * 0.19, 178), x: small ? 0.5 : 0.58 }
    ];

    rows = defs.map((def, ri) => {
      const size = def.size;
      const weight = '500';
      const letters = Array.from(def.text);
      const glyphs = letters.map((ch) => field.glyph(ch, true, size, weight));
      const gap = size * (ri === 0 ? 0.012 : 0.018);
      const widths = glyphs.map((g) => g.w - size * 0.48); // strip the padding
      const total = widths.reduce((a, b) => a + b, 0) + gap * (letters.length - 1);
      let cursor = vw * def.x - total / 2;
      const anchors = letters.map((ch, i) => {
        const w = widths[i];
        const cx = cursor + w / 2;
        cursor += w + gap;
        const arc = Math.sin(((i + 0.5) / letters.length) * Math.PI) * size * 0.05;
        return { ch, x: cx, y: def.y - arc, size, row: ri };
      });
      return { ...def, anchors, weight };
    });

    // one continuous trail through every letter of every row
    const flat = rows.flatMap((r) => r.anchors);
    ghosts = [];
    const spacing = small ? 54 : 44;
    for (let i = 0; i < flat.length - 1; i++) {
      const a = flat[i];
      const b = flat[i + 1];
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      const count = Math.max(2, Math.min(small ? 5 : 6, Math.round(dist / spacing)));
      const seg = trailSegment(a, b, i % 2 ? -0.19 : 0.19);
      for (let k = 0; k < count; k++) {
        const t = (k + 0.5) / count;
        const p = seg.point(t);
        ghosts.push({
          ch: t < 0.52 ? a.ch : b.ch,
          x: p.x,
          y: p.y,
          size: a.size,
          scale: 0.26 + t * 0.12,
          px: Math.round(a.size * (0.26 + t * 0.12)),
          row: b.row,
          phase: p.x * 0.004 + p.y * 0.003
        });
      }
    }
  }

  function frameMarks(vw, vh, p) {
    ctx.save();
    ctx.strokeStyle = COBALT;
    ctx.globalAlpha = 0.3;
    ctx.lineWidth = 1;
    const m = Math.min(28, vw * 0.05);
    const tick = 12;
    ctx.beginPath();
    ctx.moveTo(m, m + tick); ctx.lineTo(m, m); ctx.lineTo(m + tick, m);
    ctx.moveTo(vw - m - tick, m); ctx.lineTo(vw - m, m); ctx.lineTo(vw - m, m + tick);
    ctx.moveTo(m, vh - m - tick); ctx.lineTo(m, vh - m); ctx.lineTo(m + tick, vh - m);
    ctx.moveTo(vw - m - tick, vh - m); ctx.lineTo(vw - m, vh - m); ctx.lineTo(vw - m, vh - m - tick);
    ctx.stroke();

    const top = vh * 0.22;
    const bottom = vh * 0.78;
    ctx.globalAlpha = 0.22;
    ctx.beginPath();
    ctx.moveTo(vw - m, top);
    ctx.lineTo(vw - m, bottom);
    ctx.stroke();
    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = '#E63B2E';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(vw - m - 5, top + (bottom - top) * p);
    ctx.lineTo(vw - m + 5, top + (bottom - top) * p);
    ctx.stroke();
    ctx.restore();
  }

  function draw(now) {
    raf = requestAnimationFrame(draw);
    if (!visible) return;

    const gap = now - last;
    if (gap < 34) return;
    // adapt to how long the browser is actually taking between frames
    if (!reduce.matches) {
      gaps.push(gap);
      if (gaps.length >= 12) {
        const avg = gaps.reduce((a, b) => a + b, 0) / gaps.length;
        gaps = [];
        if (avg > 62 && quality < 2) quality += 1;
      }
    }
    const dt = Math.min(48, gap);
    last = now;

    const vw = field.w;
    const vh = field.h;
    const reduceNow = reduce.matches;
    const scroll = window.scrollY;
    if (!sectionTop) sectionTop = section.offsetTop;
    const shift = scroll - sectionTop;
    const range = Math.max(1, section.offsetHeight - vh);
    const p = reduceNow ? 0 : clamp(scroll / range);

    phase += reduceNow ? 0 : dt * 0.0011;
    velocity += ((scroll - lastScroll) / Math.max(1, dt) - velocity) * 0.12;
    lastScroll = scroll;

    const warp = reduceNow ? 8 : 5 + Math.abs(velocity) * 0.9;
    const ghostSlices = quality === 0 ? 10 : quality === 1 ? 4 : 1;
    const copySlices = quality === 0 ? 12 : quality === 1 ? 4 : 1;
    const solidSlices = quality === 0 ? 30 : quality === 1 ? 16 : 10;
    const copies = quality === 0 ? 3 : quality === 1 ? 3 : 2;

    field.clear(CHALK);

    // a segment's ghost trail appears as its destination row comes up the page
    const rowScreen = rows.map((r) => r.y - shift);
    for (let i = 0; i < ghosts.length; i++) {
      const g = ghosts[i];
      const sy = g.y - shift;
      if (sy < -vh * 0.2 || sy > vh * 1.2) continue;
      if (g.x < -160 || g.x > vw + 160) continue;
      const approach = reduceNow ? 1 : clamp((vh * 1.18 - rowScreen[g.row]) / (vh * 0.42));
      if (approach <= 0.06) continue;
      const topFade = clamp((sy + vh * 0.1) / (vh * 0.26));
      field.stamp(
        g.ch, false, g.px, '500',
        g.x, sy, 1,
        0.6 * approach * topFade,
        warp * 1.3,
        g.phase + phase,
        2.1,
        ghostSlices
      );
    }

    for (let ri = 0; ri < rows.length; ri++) {
      const row = rows[ri];
      const screenY = row.y - shift;
      const topFade = clamp((screenY + row.size * 0.75) / (vh * 0.34));
      const landed = ri === 0 ? 1 : smooth(clamp((vh * 0.72 - screenY) / (vh * 0.2)));
      const solidAlpha = landed * topFade;
      const size = row.size;

      // drifting outlined copies behind the first word
      if (ri === 0) {
        for (let c = 0; c < copies; c++) {
          const age = ((c / copies + phase * 0.045) % 1 + 1) % 1;
          const ox = -(0.15 + age * 0.5) * size;
          const oy = Math.sin(age * Math.PI) * size * 0.07;
          const al = 0.3 * Math.pow(1 - age, 1.7) * topFade;
          for (const an of row.anchors) {
            field.stamp(
              an.ch, false, size, row.weight,
              an.x + ox, screenY - (an.y - row.y) + oy, 1,
              al,
              warp * 1.1,
              an.x * 0.004 + an.y * 0.003 + phase,
              2.1,
              copySlices
            );
          }
        }
      }

      if (solidAlpha > 0.02) {
        for (const an of row.anchors) {
          field.stamp(
            an.ch, true, size, row.weight,
            an.x, screenY - (an.y - row.y), 1,
            solidAlpha,
            warp,
            an.x * 0.004 + an.y * 0.003 + phase * 1.1,
            2.1,
            solidSlices
          );
        }
      }
    }

    const copyEl = document.querySelector('[data-hero-copy]');
    if (copyEl) copyEl.style.opacity = String(clamp(1 - p * 6.2));

    frameMarks(vw, vh, p);
  }

  function start() {
    layout();
    cancelAnimationFrame(raf);
    last = performance.now();
    raf = requestAnimationFrame(draw);
  }

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(start, 180);
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
    }, { rootMargin: '20% 0px' }).observe(section);
  }

  document.addEventListener('visibilitychange', () => { last = performance.now(); });

  const go = () => (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);
  go();
}
