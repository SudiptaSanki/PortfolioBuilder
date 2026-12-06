/* Forma Triad contact: blur validation on the brief form, a character count,
   a sample fill, and a local confirmation with a reference number. */
(function () {
  'use strict';

  var form = document.querySelector('[data-brief-form]');
  if (!form) return;

  var toast = (window.FormaTriad && window.FormaTriad.toast) || function () {};
  var statusEl = document.querySelector('[data-form-status]');
  var charCount = document.querySelector('[data-char-count]');
  var message = document.getElementById('message');
  var confirmPanel = document.querySelector('[data-confirm]');
  var touched = {};

  var projectLabels = {
    audit: 'System audit',
    motion: 'Motion kit',
    build: 'Interactive build',
    other: 'Something else'
  };
  var budgetLabels = {
    '1.6-3': '₹1.6L to ₹3L',
    '3-8': '₹3L to ₹8L',
    '8-plus': '₹8L and above',
    unsure: 'Not sure yet'
  };
  var timelineLabels = {
    '4-weeks': 'Next 4 weeks',
    quarter: 'This quarter',
    'next-quarter': 'Next quarter',
    exploring: 'Still exploring'
  };

  function fieldOf(name) {
    return form.querySelector('[data-field="' + name + '"]');
  }

  function controlsOf(name) {
    return Array.prototype.slice.call(form.querySelectorAll('[data-validate="' + name + '"]'));
  }

  function valueOf(name) {
    var controls = controlsOf(name);
    if (!controls.length) return '';
    if (controls[0].type === 'radio') {
      var picked = controls.filter(function (c) { return c.checked; })[0];
      return picked ? picked.value : '';
    }
    if (controls[0].type === 'checkbox') return controls[0].checked ? 'yes' : '';
    return controls[0].value.trim();
  }

  function check(name) {
    var value = valueOf(name);
    switch (name) {
      case 'name':
        if (!value) return 'Add a name, even a first one.';
        if (value.length < 2) return 'Two letters is enough, one is not.';
        return '';
      case 'email':
        if (!value) return 'We need an address to reply to.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return 'That address needs an @ and a domain, like name@studio.in.';
        return '';
      case 'company':
        return '';
      case 'project':
        return value ? '' : 'Pick the closest scope. You can change it later.';
      case 'budget':
        return value ? '' : 'Choose a band. The last one is fine.';
      case 'timeline':
        return value ? '' : 'Tell us roughly when you need it.';
      case 'message':
        if (!value) return 'Two paragraphs is plenty, but we need something.';
        if (value.length < 40) return 'A little more, at least 40 characters. What breaks, and for whom?';
        return '';
      case 'consent':
        return value ? '' : 'Tick the box so we have permission to reply.';
      default:
        return '';
    }
  }

  function paintField(name, showError) {
    var field = fieldOf(name);
    if (!field) return;
    var controls = controlsOf(name);
    var errorEl = field.querySelector('[data-error]');
    var problem = check(name);
    var filled = valueOf(name) !== '';

    if (showError && problem) {
      field.classList.add('is-invalid');
      field.classList.remove('is-valid');
      if (errorEl) errorEl.textContent = problem;
      controls.forEach(function (c) { c.setAttribute('aria-invalid', 'true'); });
    } else {
      field.classList.remove('is-invalid');
      field.classList.toggle('is-valid', filled && !problem);
      if (errorEl) errorEl.textContent = '';
      controls.forEach(function (c) {
        if (problem && showError) c.setAttribute('aria-invalid', 'true');
        else c.removeAttribute('aria-invalid');
      });
    }
  }

  function markTouched(name, showError) {
    touched[name] = true;
    paintField(name, showError !== false);
  }

  var names = ['name', 'email', 'company', 'project', 'budget', 'timeline', 'message', 'consent'];

  names.forEach(function (name) {
    controlsOf(name).forEach(function (control) {
      control.addEventListener('blur', function () { markTouched(name, true); });
      control.addEventListener('input', function () {
        if (!touched[name]) return;
        paintField(name, false);
        /* keep an invalid message live once the field has been seen */
        if (check(name)) paintField(name, true);
      });
      control.addEventListener('change', function () {
        markTouched(name, true);
        if (statusEl && !statusEl.classList.contains('is-ok')) statusEl.textContent = '';
      });
    });
  });

  /* --------------------------- character count ---------------------------- */

  function paintCount() {
    if (!charCount || !message) return;
    var length = message.value.length;
    charCount.textContent = length + ' / 900';
    charCount.classList.toggle('is-low', length > 0 && length < 40);
  }

  if (message) {
    message.addEventListener('input', paintCount);
    paintCount();
  }

  /* ------------------------------- submit -------------------------------- */

  function labelFor(name) {
    if (name === 'project') return projectLabels[valueOf('project')] || 'the brief';
    if (name === 'budget') return budgetLabels[valueOf('budget')] || 'a budget band';
    if (name === 'timeline') return timelineLabels[valueOf('timeline')] || 'a window';
    return valueOf(name);
  }

  function makeRef() {
    var now = new Date();
    var month = String(now.getMonth() + 1).padStart(2, '0');
    var day = String(now.getDate()).padStart(2, '0');
    var serial = String(1000 + Math.floor(Math.random() * 8999));
    return 'FT-' + month + day + '-' + serial;
  }

  function showConfirm() {
    if (!confirmPanel) return;
    var set = function (selector, text) {
      var el = document.querySelector(selector);
      if (el) el.textContent = text;
    };
    set('[data-confirm-name]', valueOf('name').split(' ')[0]);
    set('[data-confirm-ref]', makeRef());
    set('[data-confirm-project]', labelFor('project'));
    set('[data-confirm-budget]', labelFor('budget'));
    set('[data-confirm-timeline]', labelFor('timeline'));
    set('[data-confirm-email]', valueOf('email'));

    form.hidden = true;
    var card = form.closest('.form-card');
    if (card) card.hidden = true;
    confirmPanel.classList.add('is-on');
    confirmPanel.scrollIntoView({ block: 'center', behavior: 'smooth' });
    var heading = confirmPanel.querySelector('h2');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      window.setTimeout(function () { heading.focus({ preventScroll: true }); }, 240);
    }
    toast('Brief logged. Reference ' + (document.querySelector('[data-confirm-ref]') || {}).textContent + '.');
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var problems = [];
    names.forEach(function (name) {
      touched[name] = true;
      paintField(name, true);
      if (check(name)) problems.push(name);
    });

    if (problems.length) {
      if (statusEl) {
        statusEl.classList.remove('is-ok');
        statusEl.textContent = problems.length + (problems.length === 1 ? ' field needs a look.' : ' fields need a look.');
      }
      var first = fieldOf(problems[0]);
      var target = first && (first.querySelector('input, select, textarea'));
      if (target) {
        target.focus();
        first.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
      return;
    }

    if (statusEl) {
      statusEl.classList.add('is-ok');
      statusEl.textContent = 'Brief checked. One moment.';
    }
    window.setTimeout(showConfirm, 320);
  });

  /* ------------------------------ sample fill ----------------------------- */

  var sampleBtn = document.querySelector('[data-fill-sample]');
  if (sampleBtn) {
    sampleBtn.addEventListener('click', function () {
      var fill = function (id, value) {
        var el = document.getElementById(id);
        if (!el) return;
        el.value = value;
        el.dispatchEvent(new Event('input', { bubbles: true }));
      };
      fill('name', 'Meera Rao');
      fill('email', 'meera@kettleworks.in');
      fill('company', 'Kettleworks');
      var radio = form.querySelector('input[name="project"][value="build"]');
      if (radio) {
        radio.checked = true;
        radio.dispatchEvent(new Event('change', { bubbles: true }));
      }
      fill('budget', '3-8');
      fill('timeline', 'quarter');
      fill('message', 'We run a lending product with about 40,000 monthly borrowers. Checkout has eleven screens, four field styles and error copy that support rewrites by hand. We need one library for Android and web before the March release.');
      var consent = document.getElementById('consent');
      if (consent) {
        consent.checked = true;
        consent.dispatchEvent(new Event('change', { bubbles: true }));
      }
      paintCount();
      names.forEach(function (name) { paintField(name, false); });
      if (statusEl) {
        statusEl.classList.remove('is-ok');
        statusEl.textContent = 'Sample loaded. Edit anything before sending.';
      }
      toast('Sample brief loaded. Nothing has been sent.');
      var nameInput = document.getElementById('name');
      if (nameInput) nameInput.focus();
    });
  }

  /* ------------------------------- reset ---------------------------------- */

  var reset = document.querySelector('[data-confirm-reset]');
  if (reset) {
    reset.addEventListener('click', function () {
      form.reset();
      form.hidden = false;
      var card = form.closest('.form-card');
      if (card) card.hidden = false;
      confirmPanel.classList.remove('is-on');
      touched = {};
      names.forEach(function (name) {
        var field = fieldOf(name);
        if (!field) return;
        field.classList.remove('is-invalid', 'is-valid');
        var errorEl = field.querySelector('[data-error]');
        if (errorEl) errorEl.textContent = '';
        controlsOf(name).forEach(function (c) { c.removeAttribute('aria-invalid'); });
      });
      paintCount();
      if (statusEl) {
        statusEl.classList.remove('is-ok');
        statusEl.textContent = '';
      }
      applyScopeFromUrl();
      var nameInput = document.getElementById('name');
      if (nameInput) {
        nameInput.focus();
        form.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }
    });
  }

  /* ---------------------------- scope in the URL -------------------------- */

  function applyScopeFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var scope = params.get('scope');
    if (!scope) return;
    var radio = form.querySelector('input[name="project"][value="' + scope + '"]');
    if (!radio) return;
    radio.checked = true;
    if (statusEl) {
      statusEl.classList.add('is-ok');
      statusEl.textContent = 'Scope carried over: ' + projectLabels[scope] + '. Change it if we guessed wrong.';
    }
  }

  applyScopeFromUrl();
})();
