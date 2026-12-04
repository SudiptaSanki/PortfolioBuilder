/* Lindqvist Glass — interactions.
   1. Plate lightbox for the register and case files.
   2. Build-up explorer: ply-by-ply sections, drawn as flat SVG.
   3. Enquiry form validation with an on-page confirmation.
   No audio, no tracking, nothing leaves the page. */

/* ---------------- lightbox ---------------- */
(function () {
  var box = document.getElementById('lightbox');
  if (!box) return;
  var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
  var img = document.getElementById('lb-img');
  var cap = document.getElementById('lb-cap');
  var count = document.getElementById('lb-count');
  var current = 0, lastFocus = null;

  function render() {
    var t = triggers[current];
    img.src = t.getAttribute('data-full');
    var inner = t.tagName === 'IMG' ? t : t.querySelector('img');
    img.alt = inner ? inner.alt : '';
    cap.textContent = t.getAttribute('data-cap') || '';
    count.textContent = 'PLATE ' + (current + 1) + ' / ' + triggers.length;
  }
  function open(i, el) {
    current = i; lastFocus = el || document.activeElement;
    render(); box.classList.add('open');
    document.getElementById('lb-close').focus();
    document.body.style.overflow = 'hidden';
  }
  function close() {
    box.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  function step(d) {
    current = (current + d + triggers.length) % triggers.length;
    render();
  }
  triggers.forEach(function (t, i) {
    t.addEventListener('click', function () { open(i, t); });
  });
  document.getElementById('lb-close').addEventListener('click', close);
  document.getElementById('lb-prev').addEventListener('click', function () { step(-1); });
  document.getElementById('lb-next').addEventListener('click', function () { step(1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
})();

/* ---------------- build-up explorer ---------------- */
(function () {
  var panel = document.getElementById('exp-panel');
  if (!panel) return;

  var DATA = {
    balustrade: {
      name: 'Frameless balustrade',
      tot: 'Overall 21.5 mm · ionoplast laminate',
      cap: 'Section through the pane; ply thicknesses exaggerated so the interlayer can be seen. The continuous handrail is part of the system — it carries the load if both plies ever fail together.',
      layers: [
        { label: '10 TOUGHENED', mm: '10', kind: 'glass', h: 34 },
        { label: '1.52 IONOPLAST', mm: '1.52', kind: 'inter', h: 8 },
        { label: '10 TOUGHENED', mm: '10', kind: 'glass', h: 34 }
      ],
      spec: [
        ['Overall thickness', '21.5 mm'],
        ['Weight', '50 kg/m²'],
        ['Fixing', 'Base channel, clamped'],
        ['Handrail', 'Stainless, continuous'],
        ['Governing case', 'One ply broken, barrier stands']
      ],
      check: 'With one ply broken, the stiff ionoplast keeps the remaining ply upright and the barrier at full height under its design load — proven on the load-tested mock-up, not assumed from the brochure.'
    },
    stair: {
      name: 'Stair tread',
      tot: 'Overall ≈ 39 mm · three-ply laminate',
      cap: 'Section through a tread. The top ply is sacrificial: it takes the wear and the dropped objects, and it is the only ply the strength calculation ignores.',
      layers: [
        { label: '12 TOUGHENED · SACRIFICIAL', mm: '12', kind: 'sacr', h: 38 },
        { label: '1.52 IONOPLAST', mm: '1.52', kind: 'inter', h: 8 },
        { label: '12 TOUGHENED', mm: '12', kind: 'glass', h: 38 },
        { label: '1.52 IONOPLAST', mm: '1.52', kind: 'inter', h: 8 },
        { label: '12 TOUGHENED', mm: '12', kind: 'glass', h: 38 }
      ],
      spec: [
        ['Overall thickness', '≈ 39 mm'],
        ['Weight', '90 kg/m²'],
        ['Clear span', 'Up to 1 200 mm, per project'],
        ['Top surface', 'Anti-slip frit, fired in'],
        ['Support', 'Steel stringer, neoprene strips']
      ],
      check: 'If the sacrificial ply cracks, the two plies below still carry the full design load. The tread stays in service while a replacement top ply is made — five weeks, from the pane register.'
    },
    facade: {
      name: 'Façade unit (DGU)',
      tot: 'Unit ≈ 39.5 mm · sealed double-glazed unit',
      cap: 'Section through a unitised façade pane: heat-soaked toughened outer leaf with frit and low-e coating, argon cavity, laminated inner leaf. The laminate faces the room — that is deliberate.',
      layers: [
        { label: '10 TOUGHENED · HEAT-SOAKED', mm: '10', kind: 'glass', h: 32 },
        { label: '16 ARGON CAVITY', mm: '16', kind: 'air', h: 30 },
        { label: '6 HEAT-STRENGTHENED', mm: '6', kind: 'glass', h: 22 },
        { label: '1.52 PVB', mm: '1.52', kind: 'inter', h: 8 },
        { label: '6 HEAT-STRENGTHENED', mm: '6', kind: 'glass', h: 22 }
      ],
      spec: [
        ['Unit thickness', '≈ 39.5 mm'],
        ['Centre-pane U-value', '1.1 W/m²K, typical'],
        ['Heat soak', 'Outer ply, BS EN 14179'],
        ['Solar control', 'Ceramic frit, fired in'],
        ['Replacement', 'Designated panes, from inside']
      ],
      check: 'If the outer ply breaks, the laminated inner leaf keeps the opening weather-tight and guarded until the unit is swapped from attic stock. The failure becomes an inconvenience, not an emergency.'
    },
    rooflight: {
      name: 'Walk-on rooflight',
      tot: 'Overall ≈ 34.5 mm · three-ply laminate',
      cap: 'Section through a walk-on panel in an atrium maintenance lane. Overhead glass is always laminated: a broken ply stays in the frame instead of arriving on the floor below.',
      layers: [
        { label: '10 TOUGHENED · SACRIFICIAL', mm: '10', kind: 'sacr', h: 34 },
        { label: '1.52 IONOPLAST', mm: '1.52', kind: 'inter', h: 8 },
        { label: '10 TOUGHENED', mm: '10', kind: 'glass', h: 34 },
        { label: '1.52 IONOPLAST', mm: '1.52', kind: 'inter', h: 8 },
        { label: '10 TOUGHENED', mm: '10', kind: 'glass', h: 34 }
      ],
      spec: [
        ['Overall thickness', '≈ 34.5 mm'],
        ['Weight', '75 kg/m²'],
        ['Support', 'Four edges, steel frame'],
        ['Surface', 'Anti-slip frit bands'],
        ['Access', 'Marked maintenance lanes only']
      ],
      check: 'Designed for a person plus tools on its worst day: top ply broken, the two plies below carry the load and the panel stays in its frame. The lane is marked on the glass and recorded in the register.'
    }
  };

  var svg = document.getElementById('exp-svg');
  var capEl = document.getElementById('exp-cap');
  var nameEl = document.getElementById('exp-name');
  var totEl = document.getElementById('exp-tot');
  var listEl = document.getElementById('exp-list');
  var checkEl = document.getElementById('exp-check');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.exp-tabs [role="tab"]'));

  var FILL = { glass: '#dde3da', inter: '#1f5f54', air: '#f6f4ee', sacr: '#c9d2c6' };

  function draw(key) {
    var d = DATA[key];
    var totalH = d.layers.reduce(function (s, l) { return s + l.h; }, 0);
    var y = (210 - totalH) / 2, parts = [];
    parts.push('<defs><pattern id="hatch" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#c9d2c6"/><line x1="0" y1="0" x2="0" y2="7" stroke="#1f5f54" stroke-width="1.4"/></pattern></defs>');
    d.layers.forEach(function (l) {
      var fill = l.kind === 'sacr' ? 'url(#hatch)' : FILL[l.kind];
      var dash = l.kind === 'air' ? ' stroke-dasharray="5 4"' : '';
      parts.push('<rect x="172" y="' + y + '" width="168" height="' + l.h + '" fill="' + fill + '" stroke="#191c1e" stroke-width="1.4"' + dash + '/>');
      parts.push('<text x="164" y="' + (y + l.h / 2 + 4) + '" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" fill="#191c1e">' + l.label + '</text>');
      parts.push('<text x="350" y="' + (y + l.h / 2 + 4) + '" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#454b50">' + l.mm + '</text>');
      y += l.h;
    });
    var y0 = (210 - totalH) / 2, y1 = y0 + totalH;
    parts.push('<line x1="398" y1="' + y0 + '" x2="398" y2="' + y1 + '" stroke="#191c1e" stroke-width="1.2"/>');
    parts.push('<line x1="392" y1="' + y0 + '" x2="404" y2="' + y0 + '" stroke="#191c1e" stroke-width="1.2"/>');
    parts.push('<line x1="392" y1="' + y1 + '" x2="404" y2="' + y1 + '" stroke="#191c1e" stroke-width="1.2"/>');
    parts.push('<text x="412" y="' + ((y0 + y1) / 2) + '" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#191c1e" transform="rotate(-90 412 ' + ((y0 + y1) / 2) + ')" text-anchor="middle">' + d.tot.split('·')[0].replace('Overall ', '').replace('Unit ', '') + '</text>');
    svg.innerHTML = parts.join('');
    capEl.textContent = d.cap;
    nameEl.textContent = d.name;
    totEl.textContent = d.tot;
    listEl.innerHTML = d.spec.map(function (r) {
      return '<li><span>' + r[0] + '</span><span>' + r[1] + '</span></li>';
    }).join('');
    checkEl.textContent = d.check;
    panel.setAttribute('aria-labelledby', 'tab-' + key);
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab); });
    tab.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var d = e.key === 'ArrowRight' ? 1 : -1;
      var next = tabs[(i + d + tabs.length) % tabs.length];
      select(next); next.focus();
    });
  });
  function select(tab) {
    tabs.forEach(function (t) { t.setAttribute('aria-selected', t === tab ? 'true' : 'false'); });
    draw(tab.getAttribute('data-buildup'));
  }
  draw('balustrade');
})();

