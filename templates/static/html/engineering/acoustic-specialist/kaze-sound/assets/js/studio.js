/* Kaze Sound Lab — booking */
import { $, $$, on, toast, initShell, prefersReduced } from './site.js';

initShell();

const BAYS = {
  '3u': { label: '3U', price: 12000, note: '3U · compact' },
  '6u': { label: '6U', price: 18000, note: '6U · most booked' },
  '9u': { label: '9U', price: 26000, note: '9U · full rig' }
};
const ROOMS = {
  cedar: { label: 'Cedar', price: 0, long: 'Room A / Cedar' },
  slate: { label: 'Slate', price: 0, long: 'Room B / Slate' },
  null: { label: 'Null', price: 8000, long: 'Chamber / Null' }
};
const MODULE_PRICE = 2500;
const CLOCK_96 = 6000;
const MAX_MODULES = 4;

const state = {
  bay: '6u', mods: [], hours: 4, room: null, clock96: false,
  step: 1, maxStep: 1, confirmed: false
};

const money = (n) => '¥' + Number(n).toLocaleString('en-US');

function bayCost() { return Math.round(BAYS[state.bay].price * (state.hours / 4)); }
function modsCost() { return state.mods.length * MODULE_PRICE; }
function roomCost() { return state.room ? ROOMS[state.room].price : 0; }
function clockCost() { return state.clock96 ? CLOCK_96 : 0; }
function total() { return bayCost() + modsCost() + roomCost() + clockCost(); }

function renderSummary() {
  const set = (sel, text) => { const el = $(sel); if (el) el.textContent = text; };
  set('[data-sum-bay-label]', BAYS[state.bay].label + ' bay · ' + state.hours + ' h');
  set('[data-sum-bay]', money(bayCost()));
  set('[data-sum-mod-label]', state.mods.length ? state.mods.length + (state.mods.length === 1 ? ' module' : ' modules') : 'No extra modules');
  set('[data-sum-mod]', money(modsCost()));
  set('[data-sum-room-label]', state.room ? 'Room ' + ROOMS[state.room].label : 'Room not chosen');
  set('[data-sum-room]', state.room ? (ROOMS[state.room].price ? money(roomCost()) : 'Included') : money(0));
  set('[data-sum-clock-label]', state.clock96 ? '96 kHz clock' : '48 kHz clock');
  set('[data-sum-clock]', state.clock96 ? money(CLOCK_96) : 'Included');
  const t = $('[data-sum-total]');
  if (t) t.innerHTML = money(total()) + '<em>JPY</em>';
  const steps = $$('[data-sum-steps] .sum-step');
  if (steps[0]) steps[0].dataset.done = 'true';
  if (steps[1]) steps[1].dataset.done = state.room ? 'true' : 'false';
  if (steps[2]) steps[2].dataset.done = state.confirmed ? 'true' : 'false';
  set('[data-sum-ref]', state.confirmed ? 'HELD' : 'EST / LIVE');
  set('[data-mod-count]', state.mods.length + ' of ' + MAX_MODULES);
  set('[data-bay-note]', BAYS[state.bay].note);
  set('[data-room-note]', state.room ? ROOMS[state.room].long : 'Not chosen');
  set('[data-submit-note]', 'Estimate ' + money(total()) + '. Settled at the desk.');
  set('[data-clock-note]', 'Clock: ' + (state.clock96 ? '96 kHz' : '48 kHz'));
  set('[data-clock-value]', state.clock96 ? '96 kHz' : '48 kHz');
}

function renderSteps() {
  $$('[data-step-btn]').forEach((b) => {
    const n = Number(b.dataset.stepBtn);
    if (n === state.step) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    b.dataset.done = n < state.step ? 'true' : 'false';
    b.disabled = n > state.maxStep;
  });
  const fill = $('[data-step-fill]');
  if (fill) fill.style.width = (state.step / 3) * 100 + '%';
  $$('[data-panel]').forEach((p) => {
    p.dataset.active = Number(p.dataset.panel) === state.step ? 'true' : 'false';
  });
}

function goto(n, { focus = true } = {}) {
  state.step = Math.min(3, Math.max(1, n));
  if (state.step > state.maxStep) state.maxStep = state.step;
  renderSteps();
  if (focus) {
    const h = $('[data-panel="' + state.step + '"] .sp-head h3');
    if (h) {
      h.setAttribute('tabindex', '-1');
      h.focus({ preventScroll: true });
    }
    const wrap = $('.stepper-wrap');
    if (wrap && wrap.getBoundingClientRect().top < 0) {
      window.scrollTo({ top: window.scrollY + wrap.getBoundingClientRect().top - 84, behavior: prefersReduced() ? 'auto' : 'smooth' });
    }
  }
}

/* bay + modules + hours */
$$('[data-bay]').forEach((b) => on(b, 'click', () => {
  state.bay = b.dataset.bay;
  $$('[data-bay]').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
  renderSummary();
}));

