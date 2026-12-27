/*  UI controller: hero card, split-flap board, stops rail, station dock,
    express summary, résumé, gallery lightbox and the opt-in train sounds.  */

import './styles.css';
import { RailPlanet } from './planet.js';
import {
  person, stationList, about, education, experience, projects, skills, honors, gallery, express
} from './data.js';

const $ = (id) => document.getElementById(id);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ICONS = {
  home: '<path d="M4.5 10.5 12 4.5l7.5 6"/><path d="M6.5 9.5v9h11v-9"/><path d="M10 18.5v-5h4v5"/>',
  person: '<circle cx="12" cy="8.6" r="3.3"/><path d="M5.5 19.2c.7-3.4 3.2-5.2 6.5-5.2s5.8 1.8 6.5 5.2"/>',
  cap: '<path d="M3.4 9.4 12 5.6l8.6 3.8L12 13.2z"/><path d="M7 11.4v3.9c0 1.5 2.2 2.5 5 2.5s5-1 5-2.5v-3.9"/><path d="M20.4 9.6v4.2"/>',
  case: '<rect x="4" y="8" width="16" height="10.5" rx="2"/><path d="M9 8V6.2A1.7 1.7 0 0 1 10.7 4.5h2.6A1.7 1.7 0 0 1 15 6.2V8"/><path d="M4 12.4h16"/>',
  rocket: '<path d="M13.8 4.4c2.6.5 5 2.9 5.5 5.5l-6 6-4.9-4.9z"/><path d="m9.2 15.4-2.6 2.6"/><path d="M6.6 18c-1 1-2.6 1-2.6 1s0-1.6 1-2.6a1.7 1.7 0 0 1 2.4 0 1.7 1.7 0 0 1-.8 1.6z"/><circle cx="14.7" cy="9.3" r="1.4"/>',
  wrench: '<path d="M14.9 5.2a3.9 3.9 0 0 0 4.6 5.1l-8.2 8.2a2.2 2.2 0 0 1-3.1-3.1l8.2-8.2a3.9 3.9 0 0 0-1.5-2z"/><path d="M6.2 5.4l3.1 3.1"/>',
  trophy: '<path d="M8 4.5h8v3.2a4 4 0 0 1-8 0z"/><path d="M8 5.6H5.6v1.6A2.6 2.6 0 0 0 8.2 9.8M16 5.6h2.4v1.6a2.6 2.6 0 0 1-2.6 2.6"/><path d="M12 11.8v3.6M9 19.5h6l-.7-2.4H9.7z"/>',
  image: '<rect x="4" y="5.5" width="16" height="13" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m4.8 16.8 4.4-4 3.2 2.8 3-3.2 4 4.4"/>',
  mail: '<rect x="3.5" y="6.5" width="17" height="11" rx="2"/><path d="m4.4 7.6 7.6 5.6 7.6-5.6"/>',
  cab: '<path d="M4.5 15.5h15v-3a2 2 0 0 0-2-2h-11a2 2 0 0 0-2 2z"/><path d="M7 19h2M15 19h2M9 10.5V7h6v3.5"/>'
};

/* ----------------------------------------------------------------- app state */

const state = {
  phase: 'intro',
  index: 0,
  visited: new Set([0]),
  dockOpen: false,
  sound: false,
  hintShown: false,
  lightboxIndex: 0
};

let rail = null;

/* --------------------------------------------------------------------- boot */

function boot() {
  buildStops();
  buildHero();
  buildBoard();
  buildExpress();
  buildResume();
  bindChrome();
  bindDock();
  bindGallery();
  bindKeys();

  rail = new RailPlanet({
    canvas: $('scene'),
    stationNames: stationList.map((s) => s.name),
    reducedMotion
  });
  rail.onSelect = (i) => {
    if (state.phase === 'intro') startRide(i); else travelTo(i);
  };
  rail.onDepart = (to, from) => {
    state.index = to;
    closeDock();
    updateBoard();
    updateStops();
    if (state.sound) chime(0.5);
  };
  rail.onArrive = (i) => handleArrive(i);
  rail.onPass = (i) => {
    state.index = i;
    state.visited.add(i);
    updateBoard();
    updateStops();
    if (state.sound) chime(0.35);
  };
  window.__rail = rail;
  window.addEventListener('resize', () => { syncDockSpace(); });
  document.body.dataset.ready = 'true';
}

