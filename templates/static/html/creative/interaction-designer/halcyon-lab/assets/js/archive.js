/* Archive — plates, dossier inspector, ASCII view, heat map. */
import { initSite } from './site.js';
import { PROJECTS, paintScene, fitCanvas } from './art.js';
import { HalftonePlate } from './halftone.js';
import { renderAsciiInto } from './ascii.js';
import { HeatMap } from './heatmap.js';

initSite();

const platesEl = document.querySelector('[data-plates]');
const plates = [];
let current = 0;
let asciiOn = false;

const refs = {
  wrap: document.querySelector('[data-ascii-wrap]'),
  canvas: document.querySelector('[data-inspector-canvas]'),
  pre: document.querySelector('[data-ascii-pre]'),
  name: document.querySelector('[data-i-name]'),
  year: document.querySelector('[data-i-year]'),
  blurb: document.querySelector('[data-i-blurb]'),
  discipline: document.querySelector('[data-i-discipline]'),
  scope: document.querySelector('[data-i-scope]'),
  result: document.querySelector('[data-i-result]')
};

function buildPlates() {
  PROJECTS.forEach((p, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'plate';
    btn.setAttribute('aria-label', `${p.name}, ${p.discipline}, ${p.year}`);
    const canvas = document.createElement('canvas');
    canvas.className = 'plate-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    const body = document.createElement('div');
    body.className = 'plate-body';
    body.innerHTML = `<span><span class="plate-name">${p.name}</span><span class="plate-desc">${p.discipline}</span></span><span class="plate-year">${p.year}</span>`;
    btn.appendChild(canvas);
    btn.appendChild(body);
    btn.addEventListener('click', () => select(i));
    platesEl.appendChild(btn);
    plates.push({ btn, canvas, project: p });

    requestAnimationFrame(() => {
      const halftone = new HalftonePlate(canvas, p);
      btn._halftone = halftone;
    });
  });
}

function paintInspector(p) {
  if (!refs.canvas) return;
  const { ctx, w, h } = fitCanvas(refs.canvas, 1.7);
  paintScene(ctx, w, h, p);
  if (asciiOn && refs.pre) {
    renderAsciiInto(refs.pre, p);
  }
}

function select(i) {
  current = (i + PROJECTS.length) % PROJECTS.length;
  const p = PROJECTS[current];
  plates.forEach((pl, idx) => {
    pl.btn.setAttribute('aria-current', idx === current ? 'true' : 'false');
  });
  refs.name.textContent = p.name;
  refs.year.textContent = p.year;
  refs.blurb.textContent = p.blurb;
  refs.discipline.textContent = p.discipline;
  refs.scope.textContent = p.scope;
  refs.result.textContent = p.result;
  paintInspector(p);
}

if (platesEl) {
  buildPlates();
  select(0);
}

const asciiBtn = document.querySelector('[data-ascii-toggle]');
const asciiLabel = document.querySelector('[data-ascii-label]');
if (asciiBtn && refs.wrap) {
  asciiBtn.addEventListener('click', () => {
    asciiOn = !asciiOn;
    asciiBtn.setAttribute('aria-pressed', String(asciiOn));
    refs.wrap.classList.toggle('ascii-on', asciiOn);
    if (asciiLabel) asciiLabel.textContent = asciiOn ? 'Graphic inspector' : 'ASCII inspector';
    if (asciiOn) renderAsciiInto(refs.pre, PROJECTS[current]);
  });
}

const heatBtn = document.querySelector('[data-heat-toggle]');
const heatReadout = document.querySelector('[data-heat-readout]');
if (heatBtn) {
  const heat = new HeatMap({
    buttons: [heatBtn],
    readouts: heatReadout ? [heatReadout] : []
  });
  window.__halcyon = { heat, select, plates };
  const next = document.querySelector('[data-next]');
  if (next) {
    next.addEventListener('click', () => select(current + 1));
    const onKey = (e) => {
      if (e.key === 'ArrowRight' && document.activeElement === next) {
        select(current + 1);
      }
    };
    next.addEventListener('keydown', onKey);
  }
}

window.addEventListener('resize', () => {
  if (refs.canvas) paintInspector(PROJECTS[current]);
  if (asciiOn && refs.pre) renderAsciiInto(refs.pre, PROJECTS[current]);
});

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    if (refs.canvas) paintInspector(PROJECTS[current]);
  });
}
