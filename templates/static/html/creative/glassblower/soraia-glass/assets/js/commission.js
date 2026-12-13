/* Soraia Glass — commission sheet: the three-step brief, the two switches,
   a live estimate, validation that speaks plainly, and the FAQ accordion. */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const form = $('[data-form]');
const success = $('[data-success]');
const stepBtns = $$('[data-step]');
const panels = $$('[data-panel]');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const OFFER = { safety: 65, uv: 38 };

const RATE_LABEL = {
  prism: 'Prism array', fin: 'Cast fins', laminate: 'Laminated dichroic',
  kiln: 'Kiln-formed', unsure: 'Not sure yet'
};

const SPEC_MAP = {
  spine: ['prism', 'Irideo Cyan'], court: ['prism', 'Amber Shift'], fan: ['prism', 'Clear / UV'],
  ridge: ['prism', 'Rose Interference'], 'fin-flat': ['fin', 'Irideo Cyan'], 'fin-raked': ['fin', 'Amber Shift'],
  'fin-shadow': ['fin', 'Clear / UV'], 'fin-deep': ['fin', 'Smoke Dichroic'], 'lam-cyan': ['laminate', 'Irideo Cyan'],
  'lam-amber': ['laminate', 'Amber Shift'], 'lam-safety': ['laminate', 'Clear / UV'], 'lam-rose': ['laminate', 'Rose Interference'],
  slumped: ['kiln', 'Smoke Dichroic'], 'wedge-cast': ['kiln', 'Amber Shift'], ripple: ['kiln', 'Irideo Cyan'], offcut: ['unsure', 'Duotone']
};

const state = {
  step: 1,
  prog: null,
  rate: 0,
  area: 24,
  finish: 'Irideo Cyan',
  thick: '12',
  safety: false,
  uv: false,
  consent: false,
  site: '',
  name: '',
  email: '',
  company: '',
  phone: '',
  when: '',
  notes: ''
};

const eur = (n) => '€' + Math.round(n).toLocaleString('en-GB');

/* ---------------- summary + estimate ---------------- */
function optionsList() {
  const out = [];
  if (state.safety) out.push('Safety laminate');
  if (state.uv) out.push('UV interlayer');
  return out;
}

function updateSummary() {
  const set = (sel, txt, empty) => {
    const el = $(sel);
    if (!el) return;
    el.textContent = txt;
    el.classList.toggle('is-empty', !!empty);
  };
  set('[data-s-program]', state.prog ? RATE_LABEL[state.prog] : 'Not chosen', !state.prog);
  set('[data-s-area]', `${state.area} m²`);
  set('[data-s-finish]', state.finish);
  set('[data-s-thick]', `${state.thick} mm`);
  const opts = optionsList();
  set('[data-s-options]', opts.length ? opts.join(' · ') : 'None', !opts.length);
  set('[data-s-place]', state.site || 'Not set', !state.site);

  const perM2 = (state.rate || 380) + (state.safety ? OFFER.safety : 0) + (state.uv ? OFFER.uv : 0);
  const base = perM2 * state.area;
  const low = base * 0.92;
  const high = base * 1.26;
  const lowEl = $('[data-s-low]');
  const rangeEl = $('[data-s-range]');
  if (lowEl) lowEl.textContent = eur(low);
  if (rangeEl) rangeEl.textContent = `${eur(low)} – ${eur(high)} ex. VAT, delivery excluded`;

  const price = $('[data-switch-price]');
  if (price) {
    const added = (state.safety ? OFFER.safety : 0) + (state.uv ? OFFER.uv : 0);
    price.textContent = added
      ? `+ €${added} / m² added · ${opts.join(' + ')}`
      : 'No options added · €0 / m²';
  }
}

/* ---------------- steps ---------------- */
function go(step, focus) {
  state.step = clamp(step, 1, 3);
  stepBtns.forEach((b) => {
    const n = Number(b.dataset.step);
    b.dataset.state = n === state.step ? 'current' : n < state.step ? 'done' : 'todo';
    b.setAttribute('aria-selected', n === state.step ? 'true' : 'false');
  });
  panels.forEach((p) => {
    p.dataset.active = Number(p.dataset.panel) === state.step ? 'true' : 'false';
  });
  if (focus) {
    const panel = panels.find((p) => Number(p.dataset.panel) === state.step);
    if (panel) {
      const top = panel.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
      const firstField = panel.querySelector('input, select, textarea, button');
      if (firstField) window.setTimeout(() => firstField.focus({ preventScroll: true }), 260);
    }
  }
  if (window.Soraia) window.Soraia.chime('row');
}

stepBtns.forEach((b) => {
  b.addEventListener('click', () => {
    const target = Number(b.dataset.step);
    if (target <= state.step) go(target);
    else if (target === state.step + 1 && validateStep(state.step)) go(target);
  });
});

