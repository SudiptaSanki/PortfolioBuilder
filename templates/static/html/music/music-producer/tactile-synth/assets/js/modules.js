/* Tactile Synth — modules page: sixteen floating cutout parts, bench, revisions. */

import { boot, $, $$, clamp, toast, reduceMotion } from './site.js';

boot();

/* ============================================================
   Part drawings — each is a physical object with a transparent
   background, drawn in a 200 × 200 box.
   ============================================================ */

const defs = (id) => `
  <defs>
    <linearGradient id="${id}-metal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#E4E8EC"/><stop offset=".45" stop-color="#C3C9D1"/>
      <stop offset=".72" stop-color="#AEB5BF"/><stop offset="1" stop-color="#CDD2D9"/>
    </linearGradient>
    <radialGradient id="${id}-top" cx=".36" cy=".26" r=".86">
      <stop offset="0" stop-color="#F6F8FA"/><stop offset=".55" stop-color="#C9CFD6"/><stop offset="1" stop-color="#9EA5AF"/>
    </radialGradient>
    <radialGradient id="${id}-hole" cx=".38" cy=".3" r=".8">
      <stop offset="0" stop-color="#3c4148"/><stop offset=".55" stop-color="#14171a"/><stop offset="1" stop-color="#05070a"/>
    </radialGradient>
    <linearGradient id="${id}-dark" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3a3f46"/><stop offset=".5" stop-color="#23262b"/><stop offset="1" stop-color="#14161a"/>
    </linearGradient>
  </defs>`;

const wrap = (id, inner, label) =>
  `<svg viewBox="0 0 200 200" role="img" aria-label="${label}">${defs(id)}${inner}</svg>`;

const knob = (id, rot = -38, ticks = 22, r = 62) => {
  const ring = Array.from({ length: ticks }, (_, i) => {
    const a = (i / ticks) * Math.PI * 2;
    return `<path d="M${(100 + Math.cos(a) * (r + 6)).toFixed(1)} ${(100 + Math.sin(a) * (r + 6)).toFixed(1)}L${(100 + Math.cos(a) * (r + 14)).toFixed(1)} ${(100 + Math.sin(a) * (r + 14)).toFixed(1)}" stroke="#7c828b" stroke-width="1.8" stroke-opacity=".55" stroke-linecap="round"/>`;
  }).join('');
  return `
    ${ring}
    <circle cx="100" cy="100" r="${r}" fill="url(#${id}-dark)"/>
    <circle cx="100" cy="96" r="${r - 8}" fill="url(#${id}-top)"/>
    <circle cx="100" cy="96" r="${r - 8}" fill="none" stroke="#fff" stroke-opacity=".35"/>
    <g transform="rotate(${rot} 100 96)"><path d="M100 ${96 - r * 0.2}V${96 - r * 0.72}" stroke="#84CC16" stroke-width="5" stroke-linecap="round"/></g>`;
};

