/* Vespera Atelier — Commission */
(function () {
  'use strict';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const toast = window.VA.toast;
  const euro = (v) => '€' + v.toLocaleString('en-GB');

  /* ------------------------------------------------------------ minis */
  $$('[data-mini]').forEach((el) => {
    el.innerHTML = window.VArt.mini(el.getAttribute('data-mini'));
  });

  /* ------------------------------------------------------------ state */
  const bodies = {
    '04': { name: 'Vespera 04', price: 4200, lead: '14 weeks' },
    '06': { name: 'Vespera 06', price: 6750, lead: '18 weeks' },
    '09': { name: 'Vespera 09', price: 8900, lead: '22 weeks' }
  };
  const finishes = {
    obsidian: { name: 'Obsidian black', price: 0 },
    titanium: { name: 'Bare titanium', price: 320 },
    violet: { name: 'Violet anodised', price: 420 }
  };
  const lenses = {
    'optik-35': { name: 'Optik 35', price: 2200 },
    'optik-50': { name: 'Optik 50', price: 2850 },
    'optik-28': { name: 'Optik 28', price: 1650 },
    'optik-75': { name: 'Optik 75', price: 2450 },
    'optik-21': { name: 'Optik 21', price: 1950 },
    none: { name: 'No lens', price: 0 }
  };
  const state = {
    step: 0,
    body: '04',
    finish: 'obsidian',
    lens: 'optik-35',
    engrave: '',
    case: false,
    hand: false,
    sent: false
  };

  /* ------------------------------------------------------------ summary */
  function total() {
    return bodies[state.body].price + finishes[state.finish].price + lenses[state.lens].price + (state.case ? 180 : 0) + (state.hand ? 240 : 0);
  }

  function paintSummary() {
    $('[data-sum-body]').textContent = bodies[state.body].name;
    $('[data-sum-finish]').textContent = finishes[state.finish].name;
    $('[data-sum-lens]').textContent = lenses[state.lens].name;
    $('[data-sum-engrave]').textContent = state.engrave.trim() ? '“' + state.engrave.trim() + '”' : '—';
    $('[data-sum-case]').textContent = state.case ? 'Yes · €180' : 'No';
    $('[data-sum-delivery]').textContent = state.hand ? 'Hand delivery · €240' : 'Courier';
    $('[data-sum-total]').textContent = euro(total());
    $('[data-sum-lead]').textContent = bodies[state.body].lead;
    $('[data-sum-bar]').style.width = ((state.step + 1) / 3) * 100 + '%';
  }

  /* ------------------------------------------------------------ choices */
  $$('[data-group]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.getAttribute('data-group');
      $$('[data-group="' + group + '"]').forEach((b) => b.setAttribute('aria-checked', 'false'));
      btn.setAttribute('aria-checked', 'true');
      const value = btn.getAttribute('data-value');
      if (group === 'body') state.body = value;
      if (group === 'finish') state.finish = value;
      if (group === 'lens') state.lens = value;
      paintSummary();
      window.VA.sound.tick(1);
    });
  });

  /* ------------------------------------------------------------ steps */
  const stepEls = $$('[data-step]');
  const dots = $$('[data-step-dot]');

  function go(next) {
    state.step = Math.max(0, Math.min(2, next));
    stepEls.forEach((el) => {
      el.hidden = Number(el.getAttribute('data-step')) !== state.step;
    });
    dots.forEach((dot, i) => {
      if (i === state.step) dot.setAttribute('aria-current', 'step');
      else dot.removeAttribute('aria-current');
      dot.setAttribute('data-done', String(i < state.step));
    });
    $('[data-step-bar]').style.width = ((state.step + 1) / 3) * 100 + '%';
    paintSummary();
    const panel = $('.comm-main');
    if (panel) {
      const top = panel.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: window.VA.reduce.matches ? 'auto' : 'smooth' });
    }
    const legend = stepEls[state.step].querySelector('.step__legend');
    if (legend) {
      legend.setAttribute('tabindex', '-1');
      legend.focus({ preventScroll: true });
    }
  }

  $$('[data-next]').forEach((b) => b.addEventListener('click', () => go(state.step + 1)));
  $$('[data-back]').forEach((b) => b.addEventListener('click', () => go(state.step - 1)));

  /* ------------------------------------------------------------ switches */
  $$('[data-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-toggle');
      const next = btn.getAttribute('aria-checked') !== 'true';
      btn.setAttribute('aria-checked', String(next));
      if (key === 'case') state.case = next;
      if (key === 'hand') state.hand = next;
      paintSummary();
      window.VA.sound.tick(next ? 2 : 0);
    });
  });

  /* ------------------------------------------------------------ engraving */
  const engrave = $('[data-engrave]');
  if (engrave) {
    engrave.addEventListener('input', () => {
      state.engrave = engrave.value.toUpperCase().replace(/[^A-Z0-9 .·-]/g, '');
      engrave.value = state.engrave;
      $('[data-engrave-count]').textContent = state.engrave.length + ' / 18';
      paintSummary();
    });
  }

  /* ------------------------------------------------------------ validation */
  function setError(name, message) {
    const field = $('[data-field="' + name + '"]');
    if (!field) return;
    const target = field.querySelector('[data-error]');
    if (message) {
      field.setAttribute('data-invalid', 'true');
      const input = field.querySelector('input, textarea');
      if (input) input.setAttribute('aria-invalid', 'true');
      if (target) target.textContent = message;
    } else {
      field.removeAttribute('data-invalid');
      const input = field.querySelector('input, textarea');
      if (input) input.removeAttribute('aria-invalid');
      if (target) target.textContent = '';
    }
  }

  const emailRe = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

  function validate() {
    const name = $('#fName');
    const mail = $('#fEmail');
    const city = $('#fCity');
    let firstBad = null;
    if (!name.value.trim() || name.value.trim().length < 2) {
      setError('name', 'A name is needed on the drawing.');
      firstBad = firstBad || name;
    } else setError('name', '');
    if (!emailRe.test(mail.value.trim())) {
      setError('email', 'That address will not reach you. Check the spelling.');
      firstBad = firstBad || mail;
    } else setError('email', '');
    if (!city.value.trim() || city.value.trim().length < 2) {
      setError('city', 'A city for the courier, please.');
      firstBad = firstBad || city;
    } else setError('city', '');
    if (firstBad) {
      firstBad.focus({ preventScroll: false });
      toast('Check three fields', 'Name, email and city are needed before we can send the drawing.', 'plain');
      return false;
    }
    return true;
  }

  ['fName', 'fEmail', 'fCity'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      const field = el.closest('.field');
      if (field && field.getAttribute('data-invalid') === 'true') {
        setError(field.getAttribute('data-field'), '');
      }
    });
  });

  /* ------------------------------------------------------------ submit */
  const submit = $('[data-submit]');
  const stepsWrap = $('[data-steps]');
  const sent = $('[data-sent]');
  const stepper = $('[data-stepper]');

  function reference() {
    const d = new Date();
    const n = String(Math.floor(Math.random() * 900) + 100);
    return 'VA-' + String(d.getFullYear()).slice(2) + '-' + n;
  }

  if (submit) {
    submit.addEventListener('click', () => {
      if (state.sent) return;
      if (!validate()) return;
      submit.disabled = true;
      const label = submit.innerHTML;
      submit.innerHTML = 'Sending…';
      setTimeout(() => {
        state.sent = true;
        stepEls.forEach((el) => { el.hidden = true; });
        if (stepper) stepper.hidden = true;
        sent.hidden = false;
        $('[data-sent-ref]').textContent = reference();
        $('[data-sent-body]').textContent = bodies[state.body].name + ' · ' + finishes[state.finish].name;
        $('[data-sent-total]').textContent = euro(total());
        submit.disabled = false;
        submit.innerHTML = label;
        paintSummary();
        window.VA.sound.shutter();
        toast('Sent to Trieste', 'The bench replies within two days with a drawing and a date.', 'lime');
        sent.scrollIntoView({ behavior: window.VA.reduce.matches ? 'auto' : 'smooth', block: 'center' });
      }, 950);
    });
  }

  const again = $('[data-again]');
  if (again) {
    again.addEventListener('click', () => {
      state.sent = false;
      sent.hidden = true;
      if (stepper) stepper.hidden = false;
      ['fName', 'fEmail', 'fCity', 'fNotes'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      if (engrave) {
        engrave.value = '';
        state.engrave = '';
        $('[data-engrave-count]').textContent = '0 / 18';
      }
      state.case = false;
      state.hand = false;
      $$('[data-toggle]').forEach((b) => b.setAttribute('aria-checked', 'false'));
      go(0);
      paintSummary();
    });
  }

  /* ------------------------------------------------------------ accordion */
  const accBtns = $$('.acc__btn');
  accBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      accBtns.forEach((other) => {
        other.setAttribute('aria-expanded', 'false');
        const panel = document.getElementById(other.getAttribute('aria-controls'));
        if (panel) panel.hidden = true;
      });
      btn.setAttribute('aria-expanded', String(open));
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (panel) panel.hidden = !open;
    });
  });

  /* ------------------------------------------------------------ boot */
  paintSummary();
})();
