/* Taro Acoustics · installations: filters, inline telemetry, spec drawer with deep links. */
(function () {
  'use strict';

  var SPECS = {
    'ta-01': {
      id: 'TA-01',
      name: 'Anse Listening Room',
      kicker: 'Listening room · Marseille · 2025',
      intro: 'A 42-seat room inside a former boat shed, built around one pair of speakers and a flat floor.',
      body: [
        'The Anse association wanted a room where a recording could be heard the way the engineer mixed it, in a building that used to store boat trailers. We kept the shed and built a room inside it, floating on neoprene pads so the port does not arrive through the floor.',
        'The floor is flat, the rake is in the seating, and the rear wall is a 90 mm plaster membrane over a sealed cavity. Oak battens on the side walls are spaced to scatter the first lateral reflection rather than absorb it. The room measured 0.42 s at 500 Hz with the ventilation running, and 18 dBA of background noise.'
      ],
      facts: [
        ['Client', 'Association Anse'],
        ['Room volume', '610 m³'],
        ['Seats', '42'],
        ['RT60, 500 Hz', '0.42 s'],
        ['Background', '18 dBA'],
        ['Surfaces', 'Lime plaster, oak battens, wool felt'],
        ['Team', 'Ines Taro, Julien Capel, Nadia Berrada'],
        ['Completed', '2025']
      ],
      oct: [[125, 0.52], [250, 0.46], [500, 0.42], [1000, 0.38], [2000, 0.33]]
    },
    'ta-02': {
      id: 'TA-02',
      name: 'Halle Nord',
      kicker: 'Chamber hall · Lyon · 2024',
      intro: 'A 1920s tram depot kept its roof. The orchestra got a new room hung underneath it.',
      body: [
        'Halle Nord is a tram depot with a 19 m roof and a floor built to carry trams. The orchestra needed 480 seats and a stage for 34 players without losing the shed that the city had listed.',
        'We hung a 640 m² spruce roof under the original trusses and left the brick walls exposed, with a perforated gypsum band at ear height where the brick would otherwise return too much midrange. The balcony is a separate steel plate, isolated so the brass section does not drive it. Measured 1.80 s at 500 Hz with a full house, 2.10 s empty.'
      ],
      facts: [
        ['Client', 'Orchestre du Rhône'],
        ['Room volume', '6,400 m³'],
        ['Seats', '480'],
        ['RT60, 500 Hz', '1.80 s occupied'],
        ['Background', '21 dBA'],
        ['Surfaces', 'Spruce, brick, perforated gypsum'],
        ['Team', 'Ines Taro, Malik Bensaïd, Julien Capel, two engineers'],
        ['Completed', '2024']
      ],
      oct: [[125, 2.10], [250, 1.95], [500, 1.80], [1000, 1.65], [2000, 1.45]]
    },
    'ta-03': {
      id: 'TA-03',
      name: 'Tide Organ',
      kicker: 'Sound sculpture · L\'Estaque · 2024',
      intro: 'Nine stainless pipes on the seawall, played by swell pressure and tuned to a low A.',
      body: [
        'The organ stands on the seawall at L\'Estaque, where the mistral arrives across 6 km of open water. Nine pipes of 316 stainless, tuned to a low A at 55 Hz, are fed by 42 m of tube that ends in a pressure chamber under the parapet.',
        'We tested it across eleven days of wind from 12 to 68 km/h. Above 55 km/h the third pipe starts to beat against the fifth, which is intentional. Below 20 km/h the organ is silent and works as a bench. The pipes are removable in under an hour for storm maintenance.'
      ],
      facts: [
        ['Client', 'Ville de Marseille'],
        ['Pipes', '9, 316 stainless'],
        ['Tube', '42 m'],
        ['Fundamental', '55 Hz (A1)'],
        ['Wind range', '12 to 68 km/h'],
        ['Tuning', 'Just intonation, 5 notes'],
        ['Team', 'Ines Taro, Malik Bensaïd, one fabricator'],
        ['Completed', '2024']
      ],
      oct: [[55, 100], [82.5, 74], [110, 56], [165, 38], [220, 26]]
    },
    'ta-04': {
      id: 'TA-04',
      name: 'Cuve 7',
      kicker: 'Public interior · Provence · 2023',
      intro: 'A wine cistern in Roman cement, opened to twelve visitors at a time. One walkway, no absorbers.',
      body: [
        'Cuve 7 is a wine cistern cut into limestone in 1890 and lined in Roman cement. It holds 8.6 seconds at 500 Hz and a lowest mode at 31 Hz. The client wanted to open it to the public without turning it into a concert venue.',
        'We added one steel walkway and a handrail and nothing else. Twelve visitors enter at a time, on the hour, and the guide asks them not to speak for the first minute. The room does the rest. A single bell at the far end takes eleven seconds to disappear.'
      ],
      facts: [
        ['Client', 'Domaine de la Croix'],
        ['Room volume', '1,180 m³'],
        ['Visitors', '12, on the hour'],
        ['RT60, 500 Hz', '8.6 s'],
        ['Lowest mode', '31 Hz'],
        ['Surfaces', 'Roman cement, galvanised steel'],
        ['Team', 'Ines Taro, Nadia Berrada'],
        ['Completed', '2023']
      ],
      oct: [[125, 8.9], [250, 8.7], [500, 8.6], [1000, 8.1], [2000, 7.2]]
    },
    'ta-05': {
      id: 'TA-05',
      name: 'Bibliothèque des Docks',
      kicker: 'Public interior · Marseille · 2023',
      intro: 'A 1,450 m² reading hall above the docks. 240 desks, and a ceiling that had to stay quiet.',
      body: [
        'The reading hall sits above the docks in a 1948 warehouse. 240 desks, 1,450 m², and a rule that the room must stay under 35 dBA with every desk occupied. The ceiling is a field of perforated gypsum clouds over a 300 mm plenum, and the shelving does the rest of the absorption.',
        'Measured at 32 dBA and 0.55 s, with speech legible at 9 m. The hard part was the glazing: 28 m of west-facing window that had to keep the view of the port and stop the room from turning into a drum at 4 p.m.'
      ],
      facts: [
        ['Client', 'Bibliothèque municipale'],
        ['Area', '1,450 m²'],
        ['Desks', '240'],
        ['RT60, 500 Hz', '0.55 s'],
        ['Background', '32 dBA occupied'],
        ['Surfaces', 'Perforated gypsum, oak shelving, acoustic glass'],
        ['Team', 'Julien Capel, Ines Taro, two engineers'],
        ['Completed', '2023']
      ],
      oct: [[125, 0.68], [250, 0.61], [500, 0.55], [1000, 0.51], [2000, 0.47]]
    },
    'ta-06': {
      id: 'TA-06',
      name: 'Tunnel Choir',
      kicker: 'Sound sculpture · Marseille · 2025',
      intro: 'Four hundred metres of disused rail tunnel, four singers and a single loudspeaker.',
      body: [
        'A single-track rail tunnel closed in 1962, 400 m long, with a curve that keeps the far end out of sight. Four singers stand at 80 m intervals and a single loudspeaker sits at the portal. The reverb is 11.4 seconds, long enough that a chord arrives before the previous one has left.',
        'The piece runs for 28 minutes and has no interval. Visitors walk in with the audience behind them and are asked to keep moving. The tunnel is unheated and wet; all cable is armoured and the loudspeaker is rated for 100 percent humidity.'
      ],
      facts: [
        ['Client', 'Festival de la Gineste'],
        ['Length', '400 m'],
        ['RT60, 500 Hz', '11.4 s'],
        ['Voices', '4, live'],
        ['Loudspeakers', '1 at the portal'],
        ['Duration', '28 min, no interval'],
        ['Team', 'Malik Bensaïd, Ines Taro, one producer'],
        ['Completed', '2025']
      ],
      oct: [[125, 12.2], [250, 11.9], [500, 11.4], [1000, 10.8], [2000, 9.6]]
    }
  };

  /* ---------- filters ---------- */
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var bands = Array.prototype.slice.call(document.querySelectorAll('[data-band]'));
  var countEl = document.querySelector('[data-filter-count]');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      var shown = 0;
      bands.forEach(function (band) {
        var keep = f === 'all' || band.getAttribute('data-cat') === f;
        band.hidden = !keep;
        if (keep) shown++;
      });
      if (countEl) countEl.textContent = shown + (shown === 1 ? ' project shown' : ' projects shown');
    });
  });

  /* ---------- inline telemetry ---------- */
  Array.prototype.slice.call(document.querySelectorAll('[data-tel]')).forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    btn.addEventListener('click', function () {
      var open = panel.getAttribute('data-open') !== 'true';
      panel.setAttribute('data-open', String(open));
      panel.setAttribute('aria-hidden', String(!open));
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  /* ---------- spec drawer ---------- */
  var spec = document.getElementById('spec');
  if (!spec) return;
  var body = spec.querySelector('[data-spec-body]');
  var idEl = spec.querySelector('[data-spec-id]');
  var nameEl = spec.querySelector('[data-spec-name]');
  var closeBtn = spec.querySelector('.spec-close');
  var lastTrigger = null;
  var currentKey = null;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function render(key) {
    var d = SPECS[key];
    if (!d) return;
    idEl.textContent = d.id + ' · ' + d.kicker;
    nameEl.textContent = d.name;

    var max = Math.max.apply(null, d.oct.map(function (o) { return o[1]; }));
    var rows = d.oct.map(function (o) {
      var pct = Math.max(6, Math.round((o[1] / max) * 100));
      var label = o[0] >= 1000 ? (o[0] / 1000) + 'k' : String(o[0]);
      return '<div class="spec-row"><b>' + label + ' Hz</b><span class="bar"><i style="--w:' + pct + '%"></i></span><span>' + o[1] + '</span></div>';
    }).join('');

    var facts = d.facts.map(function (f) {
      return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>';
    }).join('');

    body.innerHTML =
      '<div class="spec-sec"><h3>Brief</h3><p>' + esc(d.intro) + '</p></div>' +
      d.body.map(function (p) { return '<div class="spec-sec"><p>' + esc(p) + '</p></div>'; }).join('') +
      '<div class="spec-sec"><h3>' + (key === 'ta-03' ? 'Pipe fundamentals · Hz' : 'Octave decay · RT60 seconds') + '</h3>' +
      '<div class="spec-rows">' + rows + '</div>' +
      '<p class="small-note" style="margin-top:8px;color:rgba(233,238,242,.45)">' + (key === 'ta-03' ? 'Measured at the pipe mouth, 1 m, 4 m/s wind.' : 'T20 decay, averaged over six positions.') + '</p></div>' +
      '<div class="spec-sec"><h3>Facts</h3><dl class="spec-dl">' + facts + '</dl></div>' +
      '<div class="spec-sec"><p><a class="tlink" href="mailto:studio@taroacoustics.fr?subject=' + encodeURIComponent(d.id + ' · ' + d.name) + '">Ask about this project</a></p></div>';
  }

  function trap(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSpec();
      return;
    }
    if (e.key !== 'Tab' || spec.getAttribute('data-open') !== 'true') return;
    var list = Array.prototype.slice.call(
      spec.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) { return el.offsetWidth > 0 || el.offsetHeight > 0; });
    if (!list.length) return;
    var first = list[0];
    var last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function openSpec(key, opts) {
    if (!SPECS[key]) return;
    opts = opts || {};
    if (!spec.getAttribute('data-open') || spec.getAttribute('data-open') === 'false') {
      lastTrigger = document.activeElement;
    }
    currentKey = key;
    render(key);
    spec.setAttribute('data-open', 'true');
    spec.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    document.addEventListener('keydown', trap);
    if (opts.hash !== false) {
      try { history.pushState({ spec: key }, '', '#' + key); } catch (err) { /* ignore */ }
    }
    window.setTimeout(function () { closeBtn.focus(); }, 60);
  }

  function closeSpec(opts) {
    opts = opts || {};
    if (spec.getAttribute('data-open') !== 'true') return;
    spec.setAttribute('data-open', 'false');
    spec.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    document.removeEventListener('keydown', trap);
    if (opts.hash !== false && location.hash) {
      try { history.replaceState(null, '', location.pathname + location.search); } catch (err) { /* ignore */ }
    }
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
      lastTrigger = null;
    }
    currentKey = null;
  }

  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-spec]');
    if (opener) {
      e.preventDefault();
      openSpec(opener.getAttribute('data-spec'));
      return;
    }
    if (e.target.closest('[data-spec-close]')) {
      e.preventDefault();
      closeSpec();
    }
  });

  window.addEventListener('popstate', function () {
    var key = location.hash.replace('#', '');
    if (SPECS[key]) openSpec(key, { hash: false });
    else closeSpec({ hash: false });
  });

  /* open from a deep link on arrival */
  var initial = location.hash.replace('#', '');
  if (SPECS[initial]) {
    window.setTimeout(function () { openSpec(initial, { hash: false }); }, 120);
  }

  /* keep the panel scrollable from the top on each open */
  spec.addEventListener('transitionend', function () {
    if (spec.getAttribute('data-open') === 'true' && body) body.scrollTop = 0;
  });
})();
