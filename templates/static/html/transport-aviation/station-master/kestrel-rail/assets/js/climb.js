/* Kestrel Rail — the climb: a pour-filled elevation column driven by scroll. */

import { STATIONS } from '../data/line.js';

const BASE = 400;
const TOP = 2100;
const RANGE = TOP - BASE;

export function initClimb() {
  const section = document.querySelector('[data-climb]');
  if (!section) return;
  const fill = section.querySelector('[data-pour]');
  const train = section.querySelector('[data-pour-train]');
  const altEl = section.querySelector('[data-alt]');
  const noteEl = section.querySelector('[data-alt-note]');
  const pctEl = section.querySelector('[data-climb-pct]');
  const cue = section.querySelector('[data-climb-cue]');
  const list = section.querySelector('[data-climb-list]');
  const marks = section.querySelector('[data-pour-marks]');
  if (!fill || !altEl || !list) return;

  list.innerHTML = STATIONS.map((s, i) => `
    <li data-elev="${s.elev}">
      <span class="climb__st-i mono">${String(i + 1).padStart(2, '0')}</span>
      <span class="climb__st-name">${s.name}</span>
      <span class="climb__st-elev mono">${s.elev.toLocaleString('en-GB')} m</span>
    </li>`).join('');

  const wrap = section.querySelector('[data-pour-wrap]');
  if (wrap) {
    wrap.insertAdjacentHTML('beforeend', '<span class="pour__cap pour__cap--top"><span>Summit</span><span>2,100 m</span></span><span class="pour__cap pour__cap--bot"><span>Valley</span><span>412 m</span></span><span class="pour__read" data-pour-read>412 m</span>');
  }
  const read = section.querySelector('[data-pour-read]');

  if (marks) {
    marks.innerHTML = STATIONS.map((s) => `
      <span class="pour__mark ${s.major ? 'is-major' : ''}" style="bottom:${(((s.elev - BASE) / RANGE) * 100).toFixed(2)}%">
        <span>${s.major ? s.name : ''}</span>
      </span>`).join('') + `
      <span class="pour__mark pour__mark--snow" style="bottom:${(((1400 - BASE) / RANGE) * 100).toFixed(2)}%"><span>Snow line</span></span>`;
  }

  const items = [...list.querySelectorAll('li')];
  let current = -1;

  const update = () => {
    const rect = section.getBoundingClientRect();
    const span = section.offsetHeight - window.innerHeight;
    const p = span <= 0 ? 0 : Math.min(1, Math.max(0, -rect.top / span));

    const alt = Math.round(BASE + p * RANGE);
    altEl.textContent = alt.toLocaleString('en-GB');
    fill.style.height = `${(p * 100).toFixed(2)}%`;
    if (wrap) wrap.style.setProperty('--p', `${(p * 100).toFixed(2)}%`);
    if (train) train.style.bottom = `${(p * 100).toFixed(2)}%`;
    if (read) { read.style.bottom = `${(p * 100).toFixed(2)}%`; read.textContent = `${alt.toLocaleString('en-GB')} m`; }
    if (pctEl) pctEl.textContent = String(Math.round(p * 100));
    if (cue) cue.classList.toggle('is-off', p > 0.015);

    let idx = 0;
    for (let i = 0; i < STATIONS.length; i += 1) if (alt >= STATIONS[i].elev) idx = i;
    if (idx !== current) {
      current = idx;
      items.forEach((li, i) => {
        li.classList.toggle('is-past', i < idx);
        li.classList.toggle('is-now', i === idx);
      });
    }
    if (noteEl) {
      const s = STATIONS[idx];
      const temp = Math.round(4 - (s.elev - BASE) / 120);
      noteEl.textContent = p <= 0.005
        ? `Valley floor · ${temp} °C · clear of snow`
        : `${s.name} · ${s.elev.toLocaleString('en-GB')} m · ${temp} °C`;
    }
  };

  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', update);
  update();
}
