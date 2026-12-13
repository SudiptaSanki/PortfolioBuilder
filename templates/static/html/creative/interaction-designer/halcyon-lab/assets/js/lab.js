/* Lab — six bays, real sliders, one reset. */
import { initSite, reduceMotion } from './site.js';
import { PROJECTS, SEASONS, paintScene, fitCanvas } from './art.js';
import { SeasonField } from './seasons.js';
import { GalaxyReveal } from './galaxy.js';
import { SkyTear } from './skytear.js';
import { renderAsciiInto } from './ascii.js';
import { HeatMap } from './heatmap.js';
import { Pond } from './pond.js';

initSite();
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const out = (name, value) => {
  const el = $(`[data-out="${name}"]`);
  if (el) el.textContent = value;
};

/* ---------- 1. Season swap ---------- */
const seasonCanvas = $('[data-season-canvas]');
const seasonField = seasonCanvas
  ? new SeasonField(seasonCanvas, { season: 'winter', density: 1, wind: 0 })
  : null;
const seasonName = $('[data-season-name]');
const seasonWord = $('[data-season-word]');
const seasonNote = $('[data-season-note]');

function setSeason(name) {
  if (!SEASONS[name]) return;
  document.documentElement.dataset.season = name;
  if (seasonField) seasonField.setSeason(name);
  if (seasonName) seasonName.textContent = name;
  if (seasonWord) seasonWord.textContent = SEASONS[name].label;
  if (seasonNote) seasonNote.textContent = SEASONS[name].note;
  $$('[data-season-set]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.seasonSet === name));
  });
}
setSeason('winter');

$$('[data-season-set]').forEach((btn) => {
  btn.addEventListener('click', () => setSeason(btn.dataset.seasonSet));
});

const densitySlider = $('[data-season-density]');
const windSlider = $('[data-season-wind]');
if (densitySlider && seasonField) {
  densitySlider.addEventListener('input', () => {
    seasonField.setDensity(Number(densitySlider.value));
    out('season-density', Math.round(Number(densitySlider.value) * 100) + '%');
  });
}
if (windSlider && seasonField) {
  windSlider.addEventListener('input', () => {
    const v = Number(windSlider.value);
    seasonField.setWind(v);
    out('season-wind', v.toFixed(2).replace(/0$/, '').replace(/\.$/, '') || '0');
  });
}

/* ---------- 2. Galaxy ---------- */
const galaxyCanvas = $('[data-lab-galaxy]');
const galaxy = galaxyCanvas ? new GalaxyReveal(galaxyCanvas, { stars: 150 }) : null;
const starSlider = $('[data-galaxy-stars]');
const radiusSlider = $('[data-galaxy-radius]');
const speedSlider = $('[data-galaxy-speed]');

if (starSlider && galaxy) {
  starSlider.addEventListener('input', () => {
    galaxy.setStars(Number(starSlider.value));
    out('galaxy-stars', starSlider.value);
  });
}
if (radiusSlider && galaxy) {
  radiusSlider.addEventListener('input', () => {
    galaxy.setRadius(Number(radiusSlider.value));
    out('galaxy-radius', Number(radiusSlider.value).toFixed(2));
    if (reduceMotion) galaxy.draw();
  });
}
if (speedSlider && galaxy) {
  speedSlider.addEventListener('input', () => {
    galaxy.setSpeed(Number(speedSlider.value));
    out('galaxy-speed', Number(speedSlider.value).toFixed(1));
  });
}

/* ---------- 3. Sky tear ---------- */
const tearSeamSlider = $('[data-tear-seam]');
const tearRoot = $('[data-tear-mini]');
const tear = tearRoot
  ? new SkyTear(tearRoot, {
      initial: 0.58,
      hoverSeam: 0.72,
      onChange: (seam) => {
        const val = Math.round(seam * 100);
        if (tearSeamSlider && Number(tearSeamSlider.value) !== val) tearSeamSlider.value = String(val);
        out('tear-seam', `${val}%`);
      }
    })
  : null;

if (tearSeamSlider && tear) {
  tearSeamSlider.addEventListener('input', () => {
    tear.setSeam(Number(tearSeamSlider.value) / 100);
  });
}

/* ---------- 4. ASCII ---------- */
const asciiPre = $('[data-lab-ascii]');
let specIndex = 0;
let asciiInvert = false;
const asciiDensity = $('[data-ascii-density]');

function paintAscii() {
  if (!asciiPre) return;
  renderAsciiInto(asciiPre, PROJECTS[specIndex], {
    cols: asciiDensity ? Number(asciiDensity.value) : 150,
    invert: asciiInvert
  });
}

