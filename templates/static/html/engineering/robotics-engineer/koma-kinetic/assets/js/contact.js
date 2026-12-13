/* KOMA KINETIC LAB — bench booking wizard.
   Three steps, per-step validation, a live review, and a demo reference
   on submit. Nothing leaves the page. */

(function () {
  'use strict';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  function boot() {
    const form = $('#booking');
    if (!form) return;
    const panels = $$('.step-panel', form);
    const stepEls = $$('.step', form);
    const bar = $('#stepBar');
    const success = $('#success');
    const brief = $('#brief');
    const counter = $('#briefCount');
    const review = {
      job: $('#revJob'), win: $('#revWindow'), scale: $('#revScale'), brief: $('#revBrief')
    };
    let current = 1;

    const value = (sel) => {
      const el = $(sel, form);
      return el ? el.value.trim() : '';
    };
    const projectValue = () => {
      const checked = $('input[name="project"]:checked', form);
      return checked ? checked.value : '';
    };
    const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

    function setError(key, on) {
      const err = $('#err-' + key);
      if (err) err.classList.toggle('is-on', on);
      const map = { project: '#projectGroup', brief: '#brief', window: '#window', scale: '#scale', name: '#name', email: '#email', consent: '#consent' };
      const field = $(map[key]);
      if (field) field.setAttribute('aria-invalid', on ? 'true' : 'false');
    }

    function validateStep(step, focus) {
      let firstBad = null;
      const fail = (key, el) => {
        setError(key, true);
        if (!firstBad && el) firstBad = el;
      };
      if (step === 1) {
        if (!projectValue()) fail('project', $('input[name="project"]', form));
        if (brief.value.trim().length < 20) fail('brief', brief);
      }
      if (step === 2) {
        if (!value('#window')) fail('window', $('#window'));
        if (!value('#scale')) fail('scale', $('#scale'));
      }
      if (step === 3) {
        if (value('#name').length < 2) fail('name', $('#name'));
        if (!emailOk(value('#email'))) fail('email', $('#email'));
        if (!($('#consent') && $('#consent').checked)) fail('consent', $('#consent'));
      }
      if (firstBad && focus) firstBad.focus({ preventScroll: false });
      return !firstBad;
    }

    function go(step) {
      if (step > current) {
        if (!validateStep(current, true)) return;
      }
      current = Math.min(3, Math.max(1, step));
      panels.forEach((p) => p.classList.toggle('is-on', Number(p.dataset.panel) === current));
      stepEls.forEach((s) => {
        const n = Number(s.dataset.step);
        s.dataset.state = n < current ? 'done' : n === current ? 'active' : 'upcoming';
      });
      if (bar) bar.style.width = (current === 1 ? 33 : current === 2 ? 66 : 100) + '%';
      if (current === 3) updateReview();
      const panel = $('.step-panel.is-on', form);
      if (panel) {
        const firstField = panel.querySelector('input, select, textarea');
        window.setTimeout(() => {
          if (firstField && !window.matchMedia('(max-width: 959px)').matches) firstField.focus({ preventScroll: true });
        }, 120);
      }
    }

    function updateReview() {
      if (review.job) review.job.textContent = projectValue() || 'Not picked';
      if (review.win) {
        const w = value('#window');
        review.win.textContent = w ? w.replace('-', ' / ') : 'Not picked';
      }
      if (review.scale) review.scale.textContent = value('#scale') || 'Not picked';
      if (review.brief) {
        const t = brief.value.trim();
        review.brief.textContent = t ? (t.length > 46 ? t.slice(0, 46) + '…' : t) : 'Nothing yet';
      }
    }

    $('#toStep2').addEventListener('click', () => go(2));
    $('#toStep3').addEventListener('click', () => go(3));
    $('#backTo1').addEventListener('click', () => go(1));
    $('#backTo2').addEventListener('click', () => go(2));

    if (brief && counter) {
      const count = () => { counter.textContent = brief.value.length + ' / 600'; };
      brief.addEventListener('input', () => {
        count();
        if (brief.value.trim().length >= 20) setError('brief', false);
      });
      count();
    }

    $$('input[name="project"]', form).forEach((r) => {
      r.addEventListener('change', () => { setError('project', false); updateReview(); });
    });
    ['#window', '#scale', '#name', '#email'].forEach((sel) => {
      const el = $(sel, form);
      if (!el) return;
      el.addEventListener('input', () => {
        const key = sel.replace('#', '');
        let ok = Boolean(el.value.trim());
        if (key === 'name') ok = el.value.trim().length >= 2;
        if (key === 'email') ok = emailOk(el.value.trim());
        setError(key, !ok && el.value.length > 0);
        if (ok) setError(key, false);
        updateReview();
      });
      el.addEventListener('blur', () => {
        const key = sel.replace('#', '');
        if (key === 'email' && el.value.trim() && !emailOk(el.value.trim())) setError(key, true);
        if (key === 'name' && el.value.trim() && el.value.trim().length < 2) setError(key, true);
      });
    });
    const consent = $('#consent');
    if (consent) consent.addEventListener('change', () => setError('consent', !consent.checked));

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const s1 = validateStep(1, false);
      const s2 = validateStep(2, false);
      const s3 = validateStep(3, false);
      if (!s1) { go(1); return; }
      if (!s2) { current = 1; go(2); return; }
      if (!s3) { current = 2; go(3); return; }

      const ref = 'KX-26-' + String(Math.floor(1000 + Math.random() * 8999));
      const refEl = $('#refCode');
      if (refEl) refEl.textContent = ref;
      form.hidden = true;
      if (success) {
        success.classList.add('is-on');
        success.focus({ preventScroll: true });
        success.scrollIntoView({ behavior: window.KK && KK.calm() ? 'auto' : 'smooth', block: 'center' });
      }
      if (window.KK) {
        KK.toast({
          title: 'Brief sent',
          body: 'Reference ' + ref + '. Rhea reads the queue before the shop opens.',
          tone: 'accent',
          life: 6000
        });
        KK.announce('Brief received with reference ' + ref);
      }
    });

    const again = $('#againBtn');
    if (again) again.addEventListener('click', () => {
      form.reset();
      form.hidden = false;
      if (success) success.classList.remove('is-on');
      if (counter) counter.textContent = '0 / 600';
      ['project', 'brief', 'window', 'scale', 'name', 'email', 'consent'].forEach((k) => setError(k, false));
      current = 1;
      go(1);
      window.scrollTo({ top: $('#wizard').getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    });

    /* lab clock */
    const clock = $('#labClock');
    if (clock) {
      const update = () => {
        const now = new Date();
        const ist = new Date(now.getTime() + (330 + now.getTimezoneOffset()) * 60000);
        clock.textContent = String(ist.getHours()).padStart(2, '0') + ':' + String(ist.getMinutes()).padStart(2, '0');
      };
      update();
      window.setInterval(update, 30000);
    }

    go(1);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