$$('[data-next]').forEach((b) => b.addEventListener('click', () => {
  if (validateStep(state.step)) go(state.step + 1, true);
}));
$$('[data-back]').forEach((b) => b.addEventListener('click', () => go(state.step - 1, true)));

/* ---------------- program radios ---------------- */
const progs = $$('[data-prog]');
progs.forEach((p) => {
  p.addEventListener('click', () => {
    state.prog = p.dataset.prog;
    state.rate = Number(p.dataset.rate) || 380;
    progs.forEach((q) => q.setAttribute('aria-checked', q === p ? 'true' : 'false'));
    setError('program', '');
    updateSummary();
    if (window.Soraia) window.Soraia.chime('row');
  });
});

/* ---------------- switches ---------------- */
$$('[data-switch]').forEach((sw) => {
  sw.addEventListener('click', () => {
    const key = sw.dataset.switch;
    const on = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', on ? 'true' : 'false');
    state[key] = on;
    if (key === 'consent') setError('consent', '');
    updateSummary();
    if (window.Soraia) window.Soraia.chime('row');
  });
});

/* ---------------- area ---------------- */
const areaInput = $('[data-area]');
const areaRange = $('[data-area-range]');
const areaOut = $('[data-area-out]');

function setArea(v, from) {
  const n = clamp(Math.round(Number(v) || 0), 2, 400);
  state.area = n;
  if (from !== 'input' && areaInput) areaInput.value = String(n);
  if (from !== 'range' && areaRange) areaRange.value = String(n);
  if (areaOut) areaOut.textContent = `${n} m²`;
  updateSummary();
}
if (areaInput) {
  areaInput.addEventListener('input', () => {
    const v = Number(areaInput.value);
    if (v >= 2 && v <= 400) { setArea(v, 'input'); setError('area', ''); }
  });
  areaInput.addEventListener('blur', () => {
    const v = Number(areaInput.value);
    if (!areaInput.value) setError('area', 'We need an area to price it — 2 m² minimum.');
    else if (v < 2 || v > 400) {
      setError('area', 'Between 2 and 400 m² on this sheet. For more, write to the studio.');
      setArea(v, 'input');
    } else setError('area', '');
  });
}
if (areaRange) areaRange.addEventListener('input', () => setArea(areaRange.value, 'range'));

/* ---------------- selects and text ---------------- */
const finishSel = $('[data-finish]');
if (finishSel) finishSel.addEventListener('change', () => {
  state.finish = finishSel.value;
  updateSummary();
});
const thickSel = $('[data-thick]');
if (thickSel) thickSel.addEventListener('change', () => {
  state.thick = thickSel.value;
  updateSummary();
});

function wireText(sel, key, extra) {
  const el = $(sel);
  if (!el) return;
  el.addEventListener('input', () => {
    state[key] = el.value;
    if (extra) extra();
    updateSummary();
  });
  el.addEventListener('blur', () => {
    if (key === 'name') validateName(true);
    if (key === 'email') validateEmail(true);
  });
}
wireText('[data-site]', 'site');
wireText('[data-name]', 'name');
wireText('[data-email]', 'email');
wireText('[data-company]', 'company');
wireText('[data-phone]', 'phone');
wireText('[data-notes]', 'notes');
const whenSel = $('[data-when]');
if (whenSel) whenSel.addEventListener('change', () => { state.when = whenSel.value; });

/* ---------------- errors ---------------- */
function setError(key, msg) {
  const el = $(`[data-err="${key}"]`);
  if (el) el.textContent = msg || '';
  const field = {
    program: null, area: areaInput, name: $('[data-name]'), email: $('[data-email]'), consent: null
  }[key];
  if (field) field.setAttribute('aria-invalid', msg ? 'true' : 'false');
}

function validateName(quiet) {
  const v = (state.name || '').trim();
  if (!v) { if (!quiet) setError('name', 'A name, so the reply is not "hello there".'); return false; }
  if (v.length < 2) { setError('name', 'That looks short — two characters at least.'); return false; }
  setError('name', '');
  return true;
}
function validateEmail(quiet) {
  const v = (state.email || '').trim();
  if (!v) { if (!quiet) setError('email', 'We need somewhere to send the drawing.'); return false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
    setError('email', 'That address is missing something — check the @ and the dot.');
    return false;
  }
  setError('email', '');
  return true;
}

