/* Halide Press specimens: filters, specimen sheets, proof list, ink lab. */
(function () {
  'use strict';

  /* ------------------------------- data ---------------------------------- */

  var ITEMS = {
    'bellwether-display': {
      kicker: 'Display / 2 styles', title: 'Bellwether Display', voice: 'display',
      glyphs: 'Aa Bb Cc Dd Ee Ff Gg Qq', figures: 'Hamburgefonstiv 0123456789 £ $ & ?',
      styles: 'Light, Regular', glyphcount: '412', formats: 'OTF, WOFF2',
      note: 'Drawn for posters at 40 point and up, with a wide shoulder and a short descender. On newsprint the light cut needs density 4 or it goes patchy.',
      stock: 'Context Rough 120 gsm', drums: 'Density 3, A then B', size: 'A3, 297 x 420 mm',
      price: 'from £64'
    },
    'saltmarsh': {
      kicker: 'Display / 2 styles', title: 'Saltmarsh', voice: 'sans',
      glyphs: 'SALT MARSH 2026', figures: 'AaBbCcDdEeFf 0123456789 £ $ & ?',
      styles: 'Regular, Outline', glyphcount: '268', formats: 'OTF, WOFF2',
      note: 'Cut from a cardboard stencil we still keep by the press. The outline cut is drawn for one colour overprint, not for small text.',
      stock: 'Bulky News 90 gsm', drums: 'Density 4, single pass', size: 'A2, 420 x 594 mm',
      price: 'from £52'
    },
    'ashgrove-poster': {
      kicker: 'Display / 1 style', title: 'Ashgrove Poster', voice: 'display',
      glyphs: 'ASHGROVE', figures: '0123456789 £!?',
      styles: 'Heavy', glyphcount: '196', formats: 'OTF, TTF',
      note: 'One weight, one job: a single line at the top of a sheet. Set it no smaller than 60 point or the counters fill in on the drum.',
      stock: 'Context Rough 160 gsm', drums: 'Density 4, single pass', size: 'A2, 420 x 594 mm',
      price: '£38'
    },
    'tallow-text': {
      kicker: 'Text / 4 styles', title: 'Tallow Text', voice: 'serif',
      glyphs: 'The quick brown fox jumps over the lazy dog.', figures: '0123456789 £ $ & ?!',
      styles: 'Regular, Italic, Semibold, Bold', glyphcount: '684', formats: 'OTF, WOFF2, TTF',
      note: 'A text serif with slightly heavy stems so it survives a second pass. Italic is drawn, not slanted, with a softer terminal.',
      stock: 'Leda Book 100 gsm', drums: 'Density 2, single pass', size: 'A4, 210 x 297 mm',
      price: 'from £48'
    },
    'marrow-serif': {
      kicker: 'Text / 3 styles', title: 'Marrow Serif', voice: 'serif',
      glyphs: 'Aa Rg Qq Tt 0123456789', figures: 'Hamburgefonstiv £ $ & ?',
      styles: 'Regular, Medium, Bold', glyphcount: '578', formats: 'OTF, WOFF2',
      note: 'Low contrast and open apertures for clay stocks, where a high contrast face loses its thin strokes first. Pairs with Halide Grotesk captions.',
      stock: 'Leda Book 120 gsm', drums: 'Density 2, A then B', size: 'A4, 210 x 297 mm',
      price: 'from £46'
    },
    'halide-grotesk': {
      kicker: 'Text / 6 styles', title: 'Halide Grotesk', voice: 'sans',
      glyphs: 'Aa Bb Cc Dd Ee Ff Gg 0123456789', figures: 'Hamburgefonstiv £ $ & ? !',
      styles: 'Thin to Black, with italics', glyphcount: '742', formats: 'OTF, WOFF2, TTF',
      note: 'The house sans, drawn for 8 point on uncoated stock. Flat terminals and a tall x height keep it open when the ink spreads.',
      stock: 'Context Rough 100 gsm', drums: 'Density 2, single pass', size: 'A4, 210 x 297 mm',
      price: 'from £56'
    },
    'kiln-mono': {
      kicker: 'Mono / 3 styles', title: 'Kiln Mono', voice: 'mono',
      glyphs: 'K1LN 0123456789 slashed zero', figures: 'Drum A 071 / 148,206 impressions',
      styles: 'Regular, Medium, Bold', glyphcount: '392', formats: 'OTF, WOFF2',
      note: 'A technical mono with a slashed zero and tabular figures. Built for drum logs and press sheets, where a misread 0 costs a run.',
      stock: 'Leda Book 90 gsm', drums: 'Density 2, single pass', size: 'A4, 210 x 297 mm',
      price: 'from £42'
    },
    'rule-mono': {
      kicker: 'Mono / 2 styles', title: 'Rule Mono', voice: 'mono',
      glyphs: 'R_ / + / 0123456789', figures: 'A1 B2 C3 148 206 / £12.00',
      styles: 'Regular, Italic', glyphcount: '318', formats: 'OTF, WOFF2',
      note: 'A narrow mono for tables and invoices. The underscore sits on the baseline so rules line up under headings without nudging.',
      stock: 'Leda Book 80 gsm', drums: 'Density 1, single pass', size: 'A4, 210 x 297 mm',
      price: '£36'
    },
    'overprint-study-04': {
      kicker: 'Print / Edition of 60', title: 'Overprint study 04', voice: 'display',
      glyphs: 'Three drums, one sheet, registration left loose.', figures: 'Printed 14 November 2026, signed on the reverse.',
      note: 'Vermilion first, Prussian second, chartreuse stamped over the dry sheet. The loose registration is deliberate: each print sits a few millimetres off the last.',
      stock: 'Context Rough 160 gsm', drums: 'Density 3, then 2, then 4', size: 'A3, 297 x 420 mm',
      price: '£38'
    },
    'four-drums-bench': {
      kicker: 'Print / Edition of 40', title: 'Four drums, one bench', voice: 'mono',
      glyphs: 'Ink library, printed as a chart.', figures: 'Folds to A4, five folds, no staples.',
      note: 'Every ink we keep mixed, printed as a numbered chart with the density written beside each patch. A working document more than a picture.',
      stock: 'Leda Book 100 gsm', drums: 'Density 3, one drum per fold', size: 'SRA3 folded to A4',
      price: '£26'
    },
    'pull-sheet-drum-b': {
      kicker: 'Print / Edition of 25', title: 'Pull sheet, drum B', voice: 'display',
      glyphs: 'The sheet that came off the press on the day.', figures: 'Orange under blue, pressure set by hand.',
      note: 'Pulled after a pressure change on drum B, which is why the dots are coarse in the lower half. Each sheet in the run carries a different split.',
      stock: 'Bulky News 90 gsm', drums: 'Density 4, two passes', size: 'A2, 420 x 594 mm',
      price: '£44'
    },
    'proof-pack': {
      kicker: 'Print / Sample pack', title: 'Proof pack', voice: 'mono',
      glyphs: 'One sheet of every family, printed on three stocks.', figures: 'Twelve pounds posted in the UK.',
      note: 'Eight sheets in a printed folder, with the drum settings written on the back of each. The fastest way to see how a face behaves under ink.',
      stock: 'Three stocks, 80 to 160 gsm', drums: 'Density 2 to 4', size: 'A4 folder, 8 sheets',
      price: '£12'
    }
  };

  var VOICE_CLASS = { display: 'v-display', serif: 'v-serif', sans: 'v-sans', mono: 'v-mono' };

  /* ------------------------------ filters -------------------------------- */

  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-cat]'));
  var countEl = document.querySelector('[data-filter-count]');
  var emptyState = document.querySelector('[data-empty]');

  function applyFilter(filter) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = filter === 'all' || card.getAttribute('data-cat') === filter;
      card.classList.toggle('is-hidden', !match);
      if (match) shown += 1;
    });
    chips.forEach(function (chip) {
      chip.setAttribute('aria-pressed', String(chip.getAttribute('data-filter') === filter));
    });
    if (countEl) {
      countEl.textContent = shown === cards.length
        ? 'Showing all ' + cards.length
        : 'Showing ' + shown + ' of ' + cards.length;
    }
    if (emptyState) emptyState.hidden = shown !== 0;
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      applyFilter(chip.getAttribute('data-filter'));
      if (window.history && window.history.replaceState) {
        var q = chip.getAttribute('data-filter');
        window.history.replaceState(null, '', q === 'all' ? location.pathname + '#catalogue' : location.pathname + '?filter=' + q + '#catalogue');
      }
    });
  });

  var initial = 'all';
  try {
    var param = new URLSearchParams(window.location.search).get('filter');
    if (param && chips.some(function (c) { return c.getAttribute('data-filter') === param; })) initial = param;
  } catch (err) { /* keep all */ }
  applyFilter(initial);

  /* --------------------------- specimen sheet ---------------------------- */

  var dialog = document.getElementById('sheet-dialog');
  var lastTrigger = null;
  var sheetFields = {
    kicker: '[data-d-kicker]', title: '[data-d-title]', glyphs: '[data-d-glyphs]',
    figures: '[data-d-figures]', styles: '[data-d-styles]', glyphcount: '[data-d-glyphcount]',
    formats: '[data-d-formats]', note: '[data-d-note]', stock: '[data-d-stock]',
    drums: '[data-d-drums]', size: '[data-d-size]', price: '[data-d-price]'
  };
  var currentSlug = null;
  var addBtn = document.querySelector('[data-d-add]');
  var glyphLineEls = dialog ? dialog.querySelectorAll('[data-d-glyphs], [data-d-figures]') : [];

  function fillSheet(slug) {
    var item = ITEMS[slug];
    if (!item) return;
    Object.keys(sheetFields).forEach(function (key) {
      var el = dialog.querySelector(sheetFields[key]);
      if (el) el.textContent = item[key];
    });
    glyphLineEls.forEach(function (el) {
      el.classList.remove('v-display', 'v-serif', 'v-sans', 'v-mono');
      el.classList.add(VOICE_CLASS[item.voice] || 'v-display');
    });
  }

  function openSheet(slug, trigger) {
    if (!dialog || !ITEMS[slug]) return;
    currentSlug = slug;
    lastTrigger = trigger || document.activeElement;
    fillSheet(slug);
    if (addBtn) {
      var on = proofList.indexOf(slug) !== -1;
      addBtn.setAttribute('aria-pressed', String(on));
      addBtn.textContent = on ? 'On the proof list' : 'Add to proof list';
    }
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    var close = dialog.querySelector('[data-d-close]');
    if (close) close.focus();
  }

  function closeSheet() {
    if (!dialog) return;
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
    if (lastTrigger && lastTrigger.focus) lastTrigger.focus();
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-open]'), function (btn) {
    btn.addEventListener('click', function () {
      openSheet(btn.getAttribute('data-open'), btn);
    });
  });

  if (dialog) {
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) closeSheet();
    });
    dialog.addEventListener('cancel', function () {
      window.setTimeout(function () {
        if (lastTrigger && lastTrigger.focus) lastTrigger.focus();
      }, 0);
    });
    var closeBtn = dialog.querySelector('[data-d-close]');
    if (closeBtn) closeBtn.addEventListener('click', closeSheet);
  }

  /* ----------------------------- proof list ------------------------------ */

  var proofList = [];
  var bar = document.querySelector('[data-proof-bar]');
  var barCount = document.querySelector('[data-proof-count]');
  var barNames = document.querySelector('[data-proof-names]');

  function paintProofList() {
    if (!bar) return;
    bar.classList.toggle('is-on', proofList.length > 0);
    document.body.classList.toggle('has-proof-bar', proofList.length > 0 && !bar.classList.contains('is-dismissed'));
    if (barCount) barCount.textContent = String(proofList.length);
    if (barNames) {
      if (!proofList.length) barNames.textContent = 'Nothing yet';
      else {
        var names = proofList.map(function (slug) { return ITEMS[slug] ? ITEMS[slug].title : slug; });
        barNames.textContent = names.length <= 2
          ? names.join(' and ')
          : names[0] + ' and ' + (names.length - 1) + ' more';
      }
    }
  }

  if (addBtn) {
    addBtn.addEventListener('click', function () {
      if (!currentSlug) return;
      var at = proofList.indexOf(currentSlug);
      if (at === -1) {
        proofList.push(currentSlug);
        addBtn.setAttribute('aria-pressed', 'true');
        addBtn.textContent = 'On the proof list';
      } else {
        proofList.splice(at, 1);
        addBtn.setAttribute('aria-pressed', 'false');
        addBtn.textContent = 'Add to proof list';
      }
      if (bar) bar.classList.remove('is-dismissed');
      paintProofList();
    });
  }

  var dismiss = document.querySelector('[data-proof-dismiss]');
  if (dismiss && bar) {
    dismiss.addEventListener('click', function () {
      bar.classList.remove('is-on');
      bar.classList.add('is-dismissed');
      document.body.classList.remove('has-proof-bar');
    });
  }
  paintProofList();

  /* -------------------------- dotted button lab -------------------------- */

  var labBtn = document.querySelector('[data-lab-btn]');
  var dotSize = document.querySelector('[data-dot-size]');
  var dotGap = document.querySelector('[data-dot-gap]');
  var stitchSel = document.querySelector('[data-stitch]');
  var inkSel = document.querySelector('[data-ink]');
  var cssOut = document.querySelector('[data-css-out]');
  var copyStatus = document.querySelector('[data-copy-status]');
  var dotOut = document.querySelector('[data-dot-out]');
  var gapOut = document.querySelector('[data-gap-out]');
  var copyBtn = document.querySelector('[data-copy]');

  var INKS = {
    vermilion: { name: 'Vermilion 071', bg: '#c8431f', ink: '#ffffff', stitch: 'rgba(255, 255, 255, 0.85)', shadow: '0 12px 28px -10px color-mix(in oklch, #14233c 30%, transparent)' },
    prussian: { name: 'Prussian 09', bg: '#14233c', ink: '#eef3f9', stitch: 'rgba(238, 243, 249, 0.6)', shadow: '0 12px 28px -10px color-mix(in oklch, #14233c 40%, transparent)' },
    chartreuse: { name: 'Chartreuse 014', bg: '#c9e23f', ink: '#14233c', stitch: 'rgba(20, 35, 60, 0.45)', shadow: '0 12px 28px -10px color-mix(in oklch, #c9e23f 40%, transparent)' },
    clay: { name: 'Clay on ink', bg: '#f0d9d0', ink: '#14233c', stitch: 'rgba(20, 35, 60, 0.5)', shadow: '0 12px 28px -10px color-mix(in oklch, #14233c 22%, transparent)' }
  };

  function labState() {
    var size = parseFloat(dotSize ? dotSize.value : 1.5);
    var gap = parseFloat(dotGap ? dotGap.value : 6);
    var style = stitchSel ? stitchSel.value : 'dotted';
    var ink = INKS[inkSel ? inkSel.value : 'vermilion'];
    return { size: size, gap: gap, style: style, ink: ink };
  }

  function paintLab() {
    if (!labBtn) return;
    var s = labState();
    var inset = s.style === 'perforated' ? '3px' : s.style === 'solid' ? '3px' : s.style === 'dashed' ? '5px' : '4px';
    var width = s.style === 'solid' ? '1.5px' : '2px';
    var borderStyle = s.style === 'perforated' ? 'dotted' : s.style;

    labBtn.style.setProperty('--lv-dot', s.size + 'px');
    labBtn.style.setProperty('--lv-gap', s.gap + 'px');
    labBtn.style.setProperty('--lv-inset', inset);
    labBtn.style.setProperty('--lv-style', borderStyle);
    labBtn.style.setProperty('--lv-w', width);
    labBtn.style.setProperty('--lv-stitch', s.ink.stitch);
    labBtn.style.background = s.ink.bg;
    labBtn.style.color = s.ink.ink;
    labBtn.style.boxShadow = s.ink.shadow;
    labBtn.style.border = s.style === 'perforated' ? '2px solid ' + s.ink.ink : '0';
    labBtn.setAttribute('data-shape', s.style);

    if (dotOut) dotOut.textContent = s.size + ' px';
    if (gapOut) gapOut.textContent = s.gap + ' px';

    var css = [
      '.dot-button {',
      '  background: ' + s.ink.bg + ';',
      '  color: ' + s.ink.ink + ';',
      '  padding: 0.85rem 1.3rem;',
      '  border: ' + (s.style === 'perforated' ? '2px solid ' + s.ink.ink : '0') + ';',
      '  box-shadow: ' + s.ink.shadow + ';',
      '  position: relative;',
      '}',
      '.dot-button::before {',
      '  content: "";',
      '  position: absolute;',
      '  inset: ' + inset + ';',
      '  border: ' + width + ' ' + borderStyle + ' ' + s.ink.stitch + ';',
      '}',
      '.dot-button::after {',
      '  background-image: radial-gradient(currentColor ' + s.size + 'px,',
      '    transparent ' + (s.size + 0.1) + 'px);',
      '  background-size: ' + s.gap + 'px ' + s.gap + 'px;',
      '}'
    ].join('\n');

    if (cssOut) cssOut.textContent = css;
  }

  [dotSize, dotGap].forEach(function (input) {
    if (input) input.addEventListener('input', paintLab);
  });
  if (stitchSel) stitchSel.addEventListener('change', paintLab);
  if (inkSel) inkSel.addEventListener('change', paintLab);
  paintLab();

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = cssOut ? cssOut.textContent : '';
      function done(message) {
        if (copyStatus) {
          copyStatus.textContent = message;
          window.setTimeout(function () { copyStatus.textContent = ''; }, 3200);
        }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        var settled = false;
        navigator.clipboard.writeText(text).then(function () {
          settled = true;
          done('Copied to clipboard');
        }).catch(function () {
          settled = true;
          done('Press Ctrl and C to copy the selected CSS');
        });
        window.setTimeout(function () {
          if (!settled) done('CSS ready. Select the panel above to copy.');
        }, 500);
      } else {
        done('Select the CSS above to copy');
      }
    });
  }

  /* --------------------------- overprint tester -------------------------- */

  var OP_INKS = {
    vermilion: { name: 'Vermilion', hex: '#d94e28' },
    prussian: { name: 'Prussian', hex: '#14233c' },
    chartreuse: { name: 'Chartreuse', hex: '#c9e23f' },
    clay: { name: 'Clay', hex: '#f0d9d0' }
  };
  var inkA = 'vermilion';
  var inkB = 'prussian';
  var shapeOne = document.querySelector('[data-op-one]');
  var shapeTwo = document.querySelector('[data-op-two]');
  var opLabel = document.querySelector('[data-op-label]');
  var blendSel = document.querySelector('[data-blend]');
  var coverage = document.querySelector('[data-coverage]');
  var covOut = document.querySelector('[data-cov-out]');
  var hexOut = document.querySelector('[data-overprint-hex]');
  var onClayOut = document.querySelector('[data-onclay]');
  var onInkOut = document.querySelector('[data-onink]');

  function stitchInk(a, b, mode) {
    var ca = hexToRgb(a), cb = hexToRgb(b);
    if (mode === 'normal') return ca;
    var out = [0, 0, 0];
    for (var i = 0; i < 3; i += 1) {
      out[i] = mode === 'darken' ? Math.min(ca[i], cb[i]) : Math.round((ca[i] * cb[i]) / 255);
    }
    return out;
  }

  function hexToRgb(hex) {
    var n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgbToHex(rgb) {
    return '#' + rgb.map(function (v) { return Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0'); }).join('');
  }
  function channel(c) {
    c /= 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }
  function luminance(hex) {
    var rgb = hexToRgb(hex);
    return 0.2126 * channel(rgb[0]) + 0.7152 * channel(rgb[1]) + 0.0722 * channel(rgb[2]);
  }
  function contrast(a, b) {
    var l1 = luminance(a), l2 = luminance(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function halftone(hex, cov) {
    if (cov >= 100) return { color: hex, image: 'none', size: 'auto' };
    var step = 6;
    var r = 0.7 + (cov / 100) * 2.3;
    return {
      color: 'transparent',
      image: 'radial-gradient(' + hex + ' ' + r.toFixed(2) + 'px, transparent ' + (r + 0.35).toFixed(2) + 'px)',
      size: step + 'px ' + step + 'px'
    };
  }

  function paintOverprint() {
    if (!shapeOne || !shapeTwo) return;
    var a = OP_INKS[inkA].hex, b = OP_INKS[inkB].hex;
    var mode = blendSel ? blendSel.value : 'multiply';
    var cov = coverage ? parseFloat(coverage.value) : 85;
    var one = halftone(a, cov), two = halftone(b, cov);

    shapeOne.style.backgroundColor = one.color;
    shapeOne.style.backgroundImage = one.image;
    shapeOne.style.backgroundSize = one.size;
    shapeOne.style.backgroundRepeat = 'repeat';
    shapeOne.style.mixBlendMode = mode;
    shapeTwo.style.backgroundColor = two.color;
    shapeTwo.style.backgroundImage = two.image;
    shapeTwo.style.backgroundSize = two.size;
    shapeTwo.style.backgroundRepeat = 'repeat';

    if (opLabel) opLabel.textContent = OP_INKS[inkA].name + ' over ' + OP_INKS[inkB].name;
    if (covOut) covOut.textContent = cov + '%';

    var mixed = rgbToHex(stitchInk(a, b, mode));
    var onClay = contrast(mixed, '#f0d9d0');
    var onInk = contrast(mixed, '#14233c');
    if (hexOut) hexOut.textContent = mixed;
    if (onClayOut) {
      onClayOut.textContent = onClay.toFixed(2) + ':1 ' + (onClay >= 4.5 ? 'AA' : 'below AA');
      onClayOut.className = onClay >= 4.5 ? 'pass' : 'fail';
    }
    if (onInkOut) {
      onInkOut.textContent = onInk.toFixed(2) + ':1 ' + (onInk >= 4.5 ? 'AA' : 'below AA');
      onInkOut.className = onInk >= 4.5 ? 'pass' : 'fail';
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-ink-a]'), function (btn) {
    btn.addEventListener('click', function () {
      inkA = btn.getAttribute('data-ink-a');
      Array.prototype.forEach.call(document.querySelectorAll('[data-ink-a]'), function (other) {
        other.setAttribute('aria-pressed', String(other === btn));
      });
      paintOverprint();
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-ink-b]'), function (btn) {
    btn.addEventListener('click', function () {
      inkB = btn.getAttribute('data-ink-b');
      Array.prototype.forEach.call(document.querySelectorAll('[data-ink-b]'), function (other) {
        other.setAttribute('aria-pressed', String(other === btn));
      });
      paintOverprint();
    });
  });
  if (blendSel) blendSel.addEventListener('change', paintOverprint);
  if (coverage) coverage.addEventListener('input', paintOverprint);
  paintOverprint();
})();