/* ---------------------------------------------------------------- hero card */

function buildHero() {
  $('heroIntro').textContent = person.tagline;
  const list = $('heroLinks');
  list.innerHTML = '';
  person.links.forEach((link) => {
    const li = document.createElement('li');
    if (link.kind === 'resume') {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = link.label;
      b.addEventListener('click', () => openSheet('resume'));
      li.append(b);
    } else {
      const a = document.createElement('a');
      a.href = link.href;
      a.textContent = link.label;
      if (link.href.startsWith('http')) { a.target = '_blank'; a.rel = 'noreferrer noopener'; }
      li.append(a);
    }
    list.append(li);
  });
  $('rideBtn').addEventListener('click', () => startRide(0));
  $('expressBtn').addEventListener('click', () => openSheet('express'));
}

function handleArrive(i) {
  state.index = i;
  state.visited.add(i);
  updateBoard();
  updateStops();
  openDock(i);
  if (state.sound) chime(1);
  showHintOnce();
}

function startRide(i) {
  if (state.phase === 'ride') { travelTo(i); return; }
  state.phase = 'ride';
  const hero = $('hero');
  hero.classList.add('is-out');
  setTimeout(() => { hero.hidden = true; }, 520);
  $('board').hidden = false;
  $('stops').hidden = false;
  document.documentElement.style.setProperty('--dock-space', '0px');
  state.index = i;
  updateStops();
  if (i === 0) {
    rail.setActiveStation(0, true);
    rail.focusStation(0, false);
    handleArrive(0);
  } else {
    rail.travelTo(i);
  }
}

/* ------------------------------------------------------------ stops rail UI */

