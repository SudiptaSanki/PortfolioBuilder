/* ORPHEO VINYL — lathes & parts inventory: filters, paging, skeleton, empty, modal */
(function () {
  'use strict';

  var art = window.OrpheoArt;
  var gallery = document.getElementById('gallery');
  var pager = document.getElementById('pager');
  var pagerMeta = document.getElementById('pagerMeta');
  var pagerPages = document.getElementById('pagerPages');
  var countEl = document.getElementById('filterCount');
  var rpmRange = document.getElementById('rpmRange');
  var durRange = document.getElementById('durRange');
  var rpmVal = document.getElementById('rpmVal');
  var durVal = document.getElementById('durVal');
  var modal = document.getElementById('modal');
  var modalArt = document.getElementById('modalArt');
  var modalBody = document.getElementById('modalBody');

  var PER = 8;

  var PARTS = [
    {
      id: 'L-12S', cat: 'disc', kind: 'Lacquer', name: 'Twelve-inch standard lacquer',
      note: 'The blank every 12″ single starts on. Aluminium base, nitrocellulose coat, cut at 33.33 with fixed pitch. Deep enough for a loud master, thin enough to keep the top end.',
      rpm: [33.3, 33.3], maxMin: 18, format: '12″ · 33.33', price: '€48', stock: 'In stock · 14',
      specs: [['Diameter', '302 mm'], ['Speed', '33.33 rpm'], ['Max cut', '18 min / side'], ['Base', 'Aluminium'], ['Coating', 'Nitrocellulose']],
      art: { type: 'disc', r: 84, label: '#E11D48', labelSub: '33.33 · SIDE A', density: 18, ticks: true }
    },
    {
      id: 'L-12L', cat: 'disc', kind: 'Lacquer', name: 'Twelve-inch long-cut lacquer',
      note: 'Same disc, tighter pitch. For albums that will not fit in eighteen minutes: we cut closer to the label and accept a quieter inner groove.',
      rpm: [33.3, 33.3], maxMin: 22, format: '12″ · 33.33', price: '€52', stock: 'In stock · 9',
      specs: [['Diameter', '302 mm'], ['Speed', '33.33 rpm'], ['Max cut', '22 min / side'], ['Pitch', '1.6–2.0 µm'], ['Inner limit', 'Ø 122 mm']],
      art: { type: 'disc', r: 84, label: '#2563EB', labelSub: '33.33 · SIDE A', density: 26, grooveOpacity: 0.22, ticks: true }
    },
    {
      id: 'L-10S', cat: 'disc', kind: 'Lacquer', name: 'Ten-inch single lacquer',
      note: 'Two tracks, one side, cut at 45. The wall moves faster and the top end opens up — the reason singles sound like singles.',
      rpm: [45, 45], maxMin: 12, format: '10″ · 45', price: '€42', stock: 'In stock · 11',
      specs: [['Diameter', '254 mm'], ['Speed', '45 rpm'], ['Max cut', '12 min / side'], ['Pitch', '2.4 µm'], ['Label', 'Paper, unprinted']],
      art: { type: 'disc', r: 72, label: '#F1F5F9', labelTop: 'ORPHEO', labelSub: '45 · SIDE A', density: 15, ticks: true, labelInk: '#0B0D14' }
    },
    {
      id: 'L-07D', cat: 'disc', kind: 'Lacquer', name: 'Seven-inch dub 45',
      note: 'A five-minute plate for the club. Cut loud and wide — the stylus will not have time to track anything subtle.',
      rpm: [45, 45], maxMin: 5, format: '7″ · 45', price: '€34', stock: 'In stock · 22',
      specs: [['Diameter', '178 mm'], ['Speed', '45 rpm'], ['Max cut', '5 min / side'], ['Pitch', '2.8 µm'], ['Use', 'Dubplate only']],
      art: { type: 'disc', r: 60, label: '#E11D48', labelSub: '45 · DUB', density: 13, grooveOpacity: 0.3 }
    },
    {
      id: 'L-12C', cat: 'disc', kind: 'Lacquer', name: 'Twelve-inch clear-base lacquer',
      note: 'Transparent base, visible grooves. We keep these for half-speed work: you can see the pitch move as the head travels.',
      rpm: [33.3, 45], maxMin: 16, format: '12″ · 33.33 / 45', price: '€58', stock: 'Low · 3',
      specs: [['Diameter', '302 mm'], ['Speed', '33.33 or 45'], ['Max cut', '16 min / side'], ['Base', 'Clear PET'], ['Finish', 'Visible groove']],
      art: { type: 'disc', r: 84, clear: true, label: '#2563EB', labelSub: 'HALF-SPEED', density: 20, ticks: true }
    },
    {
      id: 'L-10T', cat: 'disc', kind: 'Lacquer', name: 'Ten-inch test lacquer',
      note: 'The sacrificial plate. Cut, played, and usually thrown away — but it tells you what the master will do before a real blank is spent.',
      rpm: [33.3, 33.3], maxMin: 8, format: '10″ · 33.33', price: '€26', stock: 'In stock · 18',
      specs: [['Diameter', '254 mm'], ['Speed', '33.33 rpm'], ['Max cut', '8 min / side'], ['Marking', 'TEST stamp'], ['Reuse', 'Single pass']],
      art: { type: 'disc', r: 72, label: '#E11D48', labelSub: 'TEST · 33.33', test: true, density: 15 }
    },

    {
      id: 'C-MC2', cat: 'cartridge', kind: 'Cartridge', name: 'MC-2 “Groove” moving coil',
      note: 'The audition cartridge on the bench arm. Low output, low mass, and enough detail to hear a bad pitch decision before the plate leaves the room.',
      rpm: [16.6, 78], maxMin: 22, format: 'Moving coil · 0.28 mV', price: '€1,240', stock: 'In stock · 2',
      specs: [['Output', '0.28 mV'], ['Impedance', '8 Ω'], ['Tracking', '2.0 g'], ['Cantilever', 'Boron'], ['Stylus', 'Nude line contact']],
      art: { type: 'cartridge', body: 'slab', mark: 'MC-2', accent: '#E11D48' }
    },
    {
      id: 'C-MI4', cat: 'cartridge', kind: 'Cartridge', name: 'MI-4 induced magnet',
      note: 'Higher output, softer suspension. We use it when a client needs to hear a cut on a system closer to their own.',
      rpm: [16.6, 78], maxMin: 22, format: 'Induced magnet · 4.0 mV', price: '€680', stock: 'In stock · 4',
      specs: [['Output', '4.0 mV'], ['Load', '47 kΩ'], ['Tracking', '1.8 g'], ['Cantilever', 'Aluminium'], ['Stylus', 'Elliptical']],
      art: { type: 'cartridge', body: 'wedge', mark: 'MI-4', accent: '#2563EB' }
    },
    {
      id: 'C-MM7', cat: 'cartridge', kind: 'Cartridge', name: 'MM-7 “Studio” moving magnet',
      note: 'Replaceable stylus, honest midrange. The one that stays on the deck for the whole session, because swapping it costs thirty seconds.',
      rpm: [16.6, 78], maxMin: 22, format: 'Moving magnet · 5.0 mV', price: '€320', stock: 'In stock · 6',
      specs: [['Output', '5.0 mV'], ['Load', '47 kΩ'], ['Tracking', '1.5 g'], ['Stylus', 'Replaceable, bonded'], ['Body', 'Composite']],
      art: { type: 'cartridge', body: 'open', mark: 'MM-7', accent: '#E11D48' }
    },
    {
      id: 'C-MC9', cat: 'cartridge', kind: 'Cartridge', name: 'MC-9 “Half-Speed”',
      note: 'Built for half-speed playback: a stiffer cantilever and a line-contact stylus that reads a slow groove without losing the top octave.',
      rpm: [16.6, 78], maxMin: 22, format: 'Moving coil · 0.12 mV', price: '€2,150', stock: 'Order · 3 weeks',
      specs: [['Output', '0.12 mV'], ['Impedance', '3 Ω'], ['Tracking', '2.4 g'], ['Cantilever', 'Sapphire'], ['Stylus', 'Semi-line contact']],
      art: { type: 'cartridge', body: 'slim', mark: 'MC-9', accent: '#2563EB' }
    },
    {
      id: 'C-MC1', cat: 'cartridge', kind: 'Cartridge', name: 'Mono MC-1',
      note: 'One coil, vertical output only. Cuts mono masters and reads a mono plate without the horizontal noise a stereo coil picks up.',
      rpm: [16.6, 78], maxMin: 22, format: 'Mono coil · 0.35 mV', price: '€940', stock: 'In stock · 1',
      specs: [['Output', '0.35 mV'], ['Coils', 'Single, vertical'], ['Tracking', '2.2 g'], ['Stylus', 'Conical 0.7 mil'], ['Use', 'Mono cuts']],
      art: { type: 'cartridge', body: 'twin', mark: 'MC-1', accent: '#E11D48' }
    },

    {
      id: 'P-02', cat: 'preamp', kind: 'Preamp', name: 'Phono Pre 2 · balanced',
      note: 'Two channels, transformer-balanced out, RIAA inside ±0.2 dB. What the cutting head monitors through.',
      rpm: [16.6, 78], maxMin: 22, format: '2 ch · XLR', price: '€2,800', stock: 'In stock · 1',
      specs: [['Gain', '66 dB'], ['RIAA', '±0.2 dB'], ['Output', 'XLR balanced'], ['Power', 'Linear PSU'], ['Rack', '1U']],
      art: { type: 'preamp', panel: 'vu', model: 'PHONO PRE 2', xlr: 2 }
    },
    {
      id: 'P-05', cat: 'preamp', kind: 'Preamp', name: 'Cut monitor amp',
      note: 'Feeds the bench speakers and the headphone box. Big meters, no tone controls, nothing to get wrong mid-session.',
      rpm: [16.6, 78], maxMin: 22, format: '2 ch · 40 W', price: '€1,450', stock: 'In stock · 2',
      specs: [['Power', '40 W / 8 Ω'], ['Meters', 'LED ladder'], ['Inputs', '2 × XLR'], ['Headphones', '2 × 6.3 mm'], ['Rack', '2U']],
      art: { type: 'preamp', panel: 'led', model: 'CUT MONITOR · 40W', xlr: 2 }
    },
    {
      id: 'P-06', cat: 'preamp', kind: 'Preamp', name: 'Valve phono · 6DJ8',
      note: 'Two 6DJ8s and no feedback. It adds a little second harmonic and makes a bad lacquer obvious, which is the point.',
      rpm: [16.6, 78], maxMin: 22, format: '2 ch · valve', price: '€3,600', stock: 'Order · 2 weeks',
      specs: [['Gain', '60 dB'], ['RIAA', '±0.4 dB'], ['Valves', '2 × 6DJ8'], ['Output', 'RCA'], ['Rack', '1U']],
      art: { type: 'preamp', panel: 'valve', model: 'VALVE PHONO', xlr: 2 }
    },
    {
      id: 'P-09', cat: 'preamp', kind: 'Preamp', name: 'Precision RIAA · reference',
      note: 'Battery supply, stepped attenuator, ±0.05 dB. Used to check the bench, not to flatter it.',
      rpm: [16.6, 78], maxMin: 22, format: '2 ch · reference', price: '€5,200', stock: 'Order · 4 weeks',
      specs: [['Gain', '64 dB'], ['RIAA', '±0.05 dB'], ['Attenuator', 'Stepped, 1 dB'], ['Supply', 'Battery'], ['Rack', '1U']],
      art: { type: 'preamp', panel: 'ref', model: 'RIAA REFERENCE', xlr: 2 }
    },
    {
      id: 'P-11', cat: 'preamp', kind: 'Preamp', name: 'Sum &amp; difference box',
      note: 'Mono below 120 Hz without touching the sides. Passive matrix, two switches, no circuitry to colour the plate.',
      rpm: [16.6, 78], maxMin: 22, format: '2 ch · M/S', price: '€880', stock: 'In stock · 2',
      specs: [['Matrix', 'Passive M/S'], ['Crossover', 'Variable 60–240 Hz'], ['Inserts', '2 × TRS'], ['Power', 'None'], ['Rack', '1U']],
      art: { type: 'preamp', panel: 'ms', model: 'M/S MATRIX', xlr: 2 }
    }
  ];

  var state = { cat: 'all', rpm: 33.3, dur: 18, page: 1, loaded: false };
  var view = [];
  var lastFocus = null;

  /* ------------------------------------------------------------ helpers */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function esc(s) { return String(s).replace(/&amp;/g, '&'); }
  function pagesOf(list) { return Math.max(1, Math.ceil(list.length / PER)); }

  function matches(p) {
    if (state.cat !== 'all' && p.cat !== state.cat) return false;
    if (state.rpm < p.rpm[0] - 0.05 || state.rpm > p.rpm[1] + 0.05) return false;
    if (state.dur > p.maxMin) return false;
    return true;
  }

  function cardHTML(p, i) {
    var speed = p.rpm[0] === p.rpm[1]
      ? (p.rpm[0] > 40 ? '45 rpm' : '33.33 rpm')
      : '33 / 45 rpm';
    return '' +
      '<button class="part" data-id="' + p.id + '" style="animation-delay:' + (i * 26) + 'ms" aria-haspopup="dialog" aria-label="' + esc(p.name) + ' — details">' +
        '<span class="part__art">' + art.make(p.art.type, p.art) +
          '<span class="part__kind">' + p.kind + '</span>' +
          '<span class="part__id">' + p.id + '</span>' +
        '</span>' +
        '<span class="part__foot">' +
          '<span class="part__name">' + p.name + '</span>' +
          '<span class="part__spec"><span>' + speed + ' · ' + (p.cat === 'disc' ? p.maxMin + ' min' : p.format.split('·')[1] || p.format) + '</span><b>' + p.price + '</b></span>' +
        '</span>' +
      '</button>';
  }

  function renderSkeleton() {
    var s = '';
    for (var i = 0; i < PER; i++) {
      s += '<div class="skel" aria-hidden="true"><div class="skel__art"></div><div class="skel__foot">' +
        '<div class="skel__line"></div><div class="skel__line skel__line--s"></div></div></div>';
    }
    gallery.innerHTML = s;
    gallery.setAttribute('aria-busy', 'true');
    if (pager) pager.style.visibility = 'hidden';
  }

  function renderEmpty() {
    gallery.innerHTML =
      '<div class="empty">' +
        '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">' +
          '<circle cx="32" cy="32" r="24" stroke-opacity=".4"/><circle cx="32" cy="32" r="16" stroke-opacity=".25"/>' +
          '<circle cx="32" cy="32" r="4" fill="currentColor" stroke="none" opacity=".5"/>' +
          '<path d="M8 32h8M48 32h8" stroke-opacity=".5"/><path d="M44 20l6-6" stroke="#E11D48"/>' +
        '</svg>' +
        '<h3>Nothing on the bench matches that</h3>' +
        '<p>' + (state.rpm >= 45 ? Math.round(state.rpm) : state.rpm.toFixed(1)) + ' rpm · ' + state.dur + ' min · ' + (state.cat === 'all' ? 'all parts' : state.cat) + '</p>' +
        '<button class="btn btn--sm" id="resetFilters" type="button">Reset filters</button>' +
      '</div>';
    gallery.setAttribute('aria-busy', 'false');
    if (pager) pager.style.visibility = 'hidden';
    var reset = document.getElementById('resetFilters');
    if (reset) reset.addEventListener('click', function () {
      state.cat = 'all'; state.rpm = 33.3; state.dur = 18; state.page = 1;
      rpmRange.value = 33.3; durRange.value = 18;
      document.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c.dataset.cat === 'all')); });
      updateLabels();
      apply(true);
    });
  }

  function renderPage() {
    var start = (state.page - 1) * PER;
    var slice = view.slice(start, start + PER);
    gallery.innerHTML = slice.map(cardHTML).join('');
    gallery.setAttribute('aria-busy', 'false');
    if (pager) pager.style.visibility = 'visible';

    gallery.querySelectorAll('.part').forEach(function (card) {
      card.addEventListener('click', function () { openModal(card.getAttribute('data-id')); });
    });

    if (pagerMeta) {
      pagerMeta.innerHTML = view.length
        ? 'Showing <b>' + (start + 1) + '–' + (start + slice.length) + '</b> of ' + view.length
        : 'No parts';
    }
    if (pagerPages) {
      var n = pagesOf(view);
      var html = '<button type="button" data-page="prev" aria-label="Previous page"' + (state.page === 1 ? ' disabled' : '') + '>' +
        '<svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M9 2L4 7l5 5"/></svg></button>';
      for (var i = 1; i <= n; i++) {
        html += '<button type="button" data-page="' + i + '"' + (i === state.page ? ' aria-current="page"' : '') + ' aria-label="Page ' + i + '">' + pad(i) + '</button>';
      }
      html += '<button type="button" data-page="next" aria-label="Next page"' + (state.page === n ? ' disabled' : '') + '>' +
        '<svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 2l5 5-5 5"/></svg></button>';
      pagerPages.innerHTML = html;
      pagerPages.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('click', function () {
          var v = b.getAttribute('data-page');
          if (v === 'prev') state.page = Math.max(1, state.page - 1);
          else if (v === 'next') state.page = Math.min(n, state.page + 1);
          else state.page = Number(v);
          renderSkeleton();
          window.setTimeout(function () { renderPage(); scrollToGallery(); }, 260);
        });
      });
    }
  }

  function scrollToGallery() {
    var r = document.querySelector('.filters').getBoundingClientRect();
    if (r.top < 0) {
      var y = gallery.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: y, behavior: window.Orpheo.reduce ? 'auto' : 'smooth' });
    }
  }

  function apply(withSkeleton) {
    view = PARTS.filter(matches);
    var n = pagesOf(view);
    if (state.page > n) state.page = n;
    if (countEl) countEl.innerHTML = '<b>' + view.length + '</b> of ' + PARTS.length + ' parts';

    if (withSkeleton) {
      renderSkeleton();
      window.setTimeout(function () {
        if (!view.length) { renderEmpty(); if (pagerMeta) pagerMeta.innerHTML = 'No parts'; }
        else renderPage();
      }, 420);
    } else if (!view.length) {
      renderEmpty();
    } else {
      renderPage();
    }
  }

  function updateLabels() {
    if (rpmVal) rpmVal.textContent = (state.rpm >= 45 ? state.rpm.toFixed(0) : state.rpm.toFixed(1)) + ' rpm';
    if (durVal) durVal.textContent = state.dur + ' min';
  }

  /* ------------------------------------------------------------- filters */
  document.querySelectorAll('.chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      document.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
      state.cat = chip.dataset.cat;
      state.page = 1;
      apply(true);
    });
  });

  var rafId = 0;
  function onRange() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(function () {
      state.rpm = parseFloat(rpmRange.value);
      state.dur = parseInt(durRange.value, 10);
      state.page = 1;
      updateLabels();
      apply(false);
    });
  }
  if (rpmRange) rpmRange.addEventListener('input', onRange);
  if (durRange) durRange.addEventListener('input', onRange);

  /* --------------------------------------------------------------- modal */
  function openModal(id) {
    var p = PARTS.filter(function (x) { return x.id === id; })[0];
    if (!p || !modal) return;
    lastFocus = document.activeElement;
    modalArt.innerHTML = art.make(p.art.type, p.art);
    modalBody.innerHTML =
      '<span class="kicker">' + p.kind + ' · ' + p.id + '</span>' +
      '<h2 id="modalTitle">' + p.name + '</h2>' +
      '<p>' + p.note + '</p>' +
      '<dl class="spec-table">' + p.specs.map(function (s) {
        return '<div><dt>' + s[0] + '</dt><dd>' + s[1] + '</dd></div>';
      }).join('') + '</dl>' +
      '<div class="summary__total" style="border-top:1px solid var(--line-light-soft);padding-top:10px">' +
        '<span>Bench price</span><b style="color:var(--ink)">' + p.price + '</b>' +
      '</div>' +
      '<p class="mono" style="font-size:9px;color:var(--ink-3)">' + p.stock + '</p>' +
      '<div class="modal__acts">' +
        '<a class="btn btn--sm" href="cut.html">Add to cut order</a>' +
        '<a class="btn btn--outline-ink btn--sm" href="mailto:bench@orpheo.vinyl?subject=' + encodeURIComponent(p.id + ' — ' + p.name) + '">Ask the bench</a>' +
      '</div>';
    modal.removeAttribute('hidden');
    document.body.classList.add('is-locked');
    requestAnimationFrame(function () { modal.classList.add('is-open'); });
    var x = modal.querySelector('.modal__x');
    if (x) window.setTimeout(function () { x.focus(); }, 80);
  }

  function closeModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    window.setTimeout(function () { modal.setAttribute('hidden', ''); }, 300);
    if (lastFocus) lastFocus.focus();
  }

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) closeModal();
    });
    modal.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
      if (e.key !== 'Tab') return;
      var f = Array.prototype.filter.call(
        modal.querySelectorAll('a[href], button:not([disabled])'),
        function (el) { return el.offsetParent !== null; }
      );
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ---------------------------------------------------------------- start */
  updateLabels();
  renderSkeleton();
  window.setTimeout(function () { apply(false); }, 620);
})();
