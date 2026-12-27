/* ==========================================================================
   KRANTZ WERK — commission.js
   commission sheet: dependent select, lead-time + Sunday date rules, receipt,
   edition places kept in localStorage, single-open FAQ
   ========================================================================== */
(function () {
  'use strict';
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* --------------------------------------------------------------- objects */
  var CATALOG = {
    leuchte: [
      ['L-4 Stehleuchte', 48, 'Stahlrohr, Opalglas'],
      ['L-7 Tischleuchte', 36, 'Messing, Glas'],
      ['L-2 Wandleuchte', 42, 'Stahlrohr, Glas'],
      ['L-9 Konsolenleuchte', 44, 'Stahlblech, Opalglas']
    ],
    moebel: [
      ['F-1 Armstuhl', 96, 'Stahlrohr, Rindsleder'],
      ['F-3 Freischwinger', 84, 'Stahlrohr, Gurtband'],
      ['F-5 Klubsessel', 112, 'Stahlrohr, Wolle'],
      ['F-6 Rohrsessel', 104, 'Stahlrohr, Leder']
    ],
    keramik: [
      ['G-2 Vase', 14, 'Steingut, Mattglasur'],
      ['G-4 Becher, drei', 18, 'Steingut, Zinnglasur'],
      ['G-6 Kanne', 12, 'Steingut, Salzglasur'],
      ['G-9 Flachschale', 18, 'Steingut, Zinnglasur']
    ]
  };
  var CLASS_LABEL = { leuchte: 'Leuchten', moebel: 'Möbel', keramik: 'Keramik' };
  var WEEKDAYS = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Sonnabend'];
  var MONTHS = ['Jan.', 'Feb.', 'März', 'April', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.'];

  var SLOT_KEY = 'krantz.1927.slots';
  var SLOTS_TOTAL = 6;
  var LEAD_DAYS = 56;
  var MAX_DAYS = 540;

  /* ------------------------------------------------------------- helpers */
  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function addDays(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }
  function iso(d) {
    var m = String(d.getMonth() + 1), day = String(d.getDate());
    return d.getFullYear() + '-' + (m.length < 2 ? '0' + m : m) + '-' + (day.length < 2 ? '0' + day : day);
  }
  function fromIso(v) {
    var p = String(v || '').split('-');
    if (p.length !== 3) return null;
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    return isNaN(d.getTime()) ? null : d;
  }
  function fmt(d) { return WEEKDAYS[d.getDay()] + ', ' + d.getDate() + '. ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }

  var today = startOfDay(new Date());
  var earliest = addDays(today, LEAD_DAYS);
  var latest = addDays(today, MAX_DAYS);

  /* --------------------------------------------------------------- slots */
  function placesUsed() {
    var v = parseInt(window.localStorage.getItem(SLOT_KEY) || '0', 10);
    return isNaN(v) ? 0 : Math.max(0, Math.min(SLOTS_TOTAL, v));
  }
  function placesLeft() { return SLOTS_TOTAL - placesUsed(); }
  function paintSlots() {
    var left = placesLeft();
    var leftEl = $('#slotsLeft');
    if (leftEl) leftEl.textContent = String(left);
    var note = $('#slotNote');
    if (note) {
      note.textContent = left === 0
        ? 'Die Auflage 1927 ist voll. Neue Aufträge gehen in die Liste für 1928; die Werkstatt schreibt, sobald das Werkbuch geöffnet wird.'
        : 'Each accepted commission takes one place in the spring edition, whatever the piece count. Places stay open until a signed sheet comes back.';
    }
    var meter = $('#slotMeter');
    if (meter) {
      $$('i', meter).forEach(function (cell, i) { cell.classList.toggle('on', i < left); });
    }
  }

  /* --------------------------------------------------------------- modal */
  var modal = $('#auftrag');
  var form = $('#auftragForm');
  var receipt = $('#receipt');
  if (!modal || !form) return;
  var opener = null;

  function openModal(fromHash) {
    if (modal.classList.contains('is-open')) return;
    opener = document.activeElement;
    modal.classList.add('is-open');
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    paintSlots();
    setTimeout(function () {
      var f = $('#f-klasse');
      if (f && !receipt.hidden === false) f.focus();
      else if (form && !form.hidden) f && f.focus();
    }, 160);
    if (!fromHash && history.replaceState) history.replaceState(null, '', '#auftrag');
  }
  function closeModal(keepHash) {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    if (!keepHash && history.replaceState) history.replaceState(null, '', location.pathname + location.search);
    if (opener && typeof opener.focus === 'function') opener.focus();
    setTimeout(function () {
      form.hidden = false;
      receipt.hidden = true;
    }, 320);
  }

  $$('[data-open-auftrag]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); openModal(); });
  });
  $$('[data-close-auftrag]').forEach(function (b) {
    b.addEventListener('click', function () { closeModal(); });
  });
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    if (e.key === 'Tab' && modal.classList.contains('is-open')) {
      var f = $$('button, [href], input, select, textarea', modal).filter(function (el) {
        return !el.disabled && el.offsetParent !== null;
      });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* --------------------------------------------------- dependent selects */
  var selKlasse = $('#f-klasse');
  var selObjekt = $('#f-objekt');
  var inpDate = $('#f-date');

  function fillObjects(kind) {
    var list = CATALOG[kind] || [];
    selObjekt.innerHTML = list.length
      ? '<option value="">— wählen —</option>' + list.map(function (o) {
          return '<option value="' + o[0] + '|' + o[1] + '|' + o[2] + '">' + o[0] + ' — RM ' + o[1] + '</option>';
        }).join('')
      : '<option value="">— erst Klasse wählen —</option>';
  }
  selKlasse.addEventListener('change', function () {
    fillObjects(selKlasse.value);
    clearErr('klasse'); clearErr('objekt');
  });

  if (inpDate) {
    inpDate.min = iso(earliest);
    inpDate.max = iso(latest);
    var preset = addDays(earliest, 7);
    while (preset.getDay() === 0) preset = addDays(preset, 1);
    inpDate.value = iso(preset);
  }

  /* ------------------------------------------------------------ validation */
  function setErr(name, msg) {
    var err = $('#e-' + name), field = $('#f-' + name);
    if (err) err.textContent = msg || '';
    if (field) {
      if (msg) field.setAttribute('aria-invalid', 'true');
      else field.removeAttribute('aria-invalid');
    }
    return !msg;
  }
  function clearErr(name) { setErr(name, ''); }

  function validate() {
    var ok = true;

    if (!selKlasse.value) ok = setErr('klasse', 'Bitte eine Klasse wählen.') && ok; else clearErr('klasse');
    if (!selObjekt.value) ok = setErr('objekt', 'Bitte ein Objekt aus der Klasse wählen.') && ok; else clearErr('objekt');

    var qtyRaw = $('#f-qty').value.trim();
    var qty = parseInt(qtyRaw, 10);
    if (!qtyRaw || isNaN(qty) || qty < 1 || qty > 12 || String(qty) !== qtyRaw) {
      ok = setErr('qty', 'Eine ganze Zahl von 1 bis 12.') && ok;
    } else clearErr('qty');

    var dv = inpDate.value;
    var d = fromIso(dv);
    if (!dv || !d) {
      ok = setErr('date', 'Bitte einen Liefertermin wählen.') && ok;
    } else if (d.getDay() === 0) {
      ok = setErr('date', 'Sonntag ist Ruhetag — die Werkstatt ist geschlossen. Bitte einen anderen Tag.') && ok;
    } else if (d < earliest) {
      ok = setErr('date', 'Zu früh: acht Wochen Vorlauf, also frühestens ' + fmt(earliest) + '.') && ok;
    } else if (d > latest) {
      ok = setErr('date', 'Zu weit voraus: die Werkstatt plant höchstens achtzehn Monate.') && ok;
    } else clearErr('date');

    var name = $('#f-name').value.trim();
    if (name.length < 2) ok = setErr('name', 'Bitte einen Namen angeben.') && ok; else clearErr('name');

    var mail = $('#f-email').value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(mail)) ok = setErr('email', 'Bitte eine gültige E-Mail-Adresse.') && ok; else clearErr('email');

    if (placesLeft() <= 0) {
      ok = setErr('klasse', 'Die Auflage 1927 ist voll — bitte die Werkstatt direkt ansprechen.') && ok;
    }
    return ok;
  }

  /* --------------------------------------------------------------- submit */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) {
      var firstBad = $('.field__err:not(:empty)');
      if (firstBad) {
        var field = document.getElementById('f-' + firstBad.id.replace('e-', ''));
        if (field) field.focus();
      }
      return;
    }
    var parts = selObjekt.value.split('|');
    var objName = parts[0], price = parseInt(parts[1], 10), material = parts[2];
    var qty = parseInt($('#f-qty').value, 10);
    var d = fromIso(inpDate.value);
    var total = price * qty;
    var used = placesUsed();
    var ref = 'KW-26-' + String(412 + used * 17).padStart(4, '0');

    $('#receiptRef').textContent = ref;
    var rows = [
      ['Objekt', objName],
      ['Klasse', CLASS_LABEL[selKlasse.value]],
      ['Werkstoff', material],
      ['Stückzahl', qty + ' Stück'],
      ['Liefertermin', fmt(d)],
      ['Preis', 'RM ' + total + ' (' + qty + ' × RM ' + price + ')'],
      ['Zeichnung', 'RM 12, angerechnet'],
      ['Platz', (used + 1) + ' von ' + SLOTS_TOTAL]
    ];
    $('#receiptRows').innerHTML = rows.map(function (r) {
      return '<div><i>' + r[0] + '</i><span class="dots"></span><b>' + r[1] + '</b></div>';
    }).join('');

    if (used < SLOTS_TOTAL) {
      try { window.localStorage.setItem(SLOT_KEY, String(used + 1)); } catch (err) {}
    }
    paintSlots();

    form.hidden = true;
    receipt.hidden = false;
    receipt.scrollIntoView({ block: 'nearest' });
    var closeBtn = $('.receipt [data-close-auftrag]');
    if (closeBtn) closeBtn.focus();
  });

  /* ------------------------------------------------------------------ FAQ */
  var faqQs = $$('.faq__q');
  faqQs.forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.closest('.faq__item');
      var open = item.classList.contains('is-open');
      $$('.faq__item').forEach(function (it) {
        it.classList.remove('is-open');
        var b = $('.faq__q', it);
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* --------------------------------------------------------------- entry */
  paintSlots();
  fillObjects('');
  if (location.hash === '#auftrag') {
    setTimeout(function () { openModal(true); }, 120);
  }
  window.addEventListener('hashchange', function () {
    if (location.hash === '#auftrag') openModal(true);
    else if (!location.hash) closeModal(true);
  });
})();