$$('[data-module]').forEach((b) => on(b, 'click', () => {
  const id = b.dataset.module;
  if (state.mods.includes(id)) {
    state.mods = state.mods.filter((m) => m !== id);
    b.setAttribute('aria-pressed', 'false');
  } else {
    if (state.mods.length >= MAX_MODULES) {
      toast({ code: 'Rack', title: 'Four is the limit', body: 'One block patches up to four extra modules. Drop one to add another.', kind: 'signal', ms: 3600 });
      return;
    }
    state.mods.push(id);
    b.setAttribute('aria-pressed', 'true');
  }
  renderSummary();
}));

function setHours(n) {
  state.hours = Math.min(8, Math.max(2, n));
  const num = $('[data-hours-num]');
  if (num) num.textContent = String(state.hours);
  $$('[data-hours]').forEach((b) => {
    const d = Number(b.dataset.hours);
    b.disabled = (d < 0 && state.hours <= 2) || (d > 0 && state.hours >= 8);
  });
  renderSummary();
}
$$('[data-hours]').forEach((b) => on(b, 'click', () => setHours(state.hours + Number(b.dataset.hours))));

/* rooms */
$$('[data-room]').forEach((b) => on(b, 'click', () => {
  state.room = b.dataset.room;
  $$('[data-room]').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
  const err = $('[data-err="room"]');
  if (err) err.textContent = '';
  renderSummary();
}));

/* clock switch */
const clockBtn = $('[data-clock]');
on(clockBtn, 'click', () => {
  state.clock96 = !state.clock96;
  clockBtn.setAttribute('aria-checked', state.clock96 ? 'true' : 'false');
  const l48 = $('[data-clock-lab="48"]'), l96 = $('[data-clock-lab="96"]');
  if (l48) l48.classList.toggle('on', !state.clock96);
  if (l96) l96.classList.toggle('on', state.clock96);
  renderSummary();
});

/* navigation */
$$('[data-next]').forEach((b) => on(b, 'click', () => {
  const target = Number(b.dataset.next);
  if (target === 3 && !state.room) {
    const err = $('[data-err="room"]');
    if (err) err.textContent = 'Choose a room before the details.';
    const first = $('[data-room]');
    if (first) first.focus();
    return;
  }
  goto(target);
}));
$$('[data-back]').forEach((b) => on(b, 'click', () => goto(Number(b.dataset.back))));
$$('[data-step-btn]').forEach((b) => on(b, 'click', () => { if (!b.disabled) goto(Number(b.dataset.stepBtn)); }));

/* validation + submit */
const nameEl = $('[data-name]'), emailEl = $('[data-email]'), dateEl = $('[data-date]'), timeEl = $('[data-time]'), notesEl = $('[data-notes]');

function setErr(key, msg) {
  const el = $('[data-err="' + key + '"]');
  if (el) el.textContent = msg || '';
  const field = key === 'name' ? nameEl : key === 'email' ? emailEl : key === 'date' ? dateEl : key === 'time' ? timeEl : null;
  if (field) {
    if (msg) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }
}

if (dateEl) {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  dateEl.min = d.toISOString().slice(0, 10);
}

function validate() {
  let ok = true;
  let firstBad = null;
  const name = (nameEl.value || '').trim();
  const email = (emailEl.value || '').trim();
  const date = dateEl.value;

  setErr('name', ''); setErr('email', ''); setErr('date', '');

  if (name.length < 2) { setErr('name', 'A name we can put on the bench card.'); ok = false; firstBad = firstBad || nameEl; }
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) { setErr('email', 'That address will not accept a confirmation.'); ok = false; firstBad = firstBad || emailEl; }
  if (!date) { setErr('date', 'Pick a day for the block.'); ok = false; firstBad = firstBad || dateEl; }

  if (!ok && firstBad) firstBad.focus();
  return ok;
}

function reference() {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const n = String(1000 + Math.floor(Math.random() * 9000));
  return 'KSL-' + yy + mm + '-' + n;
}

on($('[data-submit]'), 'click', () => {
  if (!state.room) { goto(2); return; }
  if (!validate()) return;
  state.confirmed = true;
  const ref = reference();
  $('[data-confirm-ref]').textContent = ref;
  $('[data-confirm-email]').textContent = (emailEl.value || '').trim();
  const parts = [
    BAYS[state.bay].label + ' bay',
    state.hours + ' h',
    ROOMS[state.room].long,
    state.clock96 ? '96 kHz' : '48 kHz',
    state.mods.length ? state.mods.length + ' modules' : 'own rack',
    money(total())
  ];
  $('[data-confirm-detail]').innerHTML = parts.map((p) => '<span>' + p + '</span>').join('');
  const wrap = $('.stepper-wrap');
  if (wrap) wrap.classList.add('is-confirmed');
  $('[data-confirm]').dataset.open = 'true';
  renderSummary();
  toast({ code: 'BOOKING', title: 'Bench held', body: ref + ' · ' + BAYS[state.bay].label + ' bay on ' + dateEl.value + '. Confirmation goes to ' + (emailEl.value || '').trim() + '.', ms: 5200 });
  const box = $('[data-confirm]');
  if (box) box.scrollIntoView({ block: 'center', behavior: prefersReduced() ? 'auto' : 'smooth' });
});