function validateStep(step) {
  if (step === 1) {
    let ok = true;
    if (!state.prog) { setError('program', 'Pick the family closest to the drawing — or "not sure".'); ok = false; }
    else setError('program', '');
    const area = Number(areaInput ? areaInput.value : state.area);
    if (!area || area < 2 || area > 400) {
      setError('area', 'Between 2 and 400 m² on this sheet.');
      ok = false;
    } else setError('area', '');
    if (!ok && window.Soraia) window.Soraia.chime('alert');
    return ok;
  }
  if (step === 3) {
    const okName = validateName();
    const okEmail = validateEmail();
    if (!state.consent) setError('consent', 'Tick this so we can keep the brief on file.');
    else setError('consent', '');
    return okName && okEmail && state.consent;
  }
  return true;
}

/* ---------------- submit ---------------- */
let reference = 'SG-14-' + String(Math.floor(1000 + Math.random() * 8999));

function setRef(v) {
  reference = v;
  const a = $('[data-ref]');
  const b = $('[data-ref-small]');
  if (a) a.textContent = v;
  if (b) b.textContent = v;
}
setRef(reference);

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok1 = validateStep(1);
    const ok3 = validateStep(3);
    if (!ok1) { go(1, true); return; }
    if (!ok3) { go(3, true); return; }

    setRef('SG-14-' + String(Math.floor(1000 + Math.random() * 8999)));
    const recap = $('[data-recap]');
    if (recap) {
      const rows = [
        ['Program', RATE_LABEL[state.prog] || '—'],
        ['Area', `${state.area} m²`],
        ['Finish', state.finish],
        ['Build', `${state.thick} mm · ${optionsList().length ? optionsList().join(' + ') : 'no options'}`],
        ['Where', state.site || '—'],
        ['Due', state.when || 'No fixed date'],
        ['Contact', `${state.name} · ${state.email}`]
      ];
      recap.innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    }
    form.style.display = 'none';
    $$('.stepper').forEach((s) => { s.style.display = 'none'; });
    if (success) {
      success.dataset.active = 'true';
      const top = success.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
    }
    if (window.Soraia) {
      window.Soraia.chime('confirm');
      window.Soraia.toast({
        key: 'brief-' + reference,
        head: 'Brief sent · ' + reference,
        body: 'On the bench for <b>cycle 15</b>. A reply inside four working days.',
        timeout: 9000
      });
    }
  });
}

const copyBtn = $('[data-copy]');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(reference);
      copyBtn.textContent = 'Copied';
    } catch (err) {
      copyBtn.textContent = reference;
    }
    window.setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2200);
  });
}

const restart = $('[data-restart]');
if (restart) {
  restart.addEventListener('click', () => {
    if (success) success.dataset.active = 'false';
    if (form) form.style.display = '';
    $$('.stepper').forEach((s) => { s.style.display = ''; });
    go(1);
  });
}

/* ---------------- FAQ accordion ---------------- */
$$('[data-faq] .faq-q').forEach((q) => {
  const panel = document.getElementById(q.getAttribute('aria-controls'));
  if (!panel) return;
  const setHeight = (open) => {
    panel.style.height = open ? panel.scrollHeight + 'px' : '0px';
    q.setAttribute('aria-expanded', open ? 'true' : 'false');
  };
  if (q.getAttribute('aria-expanded') === 'true') setHeight(true);
  q.addEventListener('click', () => {
    const isOpen = q.getAttribute('aria-expanded') === 'true';
    $$('[data-faq] .faq-q').forEach((other) => {
      const p = document.getElementById(other.getAttribute('aria-controls'));
      if (other === q) return;
      other.setAttribute('aria-expanded', 'false');
      if (p) p.style.height = '0px';
    });
    setHeight(!isOpen);
    if (!isOpen && window.Soraia) window.Soraia.chime('row');
  });
});
window.addEventListener('resize', () => {
  $$('[data-faq] .faq-q').forEach((q) => {
    const p = document.getElementById(q.getAttribute('aria-controls'));
    if (p && q.getAttribute('aria-expanded') === 'true') p.style.height = p.scrollHeight + 'px';
  });
});

/* ---------------- deep link from the section sheet ---------------- */
const spec = new URLSearchParams(location.search).get('spec');
if (spec && SPEC_MAP[spec]) {
  const [prog, finish] = SPEC_MAP[spec];
  const btn = progs.find((p) => p.dataset.prog === prog);
  if (btn) btn.click();
  if (finishSel) {
    const opt = Array.from(finishSel.options).find((o) => o.value === finish);
    if (opt) { finishSel.value = finish; state.finish = finish; }
  }
  if (window.Soraia) {
    window.Soraia.toast({
      key: 'prefill-' + spec,
      head: 'Prefilled from the section sheet',
      body: `Program <b>${RATE_LABEL[prog]}</b>, finish <b>${finish}</b>. Change anything you like.`,
      timeout: 7000
    });
  }
}

updateSummary();
setArea(state.area);
