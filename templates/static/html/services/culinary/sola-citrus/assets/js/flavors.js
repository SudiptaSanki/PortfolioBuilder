/* Sola Citrus — flavors page: profile filter and case-pack drawer. */
(function () {
  'use strict';

  var PACKS = {
    'sc-01': {
      name: 'Rosso', citrus: 'Blood orange, bitter rind', color: '#FF5E00',
      options: [
        { id: '24x250', label: '24 × 250 ml', sub: 'Standard wholesale case', price: 46 },
        { id: '12x250', label: '12 × 250 ml', sub: 'Half case, first order only', price: 25 }
      ]
    },
    'sc-02': {
      name: 'Kagzi', citrus: 'Kagzi lime, green cardamom', color: '#2B1406',
      options: [
        { id: '24x250', label: '24 × 250 ml', sub: 'Standard wholesale case', price: 46 },
        { id: '12x250', label: '12 × 250 ml', sub: 'Half case, first order only', price: 25 }
      ]
    },
    'sc-03': {
      name: 'Mandarino', citrus: 'Mandarin, pink peppercorn', color: '#FFD9A0',
      options: [
        { id: '12x330', label: '12 × 330 ml', sub: 'Standard wholesale case', price: 34 },
        { id: '6x330', label: '6 × 330 ml', sub: 'Half case, first order only', price: 19 }
      ]
    },
    'sc-04': {
      name: 'Bergamotto', citrus: 'Bergamot, salted lemon', color: '#FFF0CC',
      options: [
        { id: '12x330', label: '12 × 330 ml', sub: 'Standard wholesale case', price: 34 },
        { id: '6x330', label: '6 × 330 ml', sub: 'Half case, first order only', price: 19 }
      ]
    }
  };

  /* ---------- filter ---------- */
  var filters = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var rows = Array.prototype.slice.call(document.querySelectorAll('.matrix tbody tr'));
  var status = document.querySelector('[data-filter-status]');

  function applyFilter(key) {
    var shown = 0;
    rows.forEach(function (row) {
      var list = (row.getAttribute('data-profiles') || '').split(' ');
      var show = key === 'all' || list.indexOf(key) !== -1;
      row.hidden = !show;
      if (show) shown += 1;
    });
    filters.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-filter') === key ? 'true' : 'false');
    });
    if (status) {
      var label = key === 'all' ? 'all four cans' : 'cans tagged ' + key;
      status.textContent = 'Showing ' + shown + ' of 4, ' + label;
    }
  }

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyFilter(btn.getAttribute('data-filter'));
    });
  });

  /* ---------- case drawer ---------- */
  var drawer = document.querySelector('[data-case-drawer]');
  if (!drawer) return;
  var codeEl = drawer.querySelector('[data-case-code]');
  var titleEl = drawer.querySelector('[data-case-title]');
  var citrusEl = drawer.querySelector('[data-case-citrus]');
  var optsEl = drawer.querySelector('[data-case-opts]');
  var totalEl = drawer.querySelector('[data-case-total]');
  var qtyOut = drawer.querySelector('[data-qty-out]');
  var link = drawer.querySelector('[data-case-link]');
  var current = null, qty = 1, lastTrigger = null;

  function money(n) { return '€' + n.toFixed(2); }

  function render() {
    if (!current) return;
    var opt = current.options.filter(function (o) {
      var checked = optsEl.querySelector('input:checked');
      return checked && checked.value === o.id;
    })[0] || current.options[0];
    totalEl.textContent = money(opt.price * qty);
    qtyOut.textContent = String(qty);
    link.href = 'stockists.html?pack=' + current.code + '&qty=' + qty + '&size=' + opt.id;
    link.textContent = 'Reserve ' + qty + ' × ' + current.name;
  }

  function fill(code) {
    var p = PACKS[code];
    if (!p) return false;
    p.code = code;
    current = p;
    qty = 1;
    codeEl.textContent = code;
    titleEl.textContent = p.name;
    citrusEl.textContent = p.citrus;
    optsEl.innerHTML = p.options.map(function (o, i) {
      return '<label class="opt"><input type="radio" name="caseSize" value="' + o.id + '"' +
        (i === 0 ? ' checked' : '') + '><span class="opt__txt"><strong>' + o.label + '</strong>' +
        '<span>' + o.sub + '</span></span><span class="opt__price">€' + o.price + '</span></label>';
    }).join('');
    optsEl.querySelectorAll('input').forEach(function (input) {
      input.addEventListener('change', function () {
        optsEl.querySelectorAll('.opt').forEach(function (lab) {
          lab.classList.toggle('is-checked', lab.querySelector('input').checked);
        });
        render();
      });
    });
    optsEl.querySelectorAll('.opt').forEach(function (lab) {
      lab.classList.toggle('is-checked', lab.querySelector('input').checked);
    });
    render();
    return true;
  }

  function open(code, trigger) {
    if (!fill(code)) return;
    lastTrigger = trigger || null;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    drawer.querySelector('.case-drawer__close').focus();
  }

  function close() {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    if (lastTrigger && lastTrigger.focus) lastTrigger.focus();
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-case]'), function (btn) {
    btn.addEventListener('click', function () { open(btn.getAttribute('data-case'), btn); });
  });
  Array.prototype.forEach.call(drawer.querySelectorAll('[data-case-close]'), function (el) {
    el.addEventListener('click', close);
  });
  drawer.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'Tab') return;
    var f = drawer.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])');
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  drawer.querySelectorAll('[data-qty]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      qty = Math.min(12, Math.max(1, qty + Number(btn.getAttribute('data-qty'))));
      render();
    });
  });

  function fromHash() {
    var hash = (location.hash || '').replace('#', '');
    if (PACKS[hash]) setTimeout(function () { open(hash); }, 120);
  }
  fromHash();
  window.addEventListener('hashchange', fromHash);
})();