/* ---------------- enquiry form ---------------- */
(function () {
  var form = document.getElementById('enquiry-form');
  if (!form) return;
  var confirm = document.getElementById('confirm');

  var fields = [
    { wrap: 'f-name', input: 'in-name', ok: function (v) { return v.trim().length > 1; } },
    { wrap: 'f-email', input: 'in-email', ok: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); } },
    { wrap: 'f-type', input: 'in-type', ok: function (v) { return v !== ''; } },
    { wrap: 'f-msg', input: 'in-msg', ok: function (v) { return v.trim().length >= 10; } }
  ];
  fields.forEach(function (f) {
    var input = document.getElementById(f.input);
    input.addEventListener('input', function () {
      document.getElementById(f.wrap).classList.remove('invalid');
      input.removeAttribute('aria-invalid');
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var firstBad = null;
    fields.forEach(function (f) {
      var input = document.getElementById(f.input);
      var good = f.ok(input.value);
      document.getElementById(f.wrap).classList.toggle('invalid', !good);
      if (!good) { input.setAttribute('aria-invalid', 'true'); if (!firstBad) firstBad = input; }
    });
    if (firstBad) { firstBad.focus(); return; }
    var name = document.getElementById('in-name').value.trim().split(' ')[0];
    var type = document.getElementById('in-type').value;
    var ref = 'LG-2026-' + (100 + Math.floor(Math.random() * 900));
    document.getElementById('confirm-text').textContent =
      'Thank you, ' + name + '. Your enquiry has been recorded with the details above. ' +
      'In the live practice you would receive a reply within two working days, with questions or a visit date.';
    document.getElementById('confirm-ref').textContent = 'REF ' + ref + ' · TYPE — ' + type.toUpperCase();
    form.classList.add('sent');
    confirm.classList.add('show');
    confirm.setAttribute('tabindex', '-1');
    confirm.focus();
  });

  document.getElementById('confirm-reset').addEventListener('click', function () {
    form.reset();
    form.classList.remove('sent');
    confirm.classList.remove('show');
    document.getElementById('in-name').focus();
  });
})();
