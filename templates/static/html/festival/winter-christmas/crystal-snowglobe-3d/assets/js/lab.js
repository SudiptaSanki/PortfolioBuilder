/* ==========================================================================
   FROSTVALE — lab.js
   Sliders wired straight into the globe engine.
   ========================================================================== */
import { Snowglobe, THEMES } from './globe-core.js';

const PRESETS = {
  still: { theme: 'starlight', snowCount: 620, turbulence: 8, glassTint: 46, pedestalGlow: 26, name: 'Still Night' },
  cabin: { theme: 'cabin', snowCount: 1240, turbulence: 42, glassTint: 30, pedestalGlow: 50, name: "Santa's Cabin" },
  snowman: { theme: 'snowman', snowCount: 1600, turbulence: 58, glassTint: 16, pedestalGlow: 34, name: 'Snowman & Gifts' },
  starlight: { theme: 'starlight', snowCount: 900, turbulence: 24, glassTint: 24, pedestalGlow: 22, name: 'Midnight Starlight' },
  blizzard: { theme: 'snowman', snowCount: 2400, turbulence: 100, glassTint: 8, pedestalGlow: 30, name: 'Blizzard' },
  gold: { theme: 'gold', snowCount: 1850, turbulence: 50, glassTint: 86, pedestalGlow: 96, name: 'New Year Gold' }
};

const canvas = document.getElementById('lab-canvas');
const stage = document.getElementById('lab-stage');

const el = {
  turb: document.getElementById('p-turb'),
  snow: document.getElementById('p-snow'),
  tint: document.getElementById('p-tint'),
  glow: document.getElementById('p-glow'),
  oTurb: document.querySelector('[data-o-turb]'),
  oSnow: document.querySelector('[data-o-snow]'),
  oTint: document.querySelector('[data-o-tint]'),
  oGlow: document.querySelector('[data-o-glow]'),
  rSnow: document.querySelector('[data-r-snow]'),
  rTurb: document.querySelector('[data-r-turb]'),
  rStorm: document.querySelector('[data-r-storm]'),
  presetName: document.querySelector('[data-preset-name]'),
  themeName: document.querySelector('[data-theme-name]'),
  recipe: document.querySelector('[data-recipe]')
};

let globe = null;
try {
  globe = new Snowglobe(canvas, {
    snowCount: 1240,
    turbulence: 0.42,
    glassTint: 0.3,
    pedestalGlow: 0.5,
    theme: 'cabin',
    autoSpin: true
  });
} catch (err) {
  canvas.style.display = 'none';
  const note = document.createElement('p');
  note.className = 'mono';
  note.style.cssText = 'position:absolute;inset:45% 0 auto 0;text-align:center;color:#A79BBE;padding:0 2rem;line-height:1.8';
  note.textContent = 'The lab needs WebGL. The four numbers below still describe a weather.';
  stage.appendChild(note);
  console.error(err);
}

/* --------------------------------------------------------------- readouts */
function stormWord(v) {
  if (v < 20) return 'Still';
  if (v < 55) return 'Steady';
  if (v < 82) return 'Swirl';
  return 'Blizzard';
}

function setFill(range) {
  const min = Number(range.min);
  const max = Number(range.max);
  const val = Number(range.value);
  const pct = ((val - min) / (max - min)) * 100;
  range.style.setProperty('--fill', pct.toFixed(1) + '%');
}

function paint() {
  const turb = Number(el.turb.value);
  const snow = Number(el.snow.value);
  const tint = Number(el.tint.value);
  const glow = Number(el.glow.value);

  if (el.oTurb) el.oTurb.textContent = turb + '%';
  if (el.oSnow) el.oSnow.textContent = snow.toLocaleString('en-US');
  if (el.oTint) el.oTint.textContent = tint + '%';
  if (el.oGlow) el.oGlow.textContent = glow + '%';

  if (el.rSnow) el.rSnow.textContent = snow.toLocaleString('en-US');
  if (el.rTurb) el.rTurb.textContent = turb + '%';
  if (el.rStorm) el.rStorm.textContent = stormWord(turb);
  if (el.recipe) el.recipe.textContent = `Recipe · snow ${snow.toLocaleString('en-US')} · swirl ${turb} · tint ${tint} · glow ${glow}`;

  setFill(el.turb); setFill(el.snow); setFill(el.tint); setFill(el.glow);
}

