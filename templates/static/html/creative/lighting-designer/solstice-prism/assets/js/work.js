/* Solstice Prism — work archive: procedural optical artwork, glass loupe,
   slab/ledger view switch, filters and the case drawer. */
(function () {
  'use strict';

  var PAL = {
    glacier: '#E6F2F4',
    ice: '#D5E8EC',
    paper: '#F5FAFB',
    slate: '#0F292E',
    marine: '#183C43',
    cobalt: '#2D4FE8',
    chartreuse: '#D2F800',
    pale: '#BFD6DB',
    duskBlue: '#8FA6E8'
  };

  function wavePath(baseline, amp, period, shift, width) {
    var d = 'M -40 ' + baseline;
    for (var x = -40; x <= width + 40; x += 16) {
      var y = baseline + Math.sin((x + shift) / period) * amp + Math.sin((x + shift * 0.4) / (period * 2.7)) * amp * 0.4;
      d += ' L ' + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    return d;
  }

  var ART = {
    1: function () {
      var rings = '';
      [56, 92, 128, 164, 200, 236, 272].forEach(function (r, i) {
        rings += '<circle cx="520" cy="248" r="' + r + '" fill="none" stroke="' + PAL.slate + '" stroke-opacity="' + (0.5 - i * 0.06).toFixed(2) + '" stroke-width="1"/>';
      });
      var ticks = '';
      for (var a = 0; a < 12; a += 1) {
        var angle = (a / 12) * Math.PI * 2;
        var x1 = 520 + Math.cos(angle) * 288;
        var y1 = 248 + Math.sin(angle) * 288;
        var x2 = 520 + Math.cos(angle) * 302;
        var y2 = 248 + Math.sin(angle) * 302;
        ticks += '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" stroke="' + PAL.slate + '" stroke-opacity=".35"/>';
      }
      return '<svg viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<defs><radialGradient id="a1g" cx="0.62" cy="0.42" r="0.62">' +
        '<stop offset="0" stop-color="#F0FAFB"/><stop offset="0.58" stop-color="' + PAL.glacier + '"/><stop offset="1" stop-color="' + PAL.ice + '"/></radialGradient></defs>' +
        '<rect width="800" height="560" fill="url(#a1g)"/>' +
        rings + ticks +
        '<path d="M520 248 L806 96" stroke="' + PAL.slate + '" stroke-opacity=".2"/>' +
        '<path d="M520 248 L214 576" stroke="' + PAL.slate + '" stroke-opacity=".12"/>' +
        '<path d="M398 186A140 140 0 0 1 622 158" fill="none" stroke="' + PAL.cobalt + '" stroke-width="2"/>' +
        '<path d="M340 248A180 180 0 0 1 512 76" fill="none" stroke="' + PAL.chartreuse + '" stroke-width="7"/>' +
        '<circle cx="520" cy="248" r="5" fill="' + PAL.slate + '"/>' +
        '</svg>';
    },

    2: function () {
      return '<svg viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<defs><linearGradient id="a2g" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="' + PAL.marine + '"/><stop offset="1" stop-color="#0B2126"/></linearGradient></defs>' +
        '<rect width="800" height="560" fill="url(#a2g)"/>' +
        '<circle cx="180" cy="470" r="330" fill="' + PAL.marine + '" fill-opacity=".55"/>' +
        '<circle cx="180" cy="470" r="330" fill="none" stroke="' + PAL.pale + '" stroke-opacity=".14"/>' +
        '<g stroke-linecap="round">' +
        '<path d="M296 338L820 92" stroke="' + PAL.duskBlue + '" stroke-width="10" stroke-opacity=".55"/>' +
        '<path d="M296 338L820 182" stroke="' + PAL.ice + '" stroke-width="8" stroke-opacity=".5"/>' +
        '<path d="M296 338L820 282" stroke="' + PAL.chartreuse + '" stroke-width="7" stroke-opacity=".9"/>' +
        '<path d="M296 338L820 382" stroke="' + PAL.cobalt + '" stroke-width="8" stroke-opacity=".7"/>' +
        '<path d="M296 338L820 486" stroke="' + PAL.paper + '" stroke-width="6" stroke-opacity=".4"/>' +
        '</g>' +
        '<path d="M296 82L474 452L60 452Z" fill="' + PAL.ice + '" fill-opacity=".08" stroke="' + PAL.paper + '" stroke-opacity=".45" stroke-width="1.4"/>' +
        '<path d="M296 82L180 452" stroke="' + PAL.paper + '" stroke-opacity=".18"/>' +
        '<path d="M0 486h800" stroke="' + PAL.pale + '" stroke-opacity=".25"/>' +
        '</svg>';
    },

    3: function () {
      var rays = '';
      [196, 224, 252, 280, 308, 336, 364].forEach(function (y) {
        rays += '<path d="M-20 ' + y + 'H292" stroke="' + PAL.marine + '" stroke-opacity=".35"/>';
        rays += '<path d="M560 280L820 ' + (y < 280 ? y - 90 : y + 90) + '" stroke="' + PAL.marine + '" stroke-opacity=".22"/>';
      });
      return '<svg viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<defs><linearGradient id="a3g" x1="0" y1="0" x2="1" y2="0">' +
        '<stop offset="0" stop-color="' + PAL.paper + '"/><stop offset="1" stop-color="' + PAL.ice + '"/></linearGradient></defs>' +
        '<rect width="800" height="560" fill="url(#a3g)"/>' +
        '<path d="M0 280h800" stroke="' + PAL.slate + '" stroke-opacity=".14" stroke-dasharray="2 8"/>' +
        '<g fill="none">' + rays + '</g>' +
        '<path d="M332 118C392 196 392 364 332 442C272 364 272 196 332 118Z" fill="' + PAL.glacier + '" fill-opacity=".55" stroke="' + PAL.slate + '" stroke-opacity=".4" stroke-width="1.4"/>' +
        '<path d="M338 160C374 214 374 346 338 400" fill="none" stroke="' + PAL.paper + '" stroke-opacity=".9" stroke-width="2"/>' +
        '<circle cx="560" cy="280" r="30" fill="none" stroke="' + PAL.chartreuse + '" stroke-width="7"/>' +
        '<circle cx="560" cy="280" r="52" fill="none" stroke="' + PAL.chartreuse + '" stroke-opacity=".35" stroke-width="1"/>' +
        '<circle cx="560" cy="280" r="3.5" fill="' + PAL.slate + '"/>' +
        '<path d="M560 280h240" stroke="' + PAL.slate + '" stroke-opacity=".18" stroke-dasharray="1 7"/>' +
        '</svg>';
    },

    4: function () {
      return '<svg viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<defs>' +
        '<radialGradient id="a4a" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="' + PAL.chartreuse + '" stop-opacity=".85"/><stop offset="1" stop-color="' + PAL.chartreuse + '" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="a4b" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="' + PAL.cobalt + '" stop-opacity=".9"/><stop offset="1" stop-color="' + PAL.cobalt + '" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="a4c" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="' + PAL.ice + '" stop-opacity=".8"/><stop offset="1" stop-color="' + PAL.ice + '" stop-opacity="0"/></radialGradient>' +
        '</defs>' +
        '<rect width="800" height="560" fill="' + PAL.slate + '"/>' +
        '<g style="mix-blend-mode:screen">' +
        '<circle cx="286" cy="232" r="250" fill="url(#a4a)"/>' +
        '<circle cx="534" cy="340" r="220" fill="url(#a4b)"/>' +
        '<circle cx="664" cy="160" r="150" fill="url(#a4c)"/>' +
        '</g>' +
        '<circle cx="534" cy="340" r="246" fill="none" stroke="' + PAL.chartreuse + '" stroke-opacity=".5" stroke-width="1.4"/>' +
        '<circle cx="534" cy="340" r="286" fill="none" stroke="' + PAL.pale + '" stroke-opacity=".2"/>' +
        '<g stroke="' + PAL.paper + '" stroke-opacity=".14">' +
        '<path d="M60 560L420 0"/><path d="M150 560L510 0"/><path d="M640 560L820 180"/>' +
        '</g>' +
        '</svg>';
    },

    5: function () {
      return '<svg viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<rect width="800" height="560" fill="' + PAL.ice + '"/>' +
        '<g transform="translate(400 280) rotate(-20)">' +
        '<ellipse rx="330" ry="128" fill="none" stroke="' + PAL.slate + '" stroke-opacity=".16"/>' +
        '<ellipse rx="282" ry="108" fill="none" stroke="' + PAL.slate + '" stroke-opacity=".2"/>' +
        '<ellipse rx="234" ry="88" fill="none" stroke="' + PAL.slate + '" stroke-opacity=".26"/>' +
        '<ellipse rx="186" ry="68" fill="none" stroke="' + PAL.slate + '" stroke-opacity=".34"/>' +
        '<ellipse rx="138" ry="50" fill="none" stroke="' + PAL.cobalt + '" stroke-width="1.6"/>' +
        '<ellipse rx="92" ry="32" fill="none" stroke="' + PAL.cobalt + '" stroke-opacity=".5"/>' +
        '<ellipse rx="46" ry="15" fill="' + PAL.chartreuse + '"/>' +
        '</g>' +
        '<path d="M-20 512L820 512" stroke="' + PAL.slate + '" stroke-opacity=".12"/>' +
        '<g fill="' + PAL.slate + '">' +
        [0, 1, 2, 3, 4].map(function (i) { return '<circle cx="' + (84 + i * 12) + '" cy="536" r="1.6" fill-opacity=".45"/>'; }).join('') +
        '</g>' +
        '</svg>';
    },

    6: function () {
      var lines = '';
      for (var i = 0; i < 26; i += 1) {
        var base = 130 + i * 14;
        lines += '<path d="' + wavePath(base, 14 + i * 0.7, 190 + i * 4, i * 42, 800) + '" fill="none" stroke="' + (i === 13 ? PAL.chartreuse : PAL.ice) + '" stroke-opacity="' + (i === 13 ? 0.95 : 0.16 + (i % 4) * 0.04) + '" stroke-width="' + (i === 13 ? 2 : 1) + '"/>';
      }
      return '<svg viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<rect width="800" height="560" fill="' + PAL.marine + '"/>' +
        '<path d="M0 470h800" stroke="' + PAL.pale + '" stroke-opacity=".18"/>' +
        '<g>' + lines + '</g>' +
        '<circle cx="642" cy="128" r="7" fill="' + PAL.chartreuse + '"/>' +
        '<circle cx="642" cy="128" r="22" fill="none" stroke="' + PAL.chartreuse + '" stroke-opacity=".3"/>' +
        '<path d="M642 128V40" stroke="' + PAL.chartreuse + '" stroke-opacity=".35" stroke-dasharray="2 6"/>' +
        '</svg>';
    },

    7: function () {
      var grid = '';
      for (var i = 0; i <= 12; i += 1) {
        var x = i / 12 * 800;
        grid += '<path d="M' + x.toFixed(1) + ' 0L' + (400 + (x - 400) * 0.34).toFixed(1) + ' 560" stroke="' + PAL.cobalt + '" stroke-opacity="' + (0.05 + (i % 3 === 0 ? 0.14 : 0)) + '"/>';
      }
      for (var j = 1; j <= 9; j += 1) {
        var y = Math.pow(j / 9, 1.7) * 560;
        grid += '<path d="M0 ' + y.toFixed(1) + 'H800" stroke="' + PAL.cobalt + '" stroke-opacity="' + (0.06 + j * 0.012).toFixed(2) + '"/>';
      }
      return '<svg viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<rect width="800" height="560" fill="' + PAL.glacier + '"/>' +
        '<rect width="800" height="560" fill="' + PAL.paper + '" fill-opacity=".6"/>' +
        '<g fill="none">' + grid + '</g>' +
        '<rect x="86" y="392" width="230" height="14" fill="' + PAL.chartreuse + '"/>' +
        '<rect x="86" y="414" width="128" height="4" fill="' + PAL.slate + '" fill-opacity=".3"/>' +
        '<circle cx="604" cy="188" r="46" fill="none" stroke="' + PAL.slate + '" stroke-opacity=".25"/>' +
        '<circle cx="604" cy="188" r="4" fill="' + PAL.slate + '"/>' +
        '</svg>';
    },

    8: function () {
      var trails = [
        ['M-40 430C180 400 236 120 512 196S752 356 850 250', PAL.chartreuse, 2.6, 0.95],
        ['M-40 470C170 452 250 180 508 252S740 400 850 300', PAL.ice, 1.6, 0.4],
        ['M-40 512C160 496 268 240 500 306S720 442 850 348', PAL.cobalt, 1.8, 0.55],
        ['M-40 392C200 356 236 88 520 154S760 318 850 212', PAL.pale, 1.2, 0.3]
      ];
      var body = trails.map(function (trail) {
        return '<path d="' + trail[0] + '" fill="none" stroke="' + trail[1] + '" stroke-width="' + trail[2] + '" stroke-opacity="' + trail[3] + '" stroke-linecap="round"/>';
      }).join('');
      return '<svg viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<rect width="800" height="560" fill="' + PAL.slate + '"/>' +
        '<g style="mix-blend-mode:screen">' + body + '</g>' +
        '<circle cx="512" cy="196" r="104" fill="none" stroke="' + PAL.chartreuse + '" stroke-opacity=".16"/>' +
        '<circle cx="512" cy="196" r="152" fill="none" stroke="' + PAL.chartreuse + '" stroke-opacity=".08"/>' +
        '<path d="M0 500h800" stroke="' + PAL.pale + '" stroke-opacity=".18"/>' +
        '</svg>';
    }
  };

  function artFor(seed) {
    return (ART[seed] || ART[1])();
  }

  /* ---------- project data ---------- */
  var PROJECTS = {
    'aperture-atlas': {
      num: 1,
      title: 'Aperture Atlas',
      year: '2026',
      client: 'Halvorsen Collection',
      discipline: 'Interface',
      fps: '60 fps',
      window: 'Feb to May 2026',
      role: 'Design engineering, interface, archive tooling',
      brief: 'The collection holds 41,000 glass plate negatives, most of them photographed by people who never wrote down where they stood. The archive needed a screen that could hold a plate, its metadata and its uncertain geography without pretending the gaps were solved.',
      approach: 'We built the viewer around an aperture ring: one plate at a time, with neighbours at the edge of the frame. Disputed dates and places stay visible as open marks instead of being flattened into a single record. The index loads at 60 fps on a five-year-old laptop, which is the machine the reading room actually uses.',
      result: 'Cataloguers now move through 300 plates an hour, and every correction carries the name of the person who made it. The ring view replaced a table that had been the only way into the collection since 2009.',
      credits: [['Type', 'Switzer, Commit Mono'], ['Build', 'Static viewer, no framework'], ['Team', 'Ilse, Mateo, June']]
    },
    'tideglass': {
      num: 2,
      title: 'Tideglass',
      year: '2026',
      client: 'Vireo Marine Lab',
      discipline: 'Film',
      fps: '48 fps',
      window: 'Mar to May 2026',
      role: 'Direction, lens build, grade',
      brief: 'Vireo needed four minutes of film for a funding round, shot in the tidal tanks where they test seed lines. The tanks are lit by one skylight and a row of failing fluorescents, which is exactly why the lab wanted them filmed.',
      approach: 'We built a flooded lens rig from a 1960s enlarger barrel and a sealed glass sleeve, then shot at 48 fps so the water would not strobe when the film was cut for screens. The grade keeps the tank green rather than correcting it to blue.',
      result: 'The film opened the funding presentation and now runs at the lab entrance. Three of the shots are used in the lab\u2019s teaching material, with the rig notes published alongside them.',
      credits: [['Lens', 'Enlarger barrel, glass sleeve'], ['Grade', 'Cool print emulation'], ['Team', 'June, Raf']]
    },
    'lumen-fold': {
      num: 3,
      title: 'Lumen Fold',
      year: '2025',
      client: 'Fold Optics',
      discipline: 'Web',
      fps: '60 fps',
      window: 'Sep to Nov 2025',
      role: 'Site design, optical demo, motion',
      brief: 'Fold makes one anamorphic lens and wanted a launch page that could show what the glass does without a video file. Their previous site used a stock render that looked nothing like the real flare.',
      approach: 'The page runs a simplified ray trace in the browser. Visitors move the light source and see the flare change in response to the lens data Fold publishes in its spec sheet. Nothing on the page is a photograph of the product.',
      result: 'The demo became the most quoted part of the launch, and Fold now sends the page to rental houses before a trial. Load time stayed under 200 ms on a phone because the trace runs at half resolution and upscales.',
      credits: [['Trace', 'Canvas 2D, 7 rays'], ['Type', 'Switzer'], ['Team', 'Ilse, June']]
    },
    'cornea-index': {
      num: 5,
      title: 'Cornea Index',
      year: '2025',
      client: 'Verhoeven Eyewear',
      discipline: 'Identity',
      fps: '30 fps',
      window: 'Apr to Jul 2025',
      role: 'Motion identity, title system, guidelines',
      brief: 'A small eyewear house with eleven frame shapes and no consistent way to present them. Every season the catalogue restarted from a different grid, and the shop window changed with whoever was on shift.',
      approach: 'We derived one elliptical frame from the lens curve shared by all eleven shapes, then built a title system that opens and closes with that ellipse. The motion runs at 30 fps so the shop\u2019s media player can hold it without dropping frames.',
      result: 'The house now has one template for print, screen and window. The ellipse is cut into the shop\u2019s paper bags and appears at the start of every film they post.',
      credits: [['System', 'One ellipse, eleven crops'], ['Motion', '30 fps, 6 s loop'], ['Team', 'Raf, June']]
    },
    'north-sea-sessions': {
      num: 6,
      title: 'North Sea Sessions',
      year: '2025',
      client: 'Tidal Festival',
      discipline: 'Film',
      fps: '25 fps',
      window: 'May to Jun 2025',
      role: 'Direction, titles, edit',
      brief: 'Nine conversations recorded in a harbour warehouse over two days, with the tide audible through the floor. The festival wanted the recordings to feel like one evening rather than nine separate interviews.',
      approach: 'We cut to the tide table instead of a clock: each conversation starts when the water turns. Titles are set in the same size as the subtitles, so the films read as transcripts with faces.',
      result: 'The series ran online through the festival and once in the warehouse with the doors open. Two of the sessions are now used by the festival in its funding applications.',
      credits: [['Edit', 'Tide table structure'], ['Sound', 'Location, no overdub'], ['Team', 'June, Raf']]
    },
    'sunstruck': {
      num: 4,
      title: 'Sunstruck',
      year: '2024',
      client: 'Kade Science Centre',
      discipline: 'Spatial',
      fps: '60 fps',
      window: 'Jun to Sep 2024',
      role: 'Concept, projection design, build',
      brief: 'A room with no objects in it, where the light on the floor behaves like light through moving water. The centre wanted children to chase something they could not catch.',
      approach: 'Two projectors throw a caustic field computed at 60 fps onto a sand-coloured floor. The field reacts to footsteps through a pressure mat, so the light pulls away and closes behind you. We tested the piece with 200 schoolchildren before opening.',
      result: 'The room runs eight hours a day and has needed one lamp replacement in two years. It is now the first stop on the centre\u2019s permanent tour.',
      credits: [['Projection', '2 × 6,000 lumen'], ['Field', 'Canvas 2D, 60 fps'], ['Team', 'Ilse, Mateo, Raf']]
    },
    'quartz-ledger': {
      num: 7,
      title: 'Quartz Ledger',
      year: '2024',
      client: 'Quartz Instruments',
      discipline: 'Web',
      fps: '60 fps',
      window: 'Feb to Apr 2024',
      role: 'Product configurator, design system',
      brief: 'Quartz sells measurement benches built to order. The sales team configured each one by email and lost a week to every quote.',
      approach: 'A configurator that shows the bench from the same angle as the assembly drawing, with each option changing the drawing rather than a photograph. Prices update in place; the PDF that goes to the customer is generated from the same data.',
      result: 'Quotes leave the building in an hour instead of a week. The drawing library is now maintained by Quartz\u2019s own engineers.',
      credits: [['Configurator', 'Vanilla JS, SVG'], ['PDF', 'Generated from spec'], ['Team', 'Mateo, Ilse']]
    },
    'paleglass': {
      num: 8,
      title: 'Paleglass',
      year: '2024',
      client: 'Paleglass, a film by Ada Nunes',
      discipline: 'Film',
      fps: '24 fps',
      window: 'Jan to Mar 2024',
      role: 'Title sequence, optical plates',
      brief: 'A documentary about the last glassblowers working in a town that used to make lenses for lighthouses. Nunes wanted a title sequence that grew out of the furnace, not a typographic overlay.',
      approach: 'We shot the titles through the same glass the subjects work with, at 24 fps, then cut the type into the cooling glass as it moved. No digital type was used; the letters are glass.',
      result: 'The sequence opened the film at three festivals and is the version Nunes uses for every screening. The outtakes became the film\u2019s poster.',
      credits: [['Titles', 'Cut glass, in camera'], ['Format', '24 fps, 2.39:1'], ['Team', 'June, Raf']]
    }
  };

  var ORDER = ['aperture-atlas', 'tideglass', 'lumen-fold', 'cornea-index', 'north-sea-sessions', 'sunstruck', 'quartz-ledger', 'paleglass'];

  /* ---------- render artwork ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.slab-visual[data-art]'), function (visual) {
    var holder = visual.querySelector('.slab-art');
    if (!holder) return;
    holder.innerHTML = artFor(parseInt(visual.getAttribute('data-art'), 10));
  });

  /* ---------- glass loupe ---------- */
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  Array.prototype.forEach.call(document.querySelectorAll('.slab-visual'), function (visual) {
    var artEl = visual.querySelector('.slab-art');
    if (!artEl || !artEl.firstElementChild) return;
    var loupe = document.createElement('div');
    loupe.className = 'loupe';
    var inner = document.createElement('div');
    inner.className = 'loupe-inner';
    inner.appendChild(artEl.firstElementChild.cloneNode(true));
    loupe.appendChild(inner);
    loupe.insertAdjacentHTML('beforeend', '<span class="loupe-ring"></span><span class="loupe-shine"></span>');
    visual.appendChild(loupe);

    var scale = 1.8;
    var pressed = false;
    var moved = 0;
    var startX = 0;
    var startY = 0;

    function show(event) {
      var rect = visual.getBoundingClientRect();
      var size = loupe.offsetWidth || 148;
      var px = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
      var py = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
      var iw = rect.width * scale;
      var ih = rect.height * scale;
      inner.style.width = iw + 'px';
      inner.style.height = ih + 'px';
      inner.style.transform = 'translate(' + (size / 2 - px * scale).toFixed(1) + 'px,' + (size / 2 - py * scale).toFixed(1) + 'px)';
      loupe.style.left = px + 'px';
      loupe.style.top = py + 'px';
      loupe.classList.add('is-on');
    }

    function hide() {
      if (!pressed && !(finePointer && visual.matches(':hover'))) loupe.classList.remove('is-on');
    }

    visual.addEventListener('pointerenter', function (event) {
      if (event.pointerType === 'mouse') show(event);
    });
    visual.addEventListener('pointermove', function (event) {
      if (event.pointerType === 'mouse' || pressed) show(event);
    });
    visual.addEventListener('pointerleave', function (event) {
      if (event.pointerType === 'mouse') hide();
    });
    visual.addEventListener('pointerdown', function (event) {
      pressed = true;
      moved = 0;
      startX = event.clientX;
      startY = event.clientY;
      show(event);
      try { visual.setPointerCapture(event.pointerId); } catch (err) { /* optional */ }
    });
    visual.addEventListener('pointerup', function (event) {
      pressed = false;
      if (event.pointerType !== 'mouse') {
        setTimeout(function () { loupe.classList.remove('is-on'); }, 240);
      }
    });
    visual.addEventListener('pointercancel', function () {
      pressed = false;
      loupe.classList.remove('is-on');
    });
    visual.addEventListener('pointermove', function (event) {
      if (!pressed) return;
      moved = Math.max(moved, Math.abs(event.clientX - startX) + Math.abs(event.clientY - startY));
    });
    visual.addEventListener('click', function (event) {
      if (moved > 12) {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);
  });

  /* ---------- slab / ledger view ---------- */
  var viewButtons = document.querySelectorAll('[data-view-btn]');
  var views = document.querySelectorAll('.view[data-view]');

  var currentFilter = 'all';

  function setView(name, remember) {
    Array.prototype.forEach.call(views, function (view) {
      view.hidden = view.getAttribute('data-view') !== name;
    });
    Array.prototype.forEach.call(viewButtons, function (button) {
      button.setAttribute('aria-pressed', button.getAttribute('data-view-btn') === name ? 'true' : 'false');
    });
    if (remember) {
      try { window.sessionStorage.setItem('sp-view', name); } catch (err) { /* ignore */ }
    }
    updateCount(currentFilter);
  }

  Array.prototype.forEach.call(viewButtons, function (button) {
    button.addEventListener('click', function () {
      setView(button.getAttribute('data-view-btn'), true);
    });
  });

  if (viewButtons.length) {
    var storedView = null;
    try { storedView = window.sessionStorage.getItem('sp-view'); } catch (err) { storedView = null; }
    if (storedView === 'ledger' || storedView === 'slabs') setView(storedView, false);
  }

  /* ---------- filters (archive page) ---------- */
  var filterButtons = document.querySelectorAll('[data-filter]');
  var liveCount = document.getElementById('archiveCount');

  function updateCount(name) {
    if (!liveCount) return;
    var active = document.querySelector('.view:not([hidden])');
    var total = 0;
    var visible = 0;
    if (active) {
      Array.prototype.forEach.call(active.querySelectorAll('[data-discipline]'), function (el) {
        total += 1;
        if (!el.hidden) visible += 1;
      });
    }
    if (!total) return;
    if (name === 'all') liveCount.textContent = '8 projects, 2024 to 2026';
    else liveCount.textContent = visible + (visible === 1 ? ' project in ' : ' projects in ') + name;
  }

  function applyFilter(name) {
    currentFilter = name;
    Array.prototype.forEach.call(filterButtons, function (button) {
      button.setAttribute('aria-pressed', button.getAttribute('data-filter') === name ? 'true' : 'false');
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-discipline]'), function (el) {
      var match = name === 'all' || el.getAttribute('data-discipline') === name;
      el.hidden = !match;
    });

    Array.prototype.forEach.call(document.querySelectorAll('.ledger-group'), function (group) {
      var any = false;
      Array.prototype.forEach.call(group.querySelectorAll('[data-discipline]'), function (row) {
        if (!row.hidden) any = true;
      });
      group.hidden = !any;
    });

    Array.prototype.forEach.call(document.querySelectorAll('.filter-empty'), function (el) {
      el.hidden = true;
    });

    updateCount(name);
  }

  Array.prototype.forEach.call(filterButtons, function (button) {
    button.addEventListener('click', function () {
      applyFilter(button.getAttribute('data-filter'));
    });
  });

  /* ---------- case drawer ---------- */
  var drawer = document.getElementById('caseDrawer');
  var scrim = document.getElementById('caseScrim');
  var lastTrigger = null;

  function fillCase(slug) {
    var project = PROJECTS[slug];
    if (!project || !drawer) return false;
    var set = function (field, value) {
      var node = drawer.querySelector('[data-field="' + field + '"]');
      if (node) node.textContent = value;
    };
    set('year', project.year);
    set('title', project.title);
    set('client', project.client);
    set('discipline', project.discipline);
    set('fps', project.fps);
    set('window', project.window);
    set('role', project.role);
    set('brief', project.brief);
    set('approach', project.approach);
    set('result', project.result);
    var art = drawer.querySelector('.case-art');
    if (art) art.innerHTML = artFor(project.num);
    var credits = drawer.querySelector('.case-credits');
    if (credits) {
      credits.innerHTML = project.credits.map(function (pair) {
        return '<p><span>' + pair[0] + '</span><br>' + pair[1] + '</p>';
      }).join('');
    }
    drawer.setAttribute('data-slug', slug);
    return true;
  }

  function openCase(slug, trigger) {
    if (!drawer || !PROJECTS[slug]) return false;
    lastTrigger = trigger || document.activeElement;
    fillCase(slug);
    drawer.classList.add('is-open');
    if (scrim) scrim.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    try { history.replaceState(null, '', '#' + slug); } catch (err) { /* file:// */ }
    var close = drawer.querySelector('.case-close');
    if (close) setTimeout(function () { close.focus(); }, 60);
    return true;
  }

  function closeCase() {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    if (scrim) scrim.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch (err) { /* ignore */ }
    if (lastTrigger && lastTrigger.focus) lastTrigger.focus();
  }

  if (drawer) {
    drawer.setAttribute('aria-hidden', 'true');
    if (scrim) scrim.addEventListener('click', closeCase);
    Array.prototype.forEach.call(drawer.querySelectorAll('[data-case-close]'), function (el) {
      el.addEventListener('click', closeCase);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        event.preventDefault();
        closeCase();
      }
      if (event.key === 'Tab' && drawer.classList.contains('is-open')) {
        var items = Array.prototype.slice.call(drawer.querySelectorAll('a[href], button:not([disabled])')).filter(function (el) {
          return el.offsetParent !== null;
        });
        if (!items.length) return;
        var first = items[0];
        var last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });

    var nextBtn = drawer.querySelector('[data-case-next]');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        var slug = drawer.getAttribute('data-slug');
        var index = ORDER.indexOf(slug);
        var next = ORDER[(index + 1) % ORDER.length];
        fillCase(next);
        drawer.scrollTop = 0;
        try { history.replaceState(null, '', '#' + next); } catch (err) { /* ignore */ }
      });
    }

    document.addEventListener('click', function (event) {
      var trigger = event.target.closest('[data-project]');
      if (!trigger) return;
      var slug = trigger.getAttribute('data-project');
      if (!PROJECTS[slug]) return;
      event.preventDefault();
      openCase(slug, trigger);
    });

    if (window.location.hash) {
      var initial = window.location.hash.replace('#', '');
      if (PROJECTS[initial]) setTimeout(function () { openCase(initial, null); }, 240);
    }
  }

  window.SPWork = { artFor: artFor, projects: PROJECTS, closeCase: closeCase };
})();
