/* Camber Aero — flight-test sheet: stepper, toggles, accordion, validation, ticket. */
import { $, $$, clamp, renderCutouts, toast } from './site.js';

(() => {
  const form = $('[data-form]');
  if (!form) return;

  const state = {
    id: 'ca18',
    name: 'CA-18 Hochwald',
    price: 1720,
    addons: new Map(),
    day: '',
    dayLabel: '',
  };

  /* ---------------- days ---------------- */
  const daySel = $('[data-day]');
  const days = [];
  const base = new Date();
  for (let i = 1; i <= 5; i++) {
    const d = new Date(base.getTime() + i * 864e5);
    days.push(d);
  }
  const fmt = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  if (daySel) {
    daySel.innerHTML = days
      .map((d, i) => `<option value="${d.toISOString().slice(0, 10)}">${fmt(d)} · ridge day ${i + 1}</option>`)
      .join('');
    state.day = daySel.value;
    state.dayLabel = fmt(days[0]);
    daySel.addEventListener('change', () => {
      state.day = daySel.value;
      const hit = days.find((d) => d.toISOString().slice(0, 10) === daySel.value);
      state.dayLabel = hit ? fmt(hit) : daySel.value;
      paintSummary();
    });
  }

  /* ---------------- summary ---------------- */
  const total = () => state.price + Array.from(state.addons.values()).reduce((a, b) => a + b.price, 0);
  const eur = (n) => `€${n.toLocaleString('en-US')}`;

  function paintSummary() {
    const rows = [
      `<div><span>${state.name}</span><span>${eur(state.price)}</span></div>`,
      ...Array.from(state.addons.values()).map((a) => `<div class="add"><span>${a.name}</span><span>+ ${eur(a.price)}</span></div>`),
      `<div><span>First day</span><span>${state.dayLabel || '—'}</span></div>`,
      `<div><span>Length</span><span>2 days · 4 flights</span></div>`,
    ].join('');
    const html = `<div class="sm-head"><b>Your sheet</b><span>Season 2027</span></div>
      <div class="sum-lines">${rows}</div>
      <div class="sum-total"><span>Total</span><b>${eur(total())}</b></div>
      <p class="sum-note">€250 holds the slot and comes back in full for thirty days. No payment is taken on this page.</p>`;
    $$('[data-summary]').forEach((el) => (el.innerHTML = html));
    const note = $('[data-pick-note]');
    if (note) note.textContent = `${state.name} · ${eur(total())}`;
  }

  /* ---------------- picks ---------------- */
  $$('[data-pick]').forEach((b) =>
    b.addEventListener('click', () => {
      $$('[data-pick]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      state.id = b.dataset.pick;
      state.price = parseInt(b.dataset.price, 10);
      state.name = b.querySelector('b').textContent.trim();
      paintSummary();
    })
  );

  /* ---------------- addons ---------------- */
  $$('[data-addon]').forEach((input) => {
    const label = input.closest('.sw').querySelector('.sl');
    const sync = () => {
      if (input.checked) {
        state.addons.set(input.dataset.addon, { name: input.dataset.name, price: parseInt(input.dataset.price, 10) });
        label.textContent = 'On';
      } else {
        state.addons.delete(input.dataset.addon);
        label.textContent = 'Off';
      }
      paintSummary();
    };
    input.addEventListener('change', sync);
    sync();
  });

  /* ---------------- steps ---------------- */
  const steps = $$('[data-step]');
  const panes = $$('.pane');
  let at = 1;
  function go(n) {
    at = clamp(n, 1, 3);
    steps.forEach((s) => {
      const k = +s.dataset.step;
      s.setAttribute('aria-selected', String(k === at));
      if (k < at) s.classList.add('done');
    });
    panes.forEach((p, i) => p.setAttribute('data-on', String(i + 1 === at)));
    if (at === 3) paintSummary();
  }
  steps.forEach((s) => s.addEventListener('click', () => go(+s.dataset.step)));
  $$('[data-next-step]').forEach((b) => b.addEventListener('click', () => go(at + 1)));
  $$('[data-prev-step]').forEach((b) => b.addEventListener('click', () => go(at - 1)));
  steps.forEach((s) => {
    s.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(+s.dataset.step + 1); steps[clamp(+s.dataset.step, 1, 3) - 1].focus(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(+s.dataset.step - 1); }
    });
  });

  /* ---------------- validation + ticket ---------------- */
  const rules = {
    nm: (v) => v.trim().length >= 2,
    em: (v) => /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v.trim()),
    lic: (v) => /^[a-z0-9-]{6,}$/i.test(v.trim()),
  };
  const fields = Object.keys(rules).map((k) => $(`#${k}`));

  function validate() {
    let first = null;
    fields.forEach((f) => {
      const ok = rules[f.id](f.value);
      f.closest('.fld').classList.toggle('bad', !ok);
      f.setAttribute('aria-invalid', String(!ok));
      if (!ok && !first) first = f;
    });
    if (first) first.focus();
    return !first;
  }
  fields.forEach((f) =>
    f.addEventListener('input', () => {
      if (f.closest('.fld').classList.contains('bad') && rules[f.id](f.value)) {
        f.closest('.fld').classList.remove('bad');
        f.setAttribute('aria-invalid', 'false');
      }
    })
  );

  const ticket = $('[data-ticket]');
  const pane3 = $('#pane-3');

  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function issue() {
    if (!validate()) {
      toast('<b>Three fields still need a value.</b> Name, email and licence number.', 'Close');
      return;
    }
    const nm = $('#nm').value.trim();
    const lic = $('#lic').value.trim().toUpperCase();
    const hrs = $('#hrs').value;
    const note = $('#note').value.trim();
    const seed = hash(nm + lic + state.day + state.id + total());
    const ref = `CA-${state.day.slice(2, 4)}${state.day.slice(5, 7)}-${String(seed % 10000).padStart(4, '0')}`;
    const conf = state.addons.size
      ? Array.from(state.addons.values()).map((a) => a.name.toLowerCase()).join(' · ')
      : 'Clean, no add-ons';

    $('[data-tk-name]').textContent = `${state.name} · two days`;
    $('[data-tk-ref]').textContent = ref;
    $('[data-tk-rows]').innerHTML = [
      ['Reference', ref],
      ['Airframe', `${state.name} · ${eur(state.price)}`],
      ['Configuration', conf],
      ['First day', state.dayLabel],
      ['Pilot', `${nm} · ${lic}`],
      ['Hours', hrs],
      ['Total', eur(total())],
      ['Deposit', '€250 · refundable 30 days'],
    ]
      .map(([k, v]) => `<div><span>${k}</span><span>${v}</span></div>`)
      .join('');
    $('[data-tk-next]').textContent = note
      ? `Noted for the briefing: “${note}”. The workshop confirms by mail within one working day.`
      : 'The workshop confirms by mail within one working day. The deposit is refundable for thirty days.';

    const qr = $('[data-tk-qr]');
    let html = '';
    for (let i = 0; i < 81; i++) {
      const r = Math.floor(i / 9), c = i % 9;
      const finder = (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
      let on;
      if (finder) {
        const rr = r < 3 ? r : r - 6;
        const cc = c < 3 ? c : c - 6;
        on = rr === 0 || rr === 2 || cc === 0 || cc === 2 || (rr === 1 && cc === 1);
      } else {
        on = hash(ref + i) % 7 < 3;
      }
      html += `<i class="${on ? 'on' : ''}"></i>`;
    }
    qr.innerHTML = html;

    ticket.hidden = false;
    const wrap = pane3.querySelector('.split');
    if (wrap) wrap.hidden = true;
    const ctrl = pane3.querySelector('.ctrl-row');
    if (ctrl) ctrl.hidden = true;
    steps.forEach((s) => s.classList.add('done'));
    ticket.scrollIntoView({ behavior: 'smooth', block: 'center' });
    toast(`<b>Slot held.</b> Reference ${ref}. The workshop confirms within one working day.`, 'Close');
  }
  $('[data-issue]').addEventListener('click', issue);

  /* ---------------- carry over from the catalogue ---------------- */
  renderCutouts();
  try {
    const carried = sessionStorage.getItem('camber-airframe');
    if (carried) {
      const btn = $$('[data-pick]').find((b) => b.dataset.pick === carried);
      if (btn) {
        btn.click();
        const tag = $('[data-carry]');
        if (tag) tag.hidden = false;
      }
    }
  } catch {}

  paintSummary();
})();