function buildStops() {
  const list = $('stopList');
  list.innerHTML = '';
  stationList.forEach((s, i) => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'stop';
    b.dataset.station = String(i);
    b.setAttribute('aria-label', s.name);
    b.title = s.name;
    b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[s.icon] || ICONS.home}</svg><span class="stop__dot" data-lit="false"></span>`;
    b.addEventListener('click', () => {
      if (state.phase === 'intro') startRide(i); else travelTo(i);
    });
    li.append(b);
    list.append(li);
  });
  $('cabBtn').addEventListener('click', () => {
    if (state.phase === 'intro') startRide(state.index);
    toggleCab();
  });
  $('loopBtn').addEventListener('click', () => {
    if (state.phase === 'intro') startRide(state.index);
    enterCab();
  });
  $('resetBtn').addEventListener('click', resetJourney);
  updateStops();
}

function updateStops() {
  [...$('stopList').children].forEach((li, i) => {
    const b = li.firstElementChild;
    const active = i === state.index;
    b.setAttribute('aria-current', active ? 'true' : 'false');
    b.setAttribute('aria-label', active ? `${stationList[i].name}, you are here` : stationList[i].name);
    b.querySelector('.stop__dot').dataset.lit = state.visited.has(i) ? 'true' : 'false';
  });
  const cab = $('cabBtn');
  cab.setAttribute('aria-pressed', rail && rail.cabMode ? 'true' : 'false');
  cab.setAttribute('aria-label', rail && rail.cabMode ? 'Leave the cab' : "Driver's seat");
  cab.title = rail && rail.cabMode ? 'Leave the cab' : "Driver's seat";
}

function travelTo(i) {
  if (state.phase === 'intro') { startRide(i); return; }
  if (rail.cabMode) {
    rail.cabMode = false;
    updateStops();
  }
  state.index = i;
  rail.travelTo(i);
  updateStops();
}

function toggleCab() {
  if (!rail) return;
  if (rail.cabMode) {
    rail.setCab(false);
    updateStops();
    updateBoard();
    openDock(state.index);
  } else {
    enterCab();
  }
}

function enterCab() {
  if (!rail) return;
  rail.setCab(true);
  closeDock();
  updateStops();
  updateBoard();
  hideHint();
}

function resetJourney() {
  if (!rail) return;
  closeDock();
  closeAllSheets();
  rail.cabMode = false;
  state.phase = 'intro';
  state.index = 0;
  state.visited = new Set([0]);
  const hero = $('hero');
  hero.hidden = false;
  requestAnimationFrame(() => hero.classList.remove('is-out'));
  $('board').hidden = true;
  $('stops').hidden = true;
  updateStops();
  rail.overview(false);
  hideHint();
}

/* --------------------------------------------------------- departure board */

const BOARD_CELLS = 12;

function buildBoard() {
  ['nowCells', 'nextCells'].forEach((id) => {
    const box = $(id);
    box.innerHTML = '';
    for (let i = 0; i < BOARD_CELLS; i += 1) {
      const cell = document.createElement('span');
      cell.className = 'cell';
      const flap = document.createElement('span');
      flap.className = 'cell__flap';
      flap.textContent = ' ';
      cell.append(flap);
      box.append(cell);
    }
  });
  $('boardPrev').addEventListener('click', () => travelTo(prevIndex(state.index)));
  $('boardNext').addEventListener('click', () => travelTo(nextIndex(state.index)));
}

function padText(text) {
  const t = text.toUpperCase().replace(/\s+/g, ' ').trim();
  return t.padEnd(BOARD_CELLS, ' ').slice(0, BOARD_CELLS);
}

function writeCells(id, text, animate = true) {
  const cells = $(id).children;
  const target = padText(text);
  [...cells].forEach((cell, i) => {
    const flap = cell.firstElementChild;
    const ch = target[i];
    if (flap.textContent === ch) return;
    if (!animate || reducedMotion) { flap.textContent = ch; return; }
    const delay = i * 0.03;
    cell.style.setProperty('--d', `${delay}s`);
    cell.classList.remove('is-flipping');
    void cell.offsetWidth;
    cell.classList.add('is-flipping');
    window.setTimeout(() => { flap.textContent = ch; }, (delay + 0.12) * 1000);
    window.setTimeout(() => cell.classList.remove('is-flipping'), (delay + 0.3) * 1000);
  });
}

function updateBoard() {
  if (!rail) return;
  const total = stationList.length;
  const currentName = stationList[state.index].name;
  let nowText;
  let nextText;
  if (rail.travelling) {
    nowText = 'Departing';
    nextText = stationList[state.index].name;
  } else {
    nowText = currentName;
    nextText = stationList[nextIndex(state.index)].name;
  }
  writeCells('nowCells', nowText);
  writeCells('nextCells', nextText);
  const status = rail.travelling
    ? `Departing for ${stationList[state.index].name}`
    : `Arrived at ${currentName}, platform ${stationList[state.index].platform}`;
  $('boardStatus').textContent = status;
  $('boardPrev').setAttribute('aria-label', `Previous stop: ${stationList[prevIndex(state.index)].name}`);
  $('boardNext').setAttribute('aria-label', `Next stop: ${stationList[nextIndex(state.index)].name}`);
}

const nextIndex = (i) => (i + 1) % stationList.length;
const prevIndex = (i) => (i - 1 + stationList.length) % stationList.length;

/* -------------------------------------------------------------- station dock */

function bindDock() {
  $('closeBtn').addEventListener('click', closeDock);
  $('continueBtn').addEventListener('click', () => travelTo(nextIndex(state.index)));
  $('dockHandle').addEventListener('click', () => {
    const el = $('dock');
    const expanded = el.classList.toggle('is-expanded');
    el.style.setProperty('--sheet', expanded ? '82dvh' : '46dvh');
    document.body.classList.toggle('dock-tall', expanded);
  });
  dockDrag();
}

function dockDrag() {
  const handle = $('dockHandle');
  const dock = $('dock');
  let startY = 0;
  let startH = 0;
  let dragging = false;

  const down = (e) => {
    if (window.innerWidth > 767) return;
    dragging = true;
    startY = e.clientY;
    startH = dock.getBoundingClientRect().height;
    dock.classList.add('is-dragging');
    handle.setPointerCapture?.(e.pointerId);
  };
  const move = (e) => {
    if (!dragging) return;
    const dy = startY - e.clientY;
    const h = Math.max(window.innerHeight * 0.22, Math.min(window.innerHeight * 0.9, startH + dy));
    dock.style.setProperty('--sheet', `${Math.round(h)}px`);
  };
  const up = () => {
    if (!dragging) return;
    dragging = false;
    dock.classList.remove('is-dragging');
    const h = dock.getBoundingClientRect().height;
    const snap = h > window.innerHeight * 0.62 ? '82dvh' : '46dvh';
    dock.style.setProperty('--sheet', snap);
  };
  handle.addEventListener('pointerdown', down);
  window.addEventListener('pointermove', move, { passive: true });
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', up);
}

function dockSpace() {
  const landscape = window.matchMedia('(orientation: landscape) and (max-height: 520px)').matches;
  if (window.innerWidth > 900) return '488px';
  if (landscape) return '444px';
  return '0px';
}

function syncDockSpace() {
  document.documentElement.style.setProperty('--dock-space', state.dockOpen ? dockSpace() : '0px');
}

function openDock(i) {
  const station = stationList[i];
  $('dockTitle').textContent = station.name;
  $('dockPlatform').textContent = `Platform ${station.platform}`;
  $('dockBody').innerHTML = renderStation(station.id);
  $('dockBody').scrollTop = 0;
  $('continueBtn').innerHTML = `Continue journey to ${stationList[nextIndex(i)].name} <span class="btn-arrow" aria-hidden="true"></span>`;
  const dock = $('dock');
  dock.hidden = false;
  state.dockOpen = true;
  document.body.classList.add('dock-open');
  if (dock.classList.contains('is-expanded')) document.body.classList.add('dock-tall');
  syncDockSpace();
  bindStationActions();
}

function closeDock() {
  $('dock').hidden = true;
  state.dockOpen = false;
  document.body.classList.remove('dock-open', 'dock-tall');
  document.documentElement.style.setProperty('--dock-space', '0px');
}

function bindStationActions() {
  $('dockBody').querySelectorAll('[data-goto]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = stationList.findIndex((s) => s.id === el.dataset.goto);
      if (idx >= 0) travelTo(idx);
    });
  });
  $('dockBody').querySelectorAll('[data-express]').forEach((el) => {
    el.addEventListener('click', () => openSheet('express'));
  });
  $('dockBody').querySelectorAll('[data-photo]').forEach((el) => {
    el.addEventListener('click', () => openLightbox(Number(el.dataset.photo)));
  });
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function renderStation(id) {
  if (id === 'home') {
    return `<div class="station">
      <p class="station__lead">${esc(person.role)}</p>
      <p>${esc(person.tagline)}</p>
      <p>Use the departure board, the stops along the bottom, the arrow keys, or tap a building on the planet to travel.</p>
      <p><button class="btn btn--ghost btn--sm" type="button" data-express>Express: 30-second version</button></p>
      <ul class="station__chips">
        ${person.links.map((l) => l.href
          ? `<li><a class="textlink" href="${esc(l.href)}"${l.href.startsWith('http') ? ' target="_blank" rel="noreferrer noopener"' : ''}>${esc(l.label)}</a></li>`
          : `<li>Résumé in the top-left pill</li>`).join('')}
      </ul>
      <p class="station__note">${esc(person.home)}</p>
    </div>`;
  }
  if (id === 'about') {
    return `<div class="station">
      <p class="station__lead">${esc(about.intro)}</p>
      <p>${esc(about.body)}</p>
      <dl class="station__facts">
        ${about.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}
      </dl>
      <h4>Away from work</h4>
      <ul class="station__chips">${about.interests.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <h4>How I work</h4>
      ${about.principles.map(([t, d]) => `<div class="station__card"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}
    </div>`;
  }
  if (id === 'education') {
    return `<div class="station">
      <p class="station__lead">Formal training in the parts of computing that have deadlines: distributed systems, signals and measurement.</p>
      ${education.map((e) => `<div class="station__card">
        <h3>${esc(e.school)}</h3>
        <p class="meta">${esc(e.degree)}</p>
        <p>${esc(e.period)} · ${esc(e.place)}</p>
        <p>${esc(e.notes)}</p>
        <ul class="station__scores">${e.scores.map(([k, v]) => `<li><b>${esc(v)}</b>${esc(k)}</li>`).join('')}</ul>
      </div>`).join('')}
    </div>`;
  }
  if (id === 'experience') {
    return `<div class="station">
      <p class="station__lead">Six years of work, in the order it happened. Each card keeps the short version on top.</p>
      ${experience.map((e) => `<div class="station__card">
        <h3>${esc(e.company)}</h3>
        <p class="meta">${esc(e.role)}</p>
        <p>${esc(e.period)} · ${esc(e.place)}</p>
        <p>${esc(e.summary)}</p>
        <div class="station__metrics">${e.results.map((r) => `<div class="station__metric"><b>${esc(r)}</b></div>`).join('')}</div>
        <details>
          <summary>Read the detail</summary>
          <h4>What I did</h4>
          <ul>${e.what.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>
          <h4>Stack</h4>
          <ul class="station__chips">${e.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        </details>
      </div>`).join('')}
      <p class="station__note">Projects that grew out of this work live at the Projects station.</p>
    </div>`;
  }
  if (id === 'projects') {
    return `<div class="station">
      <p class="station__lead">Four things I built and can explain end to end, with the numbers I would defend in a review.</p>
      ${projects.map((p) => `<div class="station__card" id="project-${esc(p.id)}">
        <h3>${esc(p.title)}</h3>
        <p class="meta">${esc(p.meta)}</p>
        <p>${esc(p.summary)}</p>
        <div class="station__metrics">${p.results.map(([k, v]) => `<div class="station__metric"><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join('')}</div>
        <details>
          <summary>Read the case</summary>
          <h4>Context</h4>
          <p>${esc(p.context)}</p>
          <h4>My part</h4>
          <p>${esc(p.role)}</p>
          <h4>What I built</h4>
          <ul>${p.what.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>
          <h4>Stack</h4>
          <ul class="station__chips">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
          <p class="station__note">${esc(p.note)}</p>
        </details>
      </div>`).join('')}
      <p class="station__note">The grid work is described at the Experience station; the freight model came out of a conversation on a night train.</p>
    </div>`;
  }
  if (id === 'skills') {
    return `<div class="station">
      <p class="station__lead">The tools I reach for, grouped by the kind of problem rather than by vendor.</p>
      ${skills.map((g) => `<div class="station__card">
        <h3>${esc(g.group)}</h3>
        <ul class="station__chips">${g.items.map(([name, used]) => `<li title="Used in: ${esc(used)}">${esc(name)}</li>`).join('')}</ul>
        <p class="station__note">${esc(g.items.filter((i) => i[1]).slice(0, 3).map((i) => `${i[0]} — ${i[1]}`).join(' · '))}</p>
      </div>`).join('')}
      <p class="station__note">Hover or long-press a chip to see where it was used. Everything listed appears in a project or role on this planet.</p>
    </div>`;
  }
  if (id === 'honors') {
    return `<div class="station">
      <p class="station__lead">A short list: one prize, a talk, a scholarship I turned down, and the coaching I still do on Tuesdays.</p>
      ${honors.map((h) => `<div class="station__card">
        <h3>${esc(h.title)}</h3>
        <p class="meta">${esc(h.org)} · ${esc(h.year)}</p>
        <p>${esc(h.detail)}</p>
      </div>`).join('')}
    </div>`;
  }
  if (id === 'gallery') {
    return `<div class="station">
      <p class="station__lead">Photographs from the places the trains go. Click one to see it full size.</p>
      <ul class="station__gallery">
        ${gallery.map((g, i) => `<li><button type="button" data-photo="${i}" aria-label="Open photo: ${esc(g.title)}">
          <img src="${esc(g.src)}" alt="${esc(g.title)}" loading="lazy" decoding="async" width="900" height="675" />
        </button></li>`).join('')}
      </ul>
      <p class="station__note">Free-licence photography from Pexels, used under the Pexels licence.</p>
    </div>`;
  }
  return `<div class="station">
    <p class="station__lead">The line ends here, which makes it a good place to write.</p>
    <dl class="station__facts">
      <dt>Email</dt><dd><a class="textlink" href="mailto:${esc(person.email)}">${esc(person.email)}</a></dd>
      <dt>Elsewhere</dt><dd><a class="textlink" href="https://www.linkedin.com/in/nadia-lindqvist" target="_blank" rel="noreferrer noopener">LinkedIn</a> · <a class="textlink" href="https://github.com/nadia-lindqvist" target="_blank" rel="noreferrer noopener">GitHub</a></dd>
      <dt>Résumé</dt><dd>The top-left pill opens it, ready to print.</dd>
      <dt>Based</dt><dd>${esc(person.home)}</dd>
    </dl>
    <p>I answer email within a couple of days. If you are writing about a system with a hard clock in it — telemetry, matching, timing, capacity — say what the number has to be and I will tell you honestly whether I am the right person.</p>
    <p class="station__note">Open to contract work from March; full-time conversations welcome sooner.</p>
  </div>`;
}

/* ----------------------------------------------------------------- overlays */

function buildExpress() {
  $('expressLede').textContent = express.oneLiner;
  $('expressBody').innerHTML = `<div class="express">
    <p class="express__headline">${esc(express.headline)}</p>
    <p class="express__one">${esc(express.closing)}</p>
    <dl class="express__list">
      ${express.highlights.map(([k, v]) => `<div class="express__row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
    </dl>
  </div>`;
  const jumps = $('expressJumps');
  jumps.innerHTML = '';
  stationList.slice(1).forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = s.name;
    b.addEventListener('click', () => {
      closeAllSheets();
      if (state.phase === 'intro') startRide(i + 1); else travelTo(i + 1);
    });
    jumps.append(b);
  });
  $('expressClose').addEventListener('click', () => closeSheet('express'));
  $('expressPrint').addEventListener('click', () => window.print());
}

function buildResume() {
  const roles = experience.map((e) => `<div class="resume__role">
      <b>${esc(e.role)} · ${esc(e.company)}</b>
      <em>${esc(e.period)} · ${esc(e.place)}</em>
      <span>${esc(e.summary)}</span>
    </div>`).join('');
  const edu = education.map((e) => `<div class="resume__role">
      <b>${esc(e.degree)}</b>
      <em>${esc(e.period)} · ${esc(e.school)}, ${esc(e.place)}</em>
      <span>${esc(e.notes)}</span>
    </div>`).join('');
  const proj = projects.map((p) => `<div class="resume__role">
      <b>${esc(p.title)}</b>
      <em>${esc(p.meta)}</em>
      <span>${esc(p.summary)}</span>
    </div>`).join('');
  $('resumeBody').innerHTML = `
    <div class="resume">
      <p class="express__one">${esc(person.tagline)} Based in ${esc(person.home)}. ${esc(person.email)}</p>
      <section class="resume__section"><h3>Experience</h3>${roles}</section>
      <section class="resume__section"><h3>Projects</h3>${proj}</section>
      <section class="resume__section"><h3>Education</h3>${edu}</section>
      <section class="resume__section"><h3>Skills</h3>
        ${skills.map((g) => `<div class="resume__role"><b>${esc(g.group)}</b><span>${esc(g.items.map((i) => i[0]).join(' · '))}</span></div>`).join('')}
      </section>
      <section class="resume__section"><h3>Honors &amp; leadership</h3>
        ${honors.map((h) => `<div class="resume__role"><b>${esc(h.title)}</b><em>${esc(h.org)} · ${esc(h.year)}</em></div>`).join('')}
      </section>
    </div>`;
  $('resumeClose').addEventListener('click', () => closeSheet('resume'));
  $('resumePrint').addEventListener('click', () => window.print());
}

function openSheet(id) {
  const el = $(id);
  el.hidden = false;
  document.body.classList.add('is-scroll');
  const btn = el.querySelector('.sheet__tools .btn');
  if (btn) btn.focus({ preventScroll: true });
}

function closeSheet(id) {
  $(id).hidden = true;
  if ($('express').hidden && $('resume').hidden) document.body.classList.remove('is-scroll');
}

function closeAllSheets() {
  ['express', 'resume'].forEach((id) => { $(id).hidden = true; });
  $('lightbox').hidden = true;
  document.body.classList.remove('is-scroll');
}

/* ----------------------------------------------------------------- lightbox */

function bindGallery() {
  $('lightboxClose').addEventListener('click', closeLightbox);
  $('lightboxPrev').addEventListener('click', () => stepLightbox(-1));
  $('lightboxNext').addEventListener('click', () => stepLightbox(1));
  $('lightbox').addEventListener('click', (e) => {
    if (e.target === $('lightbox')) closeLightbox();
  });
}

function openLightbox(i) {
  state.lightboxIndex = i;
  const item = gallery[i];
  const img = $('lightboxImg');
  img.src = item.full;
  img.alt = item.title;
  $('lightboxTitle').textContent = item.title;
  $('lightboxCaption').textContent = item.caption;
  $('lightbox').hidden = false;
  document.body.classList.add('is-scroll');
  $('lightboxClose').focus({ preventScroll: true });
}

function stepLightbox(dir) {
  const i = (state.lightboxIndex + dir + gallery.length) % gallery.length;
  openLightbox(i);
}

function closeLightbox() {
  $('lightbox').hidden = true;
  if ($('express').hidden && $('resume').hidden) document.body.classList.remove('is-scroll');
}

/* -------------------------------------------------------------------- chrome */

function bindChrome() {
  $('contactPill').addEventListener('click', () => {
    if (state.phase === 'intro') startRide(8); else travelTo(8);
  });
  $('resumePill').addEventListener('click', () => openSheet('resume'));
  $('soundPill').addEventListener('click', toggleSound);
}

function bindKeys() {
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!$('lightbox').hidden) { closeLightbox(); return; }
      if (!$('express').hidden) { closeSheet('express'); return; }
      if (!$('resume').hidden) { closeSheet('resume'); return; }
      if (state.dockOpen) { closeDock(); return; }
      if (rail && rail.cabMode) { toggleCab(); }
      return;
    }
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    if (state.phase === 'intro') { startRide(e.key === 'ArrowRight' ? 1 : stationList.length - 1); return; }
    const target = e.key === 'ArrowRight' ? nextIndex(state.index) : prevIndex(state.index);
    e.preventDefault();
    travelTo(target);
  });
}

function showHintOnce() {
  if (state.hintShown) return;
  state.hintShown = true;
  const hint = $('hint');
  hint.hidden = false;
  window.setTimeout(hideHint, 9000);
}

function hideHint() {
  const hint = $('hint');
  if (hint.hidden) return;
  hint.classList.add('is-out');
  window.setTimeout(() => { hint.hidden = true; }, 700);
}

/* --------------------------------------------------------------------- audio */

let audioCtx = null;
let masterGain = null;
let ambience = null;

function ensureAudio() {
  if (audioCtx) return audioCtx;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  audioCtx = new Ctx();
  masterGain = audioCtx.createGain();
  masterGain.gain.value = 0.3;
  masterGain.connect(audioCtx.destination);
  return audioCtx;
}

function chime(volume = 1) {
  if (!audioCtx || !state.sound) return;
  const now = audioCtx.currentTime;
  [784, 1174.7].forEach((freq, k) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, now + k * 0.06);
    gain.gain.exponentialRampToValueAtTime(0.16 * volume, now + k * 0.06 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + k * 0.06 + 0.85);
    osc.connect(gain).connect(masterGain);
    osc.start(now + k * 0.06);
    osc.stop(now + k * 0.06 + 0.95);
  });
}

function startAmbience() {
  if (!audioCtx || ambience) return;
  const length = audioCtx.sampleRate * 4;
  const buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.2;
  }
  const src = audioCtx.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 320;
  const gain = audioCtx.createGain();
  gain.gain.value = 0.16;
  src.connect(filter).connect(gain).connect(masterGain);
  src.start();
  ambience = { src, gain };
}

function stopAmbience() {
  if (!ambience) return;
  try { ambience.src.stop(); } catch (err) { /* already stopped */ }
  ambience = null;
}

function toggleSound() {
  const btn = $('soundPill');
  state.sound = !state.sound;
  btn.setAttribute('aria-pressed', state.sound ? 'true' : 'false');
  btn.setAttribute('aria-label', state.sound ? 'Turn off the train sounds' : 'Turn on the train sounds');
  if (state.sound) {
    ensureAudio();
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    startAmbience();
    chime(0.8);
  } else {
    stopAmbience();
  }
}

/* --------------------------------------------------------------------- start */

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
