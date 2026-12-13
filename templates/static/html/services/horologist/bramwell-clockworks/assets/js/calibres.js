/* Bramwell Clockworks — calibres page: sixteen cutouts, filters, paging,
   bench-sheet modal (bottom sheet under 760 px), saved list. */
(function () {
  'use strict';
  var $ = window.Bramwell.$;
  var $$ = window.Bramwell.$$;
  var toast = window.Bramwell.toast;
  var reduced = window.Bramwell.reduced;

  var MOVEMENTS = [
    { id: 'BW-04', name: 'Meridian', type: 'Automatic', family: 'automatic', chrono: true, dia: 40, h: 11.2, reserve: 42, jewels: 17, beat: 28800, rotor: 'central', shape: 'round', price: '£14,800', finish: 'Côtes de Genève, rhodium', bridges: 'German silver, three-arm', desc: 'The movement the bench knows best. A centre rotor on a ceramic ball race, a free-sprung balance, and a rate that has not moved more than half a second in four years of service sheets.' },
    { id: 'BW-07', name: 'Sabre', type: 'Automatic', family: 'automatic', chrono: false, dia: 38, h: 10.4, reserve: 46, jewels: 21, beat: 28800, rotor: 'micro', shape: 'cushion', price: '£16,400', finish: 'Frosted plate, polished bevels', bridges: 'German silver, openworked', desc: 'A micro-rotor sunk into the plate so the case can stay under 10.5 mm. The trade is winding efficiency at low activity; the twin spring covers it.' },
    { id: 'BW-11', name: 'Vantage', type: 'Manual', family: 'manual', chrono: true, dia: 39, h: 10.1, reserve: 72, jewels: 19, beat: 28800, rotor: 'none', shape: 'cushion', price: '£21,500', finish: 'Black-polished screws, brushed plate', bridges: 'German silver, twin barrel bridge', desc: 'Two springs in one barrel, geared to discharge together. Seventy-two hours at 1.9 N·mm, and amplitude still above 270° at hour sixty.' },
    { id: 'BW-14', name: 'Cobb', type: 'Automatic', family: 'automatic', chrono: false, dia: 42, h: 12.6, reserve: 50, jewels: 23, beat: 28800, rotor: 'ring', shape: 'tonneau', price: '£18,900', finish: 'Sandblasted plate, gilded wheels', bridges: 'Brass, hand-bevelled', desc: 'A ring rotor that leaves the centre of the movement visible through the caseback. Built for the tonneau case, where a full rotor would foul the lugs.' },
    { id: 'BW-16', name: 'Tally', type: 'Manual', family: 'manual', chrono: false, dia: 36, h: 9.4, reserve: 44, jewels: 15, beat: 21600, rotor: 'none', shape: 'round', price: '£9,600', finish: 'Matte plate, blued screws', bridges: 'Brass, single bridge', desc: 'The smallest thing on the bench and the plainest: one bridge, fifteen jewels, a slow 3 Hz beat. A watch for a wrist that does not want to be noticed.' },
    { id: 'BW-18', name: 'Rook', type: 'Tourbillon', family: 'tourbillon', chrono: true, dia: 40, h: 12.2, reserve: 72, jewels: 23, beat: 21600, rotor: 'none', shape: 'tonneau', price: '£46,000', finish: 'Hand-frosted plate, mirror cage', bridges: 'Steel cage, sapphire cock', desc: 'A flying carriage with no upper bridge, held from below. The cage turns once a minute; the whole assembly weighs 0.28 g, which is less than the balance it carries.' },
    { id: 'BW-21', name: 'Anvil', type: 'Tourbillon', family: 'tourbillon', chrono: true, dia: 42, h: 12.8, reserve: 96, jewels: 25, beat: 21600, rotor: 'none', shape: 'tonneau', price: '£58,000', finish: 'Black-polished cage, frosted plate', bridges: 'Sapphire, grown in one piece', desc: 'The sapphire bridge takes eleven days to grow and two to lap. It is transparent enough to read the escape wheel through it, which is the point of putting it there.' },
    { id: 'BW-23', name: 'Loom', type: 'Automatic', family: 'automatic', chrono: false, dia: 37, h: 10.2, reserve: 44, jewels: 19, beat: 28800, rotor: 'micro', shape: 'round', price: '£15,200', finish: 'Linear brushing, gilt engravings', bridges: 'German silver, woven pattern', desc: 'The bridge is cut with a repeating guilloché that continues under the rotor. Turn it in the hand and the pattern changes direction twice.' },
    { id: 'BW-26', name: 'Warden', type: 'Manual', family: 'manual', chrono: false, dia: 43, h: 11.8, reserve: 60, jewels: 17, beat: 18000, rotor: 'none', shape: 'cushion', price: '£12,400', finish: 'Sandblasted, orange print', bridges: 'Brass, wide bevel', desc: 'Slow beat, wide bridges, a crown you can grip with gloves. Designed for a client who works outdoors and wanted to wind once a week, not once a day.' },
    { id: 'BW-29', name: 'Kiln', type: 'Tourbillon', family: 'tourbillon', chrono: false, dia: 43, h: 13.4, reserve: 100, jewels: 27, beat: 21600, rotor: 'none', shape: 'round', price: '£64,000', finish: 'Heat-blued cage, frosted plate', bridges: 'Steel cage, gold chatons', desc: 'The cage is blued in a kiln at 290 °C, one at a time, and the colour is never quite the same twice. Four were made last year; three went to the same collector.' },
    { id: 'BW-31', name: 'Hatch', type: 'Automatic', family: 'automatic', chrono: true, dia: 40, h: 11, reserve: 48, jewels: 21, beat: 28800, rotor: 'central', shape: 'round', price: '£17,800', finish: 'Côtes de Genève, orange accents', bridges: 'German silver, skeletonised', desc: 'A skeletonised automatic with the rotor cut back to a rim and three spokes. Chronometer certified, though the certificate lives in the box, not on the dial.' },
    { id: 'BW-34', name: 'Lattice', type: 'Manual', family: 'manual', chrono: false, dia: 41, h: 10.9, reserve: 56, jewels: 19, beat: 21600, rotor: 'none', shape: 'tonneau', price: '£13,300', finish: 'Straight-grained, blued screws', bridges: 'Brass, lattice cut', desc: 'Openworking takes a bridge from 4.2 g to 1.6 g and adds a week of bevelling. The trade is stiffness; the lattice keeps three webs where two would do.' },
    { id: 'BW-37', name: 'Briar', type: 'Automatic', family: 'automatic', chrono: false, dia: 35, h: 9.9, reserve: 42, jewels: 17, beat: 28800, rotor: 'ring', shape: 'cushion', price: '£14,100', finish: 'Frosted, rose-gilt wheels', bridges: 'German silver, thorn engraving', desc: 'The smallest automatic here. A 35 mm cushion with a ring rotor, 42 hours, and a caseback engraving that follows the bridge bevel rather than the case circle.' },
    { id: 'BW-39', name: 'Clasp', type: 'Manual', family: 'manual', chrono: true, dia: 38, h: 10.3, reserve: 52, jewels: 17, beat: 21600, rotor: 'none', shape: 'round', price: '£11,900', finish: 'Brushed plate, polished steel', bridges: 'Steel, single wide bridge', desc: 'A steel movement in a steel case, regulated to chronometer spec because the client asked and the bench had the time. Nothing else about it is unusual.' },
    { id: 'BW-42', name: 'Quarry', type: 'Tourbillon', family: 'tourbillon', chrono: false, dia: 44, h: 13.9, reserve: 120, jewels: 29, beat: 21600, rotor: 'none', shape: 'tonneau', price: '£72,000', finish: 'Hammered plate, mirror cage', bridges: 'Steel cage, sapphire cock', desc: 'Five days of reserve from three springs, and a carriage big enough to see from across a room. The plate is hammered before it is bevelled, which is the wrong order and looks right.' },
    { id: 'BW-46', name: 'Fathom', type: 'Manual', family: 'manual', chrono: false, dia: 44, h: 11.6, reserve: 54, jewels: 21, beat: 28800, rotor: 'none', shape: 'round', price: '£19,600', finish: 'Sunburst plate, cobalt print', bridges: 'German silver, twin barrel bridge', desc: 'Built for a diver who wanted a hand-wound watch and did not want to argue about it. Twin barrels, 54 hours, gaskets rated to 200 m.' }
  ];

  var state = { chip: 'all', dia: 44, reserve: 38, page: 1, per: 6 };
  var grid = $('[data-grid]');
  var empty = $('[data-empty]');
  var pager = $('[data-pager]');
  var pageInfo = $('[data-page-info]');
  var pageBtns = $('[data-page-btns]');
  var countEl = $('[data-result-count]');
  var modal = $('[data-modal]');
  var lastFocus = null;
  var loadingTimer = null;

  function matches(m) {
    if (state.chip === 'chronometer' && !m.chrono) return false;
    if (['automatic', 'manual', 'tourbillon'].indexOf(state.chip) > -1 && m.family !== state.chip) return false;
    if (m.dia > state.dia) return false;
    if (m.reserve < state.reserve) return false;
    return true;
  }

  function filtered() { return MOVEMENTS.filter(matches); }

  function card(m) {
    var art = window.BramwellCutouts ? window.BramwellCutouts.build({
      index: MOVEMENTS.indexOf(m),
      shape: m.shape,
      rotor: m.rotor,
      label: m.id + ' ' + m.name + ' movement cutout',
      engrave: m.id + ' · ' + m.name.toUpperCase(),
      jewels: m.jewels, beatLabel: m.beat.toLocaleString('en-GB') + ' A/H'
    }) : '';
    return '<article class="cal-card" data-id="' + m.id + '">' +
      '<div class="cal-top">' +
        '<span class="cal-id mono">' + m.id + '</span>' +
        '<span class="flex gap-8 wrap">' +
          '<span class="chip chip--plain">' + m.type + '</span>' +
          (m.chrono ? '<span class="chip chip--cobalt">Chrono</span>' : '') +
        '</span>' +
      '</div>' +
      '<div class="cal-cut">' + art +
        '<button class="open-hit" type="button" data-open="' + m.id + '" aria-label="Open the bench sheet for ' + m.id + ' ' + m.name + '"></button>' +
      '</div>' +
      '<div class="cal-name"><h3>' + m.name + '</h3><span class="yr mono">' + m.price + '</span></div>' +
      '<div class="cal-specs">' +
        '<div><b>' + m.dia + ' mm</b><span>diameter</span></div>' +
        '<div><b>' + m.reserve + ' h</b><span>reserve</span></div>' +
        '<div><b>' + m.jewels + '</b><span>jewels</span></div>' +
      '</div>' +
      '<button class="cal-open" type="button" data-open="' + m.id + '">Bench sheet' +
        '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10 10 2M4 2h6v6" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>' +
      '</button>' +
    '</article>';
  }

  function skeletons(n) {
    var out = '';
    for (var i = 0; i < n; i++) {
      out += '<div class="sk-card" aria-hidden="true">' +
        '<div class="flex between"><div class="sk line w40"></div><div class="sk line w40" style="width:56px"></div></div>' +
        '<div class="sk circle"></div>' +
        '<div class="sk line w60"></div>' +
        '<div class="sk line w80"></div>' +
        '<div class="sk line w40"></div>' +
      '</div>';
    }
    return out;
  }

  function render(animate) {
    if (!grid) return;
    var list = filtered();
    var pages = Math.max(1, Math.ceil(list.length / state.per));
    state.page = Math.min(state.page, pages);
    var start = (state.page - 1) * state.per;
    var slice = list.slice(start, start + state.per);

    countEl.textContent = list.length;

    if (animate) {
      grid.innerHTML = skeletons(state.per);
      grid.style.borderLeft = '1px solid var(--line)';
      if (empty) empty.hidden = true;
      if (pager) pager.hidden = true;
      clearTimeout(loadingTimer);
      loadingTimer = setTimeout(function () { paint(slice, list, start); }, 380);
    } else {
      paint(slice, list, start);
    }
    paintPager(list, pages, start);
  }

  function paint(slice, list, start) {
    if (!slice.length) {
      grid.innerHTML = '';
      grid.style.borderLeft = '0';
      if (empty) empty.hidden = false;
      if (pager) pager.hidden = true;
      return;
    }
    if (empty) empty.hidden = true;
    grid.style.borderLeft = '1px solid var(--line)';
    grid.innerHTML = slice.map(card).join('');
    if (pager) pager.hidden = list.length <= state.per;
    if (pageInfo) pageInfo.textContent = 'Showing ' + (start + 1) + '–' + (start + slice.length) + ' of ' + list.length;
  }

  function paintPager(list, pages, start) {
    if (!pageBtns) return;
    var html = '<button class="page-btn" type="button" data-page="prev"' + (state.page === 1 ? ' disabled' : '') + ' aria-label="Previous page">' +
      '<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M6.5 1 2.5 5l4 4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button>';
    for (var i = 1; i <= pages; i++) {
      html += '<button class="page-btn" type="button" data-page="' + i + '"' + (i === state.page ? ' aria-current="page"' : '') + ' aria-label="Page ' + i + '">' + i + '</button>';
    }
    html += '<button class="page-btn" type="button" data-page="next"' + (state.page === pages ? ' disabled' : '') + ' aria-label="Next page">' +
      '<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M3.5 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button>';
    pageBtns.innerHTML = html;
  }

  /* chips */
  $$('[data-chip]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.chip = btn.getAttribute('data-chip');
      $$('[data-chip]').forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      state.page = 1;
      render(true);
    });
  });

  /* ranges */
  var diaIn = $('[data-range="diameter"]');
  var resIn = $('[data-range="reserve"]');
  var diaOut = $('#diameter-out');
  var resOut = $('#reserve-out');
  var rangeTimer = null;
  function onRange() {
    state.dia = +diaIn.value;
    state.reserve = +resIn.value;
    diaOut.textContent = state.dia + ' mm';
    resOut.textContent = state.reserve + ' h';
    state.page = 1;
    clearTimeout(rangeTimer);
    rangeTimer = setTimeout(function () { render(); }, 60);
  }
  if (diaIn && resIn) {
    diaIn.addEventListener('input', onRange);
    resIn.addEventListener('input', onRange);
  }

  /* clear */
  function clearAll() {
    state.chip = 'all'; state.dia = 44; state.reserve = 38; state.page = 1;
    if (diaIn) { diaIn.value = 44; diaOut.textContent = '44 mm'; }
    if (resIn) { resIn.value = 38; resOut.textContent = '38 h'; }
    $$('[data-chip]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-chip') === 'all' ? 'true' : 'false'); });
    render();
    toast({ kind: 'ok', title: 'Filters cleared', msg: 'All sixteen movements are back on the bench.' });
  }
  $$('[data-clear]').forEach(function (b) { b.addEventListener('click', clearAll); });

  /* paging */
  if (pageBtns) {
    pageBtns.addEventListener('click', function (e) {
      var b = e.target.closest('[data-page]');
      if (!b || b.disabled) return;
      var target = b.getAttribute('data-page');
      var pages = Math.ceil(filtered().length / state.per) || 1;
      if (target === 'prev') state.page = Math.max(1, state.page - 1);
      else if (target === 'next') state.page = Math.min(pages, state.page + 1);
      else state.page = +target;
      render();
      var anchor = grid.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: anchor, behavior: reduced ? 'auto' : 'smooth' });
    });
  }

  /* grid opens */
  if (grid) {
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('[data-open]');
      if (b) openModal(b.getAttribute('data-open'), b);
    });
  }

  /* modal */
  function openModal(id, trigger) {
    var m = MOVEMENTS.filter(function (x) { return x.id === id; })[0];
    if (!m || !modal) return;
    lastFocus = trigger || document.activeElement;
    $('[data-modal-id]', modal).textContent = m.id + ' · ' + m.type.toLowerCase() + (m.chrono ? ' · chronometer' : '');
    $('[data-modal-title]', modal).textContent = m.name;
    $('[data-modal-desc]', modal).textContent = m.desc;
    $('[data-modal-art]', modal).innerHTML = window.BramwellCutouts ? window.BramwellCutouts.build({
      index: MOVEMENTS.indexOf(m), shape: m.shape, rotor: m.rotor,
      label: m.id + ' ' + m.name + ' movement cutout', engrave: m.id + ' · ' + m.name.toUpperCase(),
      jewels: m.jewels, beatLabel: m.beat.toLocaleString('en-GB') + ' A/H'
    }) : '';
    var specs = [
      ['Calibre', m.id],
      ['Winding', m.type],
      ['Diameter', m.dia + ' mm'],
      ['Height', m.h + ' mm'],
      ['Reserve', m.reserve + ' h'],
      ['Jewels', String(m.jewels)],
      ['Frequency', m.beat.toLocaleString('en-GB') + ' vph'],
      ['Bridges', m.bridges],
      ['Finish', m.finish],
      ['Chronometer', m.chrono ? 'Yes · −2 / +3 s/d' : 'Not certified'],
      ['From', m.price]
    ];
    $('[data-modal-specs]', modal).innerHTML = specs.map(function (s) {
      return '<tr><th scope="row">' + s[0] + '</th><td>' + s[1] + '</td></tr>';
    }).join('');
    var saveBtn = $('[data-modal-save]', modal);
    saveBtn.setAttribute('data-save-id', m.id);
    syncSave(saveBtn, m.id);
    modal.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    setTimeout(function () {
      var close = $('.modal-close', modal);
      if (close) close.focus({ preventScroll: true });
    }, 30);
  }

  function syncSave(btn, id) {
    var on = window.BramwellSaved.has(id);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    var lab = btn.querySelector('[data-save-label]');
    if (lab) lab.textContent = on ? 'Saved' : 'Save';
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.documentElement.style.overflow = '';
    if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true });
  }
  $$('[data-modal-close]').forEach(function (b) { b.addEventListener('click', closeModal); });
  if (modal) {
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', function (e) {
      if (modal.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
      if (e.key === 'Tab') {
        var focusables = $$('button, a[href], [tabindex]:not([tabindex="-1"])', modal).filter(function (el) { return el.offsetParent !== null; });
        if (!focusables.length) return;
        var first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    var saveBtn = $('[data-modal-save]', modal);
    if (saveBtn) {
      saveBtn.addEventListener('click', function () {
        var id = saveBtn.getAttribute('data-save-id');
        var on = window.BramwellSaved.toggle(id);
        syncSave(saveBtn, id);
        var n = window.BramwellSaved.list().length;
        toast(on
          ? { kind: 'ok', title: id + ' saved', msg: n + (n === 1 ? ' calibre' : ' calibres') + ' on your list. Kept in this browser.' }
          : { kind: 'info', title: id + ' removed', msg: 'The list is back to ' + n + '.' });
      });
    }
  }

  document.addEventListener('bramwell:saved', function () {
    var btn = $('[data-modal-save]', modal || document);
    if (btn && btn.getAttribute('data-save-id')) syncSave(btn, btn.getAttribute('data-save-id'));
  });

  /* first paint */
  render();
})();
