/* Sola Citrus — stockists: search filter and blur-validated sample case form. */
(function () {
  'use strict';

  /* ---------- stockist search ---------- */
  var search = document.querySelector('[data-search]');
  var list = document.querySelector('[data-retailers]');
  var count = document.querySelector('[data-stock-count]');
  var none = document.querySelector('[data-no-results]');

  if (search && list) {
    var items = Array.prototype.slice.call(list.children);
    var filter = function () {
      var q = search.value.trim().toLowerCase();
      var shown = 0;
      items.forEach(function (li) {
        var hay = (li.getAttribute('data-text') || '') + ' ' + li.textContent;
        var hit = !q || hay.toLowerCase().indexOf(q) !== -1;
        li.hidden = !hit;
        if (hit) shown += 1;
      });
      if (count) {
        count.textContent = q
          ? shown + ' of ' + items.length + ' stockists match "' + search.value.trim() + '"'
          : items.length + ' stockists';
      }
      if (none) none.hidden = shown !== 0;
    };
    search.addEventListener('input', filter);
    filter();
  }

  /* ---------- form ---------- */
  var form = document.querySelector('[data-form]');
  if (!form) return;
  var card = form.closest('.form-card');
  var receipt = document.querySelector('[data-receipt]');
  var status = document.querySelector('[data-status]');

  var RULES = {
    name: function (v) { return v.trim().length >= 2 ? '' : 'Add a name we can ask for.'; },
    business: function (v) { return v.trim().length >= 2 ? '' : 'Add the business name.'; },
    email: function (v) {
      v = v.trim();
      if (!v) return 'Add an email so we can reply.';
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'That email looks incomplete.';
    },
    city: function (v) { return v.trim().length >= 2 ? '' : 'Which city are you in?'; },
    type: function (v) { return v ? '' : 'Choose the kind of place.'; },
    qty: function (v) {
      var n = Number(v);
      if (!v || !Number.isFinite(n)) return 'How many cases?';
      return n >= 1 && n <= 40 && Math.round(n) === n ? '' : 'Between 1 and 40 cases.';
    }
  };

  function field(name) { return form.querySelector('[name="' + name + '"]'); }
  function errBox(name) { return form.querySelector('#e-' + name); }

  function setError(name, msg) {
    var input = field(name);
    var box = errBox(name);
    if (!input || !box) return;
    box.textContent = msg;
    var wrap = input.closest('.field');
    if (wrap) wrap.classList.toggle('has-error', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function validate(name) {
    var input = field(name);
    if (!input || !RULES[name]) return true;
    var msg = RULES[name](input.value);
    setError(name, msg);
    return !msg;
  }

  Object.keys(RULES).forEach(function (name) {
    var input = field(name);
    if (!input) return;
    input.addEventListener('blur', function () { validate(name); });
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true') validate(name);
    });
    input.addEventListener('change', function () { validate(name); });
  });

  function pad(n, w) { n = String(n); while (n.length < w) n = '0' + n; return n; }

  function makeCode() {
    var n = Math.floor(Math.random() * 9000) + 1000;
    return 'SC-26-' + pad(n, 4);
  }

  function fmtDate(d) {
    var m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return d.getDate() + ' ' + m[d.getMonth()] + ' ' + d.getFullYear();
  }

  function showReceipt() {
    var packSel = field('pack');
    var packText = packSel.options[packSel.selectedIndex].textContent;
    var notes = field('notes').value.trim();
    var terms = document.getElementById('f-terms');
    if (terms && terms.checked) notes = notes ? notes + ' · Price list requested' : 'Price list requested';

    document.querySelector('[data-code]').textContent = makeCode();
    document.querySelector('[data-stamp]').innerHTML = 'Filed ' + fmtDate(new Date()) + '<br>Burjassot desk';
    document.querySelector('[data-r-name]').textContent = field('name').value.trim();
    document.querySelector('[data-r-business]').textContent = field('business').value.trim();
    document.querySelector('[data-r-email]').textContent = field('email').value.trim();
    document.querySelector('[data-r-city]').textContent = field('city').value.trim();
    document.querySelector('[data-r-type]').textContent = field('type').value;
    document.querySelector('[data-r-pack]').textContent = packText;
    document.querySelector('[data-r-qty]').textContent = field('qty').value + ' case' + (Number(field('qty').value) > 1 ? 's' : '');
    document.querySelector('[data-r-notes]').textContent = notes || 'None';

    form.hidden = true;
    receipt.hidden = false;
    status.textContent = '';
    var title = document.getElementById('receipt-title');
    title.setAttribute('tabindex', '-1');
    title.focus();
    receipt.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = [];
    Object.keys(RULES).forEach(function (name) { if (!validate(name)) bad.push(name); });
    if (bad.length) {
      status.textContent = bad.length === 1 ? 'One field needs attention.' : bad.length + ' fields need attention.';
      var first = field(bad[0]);
      if (first) first.focus();
      return;
    }
    showReceipt();
  });

  var again = document.querySelector('[data-again]');
  if (again) {
    again.addEventListener('click', function () {
      form.reset();
      Object.keys(RULES).forEach(function (name) { setError(name, ''); });
      receipt.hidden = true;
      form.hidden = false;
      status.textContent = '';
      field('name').focus();
    });
  }

  /* prefill from a case-pack reservation */
  var params = new URLSearchParams(window.location.search);
  var pack = params.get('pack');
  var qty = params.get('qty');
  if (pack && field('pack')) {
    var match = Array.prototype.slice.call(field('pack').options).filter(function (o) { return o.value === pack; })[0];
    if (match) field('pack').value = pack;
  }
  if (qty && field('qty')) {
    var n = Number(qty);
    if (n >= 1 && n <= 40) field('qty').value = String(Math.round(n));
  }
  if (pack && document.getElementById('request')) {
    setTimeout(function () {
      document.getElementById('request').scrollIntoView({ block: 'start', behavior: 'smooth' });
    }, 150);
  }
})();
