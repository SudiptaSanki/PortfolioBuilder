/* Vesper Hair Lab — site behaviour */
(function () {
  'use strict';

  var d = document;
  var qs = function (s, r) { return (r || d).querySelector(s); };
  var qsa = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- mobile menu ---------- */
  var menu = qs('#mobile-menu');
  var openBtn = qs('#menu-open');
  var closeBtn = qs('#menu-close');
  var lastFocus = null;

  function openMenu() {
    if (!menu) return;
    lastFocus = d.activeElement;
    menu.dataset.open = 'true';
    menu.setAttribute('aria-hidden', 'false');
    menu.removeAttribute('inert');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    d.body.style.overflow = 'hidden';
    var first = qs('a, button', menu);
    if (first) setTimeout(function () { first.focus(); }, 120);
  }

  function closeMenu() {
    if (!menu) return;
    menu.dataset.open = 'false';
    menu.setAttribute('aria-hidden', 'true');
    menu.setAttribute('inert', '');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    d.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (openBtn) openBtn.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (menu) {
    menu.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); closeMenu(); return; }
      if (e.key !== 'Tab') return;
      var f = qsa('a[href], button:not([disabled])', menu).filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    qsa('a', menu).forEach(function (a) { a.addEventListener('click', function () { d.body.style.overflow = ''; }); });
  }

  /* ---------- reveal ---------- */
  if ('IntersectionObserver' in window && !reduce.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    qsa('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    qsa('.reveal').forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- toast ---------- */
  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = d.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      d.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.dataset.show = 'true';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.dataset.show = 'false'; }, 2600);
  }

  /* ---------- drape canvases ---------- */
  var hero = qs('#hero-drape');
  var cmpAfter = qs('#compare-after');
  var cmpBefore = qs('#compare-before');
  var ledgerCanvas = qs('#ledger-drape');
  var P = window.VesperDrape ? window.VesperDrape.PALETTES : null;

  var FORMULAS = {
    vh01: {
      name: 'Fuchsia veil',
      palette: 'fuchsia', seed: 41,
      recipe: [['Lift', 'Blondor 30 g · 20 vol 45 g'], ['Gloss', 'F-3 10 g · clear 10 g'],
               ['Process', 'Lift 45 min · gloss 15 min'], ['Bond', 'No.1 in the lift · No.2 finish']],
      note: 'A soft fuchsia that keeps its edge for six to eight washes. Reads as plum on dark hair, true pink on a level 9.',
      price: '₹6,400', time: '75 min · one visit'
    },
    vh02: {
      name: 'Fuchsia into teal',
      palette: 'vivid', seed: 11,
      recipe: [['Lift', 'Blondor 35 g · 20 vol 52 g'], ['Root gloss', 'F-3 12 g · clear 8 g'],
               ['End gloss', 'T-7 14 g · clear 6 g'], ['Process', 'Lift 50 min · gloss 20 min · bond 10 min']],
      note: 'The studio service. Fuchsia sits at the root, teal takes over below the ear, and the join is feathered by hand.',
      price: '₹8,200', time: '95 min · one visit'
    },
    vh03: {
      name: 'Copper hour',
      palette: 'copper', seed: 33,
      recipe: [['Lift', 'Blondor 20 g · 20 vol 30 g'], ['Gloss', 'C-5 12 g · C-2 4 g · clear 4 g'],
               ['Process', 'Lift 30 min · gloss 20 min'], ['Bond', 'No.2 finish']],
      note: 'A warm copper built for level 7 hair. We stop the lift early rather than push it, so the tone stays orange instead of gold.',
      price: '₹5,600', time: '60 min · one visit'
    },
    vh04: {
      name: 'Bone blonde',
      palette: 'bleach', seed: 21,
      recipe: [['Lift', 'Blondor 40 g · 20 vol 60 g · 10 vol at the root'], ['Toner', 'B-1 8 g · pearl 6 g · clear 6 g'],
               ['Process', 'Lift 70 min, checked every 15 · tone 15 min'], ['Bond', 'No.1 in the lift · No.2 finish']],
      note: 'Two rounds of lift on most heads, spread over one long appointment. We test a strand before booking the full service.',
      price: '₹9,400', time: '110 min · one visit'
    },
    vh05: {
      name: 'Mint reset',
      palette: 'mint', seed: 63,
      recipe: [['Lift', 'Blondor 30 g · 20 vol 45 g'], ['Gloss', 'M-2 8 g · clear 12 g'],
               ['Process', 'Lift 45 min · gloss 12 min'], ['Bond', 'No.1 in the lift · No.2 finish']],
      note: 'A pale green that shows best on a clean level 9. We gloss it lighter than the chart so it fades into the blonde rather than out of it.',
      price: '₹6,900', time: '70 min · one visit'
    },
    vh06: {
      name: 'Bond rebuild',
      palette: 'smoke', seed: 57,
      recipe: [['Bond', 'No.1 15 g on damp hair · 10 min under heat'], ['Gloss', 'Clear 20 g · S-1 2 g'],
               ['Process', 'No.2 finish · gloss 15 min'], ['Colour', 'None · no lift, no pigment change']],
      note: 'The visit before a big change. Three lifts in a year is our line: past that, we rebuild first and colour on the next booking.',
      price: '₹4,200', time: '50 min · one visit'
    }
  };

  function paint() {
    if (!P) return;
    if (hero) window.VesperDrape.draw(hero, { stops: P.vivid, seed: 27, density: 1.05, light: 0.6 });
    if (cmpAfter) window.VesperDrape.draw(cmpAfter, { stops: P.vivid, seed: 11, density: 1.15, light: 0.55 });
    if (cmpBefore) window.VesperDrape.draw(cmpBefore, { stops: P.bleach, seed: 11, density: 1.15, light: 0.55 });
    if (ledgerCanvas) {
      var cur = currentFormula || 'vh01';
      window.VesperDrape.draw(ledgerCanvas, { stops: P[FORMULAS[cur].palette], seed: FORMULAS[cur].seed, density: 1, light: 0.55 });
    }
  }

  /* ---------- before / after ---------- */
  var compare = qs('#compare');
  var handle = qs('#compare-handle');
  var currentFormula = 'vh01';

  function setP(p, announce) {
    if (!compare) return;
    p = Math.max(0, Math.min(100, p));
    compare.style.setProperty('--p', p + '%');
    if (handle) {
      handle.setAttribute('aria-valuenow', String(Math.round(p)));
      handle.setAttribute('aria-valuetext', Math.round(p) + ' percent bleached hair');
    }
  }

  if (compare) {
    var dragging = false;
    var fromEvent = function (e) {
      var r = compare.getBoundingClientRect();
      setP(((e.clientX - r.left) / r.width) * 100);
    };
    compare.addEventListener('pointerdown', function (e) {
      dragging = true;
      compare.setPointerCapture(e.pointerId);
      fromEvent(e);
    });
    compare.addEventListener('pointermove', function (e) { if (dragging) fromEvent(e); });
    compare.addEventListener('pointerup', function () { dragging = false; });
    compare.addEventListener('pointercancel', function () { dragging = false; });
    if (handle) {
      handle.addEventListener('keydown', function (e) {
        var cur = parseFloat(handle.getAttribute('aria-valuenow')) || 50;
        var step = e.shiftKey ? 10 : 2;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); setP(cur - step); }
        else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); setP(cur + step); }
        else if (e.key === 'Home') { e.preventDefault(); setP(0); }
        else if (e.key === 'End') { e.preventDefault(); setP(100); }
      });
      handle.addEventListener('dblclick', function () { setP(50); });
    }
  }

  /* ---------- formula ledger ---------- */
  var rows = qsa('.ledger-row');
  var panel = qs('#ledger-panel');
  var panelName = qs('#panel-name');
  var panelRecipe = qs('#panel-recipe');
  var panelNote = qs('#panel-note');
  var panelPrice = qs('#panel-price');
  var panelTime = qs('#panel-time');
  var selected = 'vh01';

  function showFormula(key, opts) {
    var f = FORMULAS[key];
    if (!f) return;
    if (panelName) panelName.textContent = f.name;
    if (panelNote) panelNote.textContent = f.note;
    if (panelPrice) panelPrice.textContent = f.price;
    if (panelTime) panelTime.textContent = f.time;
    if (panelRecipe) {
      panelRecipe.textContent = '';
      f.recipe.forEach(function (r) {
        var div = d.createElement('div');
        var dt = d.createElement('dt'); dt.textContent = r[0];
        var dd = d.createElement('dd'); dd.textContent = r[1];
        div.appendChild(dt); div.appendChild(dd);
        panelRecipe.appendChild(div);
      });
    }
    if (opts && opts.commit) {
      selected = key;
      rows.forEach(function (r) {
        var on = r.dataset.formula === key;
        r.setAttribute('aria-selected', on ? 'true' : 'false');
        r.tabIndex = on ? 0 : -1;
      });
      if (panel) panel.setAttribute('aria-labelledby', 'tab-' + key);
    }
    if (ledgerCanvas && P) {
      window.VesperDrape.draw(ledgerCanvas, { stops: P[f.palette], seed: f.seed, density: 1, light: 0.55 });
    }
    currentFormula = key;
  }

  if (rows.length) {
    rows.forEach(function (row, i) {
      row.addEventListener('click', function () { showFormula(row.dataset.formula, { commit: true }); });
      row.addEventListener('pointerenter', function (e) {
        if (e.pointerType === 'touch') return;
        showFormula(row.dataset.formula);
      });
      row.addEventListener('focus', function () { showFormula(row.dataset.formula); });
      row.addEventListener('keydown', function (e) {
        var idx = i;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') idx = (i + 1) % rows.length;
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') idx = (i - 1 + rows.length) % rows.length;
        else if (e.key === 'Home') idx = 0;
        else if (e.key === 'End') idx = rows.length - 1;
        else return;
        e.preventDefault();
        rows[idx].focus();
        showFormula(rows[idx].dataset.formula, { commit: true });
      });
    });
    var list = qs('.ledger-list');
    if (list) {
      list.addEventListener('pointerleave', function () {
        showFormula(selected, { commit: true });
      });
    }
  }

  /* ---------- treatments: filters, accordion, drawer ---------- */
  var filters = qsa('.filter');
  var services = qsa('.service');
  var emptyNote = qs('#menu-empty');

  function applyFilter(cat) {
    var shown = 0;
    services.forEach(function (s) {
      var match = cat === 'all' || s.dataset.cat === cat;
      s.hidden = !match;
      if (match) shown++;
      if (!match) { s.dataset.open = 'false'; var b = qs('.service-head', s); if (b) b.setAttribute('aria-expanded', 'false'); }
    });
    filters.forEach(function (f) { f.setAttribute('aria-pressed', f.dataset.filter === cat ? 'true' : 'false'); });
    if (emptyNote) emptyNote.hidden = shown > 0;
  }

  filters.forEach(function (f) {
    f.addEventListener('click', function () { applyFilter(f.dataset.filter); });
    f.addEventListener('keydown', function (e) {
      var i = filters.indexOf(f);
      if (e.key === 'ArrowRight') { e.preventDefault(); filters[(i + 1) % filters.length].focus(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); filters[(i - 1 + filters.length) % filters.length].focus(); }
    });
  });

  services.forEach(function (s) {
    var head = qs('.service-head', s);
    if (!head) return;
    head.addEventListener('click', function () {
      var open = s.dataset.open === 'true';
      s.dataset.open = open ? 'false' : 'true';
      head.setAttribute('aria-expanded', open ? 'false' : 'true');
    });
  });

  /* slide-over */
  var drawer = qs('#service-drawer');
  var scrim = qs('#drawer-scrim');
  var drawerBody = qs('#drawer-body');
  var drawerTitle = qs('#drawer-title');
  var drawerCode = qs('#drawer-code');
  var dLastFocus = null;

  var SERVICE_DETAIL = {
    'vh-01': {
      name: 'Fuchsia veil', pal: 'fuchsia',
      blurb: 'A single-process fuchsia for hair that is already light or fine. We gloss over the lift rather than through it, which keeps the pink from turning coral after a week.',
      formula: [['Lift', 'Blondor 30 g, 20 vol 45 g'], ['Gloss', 'F-3 10 g, clear 10 g'], ['Process', '45 min lift, 15 min gloss'], ['Bond', 'No.1 and No.2']],
      rows: [['Root touch', '45 min', '₹3,200'], ['Full head', '75 min', '₹6,400'], ['With cut', '105 min', '₹7,800']]
    },
    'vh-02': {
      name: 'Fuchsia into teal', pal: 'vivid',
      blurb: 'Two tones, one head, joined by hand below the ear. The fuchsia sits at the root and the teal takes the ends, so regrowth reads as a deliberate line rather than a gap.',
      formula: [['Lift', 'Blondor 35 g, 20 vol 52 g'], ['Root gloss', 'F-3 12 g, clear 8 g'], ['End gloss', 'T-7 14 g, clear 6 g'], ['Process', '50 + 20 + 10 min']],
      rows: [['Full head', '95 min', '₹8,200'], ['With cut', '125 min', '₹9,600'], ['Top-up gloss', '35 min', '₹3,400']]
    },
    'vh-03': {
      name: 'Copper hour', pal: 'copper',
      blurb: 'Warm copper for level 7 hair. The lift stops early so the base stays orange. If your hair has been box-dyed dark, book a strand test first.',
      formula: [['Lift', 'Blondor 20 g, 20 vol 30 g'], ['Gloss', 'C-5 12 g, C-2 4 g, clear 4 g'], ['Process', '30 min lift, 20 min gloss'], ['Bond', 'No.2 finish']],
      rows: [['Full head', '60 min', '₹5,600'], ['With cut', '90 min', '₹6,900'], ['Gloss refresh', '25 min', '₹2,400']]
    },
    'vh-04': {
      name: 'Bone blonde', pal: 'bleach',
      blurb: 'The longest chair in the studio. Two lifts on most heads with a strand test in between, then a pearl toner. Bring a photo of the blonde you mean; bone and icy are different jobs.',
      formula: [['Lift', 'Blondor 40 g, 20 vol 60 g'], ['Toner', 'B-1 8 g, pearl 6 g, clear 6 g'], ['Process', '70 min lift, 15 min tone'], ['Bond', 'No.1 and No.2']],
      rows: [['Full head', '110 min', '₹9,400'], ['With cut', '140 min', '₹10,800'], ['Toner only', '30 min', '₹2,800']]
    },
    'vh-05': {
      name: 'Mint reset', pal: 'mint',
      blurb: 'A pale green for hair that is already at level 9. We mix it lighter than the swatch chart so the fade goes into blonde. Not recommended on warm or brassy bases.',
      formula: [['Lift', 'Blondor 30 g, 20 vol 45 g'], ['Gloss', 'M-2 8 g, clear 12 g'], ['Process', '45 min lift, 12 min gloss'], ['Bond', 'No.1 and No.2']],
      rows: [['Full head', '70 min', '₹6,900'], ['With cut', '100 min', '₹8,200'], ['Gloss refresh', '25 min', '₹2,500']]
    },
    'vh-06': {
      name: 'Bond rebuild', pal: 'smoke',
      blurb: 'No colour, no lift. We work No.1 through damp hair under heat, then finish with No.2 and a clear gloss. Book it before a big change, or when the ends start snapping.',
      formula: [['Bond', 'No.1 15 g on damp hair, 10 min under heat'], ['Gloss', 'Clear 20 g, S-1 2 g'], ['Process', 'No.2 finish, gloss 15 min'], ['Colour', 'None']],
      rows: [['Bond and gloss', '50 min', '₹4,200'], ['With cut', '80 min', '₹5,400'], ['Bond only', '30 min', '₹2,900']]
    }
  };

  function openDrawer(code) {
    var svc = SERVICE_DETAIL[code];
    if (!svc || !drawer) return;
    dLastFocus = d.activeElement;
    if (drawerCode) drawerCode.textContent = code.toUpperCase();
    if (drawerTitle) drawerTitle.textContent = svc.name;
    if (drawerBody) {
      drawerBody.innerHTML = '';
      var p = d.createElement('p');
      p.className = 'body-copy';
      p.textContent = svc.blurb;
      drawerBody.appendChild(p);

      var box = d.createElement('div');
      box.className = 'formula-box';
      svc.formula.forEach(function (r) {
        var line = d.createElement('div');
        line.className = 'formula-line';
        var a = d.createElement('span'); a.textContent = r[0];
        var b = d.createElement('b'); b.textContent = r[1];
        line.appendChild(a); line.appendChild(b);
        box.appendChild(line);
      });
      drawerBody.appendChild(box);

      var table = d.createElement('table');
      table.className = 'price-table';
      var thead = d.createElement('thead');
      thead.innerHTML = '<tr><th scope="col">Service</th><th scope="col">Chair time</th><th scope="col">From</th></tr>';
      table.appendChild(thead);
      var tb = d.createElement('tbody');
      svc.rows.forEach(function (r) {
        var tr = d.createElement('tr');
        r.forEach(function (cell) {
          var td = d.createElement('td');
          td.textContent = cell;
          tr.appendChild(td);
        });
        tb.appendChild(tr);
      });
      table.appendChild(tb);
      drawerBody.appendChild(table);

      var canvas = d.createElement('canvas');
      canvas.id = 'drawer-drape';
      canvas.setAttribute('aria-hidden', 'true');
      canvas.style.width = '100%';
      canvas.style.aspectRatio = '5 / 3';
      canvas.style.borderRadius = '2px';
      drawerBody.appendChild(canvas);

      var actions = d.createElement('div');
      actions.className = 'lab-actions';
      var book = d.createElement('a');
      book.className = 'btn accent small';
      book.href = 'book.html?service=' + code;
      book.textContent = 'Book this service';
      actions.appendChild(book);
      drawerBody.appendChild(actions);

      requestAnimationFrame(function () {
        if (P) window.VesperDrape.draw(canvas, { stops: P[svc.pal], seed: 77, density: 1, light: 0.55 });
      });
    }
    drawer.dataset.open = 'true';
    drawer.setAttribute('aria-hidden', 'false');
    drawer.removeAttribute('inert');
    if (scrim) scrim.dataset.open = 'true';
    d.body.style.overflow = 'hidden';
    var closeBtn2 = qs('#drawer-close');
    if (closeBtn2) setTimeout(function () { closeBtn2.focus(); }, 140);
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.dataset.open = 'false';
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('inert', '');
    if (scrim) scrim.dataset.open = 'false';
    d.body.style.overflow = '';
    if (dLastFocus && dLastFocus.focus) dLastFocus.focus();
  }

  qsa('[data-open-service]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      openDrawer(b.dataset.openService);
    });
  });
  var drawerClose = qs('#drawer-close');
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (scrim) scrim.addEventListener('click', closeDrawer);
  if (drawer) {
    drawer.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); return; }
      if (e.key !== 'Tab') return;
      var f = qsa('a[href], button:not([disabled]), input, select, textarea', drawer)
        .filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ---------- colour lab ---------- */
  var labCanvas = qs('#lab-swatch');
  if (labCanvas && P) {
    var state = { level: 8, f: 45, t: 40, c: 15, accentOn: false };

    var levelBtns = qsa('.level-btn');
    var mixInputs = qsa('.mix-input');
    var hexOut = qs('#readout-hex');
    var conBone = qs('#readout-bone');
    var conPine = qs('#readout-pine');
    var mixName = qs('#readout-name');
    var accentChip = qs('#accent-chip');
    var switchEl = qs('#accent-switch');
    var savedWrap = qs('#saved-mixes');

    function levelStops(level) {
      // higher level = lighter base; the mix tints it
      var base = {
        5: [[0, '#3b2a22'], [0.5, '#5a4033'], [1, '#6d4c3a']],
        6: [[0, '#4a3529'], [0.5, '#6d4c3a'], [1, '#7f5c46']],
        7: [[0, '#6b4a33'], [0.5, '#8d6446'], [1, '#a87c58']],
        8: [[0, '#8a6746'], [0.5, '#b08a63'], [1, '#c9a582']],
        9: [[0, '#b98f5f'], [0.5, '#d9b587'], [1, '#e8c9a1']],
        10: [[0, '#d8b98f'], [0.5, '#efdcc0'], [1, '#f8eeda']]
      }[level];
      return base.map(function (s) { return [s[0], s[1]]; });
    }

    function hslToRgb(h, s, l) {
      h = ((h % 360) + 360) % 360;
      var c = (1 - Math.abs(2 * l - 1)) * s;
      var x = c * (1 - Math.abs(((h / 60) % 2) - 1));
      var m = l - c / 2;
      var r = 0, g = 0, b = 0;
      if (h < 60) { r = c; g = x; }
      else if (h < 120) { r = x; g = c; }
      else if (h < 180) { g = c; b = x; }
      else if (h < 240) { g = x; b = c; }
      else if (h < 300) { r = x; b = c; }
      else { r = c; b = x; }
      return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
    }

    function mixColor() {
      var total = state.f + state.t + state.c;
      if (!total) return hslToRgb(32, 0.18, levelLight(state.level));
      var pig = [
        { w: state.f, h: 338, s: 0.84 },
        { w: state.t, h: 176, s: 0.92 },
        { w: state.c, h: 24, s: 0.70 }
      ].filter(function (p) { return p.w > 0; });
      // circular mean of the mixed hues
      var vx = 0, vy = 0, sw = 0, ss = 0;
      pig.forEach(function (p) {
        vx += Math.cos(p.h / 360 * Math.PI * 2) * p.w;
        vy += Math.sin(p.h / 360 * Math.PI * 2) * p.w;
        sw += p.w;
        ss += p.s * p.w;
      });
      var hue = Math.atan2(vy, vx) / (Math.PI * 2) * 360;
      var sat = Math.min(0.95, (ss / sw) * 0.55 + 0.42);
      // a mostly neutral bowl reads as a gloss, not a dye
      var balance = pig.length === 1 ? 1 : 1 - Math.min(0.45, Math.abs(Math.sin(hue / 360 * Math.PI * 2)) * 0.25);
      return hslToRgb(hue, sat * balance, levelLight(state.level));
    }

    function levelLight(level) {
      return { 5: 0.235, 6: 0.29, 7: 0.355, 8: 0.43, 9: 0.53, 10: 0.66 }[level] || 0.43;
    }

    function relLum(rgb) {
      var a = rgb.map(function (v) {
        v = v / 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
    }

    function contrast(a, b) {
      var l1 = relLum(a), l2 = relLum(b);
      var hi = Math.max(l1, l2), lo = Math.min(l1, l2);
      return (hi + 0.05) / (lo + 0.05);
    }

    function toHex(rgb) {
      return '#' + rgb.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('');
    }

    function paletteForMix() {
      var m = mixColor();
      var dark = window.VesperDrape.shade(m, 0.35);
      var mid = m;
      var light = window.VesperDrape.shade(m, 1.45);
      return [
        [0, toHex(dark)], [0.28, toHex(mid)], [0.62, toHex(light)], [0.85, toHex(mid)], [1, toHex(dark)]
      ];
    }

    function renderLab() {
      var stops = paletteForMix();
      window.VesperDrape.draw(labCanvas, { stops: stops, seed: 100 + state.level, density: 1.35, light: 0.62 });
      var m = mixColor();
      if (hexOut) hexOut.textContent = toHex(m).toUpperCase();
      if (conBone) conBone.textContent = contrast(m, [249, 246, 242]).toFixed(2) + ' : 1';
      if (conPine) conPine.textContent = contrast(m, [11, 46, 39]).toFixed(2) + ' : 1';
      if (mixName) {
        var parts = [];
        if (state.f) parts.push(Math.round(state.f / (state.f + state.t + state.c) * 100) + '% fuchsia');
        if (state.t) parts.push(Math.round(state.t / (state.f + state.t + state.c) * 100) + '% teal');
        if (state.c) parts.push(Math.round(state.c / (state.f + state.t + state.c) * 100) + '% copper');
        mixName.textContent = 'Level ' + state.level + ' · ' + parts.join(' · ');
      }
      if (accentChip) accentChip.style.background = toHex(m);
      if (state.accentOn) {
        d.documentElement.style.setProperty('--accent', toHex(m));
        d.documentElement.style.setProperty('--accent-bright', toHex(m));
        var uiBtn2 = qs('#ui-demo-btn');
        if (uiBtn2) uiBtn2.style.background = toHex(m);
      }
      var bowl = qs('#readout-bowl');
      if (bowl) bowl.textContent = state.f + ' F · ' + state.t + ' T · ' + state.c + ' C · ' + Math.round((state.f + state.t + state.c) * 1.5) + ' g developer';
    }

    levelBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        state.level = parseInt(b.dataset.level, 10);
        levelBtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        renderLab();
      });
    });

    mixInputs.forEach(function (inp) {
      inp.addEventListener('input', function () {
        state[inp.dataset.mix] = parseInt(inp.value, 10) || 0;
        var out = qs('#' + inp.dataset.mix + '-val');
        if (out) out.textContent = inp.value + ' g';
        renderLab();
      });
    });

    function setAccent(on) {
      state.accentOn = on;
      var accent = on ? toHex(mixColor()) : '#c2185b';
      d.documentElement.style.setProperty('--accent', accent);
      d.documentElement.style.setProperty('--accent-bright', accent);
      if (switchEl) switchEl.setAttribute('aria-checked', on ? 'true' : 'false');
      var uiBtn = qs('#ui-demo-btn');
      if (uiBtn) uiBtn.style.background = accent;
      renderLab();
    }

    if (switchEl) {
      switchEl.addEventListener('click', function () { setAccent(switchEl.getAttribute('aria-checked') !== 'true'); });
    }

    /* saved mixes */
    var KEY = 'vesper.mixes.v1';
    function readMixes() {
      try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; }
    }
    function writeMixes(list) {
      try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
    }
    function renderMixes() {
      if (!savedWrap) return;
      var list = readMixes();
      savedWrap.innerHTML = '';
      if (!list.length) {
        var p = d.createElement('p');
        p.className = 'tag-line';
        p.textContent = 'No mixes saved yet.';
        savedWrap.appendChild(p);
        return;
      }
      list.forEach(function (m, i) {
        var chip = d.createElement('div');
        chip.className = 'saved-chip';
        var sw = d.createElement('i');
        sw.style.background = m.hex;
        var txt = d.createElement('div');
        var strong = d.createElement('strong');
        strong.textContent = 'Level ' + m.level + ' · ' + m.hex;
        var small = d.createElement('small');
        small.textContent = m.recipe;
        txt.appendChild(strong); txt.appendChild(small);
        var del = d.createElement('button');
        del.type = 'button';
        del.textContent = 'Remove';
        del.addEventListener('click', function () {
          var l = readMixes();
          l.splice(i, 1);
          writeMixes(l);
          renderMixes();
          toast('Mix removed');
        });
        chip.appendChild(sw); chip.appendChild(txt); chip.appendChild(del);
        savedWrap.appendChild(chip);
      });
    }

    var saveBtn = qs('#save-mix');
    if (saveBtn) {
      saveBtn.addEventListener('click', function () {
        var m = mixColor();
        var list = readMixes();
        list.push({
          level: state.level,
          hex: toHex(m).toUpperCase(),
          recipe: state.f + ' g fuchsia · ' + state.t + ' g teal · ' + state.c + ' g copper'
        });
        if (list.length > 6) list = list.slice(-6);
        writeMixes(list);
        renderMixes();
        toast('Mix saved for this browser');
      });
    }

    var copyBtn = qs('#copy-recipe');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var text = 'Vesper Hair Lab · level ' + state.level + ' · ' +
          state.f + ' g fuchsia · ' + state.t + ' g teal · ' + state.c + ' g copper';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { toast('Recipe copied'); },
            function () { toast('Copy failed, select the recipe text'); });
        } else {
          toast('Copy is not available in this browser');
        }
      });
    }

    renderLab();
    renderMixes();
  }

  /* ---------- booking form ---------- */
  var form = qs('#booking-form');
  if (form) {
    var dateEl = qs('#date');
    if (dateEl) {
      var t0 = new Date();
      var iso = t0.getFullYear() + '-' + String(t0.getMonth() + 1).padStart(2, '0') + '-' + String(t0.getDate()).padStart(2, '0');
      dateEl.min = iso;
    }
    var receipt = qs('#receipt');
    var notes = qs('#hair-notes');
    var count = qs('#notes-count');
    var MAX = 240;

    if (notes && count) {
      var updateCount = function () {
        var n = notes.value.length;
        count.textContent = n + ' / ' + MAX;
        count.dataset.warn = n > MAX - 30 ? 'true' : 'false';
      };
      notes.addEventListener('input', updateCount);
      updateCount();
    }

    var validators = {
      name: function (v) { return v.trim().length >= 2 ? '' : 'Add the name the chair is booked under.'; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter an email we can send the confirmation to.'; },
      phone: function (v) { var dg = v.replace(/[^\d]/g, ''); return dg.length >= 10 && dg.length <= 13 ? '' : 'Enter a phone number with at least 10 digits.'; },
      service: function (v) { return v ? '' : 'Choose a service.'; },
      stylist: function () {
        var picked = qs('input[name="stylist"]:checked');
        return picked ? '' : 'Pick a stylist, or choose whoever is free.';
      },
      date: function (v) {
        if (!v) return 'Choose a date.';
        var chosen = new Date(v + 'T10:00:00');
        var today = new Date();
        today.setHours(0, 0, 0, 0);
        if (isNaN(chosen.getTime())) return 'Choose a valid date.';
        if (chosen < today) return 'Pick a date from today onward.';
        var day = chosen.getDay();
        if (day === 0 || day === 1) return 'The studio is closed Sunday and Monday.';
        return '';
      },
      time: function (v) { return v ? '' : 'Choose a time.'; }
    };

    function fieldOf(el) {
      return el.closest ? el.closest('.field') : null;
    }

    function validateOne(el) {
      var name = el.name;
      if (!validators[name]) return true;
      var val = el.type === 'radio' ? el.value : el.value;
      var msg = validators[name](val);
      var field = name === 'stylist' ? qs('#stylist-field') : fieldOf(el);
      var err = field ? qs('.error', field) : null;
      if (field) field.dataset.invalid = msg ? 'true' : 'false';
      if (err) err.textContent = msg;
      if (name === 'stylist') {
        qsa('.stylist', field).forEach(function (s) { s.dataset.invalid = msg ? 'true' : 'false'; });
      }
      return !msg;
    }

    qsa('input, select, textarea', form).forEach(function (el) {
      if (!validators[el.name]) return;
      var evt = el.tagName === 'SELECT' || el.type === 'date' || el.type === 'radio' ? 'change' : 'blur';
      el.addEventListener(evt, function () { validateOne(el); });
      el.addEventListener('blur', function () { if (el.type !== 'radio') validateOne(el); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      var ok = true;
      ['name', 'email', 'phone', 'service', 'stylist', 'date', 'time'].forEach(function (name) {
        var el = name === 'stylist' ? qs('input[name="stylist"]') : qs('[name="' + name + '"]', form);
        if (!el) return;
        var good = validateOne(el);
        if (!good) { ok = false; if (!firstBad) firstBad = el; }
      });
      var consent = qs('#consent', form);
      if (consent && !consent.checked) {
        ok = false;
        var cField = qs('#consent-field');
        if (cField) { cField.dataset.invalid = 'true'; var ce = qs('.error', cField); if (ce) ce.textContent = 'Please accept the patch-test and cancellation terms.'; }
        if (!firstBad) firstBad = consent;
      } else {
        var cField2 = qs('#consent-field');
        if (cField2) { cField2.dataset.invalid = 'false'; var ce2 = qs('.error', cField2); if (ce2) ce2.textContent = ''; }
      }

      if (!ok) {
        if (firstBad) {
          firstBad.focus({ preventScroll: true });
          var scroller = firstBad.closest('.field') || firstBad;
          scroller.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'center' });
        }
        toast('Check the marked fields');
        return;
      }

      var data = {
        name: qs('#name').value.trim(),
        email: qs('#email').value.trim(),
        phone: qs('#phone').value.trim(),
        service: qs('#service'),
        stylist: qs('input[name="stylist"]:checked'),
        date: qs('#date').value,
        time: qs('#time').value,
        notes: notes ? notes.value.trim() : ''
      };

      var code = 'VH-26-' + String(Math.floor(1000 + Math.random() * 9000));
      var el;
      el = qs('#r-code'); if (el) el.textContent = code;
      el = qs('#r-name'); if (el) el.textContent = data.name;
      el = qs('#r-service'); if (el) el.textContent = data.service.options[data.service.selectedIndex].text;
      el = qs('#r-stylist'); if (el) el.textContent = data.stylist.dataset.name;
      el = qs('#r-date');
      if (el) {
        var dt = new Date(data.date + 'T' + data.time);
        el.textContent = dt.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }) + ', ' + data.time;
      }
      el = qs('#r-contact'); if (el) el.textContent = data.email + ' · ' + data.phone;
      el = qs('#r-notes'); if (el) el.textContent = data.notes || 'None given';
      if (receipt) {
        receipt.dataset.show = 'true';
        receipt.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'center' });
      }
      toast('Chair requested. ' + code);
    });

    var resetBtn = qs('#book-again');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        if (notes && count) { notes.dispatchEvent(new Event('input')); }
        qsa('[data-invalid]', form).forEach(function (el) { el.dataset.invalid = 'false'; });
        qsa('.error', form).forEach(function (el) { el.textContent = ''; });
        if (receipt) receipt.dataset.show = 'false';
        qs('#name').focus();
      });
    }

    /* preselect service from the treatments drawer */
    var params = new URLSearchParams(location.search);
    var wanted = params.get('service');
    if (wanted) {
      var opt = qs('#service option[value="' + wanted + '"]');
      if (opt) qs('#service').value = wanted;
    }
  }

  /* ---------- paint + resize ---------- */
  if (hero || cmpAfter || ledgerCanvas || qs('#lab-swatch')) {
    var raf = null;
    paint();
    window.addEventListener('resize', function () {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () { paint(); });
    });
    window.addEventListener('load', paint);
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { paint(); });
  }
})();
