/* Halide Press contact: print brief validation, confirmation and reset. */
(function () {
  'use strict';

  var form = document.getElementById('brief-form');
  if (!form) return;

  var wrap = document.getElementById('brief-form-wrap');
  var confirm = document.getElementById('brief-confirm');
  var status = document.getElementById('form-status');
  var counter = document.querySelector('[data-brief-count]');
  var nameInput = document.getElementById('name');
  var emailInput = document.getElementById('email');
  var briefInput = document.getElementById('brief-text');
  var consentInput = document.getElementById('consent');
  var projectField = document.getElementById('project-field');

  var PROJECT_LABEL = {
    typeface: 'Typeface commission',
    edition: 'Print edition',
    proof: 'Proof pack',
    workshop: 'Workshop booking'
  };
  var TIMELINE_LABEL = {
    jan: 'January 2027', feb: 'February 2027', mar: 'March 2027', asap: 'As soon as the press is free'
  };
  var BUDGET_LABEL = {
    under500: 'Under £500', '500to2000': '£500 to £2,000', '2000to8000': '£2,000 to £8,000', above8000: 'Above £8,000'
  };

  function fieldOf(el) {
    var node = el;
    while (node && node !== form) {
      if (node.classList && node.classList.contains('field')) return node;
      node = node.parentNode;
    }
    return null;
  }

  function setError(input, message, errorId) {
    var errorEl = document.getElementById(errorId);
    var field = fieldOf(input) || (input === projectField ? projectField : null);
    if (errorEl) errorEl.textContent = message;
    if (field) field.classList.add('has-error');
    if (input && input.setAttribute) input.setAttribute('aria-invalid', 'true');
  }

  function clearError(input, errorId) {
    var errorEl = document.getElementById(errorId);
    var field = fieldOf(input) || input;
    if (errorEl) errorEl.textContent = '';
    if (field && field.classList) field.classList.remove('has-error');
    if (input && input.removeAttribute) input.removeAttribute('aria-invalid');
  }

  function clearAll() {
    [['name-error', nameInput], ['email-error', emailInput], ['brief-error', briefInput], ['consent-error', consentInput]].forEach(function (pair) {
      clearError(pair[1], pair[0]);
    });
    clearError(projectField, 'project-error');
    var check = document.getElementById('consent-field');
    if (check) check.classList.remove('has-error');
    if (status) { status.textContent = ''; }
  }

  function projectValue() {
    var picked = form.querySelector('input[name="project"]:checked');
    return picked ? picked.value : '';
  }

  function updateCounter() {
    if (!counter || !briefInput) return;
    var n = briefInput.value.trim().length;
    counter.parentNode.innerHTML = n >= 20
      ? '<span data-brief-count>' + n + '</span> characters, ready to send'
      : '<span data-brief-count>' + n + '</span> of 20 characters minimum';
    counter = document.querySelector('[data-brief-count]');
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    clearAll();

    var problems = [];
    var name = nameInput.value.trim();
    var email = emailInput.value.trim();
    var brief = briefInput.value.trim();
    var project = projectValue();

    if (name.length < 2) {
      setError(nameInput, 'Put a name on the brief so we know who to reply to.', 'name-error');
      problems.push(nameInput);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError(emailInput, 'That email needs a full domain, like ana@studio.co.uk.', 'email-error');
      problems.push(emailInput);
    }
    if (!project) {
      setError(projectField, 'Pick the kind of job so it reaches the right bench.', 'project-error');
      problems.push(projectField);
    }
    if (brief.length < 20) {
      setError(briefInput, 'A little more detail, twenty characters at least.', 'brief-error');
      problems.push(briefInput);
    }
    if (!consentInput.checked) {
      setError(consentInput, 'Tick the box so we can reply by email.', 'consent-error');
      var check = document.getElementById('consent-field');
      if (check) check.classList.add('has-error');
      problems.push(consentInput);
    }

    if (problems.length) {
      if (status) {
        status.textContent = problems.length + (problems.length === 1 ? ' field needs' : ' fields need')
          + ' attention. Nothing has been sent yet.';
      }
      var first = problems[0];
      if (first.focus) first.focus();
      if (first.scrollIntoView) first.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }

    var ref = 'HP-2612-' + String(Math.floor(1000 + Math.random() * 9000));
    var refEl = document.getElementById('confirm-ref');
    if (refEl) refEl.textContent = ref;

    var set = function (selector, value) {
      var el = document.querySelector(selector);
      if (el) el.textContent = value;
    };
    set('[data-confirm-name]', name);
    set('[data-confirm-project]', PROJECT_LABEL[project] || 'Print job');
    var timeline = document.getElementById('timeline');
    var budget = document.getElementById('budget');
    set('[data-confirm-timeline]', TIMELINE_LABEL[timeline.value] || 'No fixed date');
    set('[data-confirm-budget]', BUDGET_LABEL[budget.value] || 'Rather talk it through');

    if (wrap) wrap.hidden = true;
    if (confirm) confirm.classList.add('is-on');
    if (status) status.textContent = '';
    var heading = document.getElementById('confirm-heading');
    if (heading) heading.focus();
  });

  /* clear a field's error as soon as it is edited */
  if (nameInput) nameInput.addEventListener('input', function () { clearError(nameInput, 'name-error'); });
  if (emailInput) emailInput.addEventListener('input', function () { clearError(emailInput, 'email-error'); });
  if (briefInput) {
    briefInput.addEventListener('input', function () {
      clearError(briefInput, 'brief-error');
      updateCounter();
    });
  }
  if (consentInput) {
    consentInput.addEventListener('change', function () {
      clearError(consentInput, 'consent-error');
      var check = document.getElementById('consent-field');
      if (check && consentInput.checked) check.classList.remove('has-error');
    });
  }
  Array.prototype.forEach.call(form.querySelectorAll('input[name="project"]'), function (radio) {
    radio.addEventListener('change', function () { clearError(projectField, 'project-error'); });
  });

  form.addEventListener('reset', function () {
    window.setTimeout(function () {
      clearAll();
      updateCounter();
      if (nameInput) nameInput.focus();
    }, 0);
  });

  var another = document.getElementById('send-another');
  if (another) {
    another.addEventListener('click', function () {
      form.reset();
      clearAll();
      updateCounter();
      if (confirm) confirm.classList.remove('is-on');
      if (wrap) wrap.hidden = false;
      if (nameInput) nameInput.focus();
    });
  }

  updateCounter();
})();