if (globe) window.__globe = globe;

let snowTimer = 0;
function applyLive() {
  paint();
  if (!globe) return;
  globe.setParams({
    turbulence: Number(el.turb.value) / 100,
    glassTint: Number(el.tint.value) / 100,
    pedestalGlow: Number(el.glow.value) / 100
  });
  clearTimeout(snowTimer);
  snowTimer = setTimeout(() => {
    if (globe) globe.setParams({ snowCount: Number(el.snow.value) });
  }, 90);
}

[el.turb, el.snow, el.tint, el.glow].forEach((range) => {
  if (!range) return;
  range.addEventListener('input', applyLive);
});

/* ----------------------------------------------------------------- themes */
const themeButtons = Array.from(document.querySelectorAll('[data-lab-theme]'));
function applyTheme(key, name) {
  if (globe) globe.setTheme(key);
  themeButtons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.labTheme === key ? 'true' : 'false'));
  if (el.themeName) el.themeName.textContent = (THEMES[key] && THEMES[key].name) || key;
  if (el.presetName && name) el.presetName.textContent = name;
  if (!name) {
    document.querySelectorAll('[data-preset]').forEach((c) => c.setAttribute('aria-pressed', 'false'));
    if (el.presetName) el.presetName.textContent = 'Custom';
  }
}
themeButtons.forEach((btn) => {
  btn.addEventListener('click', () => applyTheme(btn.dataset.labTheme));
});

/* ---------------------------------------------------------------- presets */
function applyPreset(key) {
  const preset = PRESETS[key];
  if (!preset) return;
  el.turb.value = preset.turbulence;
  el.snow.value = preset.snowCount;
  el.tint.value = preset.glassTint;
  el.glow.value = preset.pedestalGlow;
  paint();
  if (globe) {
    globe.setParams({
      turbulence: preset.turbulence / 100,
      glassTint: preset.glassTint / 100,
      pedestalGlow: preset.pedestalGlow / 100,
      snowCount: preset.snowCount
    });
    globe.setTheme(preset.theme);
  }
  themeButtons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.labTheme === preset.theme ? 'true' : 'false'));
  if (el.themeName) el.themeName.textContent = THEMES[preset.theme] ? THEMES[preset.theme].name : preset.theme;
  if (el.presetName) el.presetName.textContent = preset.name;
  document.querySelectorAll('[data-preset]').forEach((c) => {
    c.setAttribute('aria-pressed', c.dataset.preset === key ? 'true' : 'false');
  });
}

document.querySelectorAll('[data-preset]').forEach((chip) => {
  chip.addEventListener('click', () => applyPreset(chip.dataset.preset));
});

/* ------------------------------------------------------------------ shake */
document.querySelectorAll('[data-lab-shake]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (globe) globe.shake();
    else if (window.Frostvale) window.Frostvale.audio.play('shake');
  });
});

document.querySelectorAll('[data-lab-reset]').forEach((btn) => {
  btn.addEventListener('click', () => applyPreset('still'));
});

/* ------------------------------------------------------------------ boot */
paint();

const params = new URLSearchParams(window.location.search);
const wanted = params.get('preset');
if (wanted && PRESETS[wanted]) applyPreset(wanted);
else if (wanted && THEMES[wanted]) applyTheme(wanted);
else {
  document.querySelectorAll('[data-preset]').forEach((c) => {
    c.setAttribute('aria-pressed', c.dataset.preset === 'cabin' ? 'true' : 'false');
  });
}
