/* Nori Botanics — page interactions.
   Nav drawer, apothecary index, pinned formulation track, formulation ledger,
   comparator, bench, harvest calendar and request form. */
(function () {
  'use strict';

  var D = window.NORI || { botanicals: {}, formulations: {}, months: [], harvest: {} };
  var $ = function (s, root) { return (root || document).querySelector(s); };
  var $$ = function (s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- generic overlay ---------- */

  function focusables(panel) {
    return $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]', panel)
      .filter(function (el) { return el.offsetParent !== null; });
  }

  function makeOverlay(panel, backdrop, opts) {
    if (!panel || !backdrop) return { open: function () {}, close: function () {} };
    var opener = null;
    var open = false;

    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      var items = focusables(panel);
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }

    function show() {
      if (open) return;
      open = true;
      opener = document.activeElement;
      backdrop.hidden = false;
      panel.hidden = false;
      void panel.offsetWidth;
      requestAnimationFrame(function () { panel.classList.add('is-open'); });
      panel.setAttribute('aria-hidden', 'false');
      panel.removeAttribute('inert');
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', onKey);
      var items = focusables(panel);
      var target = opts && opts.initialFocus ? opts.initialFocus() : items[0];
      if (target) setTimeout(function () { target.focus(); }, 80);
      if (opts && opts.onOpen) opts.onOpen();
    }

    function close() {
      if (!open) return;
      open = false;
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
      panel.setAttribute('inert', '');
      backdrop.hidden = true;
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      setTimeout(function () { if (!open) panel.hidden = true; }, 480);
      if (opts && opts.onClose) opts.onClose();
      if (opener && opener.focus) opener.focus();
      opener = null;
    }

    backdrop.addEventListener('click', close);
    return { open: show, close: close, isOpen: function () { return open; } };
  }

  /* ---------- header drawer ---------- */

  var menuBtn = $('#menu-open');
  var drawer = $('#site-drawer');
  var drawerBackdrop = $('#drawer-backdrop');
  if (menuBtn && drawer) {
    var navOverlay = makeOverlay(drawer, drawerBackdrop, {
      onOpen: function () { menuBtn.setAttribute('aria-expanded', 'true'); },
      onClose: function () {
        menuBtn.setAttribute('aria-expanded', 'false');
        if (window.matchMedia('(min-width: 1061px)').matches) menuBtn.blur();
    }
    });
    menuBtn.addEventListener('click', navOverlay.open);
    var menuClose = $('#menu-close');
    if (menuClose) menuClose.addEventListener('click', navOverlay.close);
    window.addEventListener('resize', function () {
      if (window.matchMedia('(min-width: 1061px)').matches && navOverlay.isOpen()) navOverlay.close();
    });
  }

  /* ---------- index page ---------- */

  if (document.body.dataset.page === 'index') {
    var curtain = $('#curtain');
    if (curtain) setTimeout(function () { curtain.classList.add('is-open'); }, 260);

    if (window.Botany && $('#growth-field')) window.Botany.field($('#growth-field'));

    var cards = $$('.track-card');
    var viewport = $('#track-viewport');
    var section = $('#track-section');
    var pin = $('.track-pin');

    /* apothecary index */
    var indexPanel = $('#index-panel');
    var indexBackdrop = $('#index-backdrop');
    var indexOpen = $('#index-open');
    var indexClose = $('#index-close');

    function gotoSpecimen(id) {
      var i = -1;
      cards.forEach(function (c, k) { if (c.dataset.id === id) i = k; });
      if (i < 0) return;
      setActive(id);
      if (window.matchMedia('(max-width: 1060px)').matches) {
        if (viewport) {
          var card = cards[i];
          var left = Math.max(0, card.offsetLeft - (viewport.clientWidth - card.offsetWidth) / 2);
          viewport.style.scrollSnapType = 'none';
          scrollTrackTo(left);
          setTimeout(function () { viewport.style.scrollSnapType = ''; }, 650);
        }
        setActive(id);
        if (section) section.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        setTimeout(function () { setActive(id); }, 800);
      } else if (section) {
        var max = section.offsetHeight - pin.offsetHeight;
        var p = cards.length > 1 ? i / (cards.length - 1) : 0;
        window.scrollTo({ top: section.offsetTop + p * Math.max(0, max), behavior: reduced ? 'auto' : 'smooth' });
      }
    }

    if (indexPanel && indexBackdrop) {
      var indexOverlay = makeOverlay(indexPanel, indexBackdrop);
      if (indexOpen) indexOpen.addEventListener('click', indexOverlay.open);
      if (indexClose) indexClose.addEventListener('click', indexOverlay.close);
      $$('.index-list button', indexPanel).forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.dataset.goto;
          indexOverlay.close();
          setTimeout(function () { gotoSpecimen(id); }, 180);
        });
      });
    }

    /* concentration and pH scales */
    $$('.scale').forEach(function (scale) {
      var min = parseFloat(scale.dataset.min), max = parseFloat(scale.dataset.max);
      var rail = $('.scale-rail', scale);
      if (!rail) return;
      var vals = document.createElement('div');
      vals.className = 'scale-vals';
      vals.innerHTML = '<span>' + min + '</span><span>' + max + '</span>';
      scale.appendChild(vals);
      Object.keys(D.botanicals).forEach(function (id) {
        var b = D.botanicals[id];
        var v = scale.id === 'scale-dose' ? b.dose : b.ph;
        var at = clamp((v - min) / (max - min), 0, 1);
        var tick = document.createElement('span');
        tick.className = 'scale-tick';
        tick.style.setProperty('--at', at);
        rail.appendChild(tick);
        var mark = document.createElement('span');
        mark.className = 'scale-mark';
        mark.dataset.id = id;
        mark.style.setProperty('--at', at);
        mark.setAttribute('aria-hidden', 'true');
        rail.appendChild(mark);
      });
    });

    var marks = $$('.scale-mark');

    function setActive(id) {
      cards.forEach(function (c) { c.classList.toggle('is-active', c.dataset.id === id); });
      marks.forEach(function (m) { m.classList.toggle('is-active', m.dataset.id === id); });
    }

    function activeFromScroll() {
      if (!viewport) return;
      var mid = viewport.scrollLeft + viewport.clientWidth / 2;
      var best = null, dist = Infinity;
      cards.forEach(function (c) {
        var centre = c.offsetLeft + c.offsetWidth / 2;
        var d = Math.abs(centre - mid);
        if (d < dist) { dist = d; best = c; }
      });
      if (best) setActive(best.dataset.id);
    }

    var trackRaf = 0;
    function scrollTrackTo(target) {
      if (!viewport) return;
      cancelAnimationFrame(trackRaf);
      var max = viewport.scrollWidth - viewport.clientWidth;
      target = clamp(target, 0, max);
      var start = viewport.scrollLeft, delta = target - start, t0 = performance.now();
      if (reduced || Math.abs(delta) < 2) { viewport.scrollLeft = target; return; }
      function step(now) {
        var p = Math.min(1, (now - t0) / 420);
        viewport.scrollLeft = start + delta * (1 - Math.pow(1 - p, 3));
        if (p < 1) trackRaf = requestAnimationFrame(step);
        else activeFromScroll();
      }
      trackRaf = requestAnimationFrame(step);
      setTimeout(function () {
        if (Math.abs(viewport.scrollLeft - start) < 3 && Math.abs(target - start) > 3) viewport.scrollLeft = target;
      }, 520);
    }

    function syncPageFromTrack() {
      if (!section || !pin || !viewport) return;
      if (window.matchMedia('(max-width: 1060px)').matches) return;
      var maxPage = section.offsetHeight - pin.offsetHeight;
      var maxX = viewport.scrollWidth - viewport.clientWidth;
      if (maxPage <= 0 || maxX <= 0) return;
      var p = clamp(viewport.scrollLeft / maxX, 0, 1);
      window.scrollTo(0, section.offsetTop + p * maxPage);
      activeFromScroll();
    }

    if (viewport) {
      var ticking = false;
      viewport.addEventListener('scroll', function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () { activeFromScroll(); ticking = false; });
      }, { passive: true });

      /* pointer drag */
      var drag = { on: false, x: 0, left: 0, moved: false };
      viewport.addEventListener('pointerdown', function (e) {
        if (e.target.closest('button')) return;
        drag.on = true; drag.x = e.clientX; drag.left = viewport.scrollLeft; drag.moved = false;
        viewport.classList.add('is-dragging');
        viewport.setPointerCapture(e.pointerId);
      });
      viewport.addEventListener('pointermove', function (e) {
        if (!drag.on) return;
        var dx = e.clientX - drag.x;
        if (Math.abs(dx) > 4) drag.moved = true;
        viewport.scrollLeft = drag.left - dx;
      });
      function endDrag(e) {
        if (!drag.on) return;
        drag.on = false;
        viewport.classList.remove('is-dragging');
        if (viewport.hasPointerCapture(e.pointerId)) viewport.releasePointerCapture(e.pointerId);
        if (drag.moved) {
          activeFromScroll();
          setTimeout(syncPageFromTrack, 380);
        }
      }
      viewport.addEventListener('pointerup', endDrag);
      viewport.addEventListener('pointercancel', endDrag);

      /* keyboard on the track */
      viewport.addEventListener('keydown', function (e) {
        var step = (cards[0] ? cards[0].offsetWidth : 320) + 16;
        if (e.key === 'ArrowRight') { e.preventDefault(); scrollTrackTo(viewport.scrollLeft + step); setTimeout(syncPageFromTrack, 480); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); scrollTrackTo(viewport.scrollLeft - step); setTimeout(syncPageFromTrack, 480); }
      });
    }

    var prev = $('#track-prev'), next = $('#track-next');
    function stepTrack(dir) {
      if (!viewport) return;
      var step = (cards[0] ? cards[0].offsetWidth : 320) + 16;
      scrollTrackTo(viewport.scrollLeft + step * dir);
      setTimeout(syncPageFromTrack, 480);
    }
    if (prev) prev.addEventListener('click', function () { stepTrack(-1); });
    if (next) next.addEventListener('click', function () { stepTrack(1); });

    /* scroll pin */
    var pinRaf = 0;
    function pinTrack() {
      if (!section || !pin || !viewport) return;
      if (window.matchMedia('(max-width: 1060px)').matches) return;
      var maxPage = section.offsetHeight - pin.offsetHeight;
      if (maxPage <= 0) return;
      var p = clamp(-section.getBoundingClientRect().top / maxPage, 0, 1);
      var maxX = viewport.scrollWidth - viewport.clientWidth;
      if (maxX > 0) viewport.scrollLeft = p * maxX;
    }
    window.addEventListener('scroll', function () {
      if (pinRaf) return;
      pinRaf = requestAnimationFrame(function () { pinTrack(); pinRaf = 0; });
    }, { passive: true });
    window.addEventListener('resize', function () { setTimeout(pinTrack, 120); });
    setTimeout(pinTrack, 300);
    activeFromScroll();
  }

  /* ---------- formulations page ---------- */

  if (document.body.dataset.page === 'formulations') {
    var rows = $$('#ledger-body tr');
    var count = $('#ledger-count');
    var filterButtons = $$('.filter');

    function applyFilter(cat) {
      var shown = 0;
      rows.forEach(function (row) {
        var match = cat === 'all' || row.dataset.category === cat;
        row.classList.toggle('is-filtered', !match);
        if (match) shown++;
      });
      if (count) count.textContent = shown + (shown === 1 ? ' formula' : ' formulas');
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) {
          b.classList.toggle('is-on', b === btn);
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        applyFilter(btn.dataset.filter);
      });
    });

    var fdrawer = $('#fdrawer');
    var fbackdrop = $('#fdrawer-backdrop');
    var current = null;
    var calcInput = $('#batch-grams');
    var calcOut = $('#calc-out');

    function money(v) { return Math.round(v * 10) / 10; }

    function updateCalc() {
      if (!current || !calcInput || !calcOut) return;
      var g = parseFloat(calcInput.value);
      if (!isFinite(g) || g < 10 || g > 20000) {
        calcOut.textContent = 'Enter a batch weight between 10 g and 20,000 g.';
        return;
      }
      var lo = money(current.doseMin / 100 * g);
      var hi = money(current.doseMax / 100 * g);
      var loText = lo >= 100 ? Math.round(lo) : lo;
      var hiText = hi >= 100 ? Math.round(hi) : hi;
      calcOut.textContent = 'At ' + g.toLocaleString('en-US') + ' g: ' + loText + ' g to ' + hiText + ' g of extract';
    }

    function fillDrawer(id) {
      var f = D.formulations[id];
      if (!f) return;
      current = f;
      $('#fd-cat').textContent = f.category;
      $('#fd-title').textContent = f.name;
      $('#fd-use').textContent = f.use;
      $('#fd-extract').textContent = (D.botanicals[f.extract] || {}).name || f.extract;
      $('#fd-dose').textContent = f.doseMin + ' to ' + f.doseMax + '%';
      $('#fd-phase').textContent = f.phase;
      $('#fd-batch').textContent = f.batch;
      $('#fd-stability').textContent = f.stability;
      $('#fd-size').textContent = f.size;
      $('#fd-note').textContent = f.note;
      if (calcInput) calcInput.value = '500';
      updateCalc();
    }

    var fOverlay = makeOverlay(fdrawer, fbackdrop, {
      initialFocus: function () { return $('#fd-close'); }
    });

    function openFormulation(id) {
      fillDrawer(id);
      fOverlay.open();
    }

    $$('.row-open').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        openFormulation(btn.dataset.open);
      });
    });
    rows.forEach(function (row) {
      row.addEventListener('click', function (e) {
        if (e.target.closest('button')) return;
        openFormulation(row.dataset.id);
      });
    });
    var fdClose = $('#fd-close');
    if (fdClose) fdClose.addEventListener('click', fOverlay.close);

    if (calcInput) {
      calcInput.addEventListener('input', updateCalc);
      $$('.calc-quick button').forEach(function (b) {
        b.addEventListener('click', function () {
          calcInput.value = b.dataset.g;
          updateCalc();
        });
      });
    }
    applyFilter('all');
  }

  /* ---------- lab page ---------- */

  if (document.body.dataset.page === 'lab') {
    var raw = $('#compare-raw'), dist = $('#compare-distilled');
    var stage = $('#compare-stage');
    var handle = $('#compare-handle');
    var pctOut = $('#compare-pct');
    var split = 52;
    var specimen = 'kelp';

    function setSplit(v) {
      split = clamp(v, 4, 96);
      if (raw) raw.style.clipPath = 'inset(0 ' + (100 - split) + '% 0 0)';
      if (handle) {
        handle.style.left = split + '%';
        handle.setAttribute('aria-valuenow', String(Math.round(split)));
        handle.setAttribute('aria-valuetext', Math.round(split) + ' percent distilled');
      }
      if (pctOut) pctOut.textContent = Math.round(split) + '%';
    }

    function redraw() {
      if (window.Botany) window.Botany.compare(raw, dist, specimen);
      setSplit(split);
    }

    if (stage) {
      var dragging = false;
      function moveTo(clientX) {
        var r = stage.getBoundingClientRect();
        setSplit((clientX - r.left) / r.width * 100);
      }
      stage.addEventListener('pointerdown', function (e) {
        dragging = true;
        stage.setPointerCapture(e.pointerId);
        moveTo(e.clientX);
      });
      stage.addEventListener('pointermove', function (e) { if (dragging) moveTo(e.clientX); });
      function stop() { dragging = false; }
      stage.addEventListener('pointerup', stop);
      stage.addEventListener('pointercancel', stop);
      if (handle) {
        handle.addEventListener('keydown', function (e) {
          var step = 2;
          if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); setSplit(split - step); }
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); setSplit(split + step); }
          if (e.key === 'Home') { e.preventDefault(); setSplit(4); }
          if (e.key === 'End') { e.preventDefault(); setSplit(96); }
        });
      }
      $$('.spec-tab').forEach(function (tab) {
        tab.addEventListener('click', function () {
          specimen = tab.dataset.specimen;
          $$('.spec-tab').forEach(function (t) {
            t.classList.toggle('is-on', t === tab);
            t.setAttribute('aria-pressed', t === tab ? 'true' : 'false');
          });
          redraw();
        });
      });
      if ('ResizeObserver' in window) new ResizeObserver(redraw).observe(stage);
      redraw();
      setTimeout(redraw, 400);
    }

    /* bench */
    var ph = $('#ph'), visc = $('#viscosity'), hum = $('#humectant'), load = $('#load');
    var vial = $('#vial');
    var state = { ph: 5.6, viscosity: 4200, humectant: 8, load: 4 };
    var logKey = 'nori.batches.v1';

    function texture(v) {
      if (v < 2500) return 'Water-thin';
      if (v < 5000) return 'Light serum';
      if (v < 8000) return 'Soft gel';
      if (v < 10500) return 'Cream';
      return 'Dense balm';
    }
    function phBand(p) {
      if (p < 4.6) return 'Acid edge';
      if (p < 5.9) return 'Skin-close';
      if (p < 6.7) return 'Near neutral';
      return 'Alkaline drift';
    }
    function stability(s) {
      var weeks = 16 - Math.abs(s.ph - 5.4) * 3.5 - Math.max(0, s.humectant - 12) * 0.7
        - Math.max(0, s.load - 8) * 1.2 - Math.max(0, s.viscosity - 9000) / 1500;
      return Math.max(3, Math.round(weeks));
    }
    function benchNote(s) {
      if (s.ph > 6.4) return 'The extract dulls above pH 6.4. Add a chelator and retest in a week.';
      if (s.ph < 4.4) return 'This is below the acid limit for the gum. Hold the extract under 2% or the batch will split.';
      if (s.humectant > 15) return 'Glycerin above 15% feels tacky on the face. Drop to 10% and add water back.';
      if (s.viscosity > 10000) return 'At this thickness the vial will not pump. Thin with 5% water and log the change.';
      if (s.load > 8) return 'The botanical load is high for a leave-on. Watch the colour over the first fortnight.';
      if (s.viscosity < 2000) return 'Thin enough to mist. If this is a serum, add 0.2% xanthan.';
      return 'Within the bench range. Log it and test again in seven days.';
    }

    function readBench() {
      if (ph) state.ph = parseFloat(ph.value);
      if (visc) state.viscosity = parseFloat(visc.value);
      if (hum) state.humectant = parseFloat(hum.value);
      if (load) state.load = parseFloat(load.value);
      if ($('#ph-out')) $('#ph-out').textContent = state.ph.toFixed(1);
      if ($('#viscosity-out')) $('#viscosity-out').textContent = Math.round(state.viscosity).toLocaleString('en-US') + ' cP';
      if ($('#humectant-out')) $('#humectant-out').textContent = Math.round(state.humectant) + '%';
      if ($('#load-out')) $('#load-out').textContent = state.load.toFixed(1) + '%';
      if ($('#r-texture')) $('#r-texture').textContent = texture(state.viscosity);
      if ($('#r-band')) $('#r-band').textContent = phBand(state.ph);
      if ($('#r-stability')) $('#r-stability').textContent = stability(state) + ' weeks at 20 °C';
      if ($('#r-note')) $('#r-note').textContent = benchNote(state);
    }

    var benchRaf = 0, benchVisible = true, benchT = 0;
    function drawVial(now) {
      if (window.Botany && vial) window.Botany.vial(vial, state, now);
    }
    function vialLoop(now) {
      if (!benchVisible) return;
      if (!benchT) benchT = now;
      drawVial(now - benchT);
      benchRaf = requestAnimationFrame(vialLoop);
    }
    [ph, visc, hum, load].forEach(function (input) {
      if (input) input.addEventListener('input', function () { readBench(); if (reduced) drawVial(0); });
    });
    readBench();
    drawVial(0);
    if (!reduced) {
      if ('IntersectionObserver' in window && vial) {
        new IntersectionObserver(function (entries) {
          benchVisible = entries[0].isIntersecting;
          cancelAnimationFrame(benchRaf);
          if (benchVisible) benchRaf = requestAnimationFrame(vialLoop);
        }, { threshold: 0.05 }).observe(vial);
      } else {
        benchRaf = requestAnimationFrame(vialLoop);
      }
      window.addEventListener('resize', function () { drawVial(performance.now() - benchT); });
    }

    /* batch log */
    function readLog() {
      try {
        var rawLog = localStorage.getItem(logKey);
        var arr = rawLog ? JSON.parse(rawLog) : [];
        return Array.isArray(arr) ? arr : [];
      } catch (e) { return []; }
    }
    function saveLog(arr) {
      try { localStorage.setItem(logKey, JSON.stringify(arr)); } catch (e) { /* private mode */ }
    }
    function renderLog() {
      var list = $('#batch-list');
      if (!list) return;
      var arr = readLog();
      list.innerHTML = '';
      if (!arr.length) {
        var empty = document.createElement('li');
        empty.className = 'log-empty';
        empty.textContent = 'No batches yet. Set the bench and log one.';
        list.appendChild(empty);
      }
      arr.forEach(function (rec) {
        var li = document.createElement('li');
        li.className = 'log-item';
        li.innerHTML = '<span class="log-code">' + rec.code + '</span>' +
          '<span>' + rec.texture + '</span>' +
          '<span>pH ' + Number(rec.ph).toFixed(1) + '</span>' +
          '<span>load ' + Number(rec.load).toFixed(1) + '%</span>' +
          '<span class="log-drop">' + rec.at + '</span>' +
          '<button class="log-remove" type="button" data-code="' + rec.code + '">Remove</button>';
        list.appendChild(li);
      });
      var countEl = $('#log-count');
      if (countEl) countEl.textContent = arr.length + (arr.length === 1 ? ' logged' : ' logged');
    }
    var logBtn = $('#bench-log');
    if (logBtn) {
      logBtn.addEventListener('click', function () {
        var arr = readLog();
        var code = 'NB-26-' + String(1000 + Math.floor(Math.random() * 9000));
        var now = new Date();
        var at = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) + ' ' + now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
        arr.unshift({ code: code, texture: texture(state.viscosity), ph: state.ph, load: state.load, at: at });
        if (arr.length > 8) arr = arr.slice(0, 8);
        saveLog(arr);
        renderLog();
        var old = logBtn.textContent;
        logBtn.textContent = 'Logged ' + code;
        setTimeout(function () { logBtn.textContent = old; }, 1600);
      });
    }
    var batchList = $('#batch-list');
    if (batchList) {
      batchList.addEventListener('click', function (e) {
        var btn = e.target.closest('.log-remove');
        if (!btn) return;
        var arr = readLog().filter(function (r) { return r.code !== btn.dataset.code; });
        saveLog(arr);
        renderLog();
      });
    }
    renderLog();

    var reset = $('#bench-reset');
    if (reset) {
      reset.addEventListener('click', function () {
        if (ph) ph.value = '5.6';
        if (visc) visc.value = '4200';
        if (hum) hum.value = '8';
        if (load) load.value = '4';
        readBench();
        drawVial(0);
      });
    }
  }

  /* ---------- journal page ---------- */

  if (document.body.dataset.page === 'journal') {
    $$('.note-toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var panel = document.getElementById(btn.getAttribute('aria-controls'));
        if (!panel) return;
        var isOpen = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
        panel.hidden = isOpen;
        btn.textContent = isOpen ? 'Read the note' : 'Close the note';
      });
    });

    /* harvest calendar */
    var monthsEl = $('#cal-months');
    var rowsEl = $('#cal-rows');
    var detailEl = $('#harvest-detail');
    var MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var selected = new Date().getMonth();

    function seasonNames(m) {
      var names = [];
      Object.keys(D.harvest).forEach(function (id) {
        if (D.harvest[id].indexOf(m + 1) !== -1) names.push(D.botanicals[id].name);
      });
      return names;
    }

    function updateDetail() {
      if (!detailEl) return;
      var names = seasonNames(selected);
      var text;
      if (names.length) {
        text = MONTH_NAMES[selected] + ': ' + names.join(', ') + ' in season.';
      } else if (selected === 11 || selected === 0 || selected === 1) {
        text = MONTH_NAMES[selected] + ': nothing is cut. The drum room rests until kelp in March.';
      } else {
        text = MONTH_NAMES[selected] + ': nothing is cut this month.';
      }
      detailEl.textContent = text;
    }

    if (monthsEl && rowsEl) {
      D.months.forEach(function (m, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'cal-month' + (i === selected ? ' is-on' : '');
        b.textContent = m;
        b.setAttribute('aria-pressed', i === selected ? 'true' : 'false');
        b.setAttribute('aria-label', MONTH_NAMES[i] + ', show what is cut');
        b.addEventListener('click', function () {
          selected = i;
          $$('.cal-month', monthsEl).forEach(function (x, k) {
            x.classList.toggle('is-on', k === i);
            x.setAttribute('aria-pressed', k === i ? 'true' : 'false');
          });
          updateDetail();
        });
        monthsEl.appendChild(b);
      });

      Object.keys(D.botanicals).forEach(function (id) {
        var b = D.botanicals[id];
        var row = document.createElement('div');
        row.className = 'cal-row';
        var name = document.createElement('div');
        name.className = 'cal-name';
        name.innerHTML = '<i aria-hidden="true"></i>' + b.name;
        row.appendChild(name);
        for (var m = 0; m < 12; m++) {
          var cell = document.createElement('div');
          var inSeason = D.harvest[id].indexOf(m + 1) !== -1;
          cell.className = 'cal-cell' + (inSeason ? ' in-season' : '');
          cell.setAttribute('role', 'img');
          cell.setAttribute('aria-label', b.name + ', ' + MONTH_NAMES[m] + ': ' + (inSeason ? 'in season' : 'resting'));
          row.appendChild(cell);
        }
        rowsEl.appendChild(row);
      });
      updateDetail();
    }

    /* request form */
    var form = $('#request-form');
    var confirm = $('#request-confirm');
    var nameEl = $('#r-name'), emailEl = $('#r-email'), countryEl = $('#r-country'), volumeEl = $('#r-volume');
    var consentEl = $('#r-consent');

    function errorFor(id, msg) {
      var el = document.getElementById(id);
      if (!el) return;
      if (msg) { el.textContent = msg; el.hidden = false; }
      else { el.textContent = ''; el.hidden = true; }
    }

    function validate(field) {
      if (field === 'name') {
        var ok = nameEl.value.trim().length >= 2;
        errorFor('r-name-err', ok ? '' : 'Tell us who to write to.');
        nameEl.closest('.field').classList.toggle('is-bad', !ok);
        nameEl.setAttribute('aria-invalid', ok ? 'false' : 'true');
        return ok;
      }
      if (field === 'email') {
        var v = emailEl.value.trim();
        var ok2 = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
        errorFor('r-email-err', ok2 ? '' : (v ? 'That email looks incomplete.' : 'We need an email to reply to.'));
        emailEl.closest('.field').classList.toggle('is-bad', !ok2);
        emailEl.setAttribute('aria-invalid', ok2 ? 'false' : 'true');
        return ok2;
      }
      if (field === 'country') {
        var ok3 = countryEl.value.trim().length >= 2;
        errorFor('r-country-err', ok3 ? '' : 'Add the country we would post to.');
        countryEl.closest('.field').classList.toggle('is-bad', !ok3);
        countryEl.setAttribute('aria-invalid', ok3 ? 'false' : 'true');
        return ok3;
      }
      if (field === 'volume') {
        var ok4 = !!volumeEl.value;
        errorFor('r-volume-err', ok4 ? '' : 'Choose a sample or wholesale volume.');
        volumeEl.closest('.field').classList.toggle('is-bad', !ok4);
        volumeEl.setAttribute('aria-invalid', ok4 ? 'false' : 'true');
        return ok4;
      }
      if (field === 'extracts') {
        var ok5 = $$('input[name="extract"]:checked', form).length > 0;
        errorFor('r-extracts-err', ok5 ? '' : 'Pick at least one extract.');
        return ok5;
      }
      if (field === 'consent') {
        var ok6 = consentEl.checked;
        errorFor('r-consent-err', ok6 ? '' : 'We need your agreement before we post anything.');
        return ok6;
      }
      return true;
    }

    if (form) {
      nameEl.addEventListener('blur', function () { validate('name'); });
      emailEl.addEventListener('blur', function () { validate('email'); });
      countryEl.addEventListener('blur', function () { validate('country'); });
      volumeEl.addEventListener('change', function () { validate('volume'); });
      consentEl.addEventListener('change', function () { validate('consent'); });
      $$('input[name="extract"]', form).forEach(function (c) {
        c.addEventListener('change', function () { if ($('#r-extracts-err').hidden === false) validate('extracts'); });
      });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var results = ['name', 'email', 'country', 'extracts', 'volume', 'consent'].map(validate);
        var firstBad = null;
        if (!results[0]) firstBad = nameEl;
        else if (!results[1]) firstBad = emailEl;
        else if (!results[2]) firstBad = countryEl;
        else if (!results[3]) firstBad = $('input[name="extract"]', form);
        else if (!results[4]) firstBad = volumeEl;
        else if (!results[5]) firstBad = consentEl;
        if (firstBad) { firstBad.focus(); return; }

        var name = nameEl.value.trim();
        var picked = $$('input[name="extract"]:checked', form).map(function (c) { return c.value; });
        var ref = 'NB-S-26-' + String(1000 + Math.floor(Math.random() * 9000));
        $('#confirm-name').textContent = name.split(' ')[0];
        $('#confirm-ref').textContent = ref;
        $('#confirm-extracts').textContent = picked.join(', ');
        $('#confirm-volume').textContent = volumeEl.value;
        $('#confirm-email').textContent = emailEl.value.trim();
        $('#confirm-body').textContent = 'We will reply to ' + emailEl.value.trim() + ' within two working days. Samples leave on the Monday boat if the request goes out before noon.';
        form.hidden = true;
        confirm.hidden = false;
        confirm.focus();
        confirm.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
      });

      var again = $('#confirm-again');
      if (again) {
        again.addEventListener('click', function () {
          form.reset();
          $$('.field', form).forEach(function (f) { f.classList.remove('is-bad'); });
          $$('.err', form).forEach(function (er) { er.hidden = true; er.textContent = ''; });
          confirm.hidden = true;
          form.hidden = false;
          nameEl.focus();
        });
      }
    }
  }
})();
