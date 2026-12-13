/* Riven Press — commission an edition: three-step stepper, switches, accordion,
   and a form that actually validates before it says thank you. */

const state = {
  step: 1,
  opts: { proofset: true, deckle: false, blind: false },
  delivery: 'courier'
};
const COST = {
  setup: 180,
  perSort: 2.4,
  perImpression: 0.35,
  proofset: 45,
  deckle: 30,
  blind: 60
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

function money(n) {
  return '€' + Math.round(n).toLocaleString('en-GB');
}

/* ---------- reading the form ---------- */
function val(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

function estimate() {
  const sorts = Math.max(1, Number(val('fSorts')) || 0);
  const imps = Math.max(0, Number(val('fImpressions')) || 0);
  const casting = COST.setup + sorts * COST.perSort;
  const pressing = imps * COST.perImpression;
  let options = 0;
  if (state.opts.proofset) options += COST.proofset;
  if (state.opts.deckle) options += COST.deckle;
  if (state.opts.blind) options += COST.blind;
  if (state.delivery === 'freight') options += 95;
  return { casting, pressing, options, total: casting + pressing + options };
}

function optLabel() {
  const a = [];
  if (state.opts.proofset) a.push('Proof set');
  if (state.opts.deckle) a.push('Deckle');
  if (state.opts.blind) a.push('Blind');
  return a.length ? a.join(' · ') : 'None';
}

function paintSummary() {
  const e = estimate();
  const ed = $('[data-sum-edition]');
  if (ed) ed.textContent = val('fEdition') || 'Untitled edition';
  setText('[data-sum-series]', val('fSeries'));
  setText('[data-sum-size]', val('fSize') + ' pt');
  setText('[data-sum-sorts]', val('fSorts') || '—');
  setText('[data-sum-imps]', val('fImpressions') || '—');
  setText('[data-sum-stock]', (val('fStock') || '').replace(/\s*—.*$/, ''));
  setText('[data-sum-opts]', optLabel());
  setText('[data-sum-cast]', money(e.casting));
  setText('[data-sum-press]', money(e.pressing));
  setText('[data-sum-proof]', money(e.options));
  setText('[data-sum-total]', money(e.total));
  setText('[data-sum-step]', String(state.step));
  setText('[data-sum-state]', ['the sort', 'the proof', 'delivery'][state.step - 1]);
}
function setText(sel, txt) {
  const el = document.querySelector(sel);
  if (el) el.textContent = txt;
}

/* ---------- validation ---------- */
function setError(id, msg) {
  const field = document.getElementById(id);
  const err = document.querySelector(`[data-err="${id}"]`);
  if (field) {
    if (msg) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }
  if (err) {
    err.textContent = msg || '';
    err.setAttribute('data-show', msg ? 'true' : 'false');
  }
  return !msg;
}

function checkField(id) {
  const v = val(id);
  switch (id) {
    case 'fEdition':
      return setError(id, v.length < 3 ? 'Give the edition a name of at least three characters.' : '');
    case 'fSorts': {
      const n = Number(v);
      if (!v || !Number.isFinite(n)) return setError(id, 'How many sorts? A number between 1 and 400.');
      if (n < 1 || n > 400) return setError(id, 'Between 1 and 400 sorts per commission.');
      if (!Number.isInteger(n)) return setError(id, 'Whole sorts only — no half slugs.');
      return setError(id, '');
    }
    case 'fImpressions': {
      const n = Number(v);
      if (!v || !Number.isFinite(n)) return setError(id, 'How many impressions? 10 to 1,200.');
      if (n < 10 || n > 1200) return setError(id, 'Between 10 and 1,200 impressions on this press.');
      return setError(id, '');
    }
    case 'fName':
      return setError(id, v.length < 2 ? 'A name for the invoice, please.' : '');
    case 'fEmail':
      if (!v) return setError(id, 'We need an email to send the proof notice.');
      return setError(id, /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v) ? '' : 'That address will bounce. Check the @ and the domain.');
    case 'fStreet':
      return setError(id, v.length < 4 ? 'Street and number, so the courier can find you.' : '');
    case 'fCity':
      return setError(id, v.length < 2 ? 'City, please.' : '');
    case 'fPost':
      if (!v) return setError(id, 'A postcode, or “collect” if you are picking it up.');
      return setError(id, v.length < 3 ? 'That postcode is too short.' : '');
    case 'fConsent': {
      const el = document.getElementById('fConsent');
      return setError(id, el && el.checked ? '' : 'Please confirm the deposit and the tolerance.');
    }
    default:
      return true;
  }
}

const STEP_FIELDS = {
  1: ['fEdition', 'fSorts', 'fImpressions'],
  2: [],
  3: ['fName', 'fEmail', 'fStreet', 'fCity', 'fPost', 'fConsent']
};

function validateStep(n) {
  let ok = true;
  let first = null;
  STEP_FIELDS[n].forEach(id => {
    const good = checkField(id);
    if (!good) {
      ok = false;
      if (!first) first = document.querySelector(`[data-err="${id}"]`);
    }
  });
  if (!ok && first) {
    first.scrollIntoView({ block: 'center', behavior: 'smooth' });
    const fid = first.getAttribute('data-err');
    const f = document.getElementById(fid);
    if (f) setTimeout(() => f.focus({ preventScroll: true }), 220);
    if (window.Riven) window.Riven.clack(0.35);
  }
  return ok;
}

/* ---------- stepper ---------- */
function setStep(n, opts) {
  if (n < 1 || n > 3) return;
  state.step = n;
  $$('[data-panel]').forEach(p => {
    const active = Number(p.getAttribute('data-panel')) === n;
    p.setAttribute('data-active', active ? 'true' : 'false');
  });
  $$('[data-step]').forEach(s => {
    const sn = Number(s.getAttribute('data-step'));
    const st = sn === n ? 'active' : sn < n ? 'done' : 'todo';
    s.setAttribute('data-state', st);
    s.setAttribute('aria-selected', sn === n ? 'true' : 'false');
    s.tabIndex = sn === n ? 0 : -1;
  });
  paintSummary();
  if (!opts || opts.focus !== false) {
    const panel = document.querySelector(`[data-panel="${n}"]`);
    if (panel) {
      const h = panel.querySelector('h2, input, select, button');
      const invited = panel.querySelector('input, select');
      if (invited) setTimeout(() => invited.focus({ preventScroll: true }), 120);
      panel.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
  }
  if (window.Riven && !(opts && opts.silent)) window.Riven.clack(0.4);
}

function initStepper() {
  $$('[data-step]').forEach(btn => {
    btn.addEventListener('click', () => {
      const n = Number(btn.getAttribute('data-step'));
      if (n === state.step) return;
      if (n < state.step) { setStep(n); return; }
      // moving forward: validate every step on the way
      for (let s = state.step; s < n; s++) {
        if (!validateStep(s)) { setStep(s, { silent: true }); return; }
      }
      setStep(n);
    });
    btn.addEventListener('keydown', e => {
      const n = Number(btn.getAttribute('data-step'));
      if (e.key === 'ArrowRight' && n < 3) { e.preventDefault(); document.querySelector(`[data-step="${n + 1}"]`).focus(); }
      if (e.key === 'ArrowLeft' && n > 1) { e.preventDefault(); document.querySelector(`[data-step="${n - 1}"]`).focus(); }
    });
  });
}

/* ---------- switches ---------- */
function initToggles() {
  $$('[data-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-toggle');
      state.opts[key] = !state.opts[key];
      btn.setAttribute('aria-checked', state.opts[key] ? 'true' : 'false');
      paintSummary();
      if (window.Riven) window.Riven.clack(0.5);
    });
  });
}

