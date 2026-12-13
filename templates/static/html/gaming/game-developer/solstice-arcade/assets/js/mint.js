/* Mint — stepper, toggles, live price, validated print order */
import { $, $$, toast, Sound } from './site.js';

const form = document.getElementById('order-form');
if (form) {
  const BASE = { zine: 18, poster: 32, bundle: 46 };
  const LABEL = { zine: 'Zine', poster: 'Poster', bundle: 'Bundle' };
  const PAPER = { recycled: 0, cotton: 3 };
  const PAPER_LABEL = { recycled: 'Recycled 300 gsm', cotton: 'Cotton 350 gsm' };

  const state = { step: 1, format: 'zine', qty: 1, foil: false, sleeve: false, paper: 'recycled' };

  const panels = $$('[data-panel]', form);
  const tabs = $$('[data-step-tab]');
  const backBtn = $('[data-back]');
  const contBtn = $('[data-continue]');
  const submitBtn = $('[data-submit]');
  const sumLines = $('[data-sum-lines]');
  const sumTotal = $('[data-sum-total]');
  const sumMobile = $('[data-sum-mobile]');
  const sumEdition = $('[data-sum-edition]');
  const reviewSpec = $('[data-review-spec]');
  const reviewTotal = $('[data-review-total]');
  const success = $('[data-success]');

  function totals() {
    const unit = BASE[state.format] + PAPER[state.paper] + (state.foil ? 6 : 0) + (state.sleeve ? 4 : 0);
    const subtotal = unit * state.qty;
    const shipping = subtotal >= 60 ? 0 : 5;
    return { unit, subtotal, shipping, total: subtotal + shipping };
  }

  function money(n) { return '$' + n; }

  function paintSummary() {
    const t = totals();
    const rows = [];
    rows.push(`<div class="summary-line"><span>${LABEL[state.format]} × ${state.qty}</span><b>${money(BASE[state.format] * state.qty)}</b></div>`);
    rows.push(`<div class="summary-line"><span>${PAPER_LABEL[state.paper]}</span><b>${PAPER[state.paper] ? '+' + money(PAPER[state.paper] * state.qty) : 'incl.'}</b></div>`);
    if (state.foil) rows.push(`<div class="summary-line is-add"><span>Foil stamp</span><b>+${money(6 * state.qty)}</b></div>`);
    if (state.sleeve) rows.push(`<div class="summary-line is-add"><span>Numbered sleeve</span><b>+${money(4 * state.qty)}</b></div>`);
    rows.push(`<div class="summary-line"><span>Shipping</span><b>${t.shipping ? money(t.shipping) : 'free'}</b></div>`);
    sumLines.innerHTML = rows.join('');
    sumTotal.textContent = money(t.total);
    if (sumMobile) sumMobile.textContent = money(t.total);
    if (sumEdition) sumEdition.textContent = `NO. ${String(241 - state.qty + 1).padStart(3, '0')} / 250`;
    if (reviewSpec) {
      const bits = [`${LABEL[state.format]} × ${state.qty}`, PAPER_LABEL[state.paper].split(' ')[0].toLowerCase() + ' paper'];
      if (state.foil) bits.push('foil');
      if (state.sleeve) bits.push('numbered sleeve');
      reviewSpec.textContent = bits.join(' · ');
      reviewTotal.textContent = money(t.total);
    }
  }

  function paintStep() {
    panels.forEach((p) => { p.hidden = Number(p.dataset.panel) !== state.step; });
    tabs.forEach((tab) => {
      const n = Number(tab.dataset.stepTab);
      tab.dataset.state = n === state.step ? 'active' : n < state.step ? 'done' : 'todo';
      tab.setAttribute('aria-current', n === state.step ? 'step' : 'false');
    });
    backBtn.hidden = state.step === 1;
    contBtn.hidden = state.step === 3;
    submitBtn.hidden = state.step !== 3;
    paintSummary();
  }

  function goStep(n) {
    state.step = Math.min(3, Math.max(1, n));
    paintStep();
  }

  tabs.forEach((tab) => tab.addEventListener('click', () => {
    Sound.chime('step');
    goStep(Number(tab.dataset.stepTab));
  }));
  contBtn.addEventListener('click', () => goStep(state.step + 1));
  backBtn.addEventListener('click', () => goStep(state.step - 1));

  /* quantity */
  $$('[data-qty]').forEach((b) => b.addEventListener('click', () => {
    state.qty = Math.min(10, Math.max(1, state.qty + Number(b.dataset.qty)));
    $('[data-qty-out]').textContent = state.qty;
    Sound.chime('step');
    paintSummary();
  }));

  /* format + paper */
  $$('input[name="format"]').forEach((r) => r.addEventListener('change', () => {
    state.format = r.value;
    paintSummary();
  }));
  $$('input[name="paper"]').forEach((r) => r.addEventListener('change', () => {
    state.paper = r.value;
    paintSummary();
  }));

  /* toggles */
  $$('[data-switch]').forEach((sw) => sw.addEventListener('click', () => {
    const on = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', String(on));
    state[sw.dataset.switch] = on;
    Sound.chime(on ? 'pick' : 'step');
    paintSummary();
  }));

  /* dedication counter */
  const ded = $('#dedication');
  const cc = $('[data-cc]');
  ded.addEventListener('input', () => { cc.textContent = ded.value.length; });

  /* validation */
  const FIELD_IDS = { name: 'f-name', email: 'f-email', address: 'f-address', city: 'f-city', postal: 'f-postal', country: 'f-country' };
  const rules = {
    name: (v) => v.trim().length >= 2 || 'Enter the name for the shipping label.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'That address needs an @ and a domain.',
    address: (v) => v.trim().length >= 5 || 'Add a street and a number.',
    city: (v) => v.trim().length >= 2 || 'Enter a city.',
    postal: (v) => v.replace(/\s/g, '').length >= 4 || 'At least four characters.',
    country: (v) => !!v || 'Choose a country.'
  };

  function checkField(name) {
    const input = document.getElementById(FIELD_IDS[name]);
    if (!input) return true;
    const rule = rules[name];
    const res = rule(input.value);
    const err = document.getElementById('err-' + name);
    const ok = res === true;
    input.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (err) err.dataset.show = ok ? 'false' : 'true';
    return ok;
  }

  ['name', 'email', 'address', 'city', 'postal', 'country'].forEach((n) => {
    const input = document.getElementById(FIELD_IDS[n]);
    input.addEventListener('blur', () => { if (input.value.trim()) checkField(n); });
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') checkField(n);
    });
    input.addEventListener('change', () => { if (input.value.trim()) checkField(n); });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = ['name', 'email', 'address', 'city', 'postal', 'country'].map(checkField).every(Boolean);
    if (!ok) {
      const firstBad = form.querySelector('[aria-invalid="true"]');
      firstBad?.focus();
      toast('Three fields need a look', 'Name, email and the delivery address are required.', 'info', 4200);
      Sound.chime('step');
      return;
    }
    const t = totals();
    const ref = 'SA-2026-' + String((Date.now() % 8000) + 1200);
    const copy = $('[data-success-copy]');
    const refEl = $('[data-success-ref]');
    const extra = state.foil || state.sleeve
      ? ` Finished with ${[state.foil ? 'a foil stamp' : '', state.sleeve ? 'a numbered sleeve' : ''].filter(Boolean).join(' and ')}.`
      : '';
    copy.textContent = `${LABEL[state.format]} × ${state.qty} is reserved in the 250-copy run, on ${PAPER_LABEL[state.paper].toLowerCase()}.${extra} The workshop sends a proof before it prints, and the parcel leaves Rotterdam on 12 January. Total ${money(t.total)}.`;
    refEl.textContent = `ORDER ${ref} · ${state.qty} ${state.qty > 1 ? 'copies' : 'copy'} · ${money(t.total)}`;
    form.hidden = true;
    success.hidden = false;
    document.querySelectorAll('.toast').forEach((t) => t.remove());
    Sound.chime('unlock');
    toast('Reserved on the press list', `Order ${ref} · ${money(t.total)}`, 'trophy', 6000);
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  $('[data-restart]').addEventListener('click', () => {
    success.hidden = true;
    form.hidden = false;
    goStep(1);
    window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' });
  });

  /* accordion */
  $$('.acc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      const wasOpen = btn.getAttribute('aria-expanded') === 'true';
      $$('.acc-btn').forEach((b) => {
        if (b === btn) return;
        const p = document.getElementById(b.getAttribute('aria-controls'));
        b.setAttribute('aria-expanded', 'false');
        if (p) { p.style.height = p.scrollHeight + 'px'; requestAnimationFrame(() => { p.style.height = '0px'; }); }
      });
      btn.setAttribute('aria-expanded', String(!wasOpen));
      if (wasOpen) {
        panel.style.height = panel.scrollHeight + 'px';
        requestAnimationFrame(() => { panel.style.height = '0px'; });
      } else {
        panel.style.height = '0px';
        requestAnimationFrame(() => { panel.style.height = panel.scrollHeight + 'px'; });
        panel.addEventListener('transitionend', function done(e) {
          if (e.propertyName !== 'height') return;
          panel.style.height = 'auto';
          panel.removeEventListener('transitionend', done);
        });
      }
      Sound.chime('step');
    });
  });

  paintStep();
}
