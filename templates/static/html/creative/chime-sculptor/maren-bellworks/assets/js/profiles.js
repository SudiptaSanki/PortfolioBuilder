/* Profiles catalogue: filter, search, paginate, inspect, draft */
(function () {
  'use strict';

  var B = '#C08A4E', BL = '#E9C08A', E = '#10B981', M = '#5B6B80';

  function art(id) {
    var head = '<svg viewBox="0 0 160 200" role="img" aria-hidden="true" fill="none" xmlns="http://www.w3.org/2000/svg">';
    var tail = '</svg>';
    switch (id) {
      case 'rib-a':
        return head + '<path d="M62 24h36l10 150H52Z" fill="' + B + '" fill-opacity=".28" stroke="' + B + '" stroke-width="2.4" stroke-linejoin="round"/>' +
          '<path d="M72 26v148M88 26v148" stroke="#7E5327" stroke-width="1"/>' +
          '<path d="M52 52h56M52 150h56" stroke="' + E + '" stroke-width="1.2" stroke-dasharray="4 5"/>' +
          '<path d="M118 60h14M125 60v40M118 100h14" stroke="' + M + '" stroke-width="1"/>' + tail;
      case 'rib-b':
        return head + '<path d="M60 64h40l8 54-6 42H58l-6-42Z" fill="' + B + '" fill-opacity=".28" stroke="' + B + '" stroke-width="2.4" stroke-linejoin="round"/>' +
          '<path d="M60 64h40" stroke="#7E5327" stroke-width="1"/>' +
          '<path d="M50 150h62" stroke="' + E + '" stroke-width="1.4"/>' +
          '<path d="M118 118v24M112 118h12M112 142h12" stroke="' + M + '" stroke-width="1"/>' + tail;
      case 'rib-c':
        return head + '<path d="M68 24C56 70 74 104 66 142c-4 16 0 24 6 34h24c-6-16-4-36 0-56 6-36-8-68-4-96Z" fill="' + B + '" fill-opacity=".28" stroke="' + B + '" stroke-width="2.4" stroke-linejoin="round"/>' +
          '<path d="M70 46c-4 40 8 60 4 94" stroke="#7E5327" stroke-width="1"/>' +
          '<path d="M34 120h20M34 128h20" stroke="' + E + '" stroke-width="1.2"/>' + tail;
      case 'rib-d':
        return head + '<path d="M64 28h32l4 92 18 56H42l18-56Z" fill="' + B + '" fill-opacity=".28" stroke="' + B + '" stroke-width="2.4" stroke-linejoin="round"/>' +
          '<path d="M42 176h76" stroke="#7E5327" stroke-width="1.2"/>' +
          '<path d="M124 92h14M131 92v44M124 136h14" stroke="' + M + '" stroke-width="1"/>' + tail;
      case 'yoke-plate':
        return head + '<path d="M38 46h84l-12 106H50Z" fill="' + BRONZE2 + '" fill-opacity=".26" stroke="' + BRONZE2 + '" stroke-width="2.4" stroke-linejoin="round"/>' +
          '<circle cx="57" cy="72" r="7" stroke="' + BRONZE2 + '" stroke-width="1.8"/><circle cx="103" cy="72" r="7" stroke="' + BRONZE2 + '" stroke-width="1.8"/>' +
          '<circle cx="80" cy="118" r="16" fill="none" stroke="' + E + '" stroke-width="1.8"/>' +
          '<circle cx="80" cy="118" r="5" fill="' + E + '"/>' +
          '<path d="M38 46h84" stroke="' + E + '" stroke-width="1.2"/>' + tail;
      case 'headstock':
        return head + '<rect x="18" y="74" width="124" height="32" fill="' + BRONZE2 + '" fill-opacity=".26" stroke="' + BRONZE2 + '" stroke-width="2.4"/>' +
          '<rect x="32" y="62" width="18" height="56" fill="' + BRONZE2 + '" fill-opacity=".2" stroke="' + BRONZE2 + '" stroke-width="2"/>' +
          '<rect x="110" y="62" width="18" height="56" fill="' + BRONZE2 + '" fill-opacity=".2" stroke="' + BRONZE2 + '" stroke-width="2"/>' +
          '<circle cx="41" cy="106" r="3.5" fill="' + E + '"/><circle cx="119" cy="106" r="3.5" fill="' + E + '"/>' +
          '<path d="M32 62h96" stroke="' + M + '" stroke-width="1" stroke-dasharray="4 4"/>' + tail;
      case 'trunnion':
        return head + '<rect x="20" y="86" width="120" height="26" fill="' + BRONZE2 + '" fill-opacity=".26" stroke="' + BRONZE2 + '" stroke-width="2.2"/>' +
          '<rect x="64" y="74" width="32" height="50" fill="' + BRONZE2 + '" fill-opacity=".24" stroke="' + BRONZE2 + '" stroke-width="2.2"/>' +
          '<rect x="74" y="80" width="12" height="11" fill="' + E + '" fill-opacity=".85"/>' +
          '<circle cx="36" cy="99" r="3" fill="' + BRONZE2 + '"/><circle cx="124" cy="99" r="3" fill="' + BRONZE2 + '"/>' +
          '<path d="M64 136h32M70 132v8M90 132v8" stroke="' + M + '" stroke-width="1"/>' + tail;
      case 'crown-staple':
        return head + '<path d="M50 156V78a30 30 0 0 1 60 0v78" fill="none" stroke="' + B + '" stroke-width="10" stroke-linecap="round"/>' +
          '<path d="M50 156V78a30 30 0 0 1 60 0v78" fill="none" stroke="' + BL + '" stroke-width="2.5" stroke-linecap="round"/>' +
          '<path d="M44 150h12M104 150h12M44 158h12M104 158h12" stroke="' + M + '" stroke-width="2"/>' +
          '<path d="M36 166h88" stroke="' + E + '" stroke-width="1.2" stroke-dasharray="3 4"/>' + tail;
      case 'pear-clapper':
        return head + '<rect x="74" y="16" width="12" height="90" fill="' + B + '" fill-opacity=".2" stroke="' + B + '" stroke-width="2"/>' +
          '<path d="M80 94c23 0 36 19 36 38s-16 34-36 34-36-15-36-34 13-38 36-38Z" fill="' + B + '" fill-opacity=".2" stroke="' + B + '" stroke-width="2.4"/>' +
          '<circle cx="80" cy="34" r="6" fill="none" stroke="' + E + '" stroke-width="1.8"/>' +
          '<path d="M44 132h72" stroke="' + E + '" stroke-width="1.2" stroke-dasharray="4 4"/>' +
          '<path d="M80 132v34" stroke="' + M + '" stroke-width="1"/>' + tail;
      case 'ball-clapper':
        return head + '<rect x="75" y="20" width="10" height="80" fill="' + B + '" fill-opacity=".2" stroke="' + B + '" stroke-width="2"/>' +
          '<circle cx="80" cy="136" r="34" fill="' + B + '" fill-opacity=".28" stroke="' + B + '" stroke-width="2.4"/>' +
          '<circle cx="80" cy="136" r="34" fill="none" stroke="' + BL + '" stroke-width="1" stroke-dasharray="2 6"/>' +
          '<rect x="62" y="96" width="36" height="9" fill="' + B + '" fill-opacity=".35" stroke="' + B + '" stroke-width="1.6"/>' +
          '<path d="M126 136h14M119 136h4M133 136h4" stroke="' + M + '" stroke-width="1"/>' + tail;
      case 'lentz-clapper':
        return head + '<path d="M52 56h56l12 104H40Z" fill="' + B + '" fill-opacity=".28" stroke="' + B + '" stroke-width="2.4" stroke-linejoin="round"/>' +
          '<path d="M44 132c14 8 58 8 72 0" stroke="#7E5327" stroke-width="1.2"/>' +
          '<path d="M52 56h56" stroke="' + E + '" stroke-width="1.6"/>' +
          '<circle cx="80" cy="44" r="9" fill="none" stroke="' + B + '" stroke-width="2"/>' + tail;
      case 'cylinder-clapper':
        return head + '<rect x="58" y="46" width="44" height="112" rx="6" fill="' + B + '" fill-opacity=".28" stroke="' + B + '" stroke-width="2.4"/>' +
          '<ellipse cx="80" cy="158" rx="22" ry="9" fill="' + B + '" fill-opacity=".25" stroke="' + B + '" stroke-width="1.8"/>' +
          '<path d="M58 84h44M58 120h44" stroke="' + E + '" stroke-width="1.2" stroke-dasharray="4 5"/>' +
          '<path d="M72 34h16" stroke="' + M + '" stroke-width="1.4"/>' + tail;
      case 'fork-pair':
        return head + '<path d="M56 26v88a24 24 0 0 0 48 0V26" fill="none" stroke="' + B + '" stroke-width="10" stroke-linecap="round"/>' +
          '<path d="M56 26v88a24 24 0 0 0 48 0V26" fill="none" stroke="' + BL + '" stroke-width="2" stroke-linecap="round"/>' +
          '<path d="M80 138v38" stroke="' + B + '" stroke-width="9" stroke-linecap="round"/>' +
          '<path d="M62 60h-10M62 92h-10M98 60h10M98 92h10" stroke="' + E + '" stroke-width="1.2"/>' + tail;
      case 'fork-slides':
        return head + '<path d="M56 24v88a24 24 0 0 0 48 0V24" fill="none" stroke="' + B + '" stroke-width="10" stroke-linecap="round"/>' +
          '<rect x="45" y="58" width="22" height="18" fill="' + E + '" fill-opacity=".28" stroke="' + E + '" stroke-width="1.6"/>' +
          '<rect x="93" y="86" width="22" height="18" fill="' + E + '" fill-opacity=".28" stroke="' + E + '" stroke-width="1.6"/>' +
          '<path d="M80 136v36" stroke="' + B + '" stroke-width="9" stroke-linecap="round"/>' +
          '<path d="M56 130h48" stroke="' + M + '" stroke-width="1" stroke-dasharray="3 4"/>' + tail;
      case 'fork-ref':
        return head + '<path d="M64 40v62a16 16 0 0 0 32 0V40" fill="none" stroke="' + B + '" stroke-width="7" stroke-linecap="round"/>' +
          '<path d="M80 118v26" stroke="' + B + '" stroke-width="7" stroke-linecap="round"/>' +
          '<rect x="56" y="144" width="48" height="14" fill="' + B + '" fill-opacity=".2" stroke="' + B + '" stroke-width="2"/>' +
          '<path d="M70 40h6M84 40h6" stroke="' + E + '" stroke-width="1.6"/>' +
          '<path d="M42 151h14M104 151h14" stroke="' + M + '" stroke-width="1"/>' + tail;
      case 'fork-clamp':
        return head + '<path d="M40 50h38v30H58v40h20v30H40Z" fill="' + B + '" fill-opacity=".28" stroke="' + B + '" stroke-width="2.4" stroke-linejoin="round"/>' +
          '<rect x="90" y="56" width="10" height="36" fill="' + B + '" fill-opacity=".3" stroke="' + B + '" stroke-width="1.8"/>' +
          '<circle cx="104" cy="110" r="14" fill="none" stroke="' + B + '" stroke-width="2.4"/>' +
          '<path d="M96 110h16M104 102v16" stroke="' + E + '" stroke-width="1.6"/>' +
          '<path d="M58 96h20" stroke="' + M + '" stroke-width="1" stroke-dasharray="3 3"/>' + tail;
      default:
        return head + '<circle cx="80" cy="100" r="40" stroke="' + B + '" stroke-width="2" fill="none"/>' + tail;
    }
  }
  var BRONZE2 = '#9FB0C4';

  var PARTS = [
    { id: 'rib-a', name: 'Rib A', group: 'rib', groupName: 'Ribs', mass: 18, lip: 1860, material: 'CuSn22', tuning: 'static component', desc: 'A straight rib carried from shoulder to soundbow, 24 mm proud of the waist. Used above 1.2 m where the waist needs stiffness without adding mass.' },
    { id: 'rib-b', name: 'Rib B', group: 'rib', groupName: 'Ribs', mass: 24, lip: 2140, material: 'CuSn22', tuning: 'static component', desc: 'A shouldered rib that follows the curl of the shoulder and dies out 80 mm above the soundbow. Our default for bourdon profiles.' },
    { id: 'rib-c', name: 'Rib C', group: 'rib', groupName: 'Ribs', mass: 16, lip: 1240, material: 'CuSn22', tuning: 'static component', desc: 'Long, shallow rib for narrow waists. Raises tierce stiffness by four percent and leaves the hum almost untouched.' },
    { id: 'rib-d', name: 'Rib D', group: 'rib', groupName: 'Ribs', mass: 31, lip: 1680, material: 'CuSn22', tuning: 'static component', desc: 'Carries the rib through the soundbow and into the lip, where the bending moment is highest. Cast on the outside face only.' },
    { id: 'yoke-plate', name: 'Yoke plate', group: 'yoke', groupName: 'Yokes', mass: 480, lip: 1860, material: 'S355 steel', tuning: 'swing 2.4 s', desc: 'Fabricated plate that carries the headstock and the clapper pivot. Two M36 anchor holes, one crown bore, machined flat to 0.2 mm.' },
    { id: 'headstock', name: 'Headstock', group: 'yoke', groupName: 'Yokes', mass: 620, lip: 2400, material: 'S355 steel', tuning: 'swing 2.8 s', desc: 'The beam a bell hangs from. Bearing blocks are set 12 mm clear of the bell shoulder so the crown can move without touching the frame.' },
    { id: 'trunnion', name: 'Trunnion', group: 'yoke', groupName: 'Yokes', mass: 74, lip: 0, material: 'G20Mn5 cast steel', tuning: 'bearing fit h7', desc: 'Turned shaft with a keyed collar. We press it cold at 90 kN and ream the bearing in place after hanging, never before.' },
    { id: 'crown-staple', name: 'Crown staple', group: 'yoke', groupName: 'Yokes', mass: 9.5, lip: 0, material: 'Stainless 316', tuning: 'cast-in', desc: 'Cast into the crown, not drilled through it. The loop is forged to 44 kN and inspected with dye penetrant before the bell leaves the pit.' },
    { id: 'pear-clapper', name: 'Pear clapper', group: 'clapper', groupName: 'Clappers', mass: 1180, lip: 1860, material: 'Cast iron', tuning: 'strike at 0.62 h', desc: 'The heavy clapper for a bourdon. The pear centre sits at 0.62 of the bell height, which keeps the strike on the thickest part of the soundbow.' },
    { id: 'ball-clapper', name: 'Ball clapper', group: 'clapper', groupName: 'Clappers', mass: 96, lip: 780, material: 'Cast iron', tuning: 'strike at 0.58 h', desc: 'A small ball clapper for chapels and handbells. The flange above the ball stops the clapper riding up the shaft on a long swing.' },
    { id: 'lentz-clapper', name: 'Lentz clapper', group: 'clapper', groupName: 'Clappers', mass: 240, lip: 1240, material: 'Cast iron', tuning: 'strike at 0.60 h', desc: 'A tapered wedge with a curved face, named after the pattern we copied in 1974. Brighter tierce than a pear of the same mass.' },
    { id: 'cylinder-clapper', name: 'Cylinder clapper', group: 'clapper', groupName: 'Clappers', mass: 410, lip: 1380, material: 'Cast iron', tuning: 'strike at 0.64 h', desc: 'A machined cylinder for clock chimes and carillons, where the clapper has to strike the same point three times a minute for a century.' },
    { id: 'fork-pair', name: 'Tuning fork pair', group: 'fork', groupName: 'Tuning forks', mass: 2.8, lip: 0, material: 'Spring steel', tuning: '440 Hz ±0.2 cents', desc: 'The pair we tune against: one fork at concert pitch, one a tempered fifth above. Both are re-certified each January against the workshop reference.' },
    { id: 'fork-slides', name: 'Fork with slides', group: 'fork', groupName: 'Tuning forks', mass: 3.4, lip: 0, material: 'Spring steel', tuning: '415 – 465 Hz', desc: 'Sliding weights let a tuner sweep the reference across a temperament without carrying a case of forks. Each slide is stamped with its mass.' },
    { id: 'fork-ref', name: 'Reference fork', group: 'fork', groupName: 'Tuning forks', mass: 0.9, lip: 0, material: 'Nickel-plated steel', tuning: '440 Hz master', desc: 'The workshop master, kept at 20 °C in a felt box. It leaves the box twice a year, for the calibration bench and the annual audit.' },
    { id: 'fork-clamp', name: 'Fork clamp', group: 'fork', groupName: 'Tuning forks', mass: 1.6, lip: 0, material: 'Brass', tuning: 'clamps stems', desc: 'Holds a fork by the stem, not the prongs. Clamping the prongs steals their amplitude and flattens the reading by up to six cents.' }
  ];

  var state = { group: 'all', q: '', lip: 0, mass: 6400, page: 1, pageSize: 6 };
  var grid = document.getElementById('parts-grid');
  var empty = document.getElementById('empty');
  var pager = document.getElementById('pager');
  var countEl = document.getElementById('result-count');
  var pageEl = document.getElementById('result-page');
  var pagesEl = document.getElementById('result-pages');
  var results = document.getElementById('results');
  var modal = document.getElementById('part-modal');
  var lastFocus = null;
  var skeletonTimer = null;

  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }

  function matches(p) {
    if (state.group !== 'all' && p.group !== state.group) return false;
    if (p.lip < state.lip) return false;
    if (p.mass > state.mass) return false;
    if (state.q) {
      var hay = (p.name + ' ' + p.groupName + ' ' + p.material + ' ' + p.desc).toLowerCase();
      if (hay.indexOf(state.q) === -1) return false;
    }
    return true;
  }

  function skeleton() {
    results.setAttribute('aria-busy', 'true');
    grid.innerHTML = '';
    for (var i = 0; i < 6; i++) {
      var d = document.createElement('div');
      d.className = 'sk sk--card';
      d.innerHTML = '<div class="sk sk__art"></div><div class="sk sk__line"></div><div class="sk sk__line sk__line--sm"></div>';
      grid.appendChild(d);
    }
    empty.hidden = true;
    pager.innerHTML = '';
  }

  function cards(list) {
    grid.innerHTML = '';
    list.forEach(function (p) {
      var b = document.createElement('button');
      b.className = 'part';
      b.type = 'button';
      b.setAttribute('data-id', p.id);
      b.innerHTML = '<span class="part__art">' + art(p.id) + '</span>' +
        '<span class="part__name">' + p.name + '</span>' +
        '<span class="part__meta"><span>' + (p.mass < 10 ? p.mass.toFixed(1) : fmt(p.mass)) + ' kg</span><span>' + (p.lip ? 'lip ' + fmt(p.lip) + ' mm' : 'fits any lip') + '</span></span>' +
        '<span class="part__go" aria-hidden="true"><svg><use href="#i-expand"/></svg></span>';
      b.addEventListener('click', function () { openModal(p); });
      grid.appendChild(b);
    });
  }

  function renderPager(totalPages) {
    pager.innerHTML = '';
    if (totalPages <= 1) return;
    var prev = document.createElement('button');
    prev.type = 'button';
    prev.setAttribute('aria-label', 'Previous page');
    prev.innerHTML = '<svg aria-hidden="true"><use href="#i-arrow-left"/></svg>';
    prev.disabled = state.page === 1;
    prev.addEventListener('click', function () { go(state.page - 1); });
    pager.appendChild(prev);
    for (var i = 1; i <= totalPages; i++) {
      (function (n) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = String(n);
        b.setAttribute('aria-label', 'Page ' + n);
        if (n === state.page) b.setAttribute('aria-current', 'page');
        b.addEventListener('click', function () { go(n); });
        pager.appendChild(b);
      })(i);
    }
    var next = document.createElement('button');
    next.type = 'button';
    next.setAttribute('aria-label', 'Next page');
    next.innerHTML = '<svg aria-hidden="true"><use href="#i-arrow"/></svg>';
    next.disabled = state.page === totalPages;
    next.addEventListener('click', function () { go(state.page + 1); });
    pager.appendChild(next);
  }

  function render() {
    var list = PARTS.filter(matches);
    var totalPages = Math.max(1, Math.ceil(list.length / state.pageSize));
    if (state.page > totalPages) state.page = totalPages;
    var pageItems = list.slice((state.page - 1) * state.pageSize, state.page * state.pageSize);
    results.setAttribute('aria-busy', 'false');
    countEl.textContent = String(list.length);
    pageEl.textContent = String(state.page);
    pagesEl.textContent = String(totalPages);
    if (!list.length) {
      grid.innerHTML = '';
      empty.hidden = false;
      pager.innerHTML = '';
      empty.querySelector('h3').textContent = 'No parts match that';
      return;
    }
    empty.hidden = true;
    cards(pageItems);
    renderPager(totalPages);
  }

  function go(n) {
    var list = PARTS.filter(matches);
    var totalPages = Math.max(1, Math.ceil(list.length / state.pageSize));
    state.page = Math.max(1, Math.min(totalPages, n));
    skeleton();
    window.setTimeout(render, 220);
    var top = document.querySelector('.toolbar').getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: top, behavior: window.MB && window.MB.reduce ? 'auto' : 'smooth' });
  }

  var searchInput = document.getElementById('part-search');
  var searchTimer = null;
  searchInput.addEventListener('input', function () {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(function () {
      state.q = searchInput.value.trim().toLowerCase();
      state.page = 1;
      skeleton();
      window.setTimeout(render, 180);
    }, 170);
  });

  var chips = document.querySelectorAll('[data-chip]');
  for (var i = 0; i < chips.length; i++) {
    chips[i].addEventListener('click', function (e) {
      var btn = e.currentTarget;
      state.group = btn.getAttribute('data-chip');
      state.page = 1;
      for (var j = 0; j < chips.length; j++) chips[j].setAttribute('aria-pressed', chips[j] === btn ? 'true' : 'false');
      skeleton();
      window.setTimeout(render, 200);
    });
  }

  var lipInput = document.getElementById('f-lip');
  var massInput = document.getElementById('f-mass');
  var lipOut = document.getElementById('f-lip-out');
  var massOut = document.getElementById('f-mass-out');
  function paintRanges() {
    state.lip = Number(lipInput.value);
    state.mass = Number(massInput.value);
    lipOut.textContent = fmt(state.lip) + ' mm';
    massOut.textContent = fmt(state.mass) + ' kg';
    state.page = 1;
    render();
  }
  lipInput.addEventListener('input', paintRanges);
  massInput.addEventListener('input', paintRanges);

  document.getElementById('clear-filters').addEventListener('click', function () {
    state.group = 'all'; state.q = ''; state.lip = 0; state.mass = 6400; state.page = 1;
    searchInput.value = '';
    lipInput.value = '0';
    massInput.value = '6400';
    for (var j = 0; j < chips.length; j++) chips[j].setAttribute('aria-pressed', chips[j].getAttribute('data-chip') === 'all' ? 'true' : 'false');
    lipOut.textContent = '0 mm';
    massOut.textContent = '6 400 kg';
    skeleton();
    window.setTimeout(render, 200);
  });

  /* ---------- modal / bottom sheet ---------- */
  function openModal(p) {
    lastFocus = document.activeElement;
    document.getElementById('modal-art').innerHTML = art(p.id);
    document.getElementById('modal-group').textContent = p.groupName;
    document.getElementById('modal-title').textContent = p.name;
    document.getElementById('modal-desc').textContent = p.desc;
    document.getElementById('modal-specs').innerHTML =
      '<div><dt>Mass</dt><dd>' + (p.mass < 10 ? p.mass.toFixed(1) : fmt(p.mass)) + ' kg</dd></div>' +
      '<div><dt>Lip served</dt><dd>' + (p.lip ? fmt(p.lip) + ' mm' : 'any') + '</dd></div>' +
      '<div><dt>Material</dt><dd>' + p.material + '</dd></div>' +
      '<div><dt>Tuning</dt><dd>' + p.tuning + '</dd></div>';
    var add = document.getElementById('modal-add');
    add.textContent = 'Add to commission';
    add.disabled = false;
    add.setAttribute('data-id', p.id);
    add.setAttribute('data-name', p.name);
    modal.hidden = false;
    document.body.dataset.locked = 'true';
    window.setTimeout(function () { document.querySelector('.modal__close').focus({ preventScroll: true }); }, 30);
  }
  function closeModal() {
    modal.hidden = true;
    document.body.dataset.locked = 'false';
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  modal.addEventListener('click', function (e) {
    if (e.target.closest('[data-modal-close]')) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (modal.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key !== 'Tab') return;
    var items = modal.querySelectorAll('button, a[href]');
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- draft ---------- */
  function draft() {
    try { return JSON.parse(sessionStorage.getItem('mb-draft') || '[]'); } catch (err) { return []; }
  }
  function paintDraft() {
    var d = draft();
    var note = document.getElementById('draft-note');
    if (!note) return;
    if (d.length) {
      document.getElementById('draft-text').textContent = d.length + (d.length === 1 ? ' part' : ' parts') + ' in your commission draft';
      note.setAttribute('data-show', 'true');
    } else {
      note.setAttribute('data-show', 'false');
    }
  }
  document.getElementById('modal-add').addEventListener('click', function (e) {
    var btn = e.currentTarget;
    var id = btn.getAttribute('data-id');
    var name = btn.getAttribute('data-name');
    var d = draft();
    if (d.indexOf(id) === -1) d.push(id);
    try { sessionStorage.setItem('mb-draft', JSON.stringify(d)); } catch (err) {}
    paintDraft();
    btn.textContent = 'Added';
    btn.disabled = true;
    if (window.MBToast) window.MBToast(name + ' added to draft', 'Draft keeps ' + d.length + ' part' + (d.length === 1 ? '' : 's') + ' · no order placed');
  });

  /* ---------- boot ---------- */
  skeleton();
  paintDraft();
  window.setTimeout(render, 560);
})();