/* ---------- delivery chips ---------- */
function initDelivery() {
  $$('[data-delivery]').forEach(chip => {
    chip.addEventListener('click', () => {
      state.delivery = chip.getAttribute('data-delivery');
      $$('[data-delivery]').forEach(c => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
      paintSummary();
    });
  });
}

/* ---------- accordion ---------- */
function initAccordion() {
  $$('.acc-btn').forEach(btn => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    const open = btn.getAttribute('aria-expanded') === 'true';
    panel.setAttribute('data-open', open ? 'true' : 'false');
    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      panel.setAttribute('data-open', isOpen ? 'false' : 'true');
    });
  });
}

/* ---------- submit ---------- */
function initForm() {
  const form = document.getElementById('commissionForm');
  if (!form) return;

  $$('[data-next]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = Number(btn.getAttribute('data-next'));
      const from = target - 1;
      if (!validateStep(from)) return;
      setStep(target);
    });
  });
  $$('[data-prev]').forEach(btn => {
    btn.addEventListener('click', () => {
      setStep(Number(btn.getAttribute('data-prev')));
    });
  });

  $$('input, select, textarea').forEach(el => {
    el.addEventListener('input', () => {
      if (el.id) {
        const err = document.querySelector(`[data-err="${el.id}"]`);
        if (err && err.getAttribute('data-show') === 'true') checkField(el.id);
      }
      paintSummary();
    });
    el.addEventListener('change', () => {
      if (el.id) checkField(el.id);
      paintSummary();
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateStep(1)) { setStep(1, { silent: true }); validateStep(1); return; }
    if (!validateStep(3)) { setStep(3, { silent: true }); validateStep(3); return; }

    const e2 = estimate();
    const ref = 'RP-2027-0' + String(120 + Math.floor(Math.random() * 60));
    const rows = $('[data-done-rows]');
    if (rows) {
      rows.innerHTML = `
        <span>Reference — <b>${ref}</b></span>
        <span>Edition — <b>${escapeHtml(val('fEdition'))}</b> · ${escapeHtml(val('fSeries'))} · ${val('fSize')} pt</span>
        <span>Sorts — <b>${val('fSorts')}</b> · impressions — <b>${val('fImpressions')}</b> · ${escapeHtml((val('fStock') || '').replace(/\\s*—.*$/, ''))}</span>
        <span>Options — <b>${optLabel()}</b> · delivery — <b>${state.delivery}</b></span>
        <span>Estimate — <b>${money(e2.total)}</b> · deposit due — <b>${money(e2.total * 0.4)}</b></span>`;
    }
    form.hidden = true;
    const stepbar = document.querySelector('.stepper');
    if (stepbar) {
      stepbar.style.opacity = '.55';
      stepbar.style.pointerEvents = 'none';
      $$('[data-step]', stepbar).forEach(s => { s.setAttribute('data-state', 'done'); s.setAttribute('aria-selected', 'false'); });
    }
    const done = document.getElementById('donePanel');
    if (done) {
      done.hidden = false;
      done.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
    setText('[data-sum-state]', 'sent');
    if (window.Riven) {
      window.Riven.clack(1);
      window.Riven.toast('Commission logged', `${ref} · ${val('fSeries')} at ${val('fSize')} pt. Proof notice within two working days.`, 6500);
    }
  });
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function initEdition() {
  const go = () => {
    initStepper();
    initToggles();
    initDelivery();
    initAccordion();
    initForm();
    paintSummary();
    $$('[data-step]').forEach(s => {
      const n = Number(s.getAttribute('data-step'));
      s.tabIndex = n === 1 ? 0 : -1;
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go, { once: true });
  else go();
}
