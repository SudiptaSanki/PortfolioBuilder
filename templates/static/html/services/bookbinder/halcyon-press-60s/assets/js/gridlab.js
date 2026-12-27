/* Halcyon Press — grid lab: live grid, stock presets, readout and CSS export */

(function () {
  'use strict';

  var sheet = document.getElementById('preview');
  var grid = document.getElementById('preview-grid');
  var inner = document.getElementById('preview-inner');
  if (!sheet || !grid) return;

  /* the specimen is an A4 page at 96 dpi: 794 × 1123 reference pixels.
     the preview is the same page scaled to whatever the frame holds. */
  var REF_W = 794;
  var REF_H = 1123;

  var state = {
    cols: 8,
    gutter: 20,
    margin: 64,
    base: 16,
    scale: 1.2,
    stock: 'chalk',
    showMargins: true,
    showBaseline: true,
    preset: 'monograph'
  };

  var STOCK_LABEL = { chalk: 'Chalk 120', news: 'News 70', slate: 'Slate 250', carbon: 'Carbon 90' };
  var STOCK_HEX = { chalk: '#F8FAFC', news: '#E4E7EB', slate: '#C2C9D2', carbon: '#12161C' };

  var PRESETS = {
    monograph: { cols: 8, gutter: 20, margin: 64, base: 16, scale: 1.2, stock: 'chalk', name: 'house monograph grid' },
    index: { cols: 12, gutter: 14, margin: 28, base: 12, scale: 1.125, stock: 'news', name: 'index / tabular grid' },
    plate: { cols: 6, gutter: 24, margin: 56, base: 20, scale: 1.25, stock: 'slate', name: 'plate grid' },
    caption: { cols: 4, gutter: 12, margin: 96, base: 14, scale: 1.333, stock: 'chalk', name: 'caption field' }
  };

  var els = {
    col: document.getElementById('in-col'),
    gutter: document.getElementById('in-gutter'),
    margin: document.getElementById('in-margin'),
    base: document.getElementById('in-base'),
    scale: document.getElementById('in-scale'),
    outCol: document.getElementById('out-col'),
    outGutter: document.getElementById('out-gutter'),
    outMargin: document.getElementById('out-margin'),
    outBase: document.getElementById('out-base'),
    outScale: document.getElementById('out-scale'),
    barNote: document.getElementById('bar-note'),
    footSpec: document.getElementById('foot-spec'),
    mChars: document.getElementById('m-chars'),
    mLive: document.getElementById('m-live'),
    mCol: document.getElementById('m-col'),
    mMargin: document.getElementById('m-margin'),
    mBlocks: document.getElementById('m-blocks'),
    mStock: document.getElementById('m-stock'),
    toast: document.getElementById('toast')
  };

  var stockBtns = Array.prototype.slice.call(document.querySelectorAll('.stock'));
  var presetBtns = Array.prototype.slice.call(document.querySelectorAll('.preset'));
  var tgMargins = document.getElementById('tg-margins');
  var tgBase = document.getElementById('tg-base');

  function px(v) { return v + 'px'; }
  function mm(v) { return Math.round(v * 25.4 / 96); }

  function buildFields(k) {
    var old = grid.querySelectorAll('.field');
    old.forEach(function (f) { f.remove(); });
    var liveW = REF_W - 2 * state.margin;
    var colw = (liveW - state.gutter * (state.cols - 1)) / state.cols;
    if (colw <= 0) return;
    for (var i = 0; i < state.cols; i++) {
      var f = document.createElement('div');
      f.className = 'field';
      f.style.left = px((state.margin + i * (colw + state.gutter)) * k);
      f.style.width = px(colw * k);
      f.style.top = px(state.margin * k);
      f.style.bottom = px(state.margin * k);
      grid.appendChild(f);
    }
  }

  function render() {
    var k = sheet.clientWidth / REF_W;
    if (!k || !isFinite(k)) k = 0.7;

    sheet.style.setProperty('--k', k);
    sheet.style.setProperty('--cols', state.cols);
    sheet.style.setProperty('--gutter', px(state.gutter * k));
    sheet.style.setProperty('--margin', px(state.margin * k));
    sheet.style.setProperty('--baseline', px(state.base * k));
    sheet.style.setProperty('--scale', state.scale);
    sheet.dataset.stock = state.stock;

    buildFields(k);
    var spanNow = Math.max(1, Math.round(state.cols / 2));
    if (inner) inner.style.setProperty('--span', String(spanNow));

    var liveW = REF_W - 2 * state.margin;
    var liveH = REF_H - 2 * state.margin;
    var colw = (liveW - state.gutter * (state.cols - 1)) / state.cols;
    var span = Math.max(1, Math.round(state.cols / 2));
    var blockW = span * colw + (span - 1) * state.gutter;
    var body = 12.7; /* 9.5 pt body at 96 dpi */
    var chars = Math.max(8, Math.round(blockW / (body * 0.5)));
    var blocks = Math.max(1, Math.floor(state.cols / span));

    els.outCol.textContent = String(state.cols);
    els.outGutter.textContent = state.gutter + ' px';
    els.outMargin.textContent = state.margin + ' px';
    els.outBase.textContent = state.base + ' px';
    els.outScale.textContent = Number(state.scale).toFixed(3);

    els.mChars.textContent = String(chars);
    els.mLive.textContent = mm(liveW) + ' × ' + mm(liveH);
    els.mCol.textContent = String(Math.round(colw * 25.4 / 96));
    els.mMargin.textContent = String(mm(state.margin));
    els.mBlocks.textContent = blocks + ' × ' + span + ' col';
    els.mStock.textContent = STOCK_LABEL[state.stock];
    els.footSpec.textContent = state.cols + ' col / ' + state.gutter + ' / ' + state.margin;
    els.barNote.textContent = PRESETS[state.preset] ? PRESETS[state.preset].name : 'custom grid';

    grid.classList.toggle('is-on', state.showBaseline);
    grid.classList.toggle('is-margins', state.showMargins);

    stockBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.stock === state.stock ? 'true' : 'false');
    });
    presetBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.preset === state.preset ? 'true' : 'false');
    });
    if (tgMargins) tgMargins.setAttribute('aria-pressed', state.showMargins ? 'true' : 'false');
    if (tgBase) tgBase.setAttribute('aria-pressed', state.showBaseline ? 'true' : 'false');
  }

  function syncInputs() {
    els.col.value = state.cols;
    els.gutter.value = state.gutter;
    els.margin.value = state.margin;
    els.base.value = state.base;
    els.scale.value = String(state.scale);
  }

  function markCustom() {
    state.preset = null;
  }

  [['col', 'cols'], ['gutter', 'gutter'], ['margin', 'margin'], ['base', 'base']].forEach(function (pair) {
    var input = els[pair[0]];
    if (!input) return;
    input.addEventListener('input', function () {
      state[pair[1]] = Number(input.value);
      markCustom();
      render();
    });
  });

  if (els.scale) {
    els.scale.addEventListener('change', function () {
      state.scale = Number(els.scale.value);
      markCustom();
      render();
    });
  }

  stockBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      state.stock = b.dataset.stock;
      markCustom();
      render();
    });
  });

  presetBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var p = PRESETS[b.dataset.preset];
      if (!p) return;
      state.cols = p.cols;
      state.gutter = p.gutter;
      state.margin = p.margin;
      state.base = p.base;
      state.scale = p.scale;
      state.stock = p.stock;
      state.preset = b.dataset.preset;
      syncInputs();
      render();
    });
  });

  if (tgMargins) {
    tgMargins.addEventListener('click', function () {
      state.showMargins = !state.showMargins;
      render();
    });
  }
  if (tgBase) {
    tgBase.addEventListener('click', function () {
      state.showBaseline = !state.showBaseline;
      render();
    });
  }

  /* ---- CSS export ---- */
  var copyBtn = document.getElementById('copy-css');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var css = ':root{\n' +
        '  --grid-columns: ' + state.cols + ';\n' +
        '  --grid-gutter: ' + state.gutter + 'px;\n' +
        '  --grid-margin: ' + state.margin + 'px;\n' +
        '  --baseline: ' + state.base + 'px;\n' +
        '  --type-scale: ' + Number(state.scale).toFixed(3) + ';\n' +
        '  --paper: ' + STOCK_HEX[state.stock] + '; /* ' + STOCK_LABEL[state.stock] + ' */\n' +
        '}';
      function done() {
        if (els.toast) {
          els.toast.textContent = state.cols + ' col · ' + state.gutter + '/' + state.margin + ' · ' + STOCK_LABEL[state.stock] + ' copied';
          els.toast.classList.add('is-on');
          window.clearTimeout(done.t);
          done.t = window.setTimeout(function () { els.toast.classList.remove('is-on'); }, 2600);
        }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(css).then(done, function () { fallback(); });
      } else {
        fallback();
      }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = css;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (err) { /* nothing else to try */ }
        document.body.removeChild(ta);
        done();
      }
    });
  }

  /* ---- keep the specimen proportional ---- */
  if ('ResizeObserver' in window) {
    new ResizeObserver(function () { render(); }).observe(sheet);
  } else {
    window.addEventListener('resize', render);
  }

  syncInputs();
  render();
})();