$$('[data-spec]').forEach((btn) => {
  btn.addEventListener('click', () => {
    specIndex = Number(btn.dataset.spec);
    $$('[data-spec]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    paintAscii();
  });
});
if (asciiDensity) {
  asciiDensity.addEventListener('input', () => {
    out('ascii-density', `${asciiDensity.value} cols`);
    paintAscii();
  });
}
const asciiInvertBtn = $('[data-ascii-invert]');
if (asciiInvertBtn) {
  asciiInvertBtn.addEventListener('click', () => {
    asciiInvert = !asciiInvert;
    asciiInvertBtn.setAttribute('aria-pressed', String(asciiInvert));
    paintAscii();
  });
}

/* ---------- 5. Heat map ---------- */
const heatBtn = $('[data-heat-toggle]');
const heatReadout = $('[data-heat-readout]');
const heatBig = $('[data-heat-big]');
const heatHint = $('[data-heat-hint]');
const heatArt = $('[data-heat-art]');
if (heatArt) {
  const { ctx, w, h } = fitCanvas(heatArt, 1.5);
  paintScene(ctx, w, h, PROJECTS[4]);
}
let heat = null;
if (heatBtn) {
  heat = new HeatMap({
    buttons: [heatBtn],
    readouts: heatReadout ? [heatReadout] : []
  });
  heatBtn.addEventListener('click', () => {
    const on = heat.enabled;
    if (heatBig) heatBig.textContent = on ? 'Tracking heat' : 'Heat is off';
    if (heatBig) heatBig.style.color = on ? 'var(--teal)' : 'var(--muted)';
    if (heatHint) heatHint.textContent = on ? 'Move anywhere on the page' : 'Turn it on, then move';
  });
}

/* ---------- 6. Pond ---------- */
const pondCanvas = $('[data-lab-pond]');
const pond = pondCanvas ? new Pond(pondCanvas, { count: 12, speed: 1, seed: 404 }) : null;
const countSlider = $('[data-pond-count]');
const pondSpeed = $('[data-pond-speed]');
if (countSlider && pond) {
  countSlider.addEventListener('input', () => {
    pond.setCount(Number(countSlider.value));
    out('pond-count', countSlider.value);
  });
}
if (pondSpeed && pond) {
  pondSpeed.addEventListener('input', () => {
    pond.setSpeed(Number(pondSpeed.value));
    out('pond-speed', `${Number(pondSpeed.value).toFixed(1)}×`);
  });
}
$$('[data-pond-feed]').forEach((b) => b.addEventListener('click', () => pond && pond.feed()));
$$('[data-pond-stir]').forEach((b) => b.addEventListener('click', () => pond && pond.stir()));

/* ---------- Global reset ---------- */
const resetAll = $('[data-reset-all]');
if (resetAll) {
  resetAll.addEventListener('click', () => {
    setSeason('winter');
    if (densitySlider) { densitySlider.value = '1'; }
    if (windSlider) { windSlider.value = '0'; }
    if (seasonField) { seasonField.setDensity(1); seasonField.setWind(0); }
    out('season-density', '100%');
    out('season-wind', '0');

    if (galaxy) galaxy.reset();
    if (starSlider) starSlider.value = '150';
    if (radiusSlider) radiusSlider.value = '1';
    if (speedSlider) speedSlider.value = '1';
    out('galaxy-stars', '150');
    out('galaxy-radius', '1.00');
    out('galaxy-speed', '1.0');
    if (galaxy) galaxy.draw();

    if (tear) tear.reset();
    if (tearSeamSlider) tearSeamSlider.value = '58';
    out('tear-seam', '58%');

    specIndex = 0;
    asciiInvert = false;
    if (asciiDensity) asciiDensity.value = '150';
    if (asciiInvertBtn) asciiInvertBtn.setAttribute('aria-pressed', 'false');
    $$('[data-spec]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.spec === '0')));
    out('ascii-density', '150 cols');
    paintAscii();

    if (heat) {
      heat.toggle(false);
      heat.reset();
      if (heatBig) { heatBig.textContent = 'Heat is off'; heatBig.style.color = 'var(--muted)'; }
      if (heatHint) heatHint.textContent = 'Turn it on, then move';
    }

    if (pond) { if (countSlider) countSlider.value = '12'; if (pondSpeed) pondSpeed.value = '1'; pond.setCount(12); pond.setSpeed(1); pond.reset(); }
    out('pond-count', '12');
    out('pond-speed', '1.0×');
  });
}

/* ---------- first paint / resize ---------- */
function firstPaint() {
  paintAscii();
  if (galaxy && reduceMotion) galaxy.draw();
}
requestAnimationFrame(firstPaint);
window.addEventListener('resize', () => {
  if (asciiPre) paintAscii();
});
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => { paintAscii(); });
}

window.__halcyon = { seasonField, galaxy, tear, heat, pond, setSeason, paintAscii };
