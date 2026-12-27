/* ==========================================================================
   KRANTZ WERK — objects.js
   family + material filters, spec-card flipping, register deep links
   ========================================================================== */
(function () {
  'use strict';
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var grid = $('#grid');
  if (!grid) return;

  var cards = $$('.obj', grid);
  var famChips = $$('#famChips .chip');
  var matChips = $$('#matChips .chip[data-mat]');
  var countEl = $('#catCount');
  var subEl = $('#catSub');
  var emptyEl = $('#catEmpty');
  var resetBtns = [$('#catReset'), $('#catEmptyReset')].filter(Boolean);

  var FAM_LABEL = { alle: 'alle Klassen', leuchte: 'Klasse: Leuchten', moebel: 'Klasse: Möbel', keramik: 'Klasse: Keramik' };
  var MAT_LABEL = { alle: 'alle Werkstoffe', stahl: 'Werkstoff: Stahl', ton: 'Werkstoff: Ton', leder: 'Werkstoff: Leder', messing: 'Werkstoff: Messing', wolle: 'Werkstoff: Wolle' };

  var state = { fam: 'alle', mat: 'alle' };

  function paintChips() {
    famChips.forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.fam === state.fam ? 'true' : 'false'); });
    matChips.forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.mat === state.mat ? 'true' : 'false'); });
  }

  function apply() {
    var shown = 0;
    cards.forEach(function (card) {
      var ok = (state.fam === 'alle' || card.dataset.family === state.fam) &&
               (state.mat === 'alle' || card.dataset.material === state.mat);
      card.hidden = !ok;
      if (ok) shown++;
      if (!ok && card.classList.contains('is-flipped')) {
        card.classList.remove('is-flipped');
        var btn = $('.obj__flip', card);
        if (btn) btn.setAttribute('aria-pressed', 'false');
      }
    });
    countEl.textContent = shown === 1 ? '1 Objekt' : shown + ' Objekte';
    subEl.textContent = FAM_LABEL[state.fam] + ', ' + MAT_LABEL[state.mat];
    emptyEl.classList.toggle('is-on', shown === 0);
    paintChips();
  }

  famChips.forEach(function (c) {
    c.addEventListener('click', function () { state.fam = c.dataset.fam; apply(); });
  });
  matChips.forEach(function (c) {
    c.addEventListener('click', function () { state.mat = c.dataset.mat; apply(); });
  });
  resetBtns.forEach(function (b) {
    b.addEventListener('click', function () { state.fam = 'alle'; state.mat = 'alle'; apply(); });
  });

  /* ------------------------------------------------------------- flipping */
  function shut(card) {
    card.classList.remove('is-flipped');
    var b = $('.obj__flip', card);
    if (b) b.setAttribute('aria-pressed', 'false');
  }
  cards.forEach(function (card) {
    var btn = $('.obj__flip', card);
    if (!btn) return;
    btn.addEventListener('click', function () {
      var open = card.classList.contains('is-flipped');
      cards.forEach(function (c) { if (c !== card) shut(c); });
      if (open) { shut(card); return; }
      card.classList.add('is-flipped');
      btn.setAttribute('aria-pressed', 'true');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var flipped = cards.filter(function (c) { return c.classList.contains('is-flipped'); });
    if (!flipped.length) return;
    flipped.forEach(shut);
    var b = $('.obj__flip', flipped[0]);
    if (b) b.focus();
  });

  /* --------------------------------------------------------- deep linking */
  function focusTarget() {
    var id = (location.hash || '').replace('#', '');
    if (!id) return;
    var card = document.getElementById(id);
    if (!card || !card.classList.contains('obj')) return;
    var hiddenByFilter = (state.fam !== 'alle' && card.dataset.family !== state.fam) ||
                         (state.mat !== 'alle' && card.dataset.material !== state.mat);
    if (hiddenByFilter) { state.fam = 'alle'; state.mat = 'alle'; apply(); }
    card.scrollIntoView({ block: 'center', behavior: 'auto' });
    card.classList.remove('is-hit');
    void card.offsetWidth;
    card.classList.add('is-hit');
  }

  /* ------------------------------------------------------- entry state */
  var q = new URLSearchParams(location.search).get('f');
  if (q && ['leuchte', 'moebel', 'keramik'].indexOf(q) > -1) state.fam = q;
  apply();
  if (location.hash) setTimeout(focusTarget, 80);
  window.addEventListener('hashchange', focusTarget);
})();
