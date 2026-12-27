/* KAIRO & CHROME — lab.js
   Interactive colorway + texture mixer with 4 studio lighting presets.
   Pure front-end: CSS variables drive the inline SVG prototype, no network. */

(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const UPPER = [
    { code: 'CH', name: 'Silver Mist', hex: '#EEF2F6' },
    { code: 'AL', name: 'Acid Lime', hex: '#A3E635' },
    { code: 'AB', name: 'Aero Blue', hex: '#38BDF8' },
    { code: 'SR', name: 'Signal Red', hex: '#E23B3B' },
    { code: 'GR', name: 'Graphite', hex: '#2B3648' },
    { code: 'IV', name: 'Ion Violet', hex: '#7C5CFF' }
  ];
  const SOLE = [
    { code: 'GR', name: 'Liquid Graphite', hex: '#0B0F17' },
    { code: 'BO', name: 'Bone Chrome', hex: '#E8EDF2' },
    { code: 'AL', name: 'Acid Lime', hex: '#A3E635' },
    { code: 'AB', name: 'Aero Blue', hex: '#38BDF8' },
    { code: 'SR', name: 'Signal Red', hex: '#E23B3B' },
    { code: 'AM', name: 'Amber Glow', hex: '#F59E0B' }
  ];
  const TEXTURES = [
    { key: 'smooth', code: 'SM', name: 'Smooth' },
    { key: 'chrome', code: 'CH', name: 'Liquid Chrome' },
    { key: 'knit', code: 'KN', name: 'Aero Knit' },
    { key: 'carbon', code: 'CA', name: 'Carbon Weave' },
    { key: 'caustic', code: 'CS', name: 'Caustic' }
  ];
  const LIGHTS = [
    { key: 'softbox', code: 'L1', name: 'Softbox' },
    { key: 'chrome', code: 'L2', name: 'Liquid Chrome' },
    { key: 'acid', code: 'L3', name: 'Acid Flash' },
    { key: 'night', code: 'L4', name: 'Night Studio' }
  ];
  const DEFAULT = { upper: 0, sole: 0, tex: 'chrome', light: 'chrome' };
  const state = { ...DEFAULT };

  const bench = $('[data-bench]');
  if (!bench) return;

  const stage = $('[data-bench-stage]', bench);
  const find = (arr, key, val) => arr.findIndex((x) => x[key] === val);

  const lightLum = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };

  const render = () => {
    const up = UPPER[state.upper];
    const so = SOLE[state.sole];
    const tx = TEXTURES[find(TEXTURES, 'key', state.tex)];
    const li = LIGHTS[find(LIGHTS, 'key', state.light)];

    bench.style.setProperty('--upper', up.hex);
    bench.style.setProperty('--sole', so.hex);
    bench.style.setProperty('--lace', lightLum(up.hex) < 0.42 ? '#EEF2F6' : '#0B0F17');
    bench.dataset.tex = tx.key;
    stage.dataset.light = li.key;

    $$('[data-swatch="upper"]', bench).forEach((b) => b.setAttribute('aria-pressed', b.dataset.idx === String(state.upper) ? 'true' : 'false'));
    $$('[data-swatch="sole"]', bench).forEach((b) => b.setAttribute('aria-pressed', b.dataset.idx === String(state.sole) ? 'true' : 'false'));
    $$('[data-texture]', bench).forEach((b) => b.setAttribute('aria-pressed', b.dataset.texture === tx.key ? 'true' : 'false'));
    $$('[data-light-opt]', bench).forEach((b) => b.setAttribute('aria-pressed', b.dataset.lightOpt === li.key ? 'true' : 'false'));

    $('[data-upper-hex]', bench).textContent = up.hex;
    $('[data-sole-hex]', bench).textContent = so.hex;
    $('[data-upper-name]', bench).textContent = up.name;
    $('[data-sole-name]', bench).textContent = so.name;
    $('[data-tex-name]', bench).textContent = tx.name;
    $('[data-light-name]', bench).textContent = li.name;
    $('[data-code]', bench).textContent = 'KX-04 / ' + up.code + '-' + so.code + '-' + tx.code + '-' + li.code;
    $('[data-summary]', bench).innerHTML =
      'Upper <b>' + up.name + ' ' + up.hex + '</b> · Sole <b>' + so.name + ' ' + so.hex + '</b> · Texture <b>' + tx.name + '</b> · Lighting <b>' + li.name + ' (' + li.code + ')</b>';
  };

  /* swatches */
  $$('[data-swatch]', bench).forEach((b) => {
    b.addEventListener('click', () => {
      const idx = Number(b.dataset.idx);
      if (b.dataset.swatch === 'upper') state.upper = idx; else state.sole = idx;
      render();
    });
  });

  /* texture + lighting options */
  $$('[data-texture]', bench).forEach((b) => b.addEventListener('click', () => { state.tex = b.dataset.texture; render(); }));
  $$('[data-light-opt]', bench).forEach((b) => b.addEventListener('click', () => { state.light = b.dataset.lightOpt; render(); }));

  /* recipes */
  $$('[data-recipe]', bench).forEach((b) => {
    b.addEventListener('click', () => {
      state.upper = Number(b.dataset.rUpper);
      state.sole = Number(b.dataset.rSole);
      state.tex = b.dataset.rTex;
      state.light = b.dataset.rLight;
      render();
    });
  });

  const status = $('[data-bench-status]', bench);

  /* remix */
  $('[data-remix]', bench).addEventListener('click', () => {
    const next = (len, cur) => { const n = Math.floor(Math.random() * (len - 1)); return n >= cur ? n + 1 : n; };
    state.upper = next(UPPER.length, state.upper);
    state.sole = next(SOLE.length, state.sole);
    state.tex = TEXTURES[next(TEXTURES.length, find(TEXTURES, 'key', state.tex))].key;
    state.light = LIGHTS[next(LIGHTS.length, find(LIGHTS, 'key', state.light))].key;
    render();
    status.textContent = 'Remixed — new colorway loaded';
  });

  /* reset */
  $('[data-reset]', bench).addEventListener('click', () => {
    Object.assign(state, DEFAULT);
    render();
    status.textContent = 'Reset to bench default';
  });

  /* copy spec */
  const specText = () => {
    const up = UPPER[state.upper];
    const so = SOLE[state.sole];
    const tx = TEXTURES[find(TEXTURES, 'key', state.tex)];
    const li = LIGHTS[find(LIGHTS, 'key', state.light)];
    return [
      'KAIRO & CHROME — COLORWAY SPEC',
      'Prototype: K-04 Acid Hi-Top',
      'Code: KX-04 / ' + up.code + '-' + so.code + '-' + tx.code + '-' + li.code,
      'Upper: ' + up.name + ' (' + up.hex + ')',
      'Sole: ' + so.name + ' (' + so.hex + ')',
      'Texture: ' + tx.name,
      'Lighting: ' + li.name + ' (' + li.code + ')',
      'CSS: --kx-upper:' + up.hex + '; --kx-sole:' + so.hex + ';'
    ].join('\n');
  };
  const copyBtn = $('[data-copy]', bench);

  const legacyCopy = (text) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    ta.style.top = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  };

  copyBtn.addEventListener('click', async () => {
    const text = specText();
    let ok = false;
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(text); ok = true; } catch (e) { ok = false; }
    }
    if (!ok) ok = legacyCopy(text);
    const old = copyBtn.textContent;
    copyBtn.textContent = ok ? 'Copied ✓' : 'Copy blocked';
    status.textContent = ok ? 'Colorway spec copied to clipboard' : 'Clipboard blocked by the browser — spec is in the readout above';
    clearTimeout(copyBtn._t);
    copyBtn._t = setTimeout(() => { copyBtn.textContent = old; }, 1800);
  });

  render();

  window.KairoLab = {
    state: () => ({
      upper: UPPER[state.upper], sole: SOLE[state.sole],
      tex: state.tex, light: state.light,
      code: $('[data-code]', bench).textContent
    }),
    arrays: { UPPER, SOLE, TEXTURES, LIGHTS }
  };
})();
