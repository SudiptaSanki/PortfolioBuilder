/* Mersi Spatial / commission intake: blur validation, counter, receipt, reset. */
import { byId } from './data.js';
import { $, $$, boot } from './site.js';

boot();

const form = $('[data-form]');
if (form) {
  const fields = {
    name: { input: $('#f-name'), label: 'Name', test: (v) => v.trim().length >= 2, message: 'Enter the name we should write to.' },
    org: { input: $('#f-org'), label: 'Practice or organisation', test: (v) => v.trim().length <= 120, message: 'Keep this under 120 characters.' },
    email: { input: $('#f-email'), label: 'Email', test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), message: 'Enter an email with an @ and a full domain.' },
    site: { input: $('#f-site'), label: 'Site or city', test: (v) => v.trim().length >= 2, message: 'Tell us where the site is.' },
    type: { input: $('#f-type'), label: 'Commission type', test: (v) => v !== '', message: 'Choose the closest type.' },
    budget: { input: $('#f-budget'), label: 'Construction budget', test: (v) => v !== '', message: 'Pick a range, even a rough one.' },
    start: { input: $('#f-start'), label: 'Earliest start', test: () => true, message: '' },
    hear: { input: $('#f-hear'), label: 'How you found us', test: () => true, message: '' },
    brief: { input: $('#f-brief'), label: 'The constraint', test: (v) => v.trim().length >= 60, message: 'Write at least 60 characters so we have something to read.' },
    consent: { input: $('#f-consent'), label: 'Consent to reply', test: (v, el) => el.checked, message: 'Tick this to let us reply.' }
  };

  const wrapOf = (key) => $(`[data-field="${key}"]`, form);
  const errorOf = (key) => $(`.err`, wrapOf(key));

  const setState = (key, valid) => {
    const wrap = wrapOf(key);
    const input = fields[key].input;
    if (!wrap || !input) return;
    wrap.dataset.invalid = String(!valid);
    input.setAttribute('aria-invalid', String(!valid));
    const err = errorOf(key);
    if (err) err.textContent = fields[key].message;
  };

  const validate = (key) => {
    const f = fields[key];
    if (!f || !f.input) return true;
    const ok = f.test(f.input.value, f.input);
    setState(key, ok);
    return ok;
  };

  Object.entries(fields).forEach(([key, f]) => {
    if (!f.input) return;
    f.input.addEventListener('blur', () => validate(key));
    f.input.addEventListener('input', () => {
      const wrap = wrapOf(key);
      if (wrap && wrap.dataset.invalid === 'true') validate(key);
    });
    f.input.addEventListener('change', () => {
      const wrap = wrapOf(key);
      if (wrap && wrap.dataset.invalid === 'true') validate(key);
    });
  });

  /* character counter */
  const brief = $('#f-brief');
  const counter = $('[data-counter]');
  if (brief && counter) {
    const update = () => {
      const n = brief.value.length;
      counter.textContent = `${n} / 600`;
      counter.dataset.over = String(n > 560);
    };
    brief.addEventListener('input', update);
    update();
  }

  /* prefill from ?ref=ms-01 */
  const refId = new URLSearchParams(location.search).get('ref');
  const chip = $('[data-ref-chip]');
  if (refId) {
    const p = byId(refId);
    if (p) {
      const map = {
        Civic: 'New build',
        Residential: 'New build',
        'Adaptive reuse': 'Reuse and retrofit',
        'Spatial systems': 'Spatial system or wayfinding',
        Cultural: 'New build',
        Infrastructure: 'New build'
      };
      if (chip) {
        chip.hidden = false;
        chip.textContent = `Regarding MS-${p.no} ${p.name}`;
      }
      const type = $('#f-type');
      if (type && map[p.typology]) type.value = map[p.typology];
      if (brief) brief.placeholder = `What cannot move on this site? Notes on ${p.name} welcome.`;
    }
  }

  const alertBox = $('[data-alert]');
  const alertList = $('[data-alert-list]');
  const body = $('.form__body', form);
  const receipt = $('[data-receipt]', form);
  const submit = $('[data-submit]');
  const submitLabel = $('[data-submit-label]');
  let receiptNo = '';

  const focusFirst = (keys) => {
    const key = keys[0];
    const f = fields[key];
    if (f && f.input) f.input.focus({ preventScroll: false });
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = Object.keys(fields).filter((key) => !validate(key));
    if (bad.length) {
      if (alertBox) {
        alertBox.dataset.show = 'true';
        $('[data-alert-title]', alertBox).textContent = `Check ${bad.length} field${bad.length > 1 ? 's' : ''} before sending.`;
        if (alertList) {
          alertList.innerHTML = bad
            .map((key) => `<li><a href="#${fields[key].input.id}">${fields[key].label}</a></li>`)
            .join('');
        }
      }
      focusFirst(bad);
      return;
    }

    if (alertBox) alertBox.dataset.show = 'false';
    const data = {
      name: fields.name.input.value.trim(),
      org: fields.org.input.value.trim(),
      email: fields.email.input.value.trim(),
      site: fields.site.input.value.trim(),
      type: fields.type.input.value,
      budget: fields.budget.input.value,
      start: fields.start.input.value || 'No date yet',
      brief: fields.brief.input.value.trim()
    };

    receiptNo = `MS-26-${String((Math.floor(Date.now() / 1000) + 417) % 10000).padStart(4, '0')}`;
    const now = new Date();
    const stamp = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

    const put = (key, value) => {
      const el = $(`[data-r="${key}"]`, receipt);
      if (el) el.textContent = value;
    };
    $('[data-receipt-no]', receipt).textContent = receiptNo;
    $('[data-receipt-name]', receipt).textContent = data.name.split(' ')[0];
    $('[data-stamp]', receipt).textContent = stamp;
    put('ref', receiptNo);
    put('name', data.org ? `${data.name} (${data.org})` : data.name);
    put('email', data.email);
    put('site', data.site);
    put('type', data.type);
    put('budget', data.budget);
    put('start', data.start);
    put('brief', data.brief);

    if (body) body.hidden = true;
    if (receipt) {
      receipt.dataset.show = 'true';
      const heading = $('h3', receipt);
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
      }
      receipt.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    if (submit) submit.disabled = true;
    if (submitLabel) submitLabel.textContent = 'Sent';

    form.dataset.sent = 'true';
  });

  const again = $('[data-again]');
  if (again) {
    again.addEventListener('click', () => {
      form.reset();
      Object.keys(fields).forEach((key) => setState(key, true));
      if (alertBox) alertBox.dataset.show = 'false';
      if (body) body.hidden = false;
      if (receipt) receipt.dataset.show = 'false';
      if (submit) submit.disabled = false;
      if (submitLabel) submitLabel.textContent = 'Send the brief';
      form.dataset.sent = 'false';
      if (counter) counter.textContent = '0 / 600';
      if (chip) chip.hidden = true;
      const first = $('#f-name');
      if (first) first.focus();
      window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' });
    });
  }

  const download = $('[data-download]');
  if (download) {
    download.addEventListener('click', () => {
      const lines = [
        'MERSI SPATIAL / COMMISSION INTAKE COPY',
        `Reference: ${receiptNo}`,
        `Logged: ${new Date().toISOString().slice(0, 10)}`,
        '',
        ...$$('.receipt__row', receipt).map((row) => {
          const k = row.querySelector('dt').textContent;
          const v = row.querySelector('dd').textContent;
          return `${k}: ${v}`;
        }),
        '',
        'Drawings issued for review only.'
      ];
      const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${receiptNo}.txt`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }
}
