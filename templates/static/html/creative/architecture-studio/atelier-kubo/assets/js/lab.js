/* Atelier Kubo — the glyph and outline lab. Same warp maths as the opening
   page, with the four controls exposed. */

import { GlyphField, CHALK, COBALT } from './trace.js';

const canvas = document.getElementById('labCanvas');
if (canvas) {
  const field = new GlyphField(canvas, { maxDpr: 2 });
  const ctx = field.ctx;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  const controls = {
    warp: document.getElementById('ctlWarp'),
    freq: document.getElementById('ctlFreq'),
    ghosts: document.getElementById('ctlGhosts'),
    dim: document.getElementById('ctlDim'),
    word: document.getElementById('ctlWord')
  };
  const outputs = {
    warp: document.querySelector('[data-out="warp"]'),
    freq: document.querySelector('[data-out="freq"]'),
    ghosts: document.querySelector('[data-out="ghosts"]'),
    dim: document.querySelector('[data-out="dim"]'),
    word: document.querySelector('[data-out="word"]')
  };

  const state = {
    warp: Number(controls.warp.value),
    freq: Number(controls.freq.value),
    ghosts: Number(controls.ghosts.value),
    dim: Number(controls.dim.value),
    word: controls.word.value || 'Kubo'
  };
  let phase = 0;
  let last = performance.now();
  let visible = true;

  function readControls() {
    state.warp = Number(controls.warp.value);
    state.freq = Number(controls.freq.value);
    state.ghosts = Number(controls.ghosts.value);
    state.dim = Number(controls.dim.value);
    state.word = (controls.word.value || 'Kubo').slice(0, 9);
    outputs.warp.textContent = state.warp.toFixed(0);
    outputs.freq.textContent = state.freq.toFixed(1);
    outputs.ghosts.textContent = String(state.ghosts);
    outputs.dim.textContent = state.dim.toFixed(2);
    if (outputs.word) outputs.word.textContent = state.word;
  }

  Object.values(controls).forEach((el) => {
    el.addEventListener('input', readControls);
    el.addEventListener('change', readControls);
  });

  document.querySelectorAll('[data-word]').forEach((b) => {
    b.addEventListener('click', () => {
      controls.word.value = b.dataset.word;
      readControls();
    });
  });

  document.querySelector('[data-reset]')?.addEventListener('click', () => {
    controls.word.value = 'Kubo';
    controls.warp.value = '14';
    controls.freq.value = '2.2';
    controls.ghosts.value = '4';
    controls.dim.value = '0.55';
    readControls();
  });

  const copyBtn = document.querySelector('[data-copy-settings]');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = JSON.stringify(state, null, 2);
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = 'Settings copied';
      } catch (err) {
        const area = document.createElement('textarea');
        area.value = text;
        document.body.append(area);
        area.select();
        try { document.execCommand('copy'); copyBtn.textContent = 'Settings copied'; } catch (e) { copyBtn.textContent = 'Copy failed'; }
        area.remove();
      }
      setTimeout(() => { copyBtn.textContent = 'Copy settings'; }, 1800);
    });
  }

  function draw(now) {
    requestAnimationFrame(draw);
    if (!visible) return;
    const dt = Math.min(50, now - last);
    last = now;
    if (!reduce.matches) phase += dt * 0.0011;

    const w = field.w;
    const h = field.h;
    field.clear(CHALK);

    const chars = Array.from(state.word);
    const maxSize = Math.min(h * 0.62, (w * 0.92) / Math.max(2.2, chars.length * 0.62));
    const size = Math.max(36, maxSize);
    const weight = '500';
    const gap = size * 0.02;
    const glyphs = chars.map((ch) => field.glyph(ch, true, size, weight));
    const widths = glyphs.map((g) => g.w - size * 0.48);
    const total = widths.reduce((a, b) => a + b, 0) + gap * (chars.length - 1);
    let x = w / 2 - total / 2 + size * 0.05;
    const cx = [];
    chars.forEach((ch, i) => { cx.push(x + widths[i] / 2); x += widths[i] + gap; });

    const baseY = h * 0.54;

    // outlined copies behind the word
    for (let i = state.ghosts; i >= 1; i--) {
      const t = i / Math.max(1, state.ghosts);
      const a = phase * (0.7 + i * 0.08) + i * 0.9;
      const ox = -i * size * 0.055 + Math.sin(a) * size * 0.06 * t;
      const oy = Math.cos(a * 0.9) * size * 0.07 * t + i * size * 0.01;
      const alpha = state.dim * (0.98 - t * 0.5);
      chars.forEach((ch, k) => {
        field.stamp(
          ch, false, size, weight,
          cx[k] + ox,
          baseY + oy,
          0.86 + t * 0.07,
          alpha,
          state.warp * (0.8 + t * 0.5),
          cx[k] * 0.004 + baseY * 0.003 + phase + i * 0.4,
          state.freq
        );
      });
    }

    // the solid word
    chars.forEach((ch, k) => {
      field.stamp(
        ch, true, size, weight,
        cx[k],
        baseY,
        1,
        1,
        state.warp,
        cx[k] * 0.004 + baseY * 0.003 + phase,
        state.freq,
        Math.max(24, Math.round(size / 4))
      );
    });

    // baseline and end ticks
    ctx.save();
    ctx.strokeStyle = COBALT;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 1;
    const by = baseY + size * 0.63;
    ctx.beginPath();
    ctx.moveTo(w * 0.08, by);
    ctx.lineTo(w * 0.92, by);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(w * 0.08, by - 6); ctx.lineTo(w * 0.08, by + 6);
    ctx.moveTo(w * 0.92, by - 6); ctx.lineTo(w * 0.92, by + 6);
    ctx.stroke();
    ctx.restore();
  }

  function boot() {
    field.resize();
    readControls();
    requestAnimationFrame(draw);
  }

  let rt = 0;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = window.setTimeout(() => field.resize(), 160);
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }).observe(canvas);
  }

  (document.fonts?.ready || Promise.resolve()).then(boot);
}
