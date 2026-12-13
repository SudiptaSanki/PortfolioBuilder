/* Kaltenberg Cableway — one script for four pages.
   Everything is hook-guarded: a page only runs the module whose hooks exist. */

import { CUTOUTS, META } from './cutouts.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const fmt = (n) => new Intl.NumberFormat('en-CH').format(Math.round(n));
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ------------------------------------------------------------------ toasts */
const toastHost = document.createElement('div');
toastHost.className = 'toasts';
toastHost.setAttribute('role', 'status');
toastHost.setAttribute('aria-live', 'polite');
document.body.appendChild(toastHost);

function toast({ title, body = '', kind = 'info', ms = 4600 }) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.dataset.kind = kind;
  el.innerHTML = `<span class="ic"></span><div class="txt"><b>${title}</b>${body ? `<p>${body}</p>` : ''}</div>
    <button type="button" aria-label="Dismiss notification">
      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" stroke-width="1.5"/></svg>
    </button>`;
  const close = () => {
    el.classList.remove('is-on');
    setTimeout(() => el.remove(), 320);
  };
  el.querySelector('button').addEventListener('click', close);
  toastHost.appendChild(el);
  while (toastHost.children.length > 3) toastHost.firstElementChild.remove();
  requestAnimationFrame(() => el.classList.add('is-on'));
  setTimeout(close, ms);
  return el;
}
window.kaltenbergToast = toast;

/* ------------------------------------------------------------------- audio */
class AlpineAudio {
  constructor() {
    this.ctx = null; this.master = null; this.wind = null; this.on = false; this.timer = null; this.autoTimer = null;
  }
  build() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    this.ctx = new Ctx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.0001;
    this.master.connect(this.ctx.destination);

    // brown-ish noise for the wind
    const len = this.ctx.sampleRate * 4;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 3.2;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf; src.loop = true;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = 420; bp.Q.value = 0.7;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 1400;

    const g = this.ctx.createGain(); g.gain.value = 0.34;

    // slow gusts
    const lfo = this.ctx.createOscillator(); lfo.frequency.value = 0.06;
    const lfoGain = this.ctx.createGain(); lfoGain.gain.value = 240;
    lfo.connect(lfoGain).connect(bp.frequency);

    const lfo2 = this.ctx.createOscillator(); lfo2.frequency.value = 0.11;
    const lfo2g = this.ctx.createGain(); lfo2g.gain.value = 0.1;
    lfo2.connect(lfo2g).connect(g.gain);

    src.connect(bp).connect(lp).connect(g).connect(this.master);
    src.start(); lfo.start(); lfo2.start();
    this.wind = g;
    return true;
  }
  toggle(force) {
    if (!this.ctx && !this.build()) { toast({ title: 'Audio unavailable', body: 'This browser has no Web Audio support.', kind: 'warn' }); return false; }
    const want = typeof force === 'boolean' ? force : !this.on;
    if (want === this.on) return this.on;
    this.on = want;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.setTargetAtTime(want ? 0.16 : 0.0001, this.ctx.currentTime, want ? 0.6 : 0.25);
    if (want) {
      this.bell(1);
      clearInterval(this.autoTimer);
      this.autoTimer = setInterval(() => this.bell(0.7), 26000);
    } else {
      clearInterval(this.autoTimer);
    }
    return this.on;
  }
  bell(vel = 1) {
    if (!this.ctx || !this.on) return;
    const t0 = this.ctx.currentTime;
    [674, 1010, 1348, 2020].forEach((f, i) => {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = i === 0 ? 'sine' : 'triangle';
      o.frequency.value = f * (1 + (Math.random() - 0.5) * 0.002);
      const peak = 0.18 * vel * (i === 0 ? 1 : 0.45 / (i + 1));
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(peak, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.6 - i * 0.4);
      o.connect(g).connect(this.master);
      o.start(t0); o.stop(t0 + 4);
    });
  }
}
const audio = new AlpineAudio();

/* -------------------------------------------------------------------- shell */
function initShell() {
  const header = $('.site-header');
  const onScroll = () => header && header.classList.toggle('is-stuck', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const openBtn = $('[data-menu-open]');
  const drawer = $('[data-drawer]');
  if (openBtn && drawer) {
    const set = (open) => {
      drawer.dataset.open = String(open);
      drawer.setAttribute('aria-hidden', String(!open));
      openBtn.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('is-locked', open);
      if (open) drawer.querySelector('a,button')?.focus(); else openBtn.focus();
    };
    openBtn.addEventListener('click', () => set(drawer.dataset.open !== 'true'));
    $$('[data-drawer-close]', drawer).forEach(el => el.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.dataset.open === 'true') set(false);
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 1024 && drawer.dataset.open === 'true') set(false); });
  }

  $$('[data-sound]').forEach(btn => {
    btn.addEventListener('click', () => {
      const on = audio.toggle();
      $$('[data-sound]').forEach(b => b.setAttribute('aria-pressed', String(on)));
      if (on) toast({ title: 'Sound on', body: 'Alpine wind, and a bell when a cabin passes the mid-span.', kind: 'ok' });
    });
  });

  window.addEventListener('kaltenberg:pass', () => audio.bell(0.9));

  const clock = $('[data-clock]');
  if (clock) {
    const tick = () => {
      const d = new Date();
      clock.textContent = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Zurich' }) + ' CET';
    };
    tick(); setInterval(tick, 30000);
  }

  $$('[data-newsletter]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type=email]');
      const v = (input.value || '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
        toast({ title: 'Check the address', body: 'That email does not look complete.', kind: 'warn' });
        input.focus(); return;
      }
      input.value = '';
      toast({ title: 'You are on the snow report', body: `Conditions for ${v} every Friday at 06:00.`, kind: 'ok' });
    });
  });
}

