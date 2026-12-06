/* ==========================================================================
   Tavi Korsa: one script, no dependencies.
   Everything here has a static or reduced-motion state. Nothing is essential.
   ========================================================================== */

(() => {
  'use strict';

  const doc = document;
  const root = doc.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const forceFallback = new URLSearchParams(location.search).has('fallback');
  const nativeTimelines =
    !forceFallback &&
    window.CSS &&
    CSS.supports('animation-timeline: view()') &&
    CSS.supports('animation-timeline: scroll()');

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const $ = (sel, ctx = doc) => ctx.querySelector(sel);
  const $$ = (sel, ctx = doc) => Array.from(ctx.querySelectorAll(sel));

  /* ---------- header: scroll state, progress fallback, drawer ---------- */

  const header = $('.site-header');
  const progress = $('.progress');
  const toTop = () => window.scrollY || root.scrollTop;

  const setScrollUI = () => {
    const y = toTop();
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (progress && !nativeTimelines) {
      const max = root.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? clamp(y / max, 0, 1) : 0;
      progress.style.transform = `scaleX(${ratio})`;
    }
  };

  let scrollTick = false;
  window.addEventListener(
    'scroll',
    () => {
      if (scrollTick) return;
      scrollTick = true;
      requestAnimationFrame(() => {
        setScrollUI();
        scrollTick = false;
      });
    },
    { passive: true }
  );
  setScrollUI();

  const burger = $('.burger');
  const drawer = $('#drawer');
  let lastFocus = null;

  const openDrawer = () => {
    if (!drawer) return;
    lastFocus = doc.activeElement;
    drawer.hidden = false;
    doc.body.classList.add('drawer-open');
    burger.setAttribute('aria-expanded', 'true');
    const first = drawer.querySelector('a, button');
    if (first) first.focus();
  };

  const closeDrawer = (restore = true) => {
    if (!drawer || drawer.hidden) return;
    doc.body.classList.remove('drawer-open');
    burger.setAttribute('aria-expanded', 'false');
    drawer.hidden = true;
    if (restore && lastFocus) lastFocus.focus();
  };

  if (burger && drawer) {
    burger.addEventListener('click', () => {
      const open = doc.body.classList.contains('drawer-open');
      if (open) closeDrawer();
      else openDrawer();
    });

    drawer.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeDrawer(false);
    });

    doc.addEventListener('keydown', (event) => {
      if (!doc.body.classList.contains('drawer-open')) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeDrawer();
        return;
      }
      if (event.key === 'Tab') {
        const focusable = $$('a, button', drawer).filter((el) => el.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && doc.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && doc.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1080) closeDrawer(false);
    });
  }

  /* ---------- studio clock ---------- */

  const clock = $('[data-clock]');
  if (clock) {
    const tick = () => {
      const now = new Date();
      const time = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Lisbon',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(now);
      clock.textContent = time;
      clock.setAttribute('datetime', now.toISOString());
    };
    tick();
    setInterval(tick, 30000);
  }

  /* ---------- scroll timeline fallbacks ---------- */

  if (!nativeTimelines) {
    root.classList.add('no-timelines', 'reveal-ready', 'fallback-reveal');
  }

  const revealTargets = $$('.work-card, .lab-card, .note');
  if (!nativeTimelines && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    revealTargets.forEach((el) => io.observe(el));
  }

  /* ---------- case dialog ---------- */

  const projects = {
    kiln: {
      title: 'Kiln',
      kicker: 'Product design',
      client: 'Kiln Studio, Matosinhos',
      year: '2026',
      role: 'Product design, front-end',
      team: 'Solo, with two potters',
      lead: 'A firing log for a ceramics studio that runs four kilns and a shared notebook.',
      paragraphs: [
        'Four potters share the kilns. Before this, every firing was written in a spiral notebook that lived on the wedging table, and half the glazes were only named in someone\'s memory. The notebook worked until it did not: a cone 6 firing logged as cone 06, a glaze that came out green twice and grey once, and no way to tell which change caused it.',
        'The app keeps one record per firing and attaches each piece to the batch it came from. Logging a load takes about forty seconds with wet hands, which set the whole interface: large targets, a numeric keypad with the numbers in firing order, no dropdown longer than a thumb can reach. Glaze notes travel with the piece, so a cup and its recipe stay together when it leaves the studio.'
      ],
      results: [
        'Firing records that take about 40 seconds to enter with wet hands',
        'Glaze notes attached to the piece, not the batch',
        'A shared link that the studio now sends to customers'
      ]
    },
    halden: {
      title: 'Halden & Co.',
      kicker: 'Brand identity',
      client: 'Halden & Co., Guimarães',
      year: '2025',
      role: 'Identity, print, art direction',
      team: 'With Ana Reis on photography',
      lead: 'An identity for a furniture workshop moving from trade orders to its own collection.',
      paragraphs: [
        'Halden has made chairs for other people\'s labels since 1987. The new collection needed a name for the workshop itself, without pretending the place had suddenly become a design brand. We kept the joinery in the photography and built the rest around one warm grey and a mark cut from the shape of a through-tenon.',
        'The system runs on a single sheet: two type sizes, one grid, a label that folds into a price tag. The catalogue uses one image per page and a lot of paper, because the sales conversation happens in a showroom where nobody wants to scroll. The same sheet scales down to the website without new rules.'
      ],
      results: [
        'A six-piece collection catalogue printed in one run',
        'A mark that works at 12 mm on a chair rail and 2 m on a fair wall',
        'Trade enquiries up from the first month, per the workshop'
      ]
    },
    clay: {
      title: 'Room for Clay',
      kicker: 'Exhibition design',
      client: 'Feira do Barro, Porto',
      year: '2025',
      role: 'Exhibition design, signage',
      team: 'With the fair curators',
      lead: 'An exhibition and wayfinding system for a ceramics fair in a stone building with no straight walls.',
      paragraphs: [
        'The venue is a fifteenth-century hall with an arched ceiling and one door. Visitors arrived, turned around, and left without seeing the far room. The fair asked for signs. What it needed was a route.',
        'We papered two walls floor to ceiling in warm plaster panels, each holding a single object and a hand-lettered number. The numbers are the wayfinding. A visitor follows them in any direction and ends up in the courtyard, where the kiln demonstration happens every hour. The panels come down in a day and the paper is pulped afterwards.'
      ],
      results: [
        'Visitor dwell time up from 26 to 51 minutes, measured at the door',
        'Every exhibitor visible from the entrance for the first time',
        'Panels reused for the 2026 edition, repapered in a new colour'
      ]
    }
  };

  const caseDialog = $('#case-dialog');
  if (caseDialog && typeof caseDialog.showModal === 'function') {
    const media = $('#case-media', caseDialog);
    const body = $('#case-body', caseDialog);
    const template = {
      kicker: $('#case-kicker', caseDialog),
      title: $('#case-title', caseDialog),
      lead: $('#case-lead', caseDialog),
      client: $('#case-client', caseDialog),
      year: $('#case-year', caseDialog),
      role: $('#case-role', caseDialog),
      team: $('#case-team', caseDialog),
      copy: $('#case-copy', caseDialog),
      results: $('#case-results', caseDialog)
    };
    let opener = null;

    const fill = (item) => {
      template.kicker.textContent = item.kicker;
      template.title.textContent = item.title;
      template.lead.textContent = item.lead;
      template.client.textContent = item.client;
      template.year.textContent = item.year;
      template.role.textContent = item.role;
      template.team.textContent = item.team;
      template.copy.innerHTML = item.paragraphs.map((p) => `<p>${p}</p>`).join('');
      template.results.innerHTML = item.results
        .map(
          (r) =>
            `<li><svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5 8 14.5 16 5.5"/></svg><span>${r}</span></li>`
        )
        .join('');
      media.alt = `${item.title}: ${item.kicker.toLowerCase()} case study`;
      void body;
    };

    $$('[data-case]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = projects[trigger.getAttribute('data-case')];
        if (!item) return;
        opener = trigger;
        fill(item);
        media.src = trigger.getAttribute('data-img') || media.getAttribute('src');
        caseDialog.showModal();
        root.style.overflow = 'hidden';
        const closeBtn = $('.case-close', caseDialog);
        if (closeBtn) closeBtn.focus();
      });
    });

    const closeCase = () => {
      if (!caseDialog.open) return;
      caseDialog.close();
      root.style.overflow = '';
      if (opener) opener.focus();
    };

    caseDialog.addEventListener('close', () => {
      root.style.overflow = '';
      if (opener) opener.focus();
    });

    caseDialog.addEventListener('click', (event) => {
      if (event.target === caseDialog) closeCase();
    });

    $('.case-close', caseDialog).addEventListener('click', closeCase);
  }

  /* ---------- lab note dialog ---------- */

  const labNotes = {
    curtain: {
      title: 'Curtain reveal',
      meta: ['Scroll', '2026', 'clip-path'],
      body: [
        'Every project card in the work list enters behind a clip-path inset that opens as the card crosses the viewport. The animation is attached to a view() timeline, so it runs off the main thread and reverses when you scroll back up. A card that is already on screen at load stays open, which is the part I had to fix twice.',
        'The opening reads as a curtain because the inset starts narrower at the sides than at the top. That small difference is the whole effect. Without it, the rectangle just grows and looks like a cheap zoom.',
        'Where the browser has no view() timeline, an IntersectionObserver adds a class and the same clip-path transitions. Same shape, one frame later.'
      ],
      takeaway: 'The fallback path is forced with ?fallback=1, which is how I tested it.'
    },
    columns: {
      title: 'Three columns, two directions',
      meta: ['Scroll', '2026', 'view()'],
      body: [
        'The outer columns run on the same view timeline with opposite signs, so they move against the page while the middle one stays still. The middle column is what your eye reads as anchored. The sides appear to travel further than they do.',
        'I first built this with a scroll listener and transform on every frame. It worked and felt heavier than the static version. The CSS version has no scroll handler at all, and the columns hold their position through a resize.',
        'The columns are deliberately uneven in height. Equal columns made the illusion collapse into a stripe pattern.'
      ],
      takeaway: 'Use it sparingly. Two directions is a rhythm; four is a fairground.'
    },
    constellation: {
      title: 'Spring constellation',
      meta: ['Pointer', '2026', 'SVG + spring'],
      body: [
        'Six steps of a project sit on a small map, linked in the order they usually happen. Each node has a home position and a spring. The pointer pushes nearby nodes away; the spring pulls them back with a little overshoot.',
        'The lines are quadratic curves with a fixed sag, redrawn each frame from the live node positions. Redrawing the paths is what makes the movement feel elastic; moving the nodes alone reads as a diagram that jiggles.',
        'Tap works too. A tap sets the push point for a moment, then the springs settle. Keyboard visitors get the static map with labels, which is all the diagram needs to be.'
      ],
      takeaway: 'Springs want a cap. Below 0.08 damping the nodes never settle and the tile never looks still.'
    },
    blob: {
      title: 'Blob that keeps its distance',
      meta: ['Pointer', '2026', 'SVG'],
      body: [
        'The blob is a radial function with three harmonics: three lobes, five ripples, and one slow breath. The sum becomes a closed SVG path of 120 points, rewritten every frame, so the shape stays sharp at any size.',
        'When the pointer comes near, the centre moves away along the pointer vector and eases back when it leaves. The limit is fourteen pixels. Any further and the shape reads as a cursor follower rather than a body with its own mind.',
        'With reduced motion the blob is drawn once, centred, and the loop never starts. It is still a small drawn object; it just stops breathing.'
      ],
      takeaway: 'The first version used a path animation in CSS. The d attribute syntax limited the harmonics, and Chrome\'s interpolation was uneven at low frame rates.'
    },
    header: {
      title: 'A header that settles',
      meta: ['Scroll', '2025', 'scroll()'],
      body: [
        'The site header loses 22 pixels of height and gains a shadow across the first 260 pixels of scrolling, driven by a scroll() timeline on the root. No class toggling, no jitter, and the shadow arrives at the same rate as the page moves.',
        'The progress bar under it is the same idea: a scaleX from 0 to 1 across the whole document. Two timelines, one element each, about fifteen lines of CSS.',
        'On browsers without scroll timelines the script adds a class at the threshold and sets the bar width from a scroll handler. On reduced motion the header stays compact and the bar is static.'
      ],
      takeaway: 'A scroll timeline animates custom properties too, which is how the header height and the bar opacity stay in sync.'
    },
    type: {
      title: 'Type that leans',
      meta: ['Type', '2025', 'variable font'],
      body: [
        'Bricolage Grotesque has a weight axis from 200 to 800. This experiment sets the weight from pointer distance: the letter closest to the cursor goes heavy, the rest stay light. The word keeps its spacing because only the axis changes.',
        'Readable at rest, unreadable in motion. That is the honest result. I kept a quieter version for section labels, where a little lean is enough.',
        'The variant shown on the lab card runs the axis on a loop, because a card cannot follow your pointer and the grid at the same time.'
      ],
      takeaway: 'An axis is not a toy. Test at the extremes, then pick a middle.'
    },
    heatmap: {
      title: 'Cell inspector',
      meta: ['Pointer', '2025', 'grid'],
      body: [
        'A year of studio days at one glance, with every cell carrying a note. Hover to read it, or focus a cell and use the arrow keys. The grid is a single tab stop, so it does not eat a keyboard visitor\'s afternoon.',
        'The data is seeded rather than random, so the same square always holds the same story. That matters more than it sounds: a heatmap that changes on every load is decoration, not a record.',
        'Cells are 1.35 times larger when active. The scale is on transform, not width, so the grid never reflows under the pointer.'
      ],
      takeaway: 'One tab stop, arrows inside, Escape out. The pattern works for calendars and colour pickers too.'
    },
    stack: {
      title: 'Card stack, no library',
      meta: ['Scroll', '2024', 'position sticky'],
      body: [
        'Four project cards stack as you scroll. Each one sticks at a slightly different top offset and scales down a touch, so the pile reads as depth. There is no JavaScript and no library.',
        'The trick is one wrapper per card with a height shorter than the card, so the sticky range overlaps its neighbours. The scale comes from a view timeline on the exit range.',
        'It is in the lab rather than on the site because with more than five cards the end of the stack becomes a fight for the last click.'
      ],
      takeaway: 'Sticky plus one overlapping range beats any carousel for four cards.'
    },
    sound: {
      title: 'A click that sounds like a click',
      meta: ['Sound', '2024', 'Web Audio'],
      body: [
        'A short filtered noise burst with a fast decay, synthesised in the browser, no audio files. Two of them: one for a real action, one softer for a passive toggle. The difference is about forty milliseconds of decay.',
        'Sound on a portfolio is a decision for the visitor. The experiment ships muted, with one visible button that turns it on for that page only. Nothing plays on load, and nothing plays twice.',
        'The version here is described, not played. That is on purpose: the lab card is a still image of a sound, and a silent site is a courtesy.'
      ],
      takeaway: 'If a sound needs explaining, it is probably too quiet or too clever.'
    }
  };

  const labDialog = $('#lab-dialog');
  if (labDialog && typeof labDialog.showModal === 'function') {
    let opener = null;
    const closeLab = () => {
      if (!labDialog.open) return;
      labDialog.close();
      root.style.overflow = '';
      if (opener) opener.focus();
    };

    $$('[data-lab]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = labNotes[trigger.getAttribute('data-lab')];
        if (!item) return;
        opener = trigger;
        $('#lab-title', labDialog).textContent = item.title;
        $('#lab-meta', labDialog).innerHTML = item.meta.map((m) => `<span>${m}</span>`).join('');
        $('#lab-body', labDialog).innerHTML = item.body.map((p) => `<p>${p}</p>`).join('');
        $('#lab-takeaway', labDialog).textContent = item.takeaway;
        labDialog.showModal();
        root.style.overflow = 'hidden';
        $('.case-close', labDialog).focus();
      });
    });

    labDialog.addEventListener('close', () => {
      root.style.overflow = '';
      if (opener) opener.focus();
    });
    labDialog.addEventListener('click', (event) => {
      if (event.target === labDialog) closeLab();
    });
    $('.case-close', labDialog).addEventListener('click', closeLab);
  }

  /* ---------- radar ---------- */

  const radar = $('#radar');
  if (radar) {
    const skills = [
      { name: 'Product', value: 38 },
      { name: 'Brand', value: 22 },
      { name: 'Type', value: 14 },
      { name: 'Motion', value: 9 },
      { name: 'Code', value: 12 },
      { name: 'Research', value: 5 }
    ];
    const cx = 100;
    const cy = 100;
    const point = (angle, r) => [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r];
    const nodes = skills.map((skill, index) => {
      const angle = -Math.PI / 2 + (index * Math.PI * 2) / skills.length;
      return { ...skill, angle, x: point(angle, 80)[0], y: point(angle, 80)[1] };
    });

    const shape = $('#radar-shape', radar);
    const nodeLayer = $('#radar-nodes', radar);
    const readoutName = $('#radar-name', radar);
    const readoutValue = $('#radar-value', radar);
    const cursorDot = $('.radar-cursor', radar);

    shape.setAttribute(
      'd',
      nodes
        .map((node, i) => {
          const [x, y] = point(node.angle, 16 + (node.value / 40) * 46);
          return `${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`;
        })
        .join(' ') + ' Z'
    );

    nodes.forEach((node) => {
      const group = doc.createElementNS('http://www.w3.org/2000/svg', 'g');
      group.setAttribute('class', 'radar-node');
      group.dataset.name = node.name;

      const dot = doc.createElementNS('http://www.w3.org/2000/svg', 'circle');
      dot.setAttribute('class', 'radar-vertex');
      dot.setAttribute('cx', node.x);
      dot.setAttribute('cy', node.y);
      dot.setAttribute('r', 3.6);
      group.appendChild(dot);

      const label = doc.createElementNS('http://www.w3.org/2000/svg', 'text');
      label.setAttribute('class', 'radar-label');
      if (node.x > 150) {
        label.setAttribute('x', (node.x + 7).toFixed(2));
        label.setAttribute('y', (node.y + 2.1).toFixed(2));
        label.setAttribute('text-anchor', 'start');
      } else if (node.x < 50) {
        label.setAttribute('x', (node.x - 7).toFixed(2));
        label.setAttribute('y', (node.y + 2.1).toFixed(2));
        label.setAttribute('text-anchor', 'end');
      } else if (node.y < 74) {
        label.setAttribute('x', node.x.toFixed(2));
        label.setAttribute('y', (node.y - 8).toFixed(2));
        label.setAttribute('text-anchor', 'middle');
      } else {
        label.setAttribute('x', node.x.toFixed(2));
        label.setAttribute('y', (node.y + 12).toFixed(2));
        label.setAttribute('text-anchor', 'middle');
      }
      label.textContent = node.name;
      group.appendChild(label);

      nodeLayer.appendChild(group);
      node.group = group;
    });

    const resetReadout = () => {
      readoutName.textContent = 'Product';
      readoutValue.textContent = '38%';
      nodes.forEach((node) => node.group.classList.remove('is-near'));
    };

    const lean = (event) => {
      const rect = radar.getBoundingClientRect();
      const nx = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      const ny = clamp((event.clientY - rect.top) / rect.height, 0, 1);
      radar.style.setProperty('--ry', `${((nx - 0.5) * 13).toFixed(2)}deg`);
      radar.style.setProperty('--rx', `${((0.5 - ny) * 10).toFixed(2)}deg`);

      if (!cursorDot) return;
      const svg = $('#radar-svg', radar);
      const pt = svg.createSVGPoint();
      pt.x = event.clientX;
      pt.y = event.clientY;
      const local = pt.matrixTransform(svg.getScreenCTM().inverse());
      cursorDot.setAttribute('cx', local.x.toFixed(1));
      cursorDot.setAttribute('cy', local.y.toFixed(1));

      let nearest = null;
      let best = Infinity;
      nodes.forEach((node) => {
        const d = Math.hypot(node.x - local.x, node.y - local.y);
        if (d < best) {
          best = d;
          nearest = node;
        }
      });
      nodes.forEach((node) => node.group.classList.toggle('is-near', node === nearest && best < 34));
      if (nearest && best < 34) {
        readoutName.textContent = nearest.name;
        readoutValue.textContent = `${nearest.value}%`;
      } else {
        resetReadout();
      }
    };

    radar.addEventListener('pointermove', lean);
    radar.addEventListener('pointerleave', () => {
      radar.style.removeProperty('--rx');
      radar.style.removeProperty('--ry');
      resetReadout();
    });
    resetReadout();
  }

  /* ---------- blob ---------- */

  const blobStage = $('.blob-stage');
  if (blobStage) {
    const path = $('#blob-path', blobStage);
    const glowPath = $('#blob-glow-path', blobStage);
    const pointer = { active: false };
    const CX = 148;
    const CY = 148;
    const BASE = 86;
    let offsetX = 0;
    let offsetY = 0;
    let targetX = 0;
    let targetY = 0;
    let t = 0;
    let raf = 0;

    const draw = () => {
      const steps = 120;
      let d = '';
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const r =
          BASE *
          (1 +
            0.13 * Math.sin(3 * a + t * 0.7) +
            0.07 * Math.sin(5 * a - t * 0.46) +
            0.045 * Math.sin(2 * a + t * 0.31));
        const x = CX + offsetX + Math.cos(a) * r;
        const y = CY + offsetY + Math.sin(a) * r * 0.96;
        d += `${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`;
      }
      d += 'Z';
      path.setAttribute('d', d);
      if (glowPath) glowPath.setAttribute('d', d);
    };

    const loop = () => {
      t += 0.016;
      offsetX = lerp(offsetX, targetX, 0.09);
      offsetY = lerp(offsetY, targetY, 0.09);
      draw();
      raf = requestAnimationFrame(loop);
    };

    blobStage.addEventListener('pointermove', (event) => {
      const rect = blobStage.getBoundingClientRect();
      const px = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      const py = clamp((event.clientY - rect.top) / rect.height, 0, 1);
      pointer.active = true;
      const dx = px - 0.5;
      const dy = py - 0.5;
      const dist = Math.hypot(dx, dy) || 0.001;
      const proximity = clamp(1 - dist / 0.55, 0, 1);
      const push = proximity * 26;
      targetX = -(dx / dist) * push;
      targetY = -(dy / dist) * push;
    });

    blobStage.addEventListener('pointerleave', () => {
      pointer.active = false;
      targetX = 0;
      targetY = 0;
    });

    draw();

    if (!reduceMotion.matches) {
      raf = requestAnimationFrame(loop);
      reduceMotion.addEventListener('change', () => {
        cancelAnimationFrame(raf);
        if (!reduceMotion.matches) {
          raf = requestAnimationFrame(loop);
        } else {
          offsetX = 0;
          offsetY = 0;
          draw();
        }
      });
    }
  }

  /* ---------- heatmap ---------- */

  const heatmap = $('#heatmap');
  if (heatmap) {
    const grid = $('#heat-grid', heatmap);
    const readoutDate = $('#heat-date');
    const readoutNote = $('#heat-note');

    const sprints = [
      ['Kiln prototype review', 'Two potters walked through the firing form without instructions. Three labels moved, one screen dropped.'],
      ['Halden catalogue proofs', 'Checked the fourth print run at the workshop. The grey holds; the paper stock changed again.'],
      ['Firing log build', 'Shipped the glaze note drawer. Spent the afternoon on the empty state, which nobody will photograph.'],
      ['Studio admin', 'Invoices, a quote, and forty minutes looking for a file I renamed in 2024.'],
      ['Fair walkthrough', 'Measured the hall and argued about where the numbers start. The entrance won.'],
      ['Type specimen', 'Set the new labels at three sizes and read them from two metres across the room.'],
      ['Quiet day', 'One sketch, two calls, a long walk to the print shop. These days pay for the loud ones.'],
      ['Client review', 'The workshop asked for less. We cut a whole section and the deck got better.'],
      ['Kiln glaze tests', 'Nine tiles out of the kiln. Two worth keeping, both with the same clay body as last time.'],
      ['Site build', 'Wrote the filter count by hand so it says what it means. Replaced a grid of six cards with four.'],
      ['Reading morning', 'Sennett on craft, then a chapter on workshops that made me rewrite a proposal.'],
      ['Photo selection', 'Two hundred frames down to eleven with Ana. The best chair was in the background of everything.']
    ];

    let seed = 20261114;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    const weeks = 18;
    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const anchor = new Date(2026, 10, 30);
    const fmt = (date) =>
      new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' }).format(date);

    $$('.heatmap__days span', heatmap).forEach((span, i) => {
      span.textContent = dayNames[i];
    });

    const cells = [];
    for (let w = 0; w < weeks; w++) {
      for (let d = 0; d < 7; d++) {
        const date = new Date(anchor);
        date.setDate(anchor.getDate() - (weeks - 1 - w) * 7 - (6 - d));
        const weekend = d >= 5;
        let level = 0;
        const roll = rand();
        if (weekend) level = roll > 0.82 ? 2 : roll > 0.62 ? 1 : 0;
        else level = roll > 0.88 ? 4 : roll > 0.62 ? 3 : roll > 0.34 ? 2 : roll > 0.12 ? 1 : 0;

        const sprint = sprints[(w * 3 + d) % sprints.length];
        const cell = doc.createElement('button');
        cell.type = 'button';
        cell.className = 'cell';
        cell.dataset.level = String(level);
        cell.dataset.date = fmt(date);
        cell.dataset.day = dayNames[d];
        cell.dataset.note = sprint[1];
        cell.dataset.sprint = sprint[0];
        cell.dataset.levelText = String(level);
        cell.tabIndex = w === 0 && d === 0 ? 0 : -1;
        cell.setAttribute('role', 'gridcell');
        cell.setAttribute(
          'aria-label',
          `${fmt(date)}, ${dayNames[d]}, ${level === 0 ? 'no work logged' : `${level} sessions`}`
        );
        grid.appendChild(cell);
        cells.push(cell);
      }
    }

    const setReadout = (cell) => {
      cells.forEach((c) => c.classList.toggle('is-active', c === cell));
      const level = Number(cell.dataset.level);
      readoutDate.textContent = `${cell.dataset.date} · ${cell.dataset.day} · ${
        level === 0 ? 'no sessions' : `${level} session${level > 1 ? 's' : ''}`
      }`;
      readoutNote.textContent =
        level === 0
          ? 'A day the studio stayed closed. I keep those in the map so the busy weeks have something to sit against.'
          : `${cell.dataset.sprint}. ${cell.dataset.note}`;
    };

    grid.addEventListener('mouseover', (event) => {
      const cell = event.target.closest('.cell');
      if (cell) setReadout(cell);
    });

    grid.addEventListener('focusin', (event) => {
      const cell = event.target.closest('.cell');
      if (cell) setReadout(cell);
    });

    grid.addEventListener('click', (event) => {
      const cell = event.target.closest('.cell');
      if (cell) setReadout(cell);
    });

    grid.addEventListener('keydown', (event) => {
      const current = doc.activeElement;
      if (!current || !current.classList.contains('cell')) return;
      const index = cells.indexOf(current);
      let next = -1;
      if (event.key === 'ArrowDown' || event.key === 'j') next = index + 1;
      else if (event.key === 'ArrowUp' || event.key === 'k') next = index - 1;
      else if (event.key === 'ArrowRight' || event.key === 'l') next = index + 7;
      else if (event.key === 'ArrowLeft' || event.key === 'h') next = index - 7;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = cells.length - 1;
      else return;
      event.preventDefault();
      const target = cells[clamp(next, 0, cells.length - 1)];
      if (!target) return;
      cells.forEach((c) => (c.tabIndex = -1));
      target.tabIndex = 0;
      target.focus();
      setReadout(target);
    });

    grid.addEventListener('mouseleave', () => {
      const active = grid.querySelector('.cell.is-active') || cells[0];
      if (active) setReadout(active);
    });

    if (cells[0]) setReadout(cells[0]);
  }

  /* ---------- constellation ---------- */

  const constellation = $('#constellation');
  if (constellation) {
    const svg = $('#const-svg', constellation);
    const base = [
      { name: 'Research', x: 34, y: 46 },
      { name: 'Sketch', x: 96, y: 108 },
      { name: 'Prototype', x: 156, y: 46 },
      { name: 'Build', x: 214, y: 108 },
      { name: 'Test', x: 274, y: 48 },
      { name: 'Handoff', x: 158, y: 154 }
    ];
    const links = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 1],
      [2, 5]
    ];
    const nodes = base.map((node) => ({ ...node, ox: 0, oy: 0, vx: 0, vy: 0, el: null, near: false }));
    const paths = [];
    const pointer = { x: 999, y: 999, active: false };

    const ns = 'http://www.w3.org/2000/svg';
    const lineLayer = $('#const-lines', constellation);
    const nodeLayer2 = $('#const-nodes', constellation);

    links.forEach(([a, b], i) => {
      const path = doc.createElementNS(ns, 'path');
      path.setAttribute('class', 'const-line');
      path.dataset.index = String(i);
      lineLayer.appendChild(path);
      paths.push({ el: path, a, b });
    });

    nodes.forEach((node) => {
      const group = doc.createElementNS(ns, 'g');
      group.setAttribute('class', 'const-node');
      const circle = doc.createElementNS(ns, 'circle');
      circle.setAttribute('r', 3.4);
      const text = doc.createElementNS(ns, 'text');
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('dy', '11');
      text.textContent = node.name;
      group.append(circle, text);
      nodeLayer2.appendChild(group);
      node.el = group;
      node.circle = circle;
    });

    const render = () => {
      nodes.forEach((node) => {
        const x = node.x + node.ox;
        const y = node.y + node.oy;
        node.el.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
        node.el.classList.toggle('is-near', node.near);
      });
      paths.forEach((link) => {
        const a = nodes[link.a];
        const b = nodes[link.b];
        const x1 = a.x + a.ox;
        const y1 = a.y + a.oy;
        const x2 = b.x + b.ox;
        const y2 = b.y + b.oy;
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2 + 6;
        link.el.setAttribute('d', `M${x1.toFixed(2)} ${y1.toFixed(2)} Q${mx.toFixed(2)} ${my.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)}`);
        link.el.classList.toggle('is-near', a.near || b.near);
      });
    };

    let running = false;
    const tick = () => {
      let maxOffset = 0;
      nodes.forEach((node) => {
        const x = node.x + node.ox;
        const y = node.y + node.oy;
        let fx = -node.ox * 0.085;
        let fy = -node.oy * 0.085;
        if (pointer.active) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 52 && dist > 0.01) {
            const push = (1 - dist / 52) * 1.5;
            fx += (dx / dist) * push;
            fy += (dy / dist) * push;
            node.near = dist < 44;
          } else {
            node.near = false;
          }
        } else {
          node.near = false;
        }
        node.vx = (node.vx + fx) * 0.8;
        node.vy = (node.vy + fy) * 0.8;
        node.ox += node.vx;
        node.oy += node.vy;
        maxOffset = Math.max(maxOffset, Math.abs(node.ox), Math.abs(node.oy));
      });
      render();
      if (maxOffset > 0.15 || pointer.active) {
        requestAnimationFrame(tick);
      } else {
        running = false;
        nodes.forEach((node) => {
          node.ox = 0;
          node.oy = 0;
          node.vx = 0;
          node.vy = 0;
          node.near = false;
        });
        render();
      }
    };

    const wake = () => {
      if (!running) {
        running = true;
        requestAnimationFrame(tick);
      }
    };

    constellation.addEventListener('pointermove', (event) => {
      const pt = svg.createSVGPoint();
      pt.x = event.clientX;
      pt.y = event.clientY;
      const local = pt.matrixTransform(svg.getScreenCTM().inverse());
      pointer.x = local.x;
      pointer.y = local.y;
      pointer.active = true;
      wake();
    });

    constellation.addEventListener('pointerleave', () => {
      pointer.active = false;
      pointer.x = 999;
      pointer.y = 999;
      wake();
    });

    render();
  }

  /* ---------- lab filters ---------- */

  const filterBar = $('#filters');
  if (filterBar) {
    const cards = $$('.lab-card');
    const count = $('#lab-count');
    const buttons = $$('.filter', filterBar);
    const apply = (value) => {
      let shown = 0;
      cards.forEach((card) => {
        const match = value === 'all' || (card.dataset.tags || '').split(' ').includes(value);
        card.classList.toggle('is-hidden', !match);
        if (match) shown += 1;
      });
      buttons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.filter === value)));
      if (count) {
        count.textContent =
          value === 'all'
            ? `${shown} experiments`
            : `${shown} in ${value.toLowerCase()}`;
      }
      const live = $('#lab-live');
      if (live) live.textContent = count ? count.textContent : '';
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => apply(btn.dataset.filter));
    });
    apply('all');
  }

  /* ---------- brief form ---------- */

  const form = $('#brief-form');
  if (form) {
    const status = $('#form-status');
    const statusText = $('#form-status-text');
    const sent = $('#sent-panel');
    const formCard = form;
    const budget = $('#f-budget');
    const budgetOut = $('#f-budget-out');
    const typeInputs = $$('input[name="type"]', form);

    const setBudget = () => {
      if (!budget || !budgetOut) return;
      const value = Number(budget.value);
      const text = value >= 40 ? '€40k+' : `€${value}k`;
      budgetOut.textContent = text;
      const pct = ((value - Number(budget.min)) / (Number(budget.max) - Number(budget.min))) * 100;
      budget.style.setProperty('--fill', `${pct}%`);
    };
    if (budget) {
      budget.addEventListener('input', setBudget);
      setBudget();
    }

    const setFieldState = (field, message) => {
      field.dataset.invalid = message ? 'true' : 'false';
      const error = $('.field__error', field);
      if (error) error.textContent = message;
      const input = field.querySelector('input, textarea, select');
      if (input) {
        if (message) input.setAttribute('aria-invalid', 'true');
        else removeAttr(input, 'aria-invalid');
      }
    };
    const removeAttr = (el, name) => el.removeAttribute(name);

    const validate = () => {
      const errors = [];
      const nameField = $('#field-name');
      const emailField = $('#field-email');
      const typeField = $('#field-type');
      const messageField = $('#field-message');
      const name = $('#f-name');
      const email = $('#f-email');
      const message = $('#f-message');

      if (!name.value.trim()) {
        setFieldState(nameField, 'Please add a name.');
        errors.push({ field: nameField, input: name, message: 'Please add a name.' });
      } else {
        setFieldState(nameField, '');
      }

      const emailValue = email.value.trim();
      if (!emailValue) {
        setFieldState(emailField, 'Please add an email address.');
        errors.push({ field: emailField, input: email, message: 'Please add an email address.' });
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailValue)) {
        setFieldState(emailField, 'That email looks incomplete.');
        errors.push({ field: emailField, input: email, message: 'That email looks incomplete.' });
      } else {
        setFieldState(emailField, '');
      }

      const chosen = typeInputs.find((input) => input.checked);
      if (!chosen) {
        setFieldState(typeField, 'Pick the closest one. Guessing is fine.');
        errors.push({ field: typeField, input: typeInputs[0], message: 'Pick one' });
      } else {
        setFieldState(typeField, '');
      }

      if (message.value.trim().length < 40) {
        setFieldState(messageField, 'A couple of sentences is plenty (40 characters or more).');
        errors.push({ field: messageField, input: message, message: 'Too short' });
      } else {
        setFieldState(messageField, '');
      }

      return errors;
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const errors = validate();
      if (errors.length) {
        if (status) {
          status.dataset.show = 'true';
          statusText.textContent =
            errors.length === 1
              ? 'One field needs a look before this can send.'
              : `${errors.length} fields need a look before this can send.`;
        }
        const target = errors[0].input;
        if (target) {
          target.focus({ preventScroll: true });
          const rect = target.getBoundingClientRect();
          if (rect.top < 100 || rect.bottom > window.innerHeight - 40) {
            target.scrollIntoView({ block: 'center', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
          }
        }
        return;
      }

      if (status) status.dataset.show = 'false';

      const name = $('#f-name').value.trim();
      const email = $('#f-email').value.trim();
      const chosen = typeInputs.find((input) => input.checked);
      const timeline = $('#f-timeline');
      const reference = `TK-26-${String(100 + Math.floor(Math.random() * 900))}`;
      const typeLabel = chosen ? chosen.parentElement.querySelector('span').textContent.trim() : 'Not sure yet';

      $('#sent-name').textContent = name.split(' ')[0] || name;
      $('#sent-email').textContent = email;
      $('#sent-ref').textContent = reference;
      $('#sent-type').textContent = typeLabel;
      $('#sent-timeline').textContent = timeline.options[timeline.selectedIndex].text;
      $('#sent-budget').textContent = budgetOut ? budgetOut.textContent : 'To discuss';

      if (formCard) formCard.hidden = true;
      if (sent) {
        sent.dataset.show = 'true';
        const heading = $('#sent-title');
        if (heading) {
          heading.tabIndex = -1;
          heading.focus({ preventScroll: true });
        }
      }
      const top = formCard ? formCard.getBoundingClientRect().top + window.scrollY - 120 : 0;
      window.scrollTo({ top, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    });

    $$('input, textarea, select', form).forEach((input) => {
      input.addEventListener('input', () => {
        const field = input.closest('.field');
        if (field && field.dataset.invalid === 'true') setFieldState(field, '');
      });
    });

    typeInputs.forEach((input) => {
      input.addEventListener('change', () => {
        const field = $('#field-type');
        if (field) setFieldState(field, '');
      });
    });

    const reset = $('#send-another');
    if (reset) {
      reset.addEventListener('click', () => {
        form.reset();
        if (budget) setBudget();
        if (sent) sent.dataset.show = 'false';
        if (formCard) formCard.hidden = false;
        if (status) status.dataset.show = 'false';
        $$('.field', form).forEach((field) => setFieldState(field, ''));
        const first = $('#f-name');
        if (first) first.focus();
      });
    }
  }

  /* ---------- footer year ---------- */

  $$('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();
