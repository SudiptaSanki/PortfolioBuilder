/* Alder Flight — shared interface behaviour.
   Header, mobile drawer, scroll reveals, work filter, project modal, inquiry form. */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* header ----------------------------------------------------------------- */
  var head = document.querySelector('[data-head]');
  if (head) {
    var onScroll = function () {
      head.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* drawings that need a size ------------------------------------------------ */
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  /* mobile drawer ----------------------------------------------------------- */
  var drawer = document.querySelector('[data-drawer]');
  var modal = document.querySelector('[data-modal]');
  var openBtn = document.querySelector('[data-drawer-open]');
  var closeBtn = document.querySelector('[data-drawer-close]');
  var lastFocus = null;

  function focusables(root) {
    return [].slice.call(root.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'))
      .filter(function (el) { return el.offsetParent !== null; });
  }

  function trap(e, root) {
    if (e.key !== 'Tab') return;
    var list = focusables(root);
    if (!list.length) return;
    var first = list[0];
    var last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    openBtn.setAttribute('aria-expanded', 'true');
    (closeBtn || drawer).focus();
  }

  function closeDrawer() {
    if (!drawer || drawer.getAttribute('aria-hidden') === 'true') return;
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (modal && modal.getAttribute('aria-hidden') === 'false') { closeProject(); return; }
    if (drawer && drawer.getAttribute('aria-hidden') === 'false') closeDrawer();
  });

  if (openBtn) openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (drawer) {
    drawer.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDrawer();
      trap(e, drawer);
    });
    drawer.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') closeDrawer();
    });
  }

  /* scroll reveals ---------------------------------------------------------- */
  var reveals = [].slice.call(document.querySelectorAll('[data-reveal]'));
  if (reveals.length) {
    if (reduce.matches || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  /* project data ------------------------------------------------------------ */
  var PROJECTS = {
    'above-the-treeline': {
      n: '01', title: 'Above the Treeline', client: 'Halden Fjell Lodge', place: 'Nordland, NO',
      year: '2026', service: 'Aerial film', img: 'case-dawn',
      text: 'Halden Fjell wanted a winter film without the usual drone reveal. We flew the ridge at first light for seven mornings, waiting for cloud to sit under the summit instead of on it. The 60 second cut opens on that inversion.',
      specs: [['Aircraft', 'Airbus AS350 B3'], ['Altitude', '400 to 2,800 ft'], ['Crew', '5'], ['Delivered', '60s film, 14 stills']],
      list: ['60 second hero film, 4K DCI', 'Fourteen stills, retouched for print', 'Two vertical cutdowns for social']
    },
    'proving-ground': {
      n: '02', title: 'Proving Ground', client: 'Vantage V9', place: 'Atacama, CL',
      year: '2026', service: 'Aerial film', img: 'case-cobalt',
      text: 'A three-day launch shoot for the V9. The car ran a 40 km loop under a helicopter while the gimbal held the horizon, so the salt pan stayed level at speed. Six cutdowns were delivered in four languages.',
      specs: [['Aircraft', 'Airbus H125'], ['Altitude', '120 to 900 ft'], ['Crew', '6'], ['Delivered', '90s film, 6 cutdowns']],
      list: ['90 second launch film', 'Six cutdowns, 16:9 and 9:16', 'Colour pass for print stills']
    },
    'rotor-line': {
      n: '03', title: 'Rotor Line', client: 'Cordillera Wind', place: 'Patagonia, AR',
      year: '2025', service: 'Cockpit HUD', img: 'case-amber',
      text: 'Cordillera Wind needed inspection footage that could double as a brand film. We designed a HUD overlay the operations team now uses on every route, then flew the same line twice: clean for the engineers, graded for the edit.',
      specs: [['Aircraft', 'Robinson R44'], ['Altitude', '200 to 1,400 ft'], ['Crew', '4'], ['Delivered', '4 min film, HUD kit']],
      list: ['Four minute documentary cut', 'HUD overlay system in three states', 'Flight track maps for the ops manual']
    },
    'cabin-codes': {
      n: '04', title: 'Cabin Codes', client: 'Meridian Air', place: 'Zurich, CH',
      year: '2025', service: 'Flight brand', img: 'work-02',
      text: 'A cabin graphics system for the long-haul fleet: seatback maps, safety cards and the arrival film, all built on one grid. We tested every type size from row 42 with a phone camera before sign-off.',
      specs: [['Aircraft', 'Ground / cabin mock-up'], ['Altitude', '0 ft'], ['Crew', '3'], ['Delivered', '34 screens, 1 manual']],
      list: ['Cabin screen library, 34 layouts', 'Safety card artwork and print files', 'One brand manual for the cabin crew']
    },
    'dust-line': {
      n: '05', title: 'Dust Line', client: 'Salt Flats 400', place: 'Bonneville, US',
      year: '2025', service: 'Aerial film', img: 'work-04',
      text: 'Bonneville at 06:40, two runs before the wind picked up. A long lens from a fixed-wing chase plane kept the camera out of the dust plume and out of the race line.',
      specs: [['Aircraft', 'Cessna 182'], ['Altitude', '300 to 1,200 ft'], ['Crew', '4'], ['Delivered', '45s film, 9 stills']],
      list: ['45 second film for broadcast', 'Nine stills, press ready', 'Clean plates for the sponsor edit']
    },
    'night-deck': {
      n: '06', title: 'Night Deck', client: 'Aurora Charter', place: 'Tromsø, NO',
      year: '2024', service: 'Cockpit HUD', img: 'work-06',
      text: 'Night cockpit plates for the winter charter. Cabin lights at five percent, display brightness mapped across four aircraft so the footage matches what crews actually see at 02:00.',
      specs: [['Aircraft', 'Ground / hangar'], ['Altitude', '0 ft'], ['Crew', '3'], ['Delivered', '12 plates, 1 spec']],
      list: ['Twelve cockpit plates, 6K', 'Display brightness specification', 'Reference footage for the simulator']
    },
    'ridge-weather': {
      n: '07', title: 'Ridge Weather', client: 'Kestrel Ridge', place: 'Dolomites, IT',
      year: '2024', service: 'Aerial film', img: 'work-07',
      text: 'Kestrel Ridge runs a weather station at 2,400 m. We flew the approach in three conditions so guests could see what the morning forecast means in practice, before they put their boots on.',
      specs: [['Aircraft', 'Airbus AS350 B3'], ['Altitude', '1,800 to 3,200 ft'], ['Crew', '5'], ['Delivered', '3 min film']],
      list: ['Three minute safety film', 'Lobby loop, silent, 4K', 'Twelve stills for the booking page']
    },
    'river-grid': {
      n: '08', title: 'River Grid', client: 'Lowland Survey', place: 'Mekong Delta, VN',
      year: '2024', service: 'Cockpit HUD', img: 'work-08',
      text: 'Lowland Survey maps the delta twice a year. We built the overlay that turns their flight tracks into a readable river grid for the annual report, with depth and turbidity on separate layers.',
      specs: [['Aircraft', 'Cessna 206'], ['Altitude', '800 to 2,400 ft'], ['Crew', '4'], ['Delivered', 'Overlay system, 8 maps']],
      list: ['Overlay system with three data layers', 'Eight maps for the annual report', 'Two-day handover with the survey team']
    },
    'tail-livery': {
      n: '09', title: 'Tail Livery', client: 'Northwind 07', place: 'Dublin, IE',
      year: '2023', service: 'Flight brand', img: 'work-09',
      text: 'Northwind\'s seventh airframe needed a tail that reads at 200 m. We tested four directions on the actual aircraft, in rain and low sun, before anyone mixed paint.',
      specs: [['Aircraft', 'Boeing 737-800'], ['Altitude', 'Ground'], ['Crew', '2'], ['Delivered', 'Livery, brand sheet']],
      list: ['Tail livery artwork and paint codes', 'Brand sheet for the fleet', 'Photography of the first airframe']
    }
  };

  /* work filter ------------------------------------------------------------- */
  var filters = [].slice.call(document.querySelectorAll('[data-filter]'));
  var cards = [].slice.call(document.querySelectorAll('[data-project]'));
  var count = document.querySelector('[data-count]');
  var empty = document.querySelector('[data-empty]');

  function applyFilter(cat) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = cat === 'all' || card.getAttribute('data-cat') === cat;
      card.hidden = !match;
      if (match) shown += 1;
    });
    filters.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-filter') === cat ? 'true' : 'false');
    });
    if (count) count.textContent = shown + (shown === 1 ? ' project' : ' projects');
    if (empty) empty.hidden = shown !== 0;
  }

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () { applyFilter(btn.getAttribute('data-filter')); });
  });

  /* project modal ----------------------------------------------------------- */
  var modalBody = modal ? modal.querySelector('[data-modal-body]') : null;
  var modalClose = modal ? modal.querySelector('[data-modal-close]') : null;
  var modalReturn = null;

  function openProject(id) {
    var data = PROJECTS[id];
    if (!data || !modal) return;
    modalReturn = document.activeElement;
    modalBody.innerHTML =
      '<div class="modal__media" style="background-image:var(--img-' + data.img + ')" role="img" aria-label="' + data.title + ' still"></div>' +
      '<div class="modal__info">' +
      '<p class="modal__index">Case ' + data.n + ' · ' + data.service + '</p>' +
      '<h2 class="modal__title" id="modal-title">' + data.title + '</h2>' +
      '<p class="modal__client">' + data.client + ' · ' + data.place + ' · ' + data.year + '</p>' +
      '<p class="modal__text">' + data.text + '</p>' +
      '<dl class="modal__specs">' + data.specs.map(function (s) { return '<div><dt>' + s[0] + '</dt><dd>' + s[1] + '</dd></div>'; }).join('') + '</dl>' +
      '<ul class="modal__list">' + data.list.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul>' +
      '<p class="modal__next"><a class="link" href="contact.html">Brief a flight like this <span class="arrow">↗</span></a></p>' +
      '</div>';
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    requestAnimationFrame(function () { if (modalClose) modalClose.focus(); });
    if (history.replaceState) history.replaceState(null, '', '#' + id);
  }

  function closeProject() {
    if (!modal || modal.getAttribute('aria-hidden') === 'true') return;
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (modalReturn && modalReturn.focus) modalReturn.focus();
    if (history.replaceState) history.replaceState(null, '', location.pathname);
  }

  cards.forEach(function (card) {
    var btn = card.querySelector('button');
    if (!btn) return;
    btn.addEventListener('click', function () { openProject(card.getAttribute('data-project')); });
  });

  if (modal) {
    if (modalClose) modalClose.addEventListener('click', closeProject);
    var scrim = modal.querySelector('[data-modal-scrim]');
    if (scrim) scrim.addEventListener('click', closeProject);
    modal.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeProject();
      trap(e, modal);
    });
  }

  if (cards.length) {
    var hash = location.hash.replace('#', '');
    if (hash && PROJECTS[hash]) {
      applyFilter('all');
      setTimeout(function () { openProject(hash); }, 60);
    } else {
      applyFilter('all');
    }
  }

  /* inquiry form ------------------------------------------------------------ */
  var form = document.querySelector('[data-form]');
  if (form) {
    var status = form.querySelector('[data-status]');
    var confirm = document.querySelector('[data-confirm]');
    var ref = document.querySelector('[data-ref]');

    var rules = {
      name: function (v) { return v.trim().length >= 2 || 'Add a name we can reply to.'; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'That email address looks incomplete.'; },
      type: function (v) { return v !== '' || 'Pick the closest kind of work.'; },
      brief: function (v) { return v.trim().length >= 24 || 'A sentence or two about the flight, at least.'; }
    };

    function fieldOf(input) { return input.closest('.field-wrap') || input.closest('.field'); }

    function validate(input) {
      var rule = rules[input.name];
      if (!rule) return true;
      var result = rule(input.value);
      var wrap = fieldOf(input);
      var err = wrap ? wrap.querySelector('.field__err') : null;
      var ok = result === true;
      if (wrap) wrap.classList.toggle('is-bad', !ok);
      input.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (err) err.textContent = ok ? '' : result;
      return ok;
    }

    Object.keys(rules).forEach(function (name) {
      var input = form.elements[name];
      if (!input) return;
      input.addEventListener('blur', function () { if (input.value || input.getAttribute('aria-invalid') === 'true') validate(input); });
      input.addEventListener('input', function () {
        if (fieldOf(input).classList.contains('is-bad')) validate(input);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      Object.keys(rules).forEach(function (name) {
        var input = form.elements[name];
        if (!input) return;
        if (!validate(input) && !firstBad) firstBad = input;
      });
      if (firstBad) {
        if (status) status.textContent = 'Check the highlighted fields.';
        firstBad.focus();
        return;
      }
      if (status) status.textContent = '';
      var d = new Date();
      var stamp = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0');
      if (ref) ref.textContent = 'AF-' + stamp + '-' + String(Math.floor(1000 + Math.random() * 9000));
      form.hidden = true;
      if (confirm) {
        confirm.hidden = false;
        var h = confirm.querySelector('h2');
        if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
      }
    });
  }
})();
