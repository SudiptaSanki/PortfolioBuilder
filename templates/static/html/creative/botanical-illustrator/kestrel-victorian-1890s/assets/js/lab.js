/* Kestrel & Loom — apothecary bench: light presets + extraction arithmetic. */
(function () {
  'use strict';

  /* ============================ LIGHT PRESETS ============================ */
  var stage = document.querySelector('.mood__stage');
  var presets = Array.prototype.slice.call(document.querySelectorAll('[data-preset]'));
  var timeEl = document.querySelector('[data-mood-time]');
  var capEl = document.querySelector('[data-mood-caption]');

  var MOODS = {
    morning: {
      time: '07:20 · diffuse, 18°C',
      text: 'The ribs throw long soft bands across the path. Nothing is strained before eleven — the light is too flat to judge colour by.'
    },
    noon: {
      time: '12:40 · direct, 21°C',
      text: 'Hard bands on the tiled path and the bench takes the glare through the ribs. This is when the oil is drawn, because the glass shows every fleck in it.'
    },
    dusk: {
      time: '16:50 · low, 16°C',
      text: 'The glass stops throwing colour and the greens go grey. Tinctures are strained now — a maceration left until morning will have taken up the wrong things.'
    },
    frost: {
      time: '21:10 · lamp, 9°C',
      text: 'Two lamps, no daylight, the sash closed against frost. Winter work only: weighing, labelling, and the herbarium read by lamplight with a lens.'
    }
  };

  function setMood(key) {
    if (!stage || !MOODS[key]) return;
    stage.setAttribute('data-mood', key);
    presets.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.preset === key));
    });
    if (timeEl) timeEl.textContent = MOODS[key].time;
    if (capEl) capEl.textContent = MOODS[key].text;
  }

  presets.forEach(function (btn) {
    btn.addEventListener('click', function () { setMood(btn.dataset.preset); });
  });
  setMood((presets.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })[0] || presets[0]).dataset.preset);

  /* ============================ THE BENCH ============================ */
  var PLANTS = {
    peppermint: {
      name: 'Peppermint', latin: 'Mentha × piperita', part: 'leaf', sheet: 'K&L 1979.1055',
      solubles: 88, top: 82, heart: 54, base: 12,
      note: 'Bruise the leaf and pack it loosely. Peppermint swells in spirit and a tight pack will stop the menstrum moving.'
    },
    chamomile: {
      name: 'Chamomile', latin: 'Matricaria chamomilla', part: 'flower', sheet: 'K&L 1896.117',
      solubles: 61, top: 58, heart: 74, base: 24,
      note: 'Flowers picked open, dried in the loft at 26°C. Pick them early and there is nothing in the head to give up.'
    },
    lavender: {
      name: 'Lavender', latin: 'Lavandula angustifolia', part: 'flower', sheet: 'K&L 1938.611',
      solubles: 72, top: 88, heart: 62, base: 30,
      note: 'Cut in bud, not in full flower. The oil sits in the calyx, and the corolla gives the batch its green note.'
    },
    liquorice: {
      name: 'Liquorice', latin: 'Glycyrrhiza glabra', part: 'root', sheet: 'K&L 2016.1401',
      solubles: 54, top: 8, heart: 34, base: 92,
      note: 'Shaved, not ground. Three years in the ground before the first lift; the root will not give up its sweetness cold.'
    },
    meadowsweet: {
      name: 'Meadowsweet', latin: 'Filipendula ulmaria', part: 'flower', sheet: 'K&L 1954.802',
      solubles: 68, top: 66, heart: 70, base: 40,
      note: 'The whole head, stripped of stalk. It browns in the drying loft if the air is still, and a brown head tastes of hay.'
    },
    pine: {
      name: 'Pine resin', latin: 'Pinus sylvestris', part: 'resin', sheet: 'K&L 2026.1412',
      solubles: 94, top: 72, heart: 40, base: 86,
      note: 'Two trees only, scars dressed afterwards. Resin dissolves slowly and never completely — expect a sediment and strain twice.'
    }
  };

  var METHODS = {
    cold: {
      label: 'Cold infusion', temp: '18°C', hours: 8, ratio: '1 : 20', charge: 5, solvent: 'spring water, cold',
      base: 42, verb: 'Begin the cold infusion', unit: 'ml',
      note: 'Five grams of dried herb to one hundred millilitres of cold spring water, stood eight hours and strained through linen without pressing.'
    },
    hot: {
      label: 'Hot infusion', temp: '92°C', hours: 0.33, ratio: '1 : 20', charge: 5, solvent: 'spring water, off the boil',
      base: 58, verb: 'Begin the infusion', unit: 'ml',
      note: 'Five grams to one hundred millilitres at ninety-two degrees, covered, twenty minutes, then strained. Boiling water takes the bitterness with it.'
    },
    decoction: {
      label: 'Decoction', temp: '100°C', hours: 0.75, ratio: '1 : 20', charge: 5, solvent: 'spring water, simmered',
      base: 66, verb: 'Begin the decoction', unit: 'ml',
      note: 'Five grams to one hundred millilitres, simmered forty-five minutes in a covered pan and made up to volume once it has cooled.'
    },
    maceration: {
      label: 'Maceration', temp: '38°C', hours: 504, ratio: '1 : 5', charge: 20, solvent: '40% spirit',
      base: 78, verb: 'Begin the maceration', unit: 'ml',
      note: 'Twenty grams of dried herb to one hundred millilitres of forty per cent spirit, held at thirty-eight degrees for twenty-one days and shaken twice a day.'
    },
    steam: {
      label: 'Steam distillation', temp: '100°C', hours: 4, ratio: '1.4 kg : 12 ml', charge: 1400, solvent: 'steam, condensed',
      base: 84, verb: 'Begin the distillation', unit: 'ml',
      note: 'One point four kilograms of flowering tops to twelve millilitres of oil — a first run that takes four hours and is never hurried with a higher flame.'
    }
  };

  var plantKey = 'peppermint';
  var methodKey = 'maceration';

  var el = {
    title: document.querySelector('[data-title]'),
    latin: document.querySelector('[data-latin]'),
    sheetNo: document.querySelector('[data-sheet-no]'),
    profName: document.querySelector('[data-prof-name]'),
    note: document.querySelector('[data-note]'),
    figs: {
      charge: document.querySelector('[data-fig="charge"]'),
      menstrum: document.querySelector('[data-fig="menstrum"]'),
      ratio: document.querySelector('[data-fig="ratio"]'),
      hold: document.querySelector('[data-fig="hold"]'),
      yield: document.querySelector('[data-fig="yield"]'),
      batch: document.querySelector('[data-fig="batch"]')
    },
    fill: document.querySelector('[data-gauge-fill]'),
    gaugeVal: document.querySelector('[data-gauge-val]'),
    gaugeNote: document.querySelector('[data-gauge-note]'),
    begin: document.querySelector('[data-begin]'),
    reset: document.querySelector('[data-reset]'),
    announce: document.querySelector('[data-bench-announce]')
  };

  function holdText(hours) {
    if (hours >= 24) {
      var days = Math.round(hours / 24);
      return days + ' days at ' + METHODS[methodKey].temp;
    }
    if (hours >= 1) return hours + (hours === 1 ? ' hour' : ' hours') + ' at ' + METHODS[methodKey].temp;
    return Math.round(hours * 60) + ' minutes at ' + METHODS[methodKey].temp;
  }

  function readyText(hours) {
    var at = new Date(Date.now() + hours * 3600 * 1000);
    var day = at.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
    var time = at.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    return day + ', ' + time;
  }

  function yieldPct() {
    var p = PLANTS[plantKey], m = METHODS[methodKey];
    return Math.max(8, Math.min(99, Math.round(m.base * p.solubles / 100)));
  }

  function render(resetGauge) {
    var p = PLANTS[plantKey], m = METHODS[methodKey];
    var y = yieldPct();

    if (el.title) el.title.textContent = p.name + ', ' + m.label.toLowerCase();
    if (el.latin) el.latin.textContent = p.latin;
    if (el.sheetNo) el.sheetNo.textContent = p.sheet;
    if (el.profName) el.profName.textContent = p.name;

    if (el.figs.charge) el.figs.charge.textContent = m.charge >= 1000
      ? (m.charge / 1000).toFixed(1) + ' kg tops'
      : m.charge + ' g per 100 ' + m.unit;
    if (el.figs.menstrum) el.figs.menstrum.textContent = m.solvent;
    if (el.figs.ratio) el.figs.ratio.textContent = m.ratio;
    if (el.figs.hold) el.figs.hold.textContent = holdText(m.hours);
    if (el.figs.yield) el.figs.yield.textContent = y + ' % of solubles';
    if (el.figs.batch) el.figs.batch.textContent = '100 ' + m.unit + ' batch';

    if (el.note) el.note.textContent = m.note + ' ' + p.note;
    if (el.begin) el.begin.textContent = m.verb;

    if (el.gaugeNote) el.gaugeNote.textContent = 'Not started · ready ' + readyText(m.hours);
    if (resetGauge) setGauge(0);

    document.querySelectorAll('[data-bar]').forEach(function (bar) {
      var k = bar.dataset.bar;
      bar.style.width = p[k] + '%';
    });
    document.querySelectorAll('[data-val]').forEach(function (v) {
      v.textContent = String(p[v.dataset.val]);
    });

    if (el.announce) {
      el.announce.textContent = p.name + ' by ' + m.label.toLowerCase() + ': ' + m.charge +
        (m.charge >= 1000 ? ' grams' : ' grams') + ', ' + m.ratio + ', ' + holdText(m.hours) + ', ' + y + ' per cent yield.';
    }
  }

  function setGauge(pct) {
    if (el.fill) el.fill.style.width = pct + '%';
    if (el.gaugeVal) el.gaugeVal.textContent = pct + '%';
  }

  var running = null;

  if (el.begin) {
    el.begin.addEventListener('click', function () {
      var m = METHODS[methodKey];
      var target = yieldPct();
      window.clearInterval(running);
      setGauge(0);
      if (el.gaugeNote) el.gaugeNote.textContent = 'Running · ' + m.label.toLowerCase() + ' at ' + m.temp;
      var v = 0;
      running = window.setInterval(function () {
        v = Math.min(target, v + Math.max(1, Math.round(target / 22)));
        setGauge(v);
        if (v >= target) {
          window.clearInterval(running);
          running = null;
          if (el.gaugeNote) el.gaugeNote.textContent = 'Drawn · ready ' + readyText(m.hours);
          if (el.announce) {
            el.announce.textContent = 'Extraction drawn to ' + target + ' per cent. Ready ' + readyText(m.hours) + '.';
          }
        }
      }, 70);
    });
  }

  if (el.reset) {
    el.reset.addEventListener('click', function () {
      window.clearInterval(running);
      running = null;
      render(true);
      if (el.announce) el.announce.textContent = 'Bench reset.';
    });
  }

  var plantBtns = Array.prototype.slice.call(document.querySelectorAll('[data-plant]'));
  plantBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      plantKey = btn.dataset.plant;
      plantBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      window.clearInterval(running);
      render(true);
    });
  });

  var methodBtns = Array.prototype.slice.call(document.querySelectorAll('[data-method]'));
  methodBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      methodKey = btn.dataset.method;
      methodBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      window.clearInterval(running);
      render(true);
    });
  });

  render(true);
})();