/* --------------------------------------------------------------- index page */
function initIndex() {
  if (!$('.telemetry') && !$('.gauge')) return;
  const gauge = $('.gauge');
  const gaugeM = $('.gauge-m');
  const fill = $('.gauge-fill') || $('.gauge-m .line i');
  const knob = $('.gauge-knob');
  const read = $('[data-gauge-read]');
  const readM = $('[data-gauge-read-m]');
  const labels = $$('.gauge-labels span');
  const dockAlt = $('[data-t-alt]');
  const LOW = 840, HIGH = 3240;

  const altFromScroll = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = clamp(window.scrollY / max, 0, 1);
    return { p, alt: LOW + p * (HIGH - LOW) };
  };

  const paint = () => {
    const { p, alt } = altFromScroll();
    $$('.gauge-fill').forEach(f => { f.style.height = (p * 100) + '%'; });
    $$('.gauge-m .line i').forEach(f => { f.style.width = (p * 100) + '%'; });
    if (knob) knob.style.bottom = (p * 100) + '%';
    const txt = `${fmt(alt)} m`;
    if (read) read.innerHTML = `<b>${fmt(alt)}</b> m`;
    if (readM) readM.innerHTML = `<b>${fmt(alt)}</b> m`;
    if (dockAlt) dockAlt.textContent = fmt(alt);
    labels.forEach(l => {
      const v = parseFloat(l.dataset.alt);
      l.classList.toggle('is-past', alt >= v);
    });
    const show = window.scrollY > window.innerHeight * 0.55;
    gauge?.classList.toggle('is-on', show);
    gaugeM?.classList.toggle('is-on', show);
  };
  if (gauge || gaugeM) {
    window.addEventListener('scroll', paint, { passive: true });
    window.addEventListener('resize', paint);
    paint();
  }

  // live bottom dock telemetry
  const dock = $('.telemetry');
  if (dock) {
    const el = {
      alt: $('[data-t-alt]'), wind: $('[data-t-wind]'), gust: $('[data-t-gust]'),
      speed: $('[data-t-speed]'), temp: $('[data-t-temp]'), bar: $('[data-t-bar]'),
      state: $('[data-t-state]'), cabin: $('[data-t-cabin]'),
    };
    let n = 0;
    const cabins = ['K–01', 'K–02', 'K–03', 'K–05', 'K–06'];
    const tick = () => {
      n++;
      const { alt } = altFromScroll();
      const wind = 14 + Math.sin(n * 0.7) * 6 + Math.random() * 4 + (alt - LOW) * 0.012;
      const gust = wind * (1.5 + Math.random() * 0.3);
      const temp = 7.4 - (alt - LOW) * 0.0049 + Math.sin(n * 0.5) * 0.5;
      const speed = 6.2 + Math.sin(n * 0.9) * 0.18;
      const set = (node, v) => { if (node) node.textContent = v; };
      set(el.wind, Math.round(wind));
      set(el.gust, Math.round(gust));
      set(el.temp, temp.toFixed(1).replace('.', ','));
      set(el.speed, speed.toFixed(1).replace('.', ','));
      if (el.bar) el.bar.style.width = clamp(30 + wind, 20, 96) + '%';
      if (el.cabin) el.cabin.textContent = cabins[n % cabins.length];
      if (el.state) el.state.textContent = n % 5 === 0 ? 'Holding at mid-station' : n % 3 === 0 ? 'In transit · haul rope 1' : 'In transit · 4 stops away';
    };
    tick(); setInterval(tick, 2600);
  }

  // live departure board
  const board = $('[data-board]');
  if (board) {
    const rows = [
      ['08:20', 'K–01 Panorama', 'Departing', 'live'],
      ['08:32', 'K–02 Summit', 'On time', ''],
      ['08:44', 'K–06 Heritage', 'Delayed 4 min', 'hold'],
      ['08:56', 'K–03 Night watch', 'On time', ''],
    ];
    const paintBoard = () => {
      board.innerHTML = rows.map(([t, w, s, k]) => `
        <div class="board-row"><span class="t">${t}</span><span class="w">${w}</span>
        <span class="s ${k === 'live' ? 's--live' : k === 'hold' ? 's--hold' : ''}">${s}</span></div>`).join('');
    };
    paintBoard();
    $('[data-board-refresh]')?.addEventListener('click', () => {
      rows[2][2] = ['On time', 'Boarding', 'Delayed 6 min', 'On time'][Math.floor(Math.random() * 4)];
      paintBoard();
      toast({ title: 'Board refreshed', body: 'Times come from the valley station desk, 11:40 CET.', kind: 'ok' });
    });
  }

  $('[data-copy]')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      toast({ title: 'Copied', body: btn.dataset.copy, kind: 'ok' });
    } catch {
      toast({ title: 'Copy blocked', body: btn.dataset.copy, kind: 'warn' });
    }
  });

  $('[data-ring]')?.addEventListener('click', () => {
    audio.bell(1);
    toast({ title: 'Station bell', body: 'One ring at the valley desk. Sound must be on to hear it.', kind: 'ok' });
  });

  // altitude milestone toasts
  let lastBand = -1;
  window.addEventListener('scroll', () => {
    const { alt } = altFromScroll();
    const band = alt > 3240 * 0.98 ? 3 : alt > 2400 ? 2 : alt > 1600 ? 1 : 0;
    if (band > lastBand && lastBand >= 0 && band === 2) {
      toast({ title: 'Above the tree line', body: '2,400 m. Wind is picking up on the exposed span.', kind: 'warn' });
    }
    lastBand = band;
  }, { passive: true });
}