on($('[data-confirm-again]'), 'click', () => {
  state.confirmed = false;
  state.step = 1; state.maxStep = 1;
  state.mods = []; state.room = null; state.clock96 = false; state.hours = 4;
  $$('[data-module]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
  $$('[data-room]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
  clockBtn.setAttribute('aria-checked', 'false');
  $('[data-clock-lab="48"]').classList.add('on');
  $('[data-clock-lab="96"]').classList.remove('on');
  if (nameEl) nameEl.value = '';
  if (emailEl) emailEl.value = '';
  if (dateEl) dateEl.value = '';
  if (notesEl) notesEl.value = '';
  setErr('name', ''); setErr('email', ''); setErr('date', '');
  const wrap = $('.stepper-wrap');
  if (wrap) wrap.classList.remove('is-confirmed');
  $('[data-confirm]').dataset.open = 'false';
  setHours(4);
  renderSteps(); renderSummary();
  window.scrollTo({ top: $('.stepper-wrap').getBoundingClientRect().top + window.scrollY - 84, behavior: prefersReduced() ? 'auto' : 'smooth' });
});

/* ---------- carousel ---------- */
const carousel = $('[data-carousel]');
if (carousel) {
  const track = $('[data-track]');
  const dots = $$('[data-dot]');
  const count = $('[data-car-count]');
  const slides = $$('.room-slide', carousel).length;
  let idx = 0;

  const go = (i) => {
    idx = ((i % slides) + slides) % slides;
    track.style.transform = 'translateX(-' + idx * 100 + '%)';
    dots.forEach((d, k) => d.setAttribute('aria-current', k === idx ? 'true' : 'false'));
    if (count) count.textContent = String(idx + 1).padStart(2, '0');
  };

  on($('[data-car-prev]'), 'click', () => go(idx - 1));
  on($('[data-car-next]'), 'click', () => go(idx + 1));
  dots.forEach((d) => on(d, 'click', () => go(Number(d.dataset.dot))));
  on(carousel, 'keydown', (e) => {
    if (e.key === 'ArrowRight') { go(idx + 1); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { go(idx - 1); e.preventDefault(); }
    if (e.key === 'Home') { go(0); e.preventDefault(); }
    if (e.key === 'End') { go(slides - 1); e.preventDefault(); }
  });

  let downX = null;
  on(carousel, 'pointerdown', (e) => { downX = e.clientX; });
  on(carousel, 'pointerup', (e) => {
    if (downX === null) return;
    const dx = e.clientX - downX;
    downX = null;
    if (Math.abs(dx) > 46) go(idx + (dx < 0 ? 1 : -1));
  });
}

/* ---------- accordion ---------- */
$$('[data-acc-btn]').forEach((btn) => {
  on(btn, 'click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (open) {
      btn.setAttribute('aria-expanded', 'false');
      panel.dataset.open = 'false';
    } else {
      $$('[data-acc-btn]').forEach((other) => {
        other.setAttribute('aria-expanded', 'false');
        const p = document.getElementById(other.getAttribute('aria-controls'));
        if (p) p.dataset.open = 'false';
      });
      btn.setAttribute('aria-expanded', 'true');
      panel.dataset.open = 'true';
    }
  });
});

/* ---------- modules kept from patch sheets ---------- */
(function importRack() {
  let rack = [];
  try { rack = JSON.parse(localStorage.getItem('kaze.rack.v1') || '[]'); } catch (e) { rack = []; }
  if (!Array.isArray(rack) || !rack.length) return;
  const chips = $$('[data-module]');
  const usable = rack.filter((id) => chips.some((c) => c.dataset.module === id)).slice(0, MAX_MODULES);
  usable.forEach((id) => {
    const chip = chips.find((c) => c.dataset.module === id);
    if (chip && !state.mods.includes(id)) {
      state.mods.push(id);
      chip.setAttribute('aria-pressed', 'true');
    }
  });
  if (state.mods.length) {
    toast({
      code: 'RACK ' + String(state.mods.length).padStart(2, '0'),
      title: state.mods.length === 1 ? 'One module came with you' : state.mods.length + ' modules came with you',
      body: 'Loaded from the patch sheets saved in this browser. Drop any you changed your mind about.',
      ms: 5200
    });
  }
})();

/* ---------- init ---------- */
setHours(4);
renderSteps();
renderSummary();