const fader = (id, y = 50, horiz = false) => {
  const body = `
    <rect x="82" y="26" width="36" height="148" rx="8" fill="url(#${id}-metal)"/>
    <rect x="82" y="26" width="36" height="148" rx="8" fill="none" stroke="#7c828b" stroke-opacity=".5"/>
    <rect x="96" y="40" width="8" height="120" rx="4" fill="#14161a" opacity=".8"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M124 ${44 + i * 14}h10" stroke="#6f757e" stroke-width="1.4" stroke-opacity=".6"/>`).join('')}
    <g>
      <rect x="66" y="${y}" width="68" height="34" rx="5" fill="url(#${id}-dark)"/>
      <rect x="66" y="${y}" width="68" height="34" rx="5" fill="none" stroke="#0c0e10" stroke-opacity=".5"/>
      <path d="M66 ${y + 17}h68" stroke="#84CC16" stroke-width="3" stroke-opacity=".9"/>
      <path d="M70 ${y + 5}h60" stroke="#fff" stroke-opacity=".18"/>
    </g>`;
  return horiz ? `<g transform="rotate(90 100 100)">${body}</g>` : body;
};

const jack = (id, cable = false) => `
  <circle cx="100" cy="100" r="62" fill="url(#${id}-metal)"/>
  <circle cx="100" cy="100" r="62" fill="none" stroke="#7c828b" stroke-opacity=".55" stroke-width="2"/>
  ${Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2 + 0.3;
    return `<circle cx="${(100 + Math.cos(a) * 48).toFixed(1)}" cy="${(100 + Math.sin(a) * 48).toFixed(1)}" r="4" fill="#8d949d"/>`;
  }).join('')}
  <circle cx="100" cy="100" r="30" fill="url(#${id}-hole)"/>
  <circle cx="100" cy="100" r="13" fill="#05070a"/>
  <circle cx="100" cy="100" r="30" fill="none" stroke="#dfe3e8" stroke-opacity=".35"/>
  <path d="M84 84a24 24 0 0 1 22-6" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="3" stroke-linecap="round"/>
  ${cable ? `<path d="M100 100c26 26 22 46 6 62s-34 4-30-16" fill="none" stroke="#2b2f35" stroke-width="9" stroke-linecap="round"/>
  <path d="M100 100c26 26 22 46 6 62s-34 4-30-16" fill="none" stroke="#4a5058" stroke-width="3" stroke-linecap="round"/>` : ''}`;

const pad = (id, hot = false) => `
  <rect x="34" y="52" width="132" height="104" rx="12" fill="${hot ? '#4d7c0f' : '#8e949d'}"/>
  <rect x="34" y="44" width="132" height="104" rx="12" fill="${hot ? '#84CC16' : 'url(#' + id + '-metal)'}"/>
  <rect x="34" y="44" width="132" height="104" rx="12" fill="none" stroke="#fff" stroke-opacity=".35"/>
  <path d="M46 56h108" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>
  <circle cx="100" cy="96" r="16" fill="${hot ? '#26340b' : '#2b3036'}" opacity="${hot ? .55 : .8}"/>
  <path d="M100 88v16M92 96h16" stroke="#E9EBEE" stroke-width="3" stroke-linecap="round" opacity="${hot ? .8 : .55}"/>`;

const leds = (id) => `
  <rect x="22" y="52" width="156" height="104" rx="10" fill="url(#${id}-dark)"/>
  <rect x="22" y="52" width="156" height="104" rx="10" fill="none" stroke="#4c525a" stroke-opacity=".7"/>
  ${Array.from({ length: 24 }, (_, i) => {
    const c = i % 8, r = Math.floor(i / 8);
    const lit = [0, 2, 5, 9, 12, 15, 18, 20, 23].includes(i);
    return `<circle cx="${36 + c * 18.5}" cy="${70 + r * 22}" r="5.4" fill="${lit ? '#84CC16' : '#3a4047'}"/>`;
  }).join('')}
  <text x="100" y="146" text-anchor="middle" font-family="var(--mono)" font-size="9" fill="#E9EBEE" fill-opacity=".45" letter-spacing="2">STEPS 1—24</text>`;

const din = (id) => `
  <circle cx="100" cy="102" r="64" fill="url(#${id}-metal)"/>
  <circle cx="100" cy="102" r="64" fill="none" stroke="#7c828b" stroke-opacity=".5" stroke-width="2"/>
  <circle cx="100" cy="102" r="46" fill="url(#${id}-hole)"/>
  ${[[100, 74], [126, 92], [116, 122], [84, 122], [74, 92]].map(([x, y]) =>
    `<circle cx="${x}" cy="${y}" r="7" fill="#C3C9D1"/><circle cx="${x}" cy="${y}" r="3.4" fill="#0c0e10"/>`).join('')}
  <text x="100" y="182" text-anchor="middle" font-family="var(--mono)" font-size="9" fill="#4A4E57" letter-spacing="1.6">DIN 5</text>`;

const adsr = (id) => `
  <rect x="18" y="58" width="164" height="96" rx="10" fill="url(#${id}-dark)"/>
  <rect x="18" y="58" width="164" height="96" rx="10" fill="none" stroke="#4c525a" stroke-opacity=".7"/>
  <rect x="26" y="66" width="148" height="66" rx="5" fill="#0b0f11"/>
  <path d="M34 122V92l30-22 34 6 28 34 30 2" fill="none" stroke="#A3E635" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M34 122V92l30-22 34 6 28 34 30 2v10H34z" fill="#84CC16" fill-opacity=".12"/>
  <g font-family="var(--mono)" font-size="7.5" fill="#84CC16" fill-opacity=".55">
    <text x="36" y="116">A</text><text x="64" y="80">D</text><text x="100" y="76">S</text><text x="130" y="106">R</text>
  </g>
  <text x="100" y="148" text-anchor="middle" font-family="var(--mono)" font-size="8.5" fill="#E9EBEE" fill-opacity=".45" letter-spacing="1.6">ENVELOPE · 1.2 s</text>`;

const tank = (id) => `
  <rect x="14" y="58" width="172" height="92" rx="8" fill="url(#${id}-dark)"/>
  <rect x="14" y="58" width="172" height="92" rx="8" fill="none" stroke="#7c828b" stroke-opacity=".45"/>
  ${[0, 1, 2].map((i) => {
    const y = 74 + i * 26;
    return `<path d="M26 ${y}h14l6-7 8 14 8-14 8 14 8-14 8 14 8-14 8 14 8-14 8 14 8-14 8 14 8-14 6 7h14" fill="none" stroke="#b6bcc4" stroke-width="2.2" stroke-opacity=".8"/>`;
  }).join('')}
  ${[22, 178].map((x) => `<circle cx="${x}" cy="104" r="7" fill="#C3C9D1"/><circle cx="${x}" cy="104" r="3" fill="#3a3f46"/>`).join('')}
  <text x="100" y="164" text-anchor="middle" font-family="var(--mono)" font-size="8.5" fill="#E9EBEE" fill-opacity=".4" letter-spacing="1.4">SPRING TANK</text>`;

const steps = (id) => `
  <rect x="8" y="66" width="184" height="76" rx="9" fill="url(#${id}-metal)"/>
  <rect x="8" y="66" width="184" height="76" rx="9" fill="none" stroke="#7c828b" stroke-opacity=".5"/>
  ${Array.from({ length: 8 }, (_, i) => {
    const lit = i === 2;
    return `<rect x="${18 + i * 21}" y="84" width="15" height="26" rx="3" fill="${lit ? '#84CC16' : '#24272c'}"/>
      <rect x="${18 + i * 21}" y="84" width="15" height="26" rx="3" fill="none" stroke="#0d0f11" stroke-opacity=".4"/>
      <text x="${25.5 + i * 21}" y="128" text-anchor="middle" font-family="var(--mono)" font-size="7.5" fill="#3E434B" fill-opacity=".6">${i + 1}</text>`;
  }).join('')}`;

const ribbon = (id) => `
  <rect x="6" y="82" width="188" height="42" rx="8" fill="#14161a"/>
  <rect x="6" y="82" width="188" height="42" rx="8" fill="none" stroke="#4c525a"/>
  <rect x="14" y="90" width="172" height="26" rx="4" fill="url(#${id}-ribbon)"/>
  <circle cx="132" cy="103" r="9" fill="#E9EBEE" opacity=".85"/>
  <circle cx="132" cy="103" r="17" fill="#E9EBEE" opacity=".14"/>
  <text x="100" y="150" text-anchor="middle" font-family="var(--mono)" font-size="8.5" fill="#4A4E57" letter-spacing="1.4">RIBBON · 240 mm</text>`;

const cell = (id) => `
  <rect x="16" y="76" width="168" height="52" rx="24" fill="url(#${id}-dark)"/>
  <rect x="16" y="76" width="168" height="52" rx="24" fill="none" stroke="#4c525a"/>
  <rect x="64" y="76" width="58" height="52" fill="#84CC16" fill-opacity=".92"/>
  <text x="93" y="108" text-anchor="middle" font-family="var(--mono)" font-size="10" font-weight="700" fill="#26340b" letter-spacing="1">2600</text>
  <rect x="182" y="88" width="14" height="28" rx="6" fill="url(#${id}-metal)"/>
  <text x="100" y="150" text-anchor="middle" font-family="var(--mono)" font-size="8.5" fill="#4A4E57" letter-spacing="1.6">CELL 3.7 V</text>`;

const toggle = (id) => `
  <rect x="64" y="96" width="72" height="56" rx="8" fill="url(#${id}-metal)"/>
  <rect x="64" y="96" width="72" height="56" rx="8" fill="none" stroke="#7c828b" stroke-opacity=".55"/>
  <circle cx="100" cy="124" r="18" fill="#14161a" opacity=".8"/>
  <path d="M100 124 128 74" stroke="#C3C9D1" stroke-width="13" stroke-linecap="round"/>
  <path d="M100 124 128 74" stroke="#E9EBEE" stroke-width="5" stroke-linecap="round" opacity=".8"/>
  <circle cx="128" cy="72" r="8" fill="#84CC16"/>`;

const screenChip = (id) => `
  <rect x="24" y="56" width="152" height="104" rx="10" fill="url(#${id}-dark)"/>
  <rect x="24" y="56" width="152" height="104" rx="10" fill="none" stroke="#4c525a"/>
  <rect x="34" y="66" width="132" height="72" rx="5" fill="#0b0f11"/>
  <path d="M42 104c10-26 18 22 28-6s18 26 30-4 20 22 30-8 16 16 26 2" fill="none" stroke="#A3E635" stroke-width="2.2"/>
  <text x="100" y="152" text-anchor="middle" font-family="var(--mono)" font-size="8.5" fill="#E9EBEE" fill-opacity=".42" letter-spacing="1.6">2.4 in · 128 × 64</text>`;

/* ============================================================
   The sixteen modules
   ============================================================ */

const MODULES = [
  { id: 'osc', name: 'OSC-1 · Dual VCO', kind: 'source', type: 'Sound source', price: 129,
    svg: (id) => knob(id, -38, 22), vb: '200',
    copy: 'Two analogue oscillators with sync and a four-octave range. Tracks 1 V/oct over six octaves before it drifts a cent.', specs: [['Outputs', '2 × 3.5 mm'], ['Range', 'C0 — C8'], ['Sync', 'Hard + soft']] },
  { id: 'vcf', name: 'VCF-4 · Ladder filter', kind: 'filter', type: 'Filter', price: 149,
    svg: (id) => knob(id, 32, 26, 58), vb: '200',
    copy: 'A 24 dB ladder with a clean top and a dirty bottom. Self-oscillates above 3 o’clock, which is where most of our patches live.', specs: [['Slope', '12 / 24 dB'], ['Inputs', '2'], ['Drive', '+18 dB']] },
  { id: 'vca', name: 'VCA-2 · Amplifier', kind: 'utility', type: 'Utility', price: 89,
    svg: (id) => fader(id, 62), vb: '200',
    copy: 'Linear and exponential response on one fader. It closes to silence in 4 ms, so it doubles as a clean gate.', specs: [['Response', 'Lin / Exp'], ['Headroom', '+22 dBu'], ['Crosstalk', '−96 dB']] },
  { id: 'drm', name: 'DRM-8 · Drum voice', kind: 'drum', type: 'Drum', price: 109,
    svg: (id) => pad(id, true), vb: '200',
    copy: 'One pad, one voice, one knob for body. Tuned for kick and tom work; the pitch envelope goes long enough for 808 tails.', specs: [['Voices', '1'], ['Pitch env', '0.1 — 2 s'], ['Pads', 'Velocity']] },
  { id: 'seq', name: 'SEQ-6 · Sequencer', kind: 'utility', type: 'Sequencer', price: 169,
    svg: (id) => steps(id), vb: '200',
    copy: 'Eight steps, ratchets and a swing control that goes further than it should. Saves with the patch.', specs: [['Steps', '8'], ['Clock', 'Internal / ext'], ['Memory', '8 patterns']] },
  { id: 'lfo', name: 'LFO-3 · Low frequency', kind: 'source', type: 'Modulation', price: 79,
    svg: (id) => knob(id, 96, 18, 54), vb: '200',
    copy: 'Triangle, square and a random step mode. Runs from 0.02 Hz to 240 Hz, so it can also be a wonky oscillator.', specs: [['Range', '0.02 — 240 Hz'], ['Shapes', '3 + random'], ['Sync', 'Clock divide']] },
  { id: 'env', name: 'ENV-2 · Envelope', kind: 'utility', type: 'Modulation', price: 95,
    svg: (id) => adsr(id), vb: '200',
    copy: 'Four stages, one screen, no menu. The loop mode turns it into a slow shape generator for long, drifting pads.', specs: [['Stages', 'A D S R'], ['Time', '0.5 ms — 8 s'], ['Loop', 'Yes']] },
  { id: 'mix', name: 'MIX-4 · Mixer', kind: 'utility', type: 'Utility', price: 119,
    svg: (id) => `<g>${fader(id, 44)}<g transform="translate(58 0) scale(.92 1)">${fader(id, 78)}</g></g>`, vb: '200',
    copy: 'Four channels, two buses. The mute switches are the physical kind that click, because a mute you cannot feel is a guess.', specs: [['Channels', '4'], ['Buses', '2'], ['Mute', 'Latching']] },
  { id: 'fx', name: 'FX-1 · Spring tank', kind: 'filter', type: 'Effect', price: 189,
    svg: (id) => tank(id), vb: '200',
    copy: 'Two real springs, 168 mm, mounted so the case never touches them. It hums when you hit the desk, on purpose.', specs: [['Tank', '2 spring'], ['Decay', '2.4 s'], ['Tone', 'Dark / bright']] },
  { id: 'mid', name: 'MID-1 · MIDI interface', kind: 'utility', type: 'Utility', price: 99,
    svg: (id) => din(id), vb: '200',
    copy: 'TRS-A and DIN in one part, with a through that stays clean past 12 devices. USB-C class compliant on the other edge.', specs: [['Ports', 'In / out / thru'], ['Standard', 'TRS-A DIN'], ['USB', 'Class compliant']] },
  { id: 'pwr', name: 'PWR-1 · Power input', kind: 'utility', type: 'Utility', price: 59,
    svg: (id) => jack(id), vb: '200',
    copy: '9 V centre-negative with reverse protection and a switch that actually breaks the cell. Cobalt ring means it is live.', specs: [['Input', '9 V DC'], ['Battery', '3.7 V cell'], ['Protection', 'Reverse + fuse']] },
  { id: 'pch', name: 'PCH-4 · Patch bay', kind: 'utility', type: 'Utility', price: 89,
    svg: (id) => jack(id, true), vb: '200',
    copy: 'Four jacks, normalised apart until you patch them. Brass sleeves, so they still grip after a thousand shows.', specs: [['Jacks', '4 × 3.5 mm'], ['Sleeves', 'Brass'], ['Normals', 'Break']] },
  { id: 'led', name: 'LED-1 · LED matrix', kind: 'source', type: 'Display', price: 69,
    svg: (id) => leds(id), vb: '200',
    copy: 'Twenty-four LEDs behind a smoked window. It shows the sequencer, the clock and how much headroom is left before clipping.', specs: [['LEDs', '24'], ['Window', 'Smoked PMMA'], ['Brightness', 'Auto']] },
  { id: 'tap', name: 'TAP-1 · Tempo pad', kind: 'drum', type: 'Performance', price: 74,
    svg: (id) => pad(id, false), vb: '200',
    copy: 'A big pad that reads tap tempo, fills and mutes. It sits under the right hand where a thumb already wants to be.', specs: [['Size', '74 mm'], ['Force', '45 — 67 g'], ['Functions', '3']] },
  { id: 'rib', name: 'RIB-1 · Ribbon', kind: 'source', type: 'Performance', price: 84,
    svg: (id) => ribbon(id), vb: '200',
    copy: 'A 240 mm ribbon for pitch and anything else you patch it to. Position and pressure are separate outputs.', specs: [['Length', '240 mm'], ['Outputs', '2'], ['Response', 'Linear']] },
  { id: 'bat', name: 'BAT-2 · Battery bay', kind: 'utility', type: 'Power', price: 129,
    svg: (id) => cell(id), vb: '200',
    copy: 'A bay that takes the 18650 cell without tools, with a latch that will outlive the hinge on a laptop.', specs: [['Cell', '18650'], ['Runtime', '18.4 h'], ['Charge', 'USB-C 15 W']] }
];

/* ---------- render ---------- */

const field = $('[data-field]');
const emptyState = $('[data-empty]');
const countEl = $('[data-field-count]');

function renderField() {
  if (!field) return;
  field.innerHTML = MODULES.map((m, i) => `
    <article class="part-item" data-kind="${m.kind}" data-id="${m.id}" data-name="${m.name.toLowerCase()} ${m.type.toLowerCase()}">
      <div class="part-obj" aria-hidden="true">${wrap('m' + i, m.svg('m' + i), m.name)}</div>
      <div class="part-meta">
        <span class="part-name">${m.name}</span>
        <span class="part-type">${m.type}</span>
        <span class="part-price">€${m.price}</span>
      </div>
      <button class="part-open" type="button" data-open-part="${m.id}" aria-label="Open ${m.name}"></button>
    </article>`).join('');
}
renderField();

let filterKind = 'all';
let query = '';

function applyFilter() {
  const items = $$('.part-item', field);
  let shown = 0;
  items.forEach((el) => {
    const okKind = filterKind === 'all' || el.dataset.kind === filterKind;
    const okText = !query || el.dataset.name.includes(query);
    const on = okKind && okText;
    el.dataset.off = on ? 'false' : 'true';
    if (on) shown++;
  });
  if (countEl) countEl.textContent = shown === 16 ? '16' : `${shown} / 16`;
  if (emptyState) emptyState.dataset.show = shown === 0 ? 'true' : 'false';
  if (field) field.style.display = shown === 0 ? 'none' : '';
}

$$('[data-kind-chip]').forEach((chip) => {
  chip.addEventListener('click', () => {
    filterKind = chip.dataset.kindChip;
    $$('[data-kind-chip]').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    applyFilter();
  });
});

const search = $('[data-search]');
if (search) {
  search.addEventListener('input', () => { query = search.value.trim().toLowerCase(); applyFilter(); });
}
$('[data-clear-empty]')?.addEventListener('click', () => {
  filterKind = 'all'; query = '';
  if (search) search.value = '';
  $$('[data-kind-chip]').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.kindChip === 'all')));
  applyFilter();
  field?.scrollIntoView({ block: 'start', behavior: reduceMotion() ? 'auto' : 'smooth' });
});

/* ---------- modal ---------- */

const modal = $('[data-modal]');
let lastFocused = null;

function openPart(id) {
  const m = MODULES.find((x) => x.id === id);
  if (!m || !modal) return;
  lastFocused = document.activeElement;
  modal.querySelector('[data-modal-body]').innerHTML = `
    <div class="modal-obj" aria-hidden="true">${wrap('d' + m.id, m.svg('d' + m.id), m.name)}</div>
    <h3 id="modal-title">${m.name}</h3>
    <div class="m-type">${m.type} · rev C · made in Rotterdam</div>
    <p>${m.copy}</p>
    <dl class="modal-specs">${m.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <div class="modal-actions">
      <span class="modal-price">€${m.price} · fits any Field Six</span>
      <button class="btn btn--sm" type="button" data-add="${m.id}">Add to panel</button>
      <button class="btn btn--sm btn--ghost" type="button" data-close-modal>Keep looking</button>
    </div>`;
  modal.dataset.open = 'true';
  modal.setAttribute('aria-hidden', 'false');
  document.body.dataset.locked = 'true';
  modal.querySelector('[data-close-modal]')?.focus({ preventScroll: true });
}
function closePart() {
  if (!modal || modal.dataset.open !== 'true') return;
  modal.dataset.open = 'false';
  modal.setAttribute('aria-hidden', 'true');
  delete document.body.dataset.locked;
  lastFocused?.focus?.({ preventScroll: true });
}

document.addEventListener('click', (e) => {
  const openBtn = e.target.closest('[data-open-part]');
  if (openBtn) { openPart(openBtn.dataset.openPart); return; }
  if (e.target.closest('[data-close-modal]')) { closePart(); return; }
  const addBtn = e.target.closest('[data-add]');
  if (addBtn) {
    const m = MODULES.find((x) => x.id === addBtn.dataset.add);
    addBtn.textContent = 'Added';
    addBtn.disabled = true;
    toast({ title: `${m.name} added`, msg: `Panel build · €${m.price} · you can remove it in the builder` });
    return;
  }
  if (modal && e.target === modal) closePart();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closePart();
  if (e.key === 'Tab' && modal?.dataset.open === 'true') {
    const items = [...modal.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])')].filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ============================================================
   Bench — high-pass width and voice count
   ============================================================ */

const curve = $('[data-curve]');
const hpSlider = $('[data-hp]');
const voiceSlider = $('[data-voices-range]');
const voices = $$('[data-voice-bar]');

function drawCurve() {
  if (!curve) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = curve.clientWidth, h = curve.clientHeight;
  if (!w || !h) return;
  curve.width = w * dpr; curve.height = h * dpr;
  const ctx = curve.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const hp = Number(hpSlider?.value ?? 40) / 100;
  const pad = 26;
  const x0 = pad, y0 = pad * 0.7, gw = w - pad * 1.4, gh = h - pad * 1.5;

  ctx.strokeStyle = 'rgba(233,235,238,.10)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 6; i++) {
    const x = x0 + (gw / 6) * i;
    ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + gh); ctx.stroke();
  }
  for (let i = 0; i <= 4; i++) {
    const y = y0 + (gh / 4) * i;
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + gw, y); ctx.stroke();
  }

  const hpX = x0 + gw * (0.05 + hp * 0.72);
  ctx.fillStyle = 'rgba(59,130,246,.18)';
  ctx.fillRect(x0, y0, hpX - x0, gh);

  ctx.beginPath();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = '#A3E635';
  for (let i = 0; i <= gw; i++) {
    const f = i / gw;
    const lo = 1 / (1 + Math.exp(-(f - (0.05 + hp * 0.72)) * 30));
    const hi = 1 / (1 + Math.exp((f - 0.9) * 30));
    const v = clamp(lo * hi, 0, 1);
    const y = y0 + gh * (0.92 - v * 0.8);
    if (i === 0) ctx.moveTo(x0 + i, y); else ctx.lineTo(x0 + i, y);
  }
  ctx.stroke();

  ctx.fillStyle = 'rgba(233,235,238,.45)';
  ctx.font = '10px "Commit Mono", monospace';
  ctx.fillText('20 Hz', x0 - 4, h - 6);
  ctx.fillText('20 kHz', x0 + gw - 34, h - 6);
  const cut = Math.round(20 * Math.pow(1000, 0.05 + hp * 0.72));
  if (hpSlider) $('[data-hp-out]').textContent = cut >= 1000 ? (cut / 1000).toFixed(1) + ' kHz' : cut + ' Hz';
}

function paintRange(el) {
  if (!el) return;
  const min = Number(el.min), max = Number(el.max), v = Number(el.value);
  el.style.setProperty('--fill', (((v - min) / (max - min)) * 100).toFixed(1) + '%');
}

hpSlider?.addEventListener('input', () => { paintRange(hpSlider); drawCurve(); });
voiceSlider?.addEventListener('input', () => {
  paintRange(voiceSlider);
  const n = Number(voiceSlider.value);
  voices.forEach((v, i) => { v.dataset.on = i < n ? 'true' : 'false'; });
  const out = $('[data-voices-out]');
  if (out) out.textContent = `${n} voice${n === 1 ? '' : 's'}`;
});
paintRange(hpSlider); paintRange(voiceSlider);
drawCurve();
window.addEventListener('resize', () => { clearTimeout(window.__cT); window.__cT = setTimeout(drawCurve, 180); });

/* ============================================================
   Panel revisions — pagination
   ============================================================ */

const REVISIONS = [
  { id: 'rev C · 3.2', name: 'Ladder bias correction', note: 'Filter self-oscillates 40 cents lower, pads stay in tune.', date: '02 Dec 2026' },
  { id: 'rev C · 3.1', name: 'Pad velocity curve', note: 'Softer bottom, four new curves in the menu.', date: '18 Nov 2026' },
  { id: 'rev C · 3.0', name: 'Board respin', note: 'Two layers to four, shorter traces, less hiss at full gain.', date: '29 Oct 2026' },
  { id: 'rev B · 2.9', name: 'Cell latch', note: 'Stronger spring; the bay no longer opens in a bag.', date: '07 Oct 2026' },
  { id: 'rev B · 2.8', name: 'MIDI thru buffer', note: 'Twelve devices in a chain without dropped clock.', date: '21 Sep 2026' },
  { id: 'rev B · 2.7', name: 'Knob detents', note: 'Twelve steps on the master, none on the filters.', date: '02 Sep 2026' },
  { id: 'rev A · 2.6', name: 'Speaker grille', note: 'Perforated plate replaces the mesh insert.', date: '14 Aug 2026' },
  { id: 'rev A · 2.5', name: 'Jack sleeves', note: 'Brass instead of nickel; they grip for longer.', date: '30 Jul 2026' },
  { id: 'rev A · 2.4', name: 'First run', note: 'Forty instruments, all numbered by hand.', date: '11 Jul 2026' }
];
const PER_PAGE = 3;
let revPage = 0;
const revList = $('[data-rev-list]');
const revPageLabel = $('[data-rev-page]');

function renderRevisions() {
  if (!revList) return;
  const total = Math.ceil(REVISIONS.length / PER_PAGE);
  const slice = REVISIONS.slice(revPage * PER_PAGE, revPage * PER_PAGE + PER_PAGE);
  revList.innerHTML = slice.map((r) => `
    <div class="rev-row">
      <span class="rev-id">${r.id}</span>
      <span class="rev-name">${r.name}<span>${r.note}</span></span>
      <span class="rev-date">${r.date}</span>
    </div>`).join('');
  if (revPageLabel) revPageLabel.textContent = `Page ${revPage + 1} of ${total}`;
  $$('[data-rev-num]').forEach((b) => b.setAttribute('aria-current', String(Number(b.dataset.revNum) === revPage)));
  const prev = $('[data-rev-prev]'), next = $('[data-rev-next]');
  if (prev) prev.disabled = revPage === 0;
  if (next) next.disabled = revPage >= total - 1;
}
$$('[data-rev-num]').forEach((b) => b.addEventListener('click', () => { revPage = Number(b.dataset.revNum); renderRevisions(); }));
$('[data-rev-prev]')?.addEventListener('click', () => { if (revPage > 0) { revPage--; renderRevisions(); } });
$('[data-rev-next]')?.addEventListener('click', () => { if (revPage < Math.ceil(REVISIONS.length / PER_PAGE) - 1) { revPage++; renderRevisions(); } });
renderRevisions();

/* ============================================================
   Module drops — skeleton then content
   ============================================================ */

const DROPS = [
  { tag: 'Module · source', name: 'OSC-2 · Wavetable VCO', note: 'Ships 14 Jan · €159' },
  { tag: 'Module · effect', name: 'FX-2 · Tape delay', note: 'Prototype 6 · €199' },
  { tag: 'Firmware', name: '2.5.0 · patch morph', note: 'Beta list · free' }
];
const dropList = $('[data-drop-list]');
function loadDrops() {
  if (!dropList) return;
  dropList.innerHTML = Array.from({ length: 3 }, () => `
    <div class="drop-row">
      <span class="sk sk--t"></span>
      <span class="sk sk--n"></span>
      <span class="sk sk--s"></span>
    </div>`).join('');
  setTimeout(() => {
    dropList.innerHTML = DROPS.map((d) => `
      <div class="drop-row">
        <span class="d-tag">${d.tag}</span>
        <span>${d.name}</span>
        <span class="d-note">${d.note}</span>
      </div>`).join('');
  }, 1250);
}
loadDrops();
$('[data-drop-reload]')?.addEventListener('click', loadDrops);