/* -------------------------------------------------------------- cabins page */
function initCabins() {
  const grid = $('[data-grid]');
  if (!grid) return;

  const EXTRA = {
    k01: { cap: 24, elev: [840, 3240], status: 'In service', tag: 'Panorama class', note: 'Twin-leaf doors, heated seats, full-height glazing on both sides.' },
    k02: { cap: 24, elev: [1600, 3240], status: 'In service', tag: 'Summit class', note: 'Roof rack for skis and splitboards, boot warmers under the bench.' },
    k03: { cap: 16, elev: [2140, 3240], status: 'Night duty', tag: 'Observatory', note: 'Dimmed interior for night runs, red-safe aisle lighting.' },
    k04: { cap: 8, elev: [840, 2140], status: 'Freight', tag: 'Cargo', note: 'Eight-tonne deck with lashing rails and a removable tarp.' },
    k05: { cap: 18, elev: [2140, 3240], status: 'In service', tag: 'Observatory', note: 'Roof camera pod, starboard instrument bench for guides.' },
    k06: { cap: 12, elev: [840, 1600], status: 'Heritage', tag: '1964', note: 'Restored 1964 cabin, timber interior, brass portholes.' },
    p01: { cap: null, elev: [840, 1100], status: 'Structure', tag: 'Portal', note: 'Valley portal carrying the drive bullwheel and the tension frame.' },
    p02: { cap: null, elev: [1600, 2400], status: 'Structure', tag: 'Mast', note: 'Tallest tower on the line, 34 m, on the ridge shoulder.' },
    p03: { cap: null, elev: [1800, 2400], status: 'Structure', tag: 'Tension', note: 'Counterweight travel 9.4 m, holds 46 tonnes of rope tension.' },
    p04: { cap: null, elev: [2400, 2900], status: 'Structure', tag: 'Saddle', note: 'Snow saddle with heated sheave housings and a wind vane.' },
    p05: { cap: null, elev: [2900, 3240], status: 'Structure', tag: 'Hold-down', note: 'Summit hold-down, 22 m, anchored into the gneiss.' },
    p06: { cap: null, elev: [1100, 1800], status: 'Structure', tag: 'Yoke', note: 'Mid-station yoke, transfers cabins onto the upper section.' },
    b01: { cap: null, elev: [2140, 3240], status: 'Serviceable', tag: 'Sheave train', note: 'Six-wheel train, replaced October 2025, 1,500 h interval.' },
    b02: { cap: null, elev: [840, 2140], status: 'Serviceable', tag: 'Brake', note: 'Haul-rope disc brake, spring-applied, hydraulically released.' },
    b03: { cap: null, elev: [840, 3240], status: 'Serviceable', tag: 'Grip', note: 'Detachable grip, 2,000 h interval, tested at 1.5× rated load.' },
    b04: { cap: null, elev: [840, 2140], status: 'Serviceable', tag: 'Buffer', note: 'Spring buffer at the station stop, 4,000 h interval.' },
  };

  const TYPE_LABEL = { cabin: 'Cabin', pylon: 'Pylon', brake: 'Machinery' };
  const PAGE = 4;
  const state = { type: 'all', cap: 4, elevMin: 840, elevMax: 3240, page: 1 };

  const items = META.map(m => ({ ...m, ...(EXTRA[m.id] || {}) }));

  const typeBtn = $$('[data-type]');
  const capIn = $('[data-cap]'); const capOut = $('[data-cap-out]');
  const elevIn = $('[data-elev]'); const elevOut = $('[data-elev-out]');
  const countEl = $('[data-count]'); const pagerNums = $('[data-pager-nums]');
  const prevB = $('[data-prev]'); const nextB = $('[data-next]'); const pagerCount = $('[data-pager-count]');

  function filtered() {
    return items.filter(it => {
      if (state.type !== 'all' && it.type !== state.type) return false;
      const [a, b] = it.elev || [840, 3240];
      if (b < state.elevMin || a > state.elevMax) return false;
      if (it.type === 'cabin' && typeof it.cap === 'number' && it.cap < state.cap) return false;
      return true;
    });
  }

  function card(it) {
    return `<article class="unit" data-unit="${it.id}">
      <div class="unit-plate"><span class="unit-tag">${TYPE_LABEL[it.type]} · ${it.tag || ''}</span>${CUTOUTS[it.id]}</div>
      <div class="unit-body">
        <b>${it.name}</b>
        <div class="unit-spec"><span>${it.type === 'cabin' ? `cap <i>${it.cap}</i>` : it.type === 'pylon' ? `h <i>${(it.spec.height || '').replace(' m', '')} m</i>` : `<i>${it.spec.role || 'Part'}</i>`}</span>
          <span>${it.elev[0]}–${it.elev[1]} m</span></div>
        <button class="unit-open" type="button" data-open="${it.id}">Inspect
          <svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true"><path d="M1 10L10 1M3 1h7v7" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>
        </button>
      </div></article>`;
  }

  function skeleton(n = 8) {
    return Array.from({ length: n }, () => `<div class="skeleton"><div class="sk-plate"></div><div class="sk-line"></div><div class="sk-line short"></div></div>`).join('');
  }

  function emptyState() {
    return `<div class="empty">
      <svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true"><path d="M6 34l9-16 7 10 5-7 8 13z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="34" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M3 38h40" stroke="currentColor" stroke-width="1.4" opacity=".5"/></svg>
      <h3>Nothing in that band</h3>
      <p>No unit matches this type, capacity and elevation together. Widen the elevation span or clear the capacity floor.</p>
      <button class="btn btn--ghost btn--sm" type="button" data-reset>Reset filters</button>
    </div>`;
  }

  function render(withSkeleton = true) {
    const list = filtered();
    const pages = Math.max(1, Math.ceil(list.length / PAGE));
    state.page = clamp(state.page, 1, pages);
    const slice = list.slice((state.page - 1) * PAGE, state.page * PAGE);

    const paint = () => {
      grid.innerHTML = slice.length ? slice.map(card).join('') : emptyState();
      countEl && (countEl.innerHTML = `<b>${String(list.length).padStart(2, '0')}</b> units`);
      if (pagerCount) pagerCount.textContent = `Page ${state.page} / ${pages}`;
      if (pagerNums) {
        pagerNums.innerHTML = Array.from({ length: pages }, (_, i) =>
          `<button type="button" data-page="${i + 1}" aria-current="${i + 1 === state.page}" aria-label="Page ${i + 1}">${i + 1}</button>`).join('');
      }
      if (prevB) prevB.disabled = state.page === 1;
      if (nextB) nextB.disabled = state.page === pages;
      $('[data-reset]')?.addEventListener('click', reset);
      $$('[data-open]', grid).forEach(b => b.addEventListener('click', () => openSheet(b.dataset.open)));
      $$('[data-page]', pagerNums || grid).forEach(b => b.addEventListener('click', () => {
        state.page = +b.dataset.page; render();
        grid.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
      }));
    };

    if (withSkeleton && !reduce.matches) {
      grid.innerHTML = skeleton(8);
      setTimeout(paint, 460);
    } else paint();
  }

  function reset() {
    state.type = 'all'; state.cap = 4; state.elevMin = 840; state.elevMax = 3240; state.page = 1;
    if (capIn) capIn.value = 4; if (elevIn) elevIn.value = 0;
    typeBtn.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.type === 'all')));
    paintSlider(capIn, capOut, `${state.cap} people`);
    paintSlider(elevIn, elevOut, `${fmt(state.elevMin)} m`);
    render();
    toast({ title: 'Filters cleared', body: 'All sixteen units are back on the board.' });
  }

  function paintSlider(input, out, text) {
    if (out) out.textContent = text;
    if (input) {
      const p = ((+input.value - +input.min) / (+input.max - +input.min)) * 100;
      input.style.setProperty('--p', p + '%');
    }
  }

  typeBtn.forEach(b => b.addEventListener('click', () => {
    state.type = b.dataset.type; state.page = 1;
    typeBtn.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    render();
  }));

  capIn?.addEventListener('input', () => {
    state.cap = +capIn.value; state.page = 1;
    paintSlider(capIn, capOut, `${state.cap} people`);
    render();
  });

  elevIn?.addEventListener('input', () => {
    const v = +elevIn.value;
    state.elevMin = Math.round(840 + (v / 100) * (3240 - 840));
    state.elevMax = 3240;
    paintSlider(elevIn, elevOut, `above ${fmt(state.elevMin)} m`);
    state.page = 1;
    render();
  });

  $('[data-clear]')?.addEventListener('click', reset);

  prevB?.addEventListener('click', () => { state.page--; render(); grid.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' }); });
  nextB?.addEventListener('click', () => { state.page++; render(); grid.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' }); });

  /* modal / bottom sheet */
  const sheet = $('[data-sheet]');
  let lastFocus = null;
  function openSheet(id) {
    const it = items.find(x => x.id === id);
    if (!it || !sheet) return;
    lastFocus = document.activeElement;
    $('[data-sheet-art]', sheet).innerHTML = CUTOUTS[id];
    $('[data-sheet-name]', sheet).textContent = it.name;
    $('[data-sheet-tag]', sheet).textContent = `${TYPE_LABEL[it.type]} · ${it.tag || ''} · ${it.status}`;
    $('[data-sheet-copy]', sheet).textContent = it.note || '';
    const rows = [
      ['Unit', id.toUpperCase().replace(/^([KPB])/, '$1–')],
      ...Object.entries(it.spec || {}).map(([k, v]) => [k[0].toUpperCase() + k.slice(1), v]),
      ['Elevation band', `${fmt(it.elev[0])}–${fmt(it.elev[1])} m`],
      ['Status', it.status],
    ];
    $('[data-sheet-specs]', sheet).innerHTML = rows.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('');
    $('[data-sheet-request]', sheet).href = `passes.html?cabin=${encodeURIComponent(it.id.toUpperCase())}`;
    if (typeof sheet.showModal === 'function') sheet.showModal();
    else sheet.setAttribute('open', '');
    document.body.classList.add('is-locked');
    $('[data-sheet-close]', sheet)?.focus();
  }
  function closeSheet() {
    if (!sheet) return;
    if (typeof sheet.close === 'function') sheet.close(); else sheet.removeAttribute('open');
    document.body.classList.remove('is-locked');
    lastFocus?.focus();
  }
  $('[data-sheet-close]', sheet || document)?.addEventListener('click', closeSheet);
  sheet?.addEventListener('click', (e) => { if (e.target === sheet) closeSheet(); });
  sheet?.addEventListener('close', () => document.body.classList.remove('is-locked'));
  $('[data-sheet-request]', sheet || document)?.addEventListener('click', () => closeSheet());

  // init
  paintSlider(capIn, capOut, `${state.cap} people`);
  paintSlider(elevIn, elevOut, `${fmt(state.elevMin)} m`);
  render(false);
}

/* ------------------------------------------------------------- weather page */
function initWeather() {
  const heat = $('[data-heat]');
  if (!heat) return;

  const ROWS = [
    { label: '3,240', name: 'Summit' },
    { label: '3,000', name: 'Beacon ridge' },
    { label: '2,700', name: 'North col' },
    { label: '2,400', name: 'Tree line' },
    { label: '2,100', name: 'Mid-station' },
    { label: '1,800', name: 'Larch shelf' },
    { label: '1,400', name: 'Lower gully' },
    { label: '840', name: 'Valley' },
  ];
  const SLOTS = 48;
  const slotLabel = (i) => {
    const mins = 6 * 60 + i * 30;
    const h = Math.floor(mins / 60) % 24, m = mins % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  };
  const HOURS = Array.from({ length: SLOTS }, (_, i) => slotLabel(i));

  const DATASETS = {
    wind: {
      title: 'Ridge wind shear', unit: 'km/h', min: 0, max: 110,
      legend: ['calm', '110 km/h'],
      value: (r, h) => {
        const base = 34 + (7 - r) * 3.2 + Math.sin((h / 24) * Math.PI * 2 - 1.2) * 14;
        const shear = Math.max(0, Math.sin(h * 0.9 + r * 1.7) * 24) + (r < 3 ? 12 : 0);
        return Math.round(clamp(base + shear, 4, 108));
      },
      fmt: (v) => `${v} km/h`,
    },
    snow: {
      title: 'Snow load, 6 h', unit: 'cm', min: 0, max: 40,
      legend: ['dry', '40 cm'],
      value: (r, h) => Math.round(clamp(Math.max(0, Math.sin(h * 0.55 - 2) * 16 + (r > 3 ? 9 : 0) + Math.cos(h * 0.3) * 5), 0, 39)),
      fmt: (v) => `${v} cm / 6 h`,
    },
    rime: {
      title: 'Rime ice index', unit: '', min: 0, max: 100,
      legend: ['clear', 'severe'],
      value: (r, h) => Math.round(clamp(18 + (r < 4 ? 30 : 8) + Math.sin(h * 0.7 + 1) * 22 + Math.cos(h * 0.2 + r) * 10, 0, 99)),
      fmt: (v) => `${v} / 100`,
    },
  };

  const STOPS = ['#0B3B3C', '#0E7490', '#06B6D4', '#F59E0B', '#E11D48'];
  function colorFor(v, min, max) {
    const p = clamp((v - min) / (max - min), 0, 1);
    const idx = Math.min(STOPS.length - 1, Math.floor(p * (STOPS.length - 1)));
    const next = Math.min(STOPS.length - 1, idx + 1);
    const local = p * (STOPS.length - 1) - idx;
    const a = STOPS[idx], b = STOPS[next];
    const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
    const [r1, g1, b1] = hex(a), [r2, g2, b2] = hex(b);
    const mix = (x, y) => Math.round(x + (y - x) * local);
    return `rgb(${mix(r1, r2)},${mix(g1, g2)},${mix(b1, b2)})`;
  }

  let set = 'wind';
  let selected = { r: 3, h: 10 };
  const D = () => DATASETS[set];

  function renderHeat() {
    const d = D();
    const cells = [];
    cells.push('<span></span>');
    HOURS.forEach((h, i) => cells.push(`<span class="heat-x">${i % 6 === 0 ? h : ''}</span>`));
    ROWS.forEach((row, r) => {
      cells.push(`<span class="heat-y">${row.label} m</span>`);
      HOURS.forEach((label, i) => {
        const hour = i * 0.5;
        const v = d.value(r, hour);
        cells.push(`<button type="button" class="heat-cell" data-r="${r}" data-h="${i}" style="--c:${colorFor(v, d.min, d.max)}" aria-label="${row.name}, ${label}, ${d.fmt(v)}"></button>`);
      });
    });
    heat.innerHTML = cells.join('');
    heat.querySelectorAll('.heat-cell').forEach(btn => {
      btn.addEventListener('pointerenter', (e) => showTip(e, btn));
      btn.addEventListener('focus', () => { readout(+btn.dataset.r, +btn.dataset.h); });
      btn.addEventListener('click', () => { selected = { r: +btn.dataset.r, h: +btn.dataset.h }; markSel(); });
      btn.addEventListener('pointerleave', hideTip);
      btn.addEventListener('blur', hideTip);
      btn.addEventListener('keydown', (e) => {
        const r = +btn.dataset.r, h = +btn.dataset.h;
        const step = { ArrowUp: [r - 1, h], ArrowDown: [r + 1, h], ArrowLeft: [r, h - 1], ArrowRight: [r, h + 1] }[e.key];
        if (!step) return;
        e.preventDefault();
        const nr = clamp(step[0], 0, ROWS.length - 1), nh = clamp(step[1], 0, SLOTS - 1);
        const target = heat.querySelector(`.heat-cell[data-r="${nr}"][data-h="${nh}"]`);
        target?.focus();
      });
    });
    markSel();
    readout(selected.r, selected.h);
    $('[data-heat-title]').textContent = d.title;
    $('[data-legend-a]').textContent = d.legend[0];
    $('[data-legend-b]').textContent = d.legend[1];
  }

  function markSel() {
    heat.querySelectorAll('.heat-cell').forEach(b => {
      b.classList.toggle('is-sel', +b.dataset.r === selected.r && +b.dataset.h === selected.h);
    });
  }

  function readout(r, h) {
    const d = D();
    const v = d.value(r, h * 0.5);
    const peak = Math.max(...HOURS.map((_, i) => d.value(r, i * 0.5)));
    $('#rd-val').textContent = v;
    $('#rd-unit').textContent = d.unit;
    $('#rd-row').textContent = `${ROWS[r].name} · ${ROWS[r].label} m`;
    $('#rd-hour').textContent = `${HOURS[h]}–${slotLabel(h + 1)} CET`;
    const stateEl = $('#rd-state');
    const p = v / d.max;
    stateEl.textContent = p > 0.76 ? 'Close span' : p > 0.5 ? 'Watch' : p > 0.26 ? 'Open' : 'Calm';
    stateEl.style.color = p > 0.76 ? '#FB7185' : p > 0.5 ? '#FBBF24' : p > 0.26 ? '#22D3EE' : '#9DB1AB';
    $('#rd-peak').textContent = `${d.fmt(peak)} peak today`;
  }

  const tip = document.createElement('div');
  tip.className = 'tip'; tip.setAttribute('role', 'presentation');
  document.body.appendChild(tip);
  function showTip(e, btn) {
    const r = +btn.dataset.r, h = +btn.dataset.h, d = D();
    tip.textContent = `${ROWS[r].label} m · ${HOURS[h]} · ${d.fmt(d.value(r, h * 0.5))}`;
    tip.style.left = e.clientX + 'px';
    tip.style.top = e.clientY + 'px';
    tip.classList.add('is-on');
    readout(r, h);
  }
  function hideTip() { tip.classList.remove('is-on'); }

  $$('[data-set]').forEach(b => b.addEventListener('click', () => {
    set = b.dataset.set;
    $$('[data-set]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    renderHeat();
  }));

  renderHeat();

  /* popover */
  const popBtn = $('[data-pop-btn]'), popPanel = $('[data-pop]');
  if (popBtn && popPanel) {
    const setPop = (open) => {
      popPanel.dataset.open = String(open);
      popBtn.setAttribute('aria-expanded', String(open));
    };
    popBtn.addEventListener('click', (e) => { e.stopPropagation(); setPop(popPanel.dataset.open !== 'true'); });
    document.addEventListener('click', (e) => {
      if (popPanel.dataset.open === 'true' && !popPanel.contains(e.target) && e.target !== popBtn) setPop(false);
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setPop(false); });
  }

  /* generic tooltips */
  const tips = $$('[data-tip]');
  tips.forEach(el => {
    el.addEventListener('pointerenter', (e) => {
      tip.textContent = el.dataset.tip;
      tip.style.left = e.clientX + 'px'; tip.style.top = e.clientY + 'px';
      tip.classList.add('is-on');
    });
    el.addEventListener('pointerleave', () => tip.classList.remove('is-on'));
  });

  /* ASCII elevation profile */
  const pre = $('[data-ascii]');
  if (pre) {
    const COLS = 96, ROWS_A = 16;
    const heights = [];
    for (let i = 0; i < COLS; i++) {
      const x = i / (COLS - 1);
      const climb = 0.16 + 0.66 * Math.pow(x, 1.12);
      const folds = 0.085 * Math.sin(x * 11.5 + 1.3) * Math.pow(x, 0.65)
        + 0.045 * Math.sin(x * 24 + 0.7) * x
        + 0.022 * Math.sin(x * 51 + 2.1);
      heights.push(clamp(climb + folds, 0.1, 0.96));
    }
    const rows = [];
    for (let r = 0; r < ROWS_A; r++) {
      let line = '';
      for (let c = 0; c < COLS; c++) {
        const h = (1 - heights[c]) * (ROWS_A - 1);
        const y = r;
        if (y < h - 0.55) line += ' ';
        else if (y < h + 0.45) line += (1 - heights[c]) * (ROWS_A - 1) < 2.4 ? '@' : h < 6 ? '#' : '+';
        else {
          const depth = y - h;
          line += depth < 1.4 ? '#' : depth < 8 ? '=' : depth < 12 ? '-' : '.';
        }
      }
      rows.push(line.replace(/\s+$/, ''));
    }
    // mid-station marker and the summit tick
    const midCol = 44, summCol = COLS - 4;
    const mark = (col, ch) => {
      for (let r = 0; r < ROWS_A; r++) {
        const h = (1 - heights[col]) * (ROWS_A - 1);
        if (r > h + 0.6) rows[r] = rows[r].slice(0, col) + ch + rows[r].slice(col + 1);
      }
    };
    mark(midCol, ':');
    mark(summCol, ':');
    const full = rows.join('\n');

    const total = full.length;
    const out = $('[data-ascii-pct]');
    const scrub = $('[data-ascii-scrub]');
    function draw(p) {
      const pct = clamp(p, 0, 100);
      const n = Math.round((pct / 100) * total);
      pre.textContent = full.slice(0, n) + full.slice(n).replace(/[^\n]/g, ' ');
      if (out) out.textContent = `${Math.round(pct)}%`;
      if (scrub) scrub.value = pct;
    }
    draw(100);
    scrub?.addEventListener('input', () => draw(+scrub.value));
    $('[data-ascii-replay]')?.addEventListener('click', () => {
      if (reduce.matches) { draw(100); return; }
      const t0 = performance.now();
      const run = (now) => {
        const p = ((now - t0) / 1500) * 100;
        draw(p);
        if (p < 100) requestAnimationFrame(run);
      };
      draw(0); requestAnimationFrame(run);
    });
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (reduce.matches) { draw(100); return; }
      const t0 = performance.now();
      const run = (now) => { const p = ((now - t0) / 1700) * 100; draw(p); if (p < 100) requestAnimationFrame(run); };
      draw(0); requestAnimationFrame(run);
    }, { threshold: 0.3 });
    io.observe(pre);
  }

  /* beacon: eyes that follow */
  const stage = $('[data-beacon]');
  if (stage) {
    const pupils = $$('[data-pupil]', stage);
    const iris = $$('[data-iris]', stage);
    const az = $('[data-az]');
    const elv = $('[data-elv]');
    const status = $('[data-beacon-state]');
    const beam = $('[data-beam]', stage);
    let locked = false, blinkTimer = null;

    function track(e) {
      const rect = stage.getBoundingClientRect();
      const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      const max = 7.5;
      pupils.forEach(p => p.setAttribute('transform', `translate(${clamp(dx, -1, 1) * max} ${clamp(dy, -1, 1) * max})`));
      iris.forEach(i => i.setAttribute('r', String(9 + Math.hypot(dx, dy) * 2.2)));
      if (az) az.textContent = `${Math.round((Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360)}°`;
      if (elv) elv.textContent = `${Math.round(clamp(-dy * 24 + 12, -4, 42))}°`;
      if (beam) beam.setAttribute('transform', `rotate(${clamp(dx * 14, -14, 14)} 200 168)`);
    }
    stage.addEventListener('pointermove', track);
    stage.addEventListener('pointerleave', () => {
      if (locked) return;
      pupils.forEach(p => p.setAttribute('transform', 'translate(0 0)'));
    });
    stage.addEventListener('click', () => {
      locked = !locked;
      if (status) status.textContent = locked ? 'Tracking' : 'Idle';
      toast({ title: locked ? 'Beacon tracking locked' : 'Beacon released', body: locked ? 'The summit camera now follows the pointer.' : 'The camera returns to its survey scan.', kind: locked ? 'ok' : 'info' });
    });
    const blink = () => {
      if (!locked) {
        iris.forEach(i => i.setAttribute('r', '6'));
        setTimeout(() => iris.forEach(i => i.setAttribute('r', '9.5')), 130);
      }
      blinkTimer = setTimeout(blink, 3400 + Math.random() * 2600);
    };
    blink();
    window.addEventListener('beforeunload', () => clearTimeout(blinkTimer));
  }

  /* carousel */
  const car = $('[data-carousel]');
  if (car) {
    const track = $('[data-car-track]', car);
    const slides = $$('.car-slide', track);
    const dots = $('[data-car-dots]', car);
    let i = 0;
    const go = (n) => {
      i = (n + slides.length) % slides.length;
      track.style.transform = `translateX(-${i * 100}%)`;
      $$('button', dots).forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
      $('[data-car-count]', car).textContent = `${String(i + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    };
    dots.innerHTML = slides.map((_, k) => `<button type="button" aria-label="Field note ${k + 1}"></button>`).join('');
    $$('button', dots).forEach((d, k) => d.addEventListener('click', () => go(k)));
    $('[data-car-prev]', car).addEventListener('click', () => go(i - 1));
    $('[data-car-next]', car).addEventListener('click', () => go(i + 1));
    car.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') go(i - 1);
      if (e.key === 'ArrowRight') go(i + 1);
    });
    let sx = 0, dragging = false;
    track.addEventListener('pointerdown', (e) => { dragging = true; sx = e.clientX; });
    track.addEventListener('pointerup', (e) => {
      if (!dragging) return; dragging = false;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 44) go(i + (dx < 0 ? 1 : -1));
    });
    go(0);
  }
}

/* --------------------------------------------------------------- passes page */
function initPasses() {
  const root = $('[data-passes]');
  if (!root) return;

  const PRICES = { panorama: 48, summit: 62, heritage: 74 };
  const state = { step: 1, done: 1, date: '', time: '', cabin: 'panorama', party: 2, obs: true, gear: false, quiet: true };

  const panels = $$('.step-panel', root);
  const nodes = $$('.step-node', root);
  const lines = $$('.step-line', root);
  const totalEl = $('[data-total]');
  const rowsEl = $('[data-sum-rows]');
  const sumPax = $('[data-sum-pax]');
  const dateInput = $('[data-date]');

  // dates: today is fixed by the page's own clock; offer the next six days
  const today = new Date();
  const iso = (d) => d.toISOString().slice(0, 10);
  const pretty = (d) => (typeof d === 'string' ? new Date(d + 'T12:00:00') : d).toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short' });
  if (dateInput) dateInput.min = iso(today);
  {
    const chips = $('[data-date-chips]');
    if (chips) {
      chips.innerHTML = Array.from({ length: 6 }, (_, k) => {
        const d = new Date(today.getTime() + (k + 1) * 864e5);
        const load = ['Tomorrow', '12 seats', 'Open', 'Open', '9 seats', 'Open'][k];
        return `<label class="pick"><input type="radio" name="depart-date" value="${iso(d)}" ${k === 0 ? 'checked' : ''}>
          <span>${pretty(d)}<small>${load}</small></span></label>`;
      }).join('');
      state.date = iso(new Date(today.getTime() + 864e5));
      if (dateInput) dateInput.value = state.date;
      $$('input[name="depart-date"]', chips).forEach(r => r.addEventListener('change', () => {
        state.date = r.value; if (dateInput) dateInput.value = r.value; validateStep(1);
      }));
    }
  }

  $$('input[name="depart-time"]', root).forEach(r => {
    if (r.checked) state.time = r.value;
    r.addEventListener('change', () => { state.time = r.value; validateStep(1); });
  });
  $$('input[name="cabin-class"]', root).forEach(r => {
    if (r.checked) state.cabin = r.value;
    r.addEventListener('change', () => { state.cabin = r.value; paint(); validateStep(1); });
  });

  const partyOut = $('[data-party]');
  $$('[data-party-step]', root).forEach(b => b.addEventListener('click', () => {
    state.party = clamp(state.party + (+b.dataset.partyStep), 1, 12);
    if (partyOut) partyOut.textContent = state.party;
    $$('[data-party-step]', root).forEach(x => {
      x.disabled = (x.dataset.partyStep === '-1' && state.party <= 1) || (x.dataset.partyStep === '1' && state.party >= 12);
    });
    paint();
  }));

  ['obs', 'gear', 'quiet'].forEach(k => {
    const input = $(`[data-toggle="${k}"]`, root);
    if (!input) return;
    input.checked = state[k];
    input.addEventListener('change', () => { state[k] = input.checked; paint(); });
  });

  function money(n) { return `CHF ${n}`; }
  function calc() {
    const base = PRICES[state.cabin] * state.party;
    const obs = state.obs ? 18 * state.party : 0;
    const gear = state.gear ? 12 * state.party : 0;
    return { base, obs, gear, total: base + obs + gear };
  }

  function paint() {
    const c = calc();
    if (totalEl) totalEl.innerHTML = `<small>CHF</small>${c.total}`;
    if (rowsEl) {
      rowsEl.innerHTML = `
        <div class="sum-row"><span>${state.party} × ${({ panorama: 'Panorama', summit: 'Summit', heritage: 'Heritage' })[state.cabin]} return</span><b>${money(c.base)}</b></div>
        ${state.obs ? `<div class="sum-row"><span>Observatory · ${state.party} × 18</span><b>${money(c.obs)}</b></div>` : ''}
        ${state.gear ? `<div class="sum-row"><span>Gear rental · ${state.party} × 12</span><b>${money(c.gear)}</b></div>` : ''}
        ${state.quiet ? '<div class="sum-row"><span>Quiet car</span><b>Included</b></div>' : ''}`;
    }
    if (sumPax) sumPax.textContent = `${state.party} ${state.party === 1 ? 'guest' : 'guests'}`;
    const inline = $('[data-total-inline]');
    if (inline) inline.textContent = money(c.total);
    $('[data-sum-date]') && ($('[data-sum-date]').textContent = state.date ? pretty(state.date) : 'Choose a day');
    $('[data-sum-time]') && ($('[data-sum-time]').textContent = state.time || 'Choose a departure');
  }

  function mark() {
    nodes.forEach((n, i) => {
      n.classList.toggle('is-active', i + 1 === state.step);
      n.classList.toggle('is-done', i + 1 < state.step);
    });
    lines.forEach((l, i) => l.classList.toggle('is-done', i + 1 < state.step));
    panels.forEach((p, i) => p.classList.toggle('is-on', i + 1 === state.step));
  }

  function showErr(input, msg) {
    const field = input.closest('.field');
    if (!field) return;
    field.classList.add('has-err');
    input.setAttribute('aria-invalid', 'true');
    const err = field.querySelector('.err');
    if (err) err.textContent = msg;
  }
  function clearErr(input) {
    const field = input.closest('.field');
    if (!field) return;
    field.classList.remove('has-err');
    input.removeAttribute('aria-invalid');
  }

  function validateStep(step, quiet = true) {
    if (step === 1) {
      const ok = !!state.date && !!state.time;
      if (!ok && !quiet) toast({ title: 'Pick a day and a departure', body: 'Both are needed before the next step.', kind: 'warn' });
      return ok;
    }
    if (step === 2) return state.party >= 1 && state.party <= 12;
    if (step === 3) {
      const name = $('[data-name]', root), email = $('[data-email]', root), phone = $('[data-phone]', root), terms = $('[data-terms]', root);
      let ok = true;
      if (!name.value.trim() || name.value.trim().length < 2) { if (!quiet) showErr(name, 'Enter the name the pass is issued to.'); ok = false; } else clearErr(name);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { if (!quiet) showErr(email, 'A complete email, so the pass can be sent.'); ok = false; } else clearErr(email);
      if (phone.value.replace(/\D/g, '').length < 7) { if (!quiet) showErr(phone, 'At least seven digits, with country code if abroad.'); ok = false; } else clearErr(phone);
      if (!terms.checked) { if (!quiet) toast({ title: 'Accept the cableway terms', body: 'The pass cannot be issued without them.', kind: 'warn' }); ok = false; }
      return ok;
    }
  }

  function go(n) {
    if (n > state.step && !validateStep(state.step, false)) return;
    state.step = clamp(n, 1, 3);
    mark();
    root.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
    const first = panels[state.step - 1].querySelector('input,select,button');
    setTimeout(() => first?.focus({ preventScroll: true }), 320);
  }

  $$('[data-next]', root).forEach(b => b.addEventListener('click', () => {
    if (state.step === 3) return;
    if (!validateStep(state.step, false)) return;
    go(state.step + 1);
  }));
  $$('[data-back]', root).forEach(b => b.addEventListener('click', () => go(state.step - 1)));
  nodes.forEach((n, i) => n.addEventListener('click', () => { if (i + 1 < state.step) go(i + 1); }));

  // live validation on the guest fields
  ['[data-name]', '[data-email]', '[data-phone]'].forEach(sel => {
    const el = $(sel, root);
    el?.addEventListener('blur', () => validateStep(3, false));
    el?.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') validateStep(3, false); });
  });

  // accordion
  $$('.acc-btn', root).forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.acc-item');
      const open = item.dataset.open === 'true';
      $$('.acc-item', root).forEach(it => { it.dataset.open = 'false'; $('.acc-btn', it).setAttribute('aria-expanded', 'false'); });
      item.dataset.open = String(!open);
      btn.setAttribute('aria-expanded', String(!open));
    });
  });

  // submit
  $('[data-submit]', root)?.addEventListener('click', () => {
    if (!validateStep(3, false)) return;
    const c = calc();
    const ref = 'KB-' + String(Math.floor(1000 + Math.random() * 8999)) + '-' + String.fromCharCode(65 + Math.floor(Math.random() * 26)) + String.fromCharCode(65 + Math.floor(Math.random() * 26));
    const name = $('[data-name]', root).value.trim();
    const success = $('[data-success]', root);
    $('[data-ref]', root).textContent = ref;
    $('[data-success-copy]', root).textContent = `${name} · ${state.party} ${state.party === 1 ? 'guest' : 'guests'} · ${pretty(state.date)} ${state.time} · ${money(c.total)}`;
    const qr = $('[data-qr]', root);
    if (qr) {
      const size = 21;
      let seed = ref.split('').reduce((a, ch) => a + ch.charCodeAt(0), 7);
      const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      let rects = '';
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
        const corner = (x < 7 && y < 7) || (x > size - 8 && y < 7) || (x < 7 && y > size - 8);
        const on = corner ? ((x < 7 && y < 7) ? (x === 0 || y === 0 || x === 6 || y === 6 || (x > 1 && x < 5 && y > 1 && y < 5)) : rnd() > 0.5) : rnd() > 0.52;
        if (on) rects += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
      }
      qr.innerHTML = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Pass reference code"><g fill="#071A15">${rects}</g></svg>`;
    }
    success.classList.add('is-on');
    success.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'center' });
    success.setAttribute('tabindex', '-1'); success.focus({ preventScroll: true });
    $('.step-actions', root)?.remove();
    $$('input,button,select', panels[2]).forEach(el => { if (!el.closest('.success')) el.disabled = true; });
    toast({ title: 'Pass issued', body: `${ref} · ${money(c.total)} · sent to ${$('[data-email]', root).value.trim()}`, kind: 'ok', ms: 7000 });
    $('[data-copy-pass]', root)?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(`${ref} — ${$('[data-success-copy]', root).textContent}`);
        toast({ title: 'Reference copied', body: ref, kind: 'ok' });
      } catch { toast({ title: 'Copy blocked', body: ref, kind: 'warn' }); }
    });
  });

  dateInput?.addEventListener('change', () => { state.date = dateInput.value; paint(); validateStep(1); });
  paint(); mark();
}

/* ---------------------------------------------------------- cutout fill */
function initCutouts() {
  $$('[data-cutout]').forEach(el => {
    const id = el.dataset.cutout;
    if (CUTOUTS[id]) el.innerHTML = CUTOUTS[id];
  });
}

/* -------------------------------------------------------------- hero 3D */
function initScene() {
  const canvas = $('[data-hero-canvas]');
  if (!canvas) return;
  import('./scene.js').then(({ initHero }) => initHero(canvas)).catch(() => {
    canvas.closest('.hero-stage')?.classList.add('is-flat');
  });
}

/* --------------------------------------------------------------------- boot */
initShell();
initCutouts();
initScene();
initIndex();
initCabins();
initWeather();
initPasses();
