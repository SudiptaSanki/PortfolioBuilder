/* Yuki Sato — work archive: filtering and the case study overlay. */

(function () {
  const doc = document;
  const archive = doc.querySelector('[data-archive]');
  if (!archive) return;

  const rows = Array.from(archive.querySelectorAll('.archive__row'));
  const filters = Array.from(doc.querySelectorAll('[data-filter]'));
  const count = doc.querySelector('[data-count]');
  const empty = doc.querySelector('[data-empty]');

  const PROJECTS = {
    kanto: {
      title: 'Kanto Coffee Works',
      tag: 'Identity, packaging',
      year: '2026',
      lede: 'A roastery with three sites and no way of recognising itself from the street.',
      text: [
        'Kanto had grown by opening in whatever space was available: a former bank, a bike shop, a station kiosk. Each one looked like a different company. The brief was to make them feel related without flattening what made each site odd.',
        'I built the system around one idea — the bag is the building. Every shop gets a single colour taken from its own tiles or plaster, and the wordmark is set in the same voice across all of them. Staff write the roast date by hand, so no two bags leave identical.',
        'The identity now runs on lino-cut stamps and a stack of coloured paper, which costs less than the previous printed bags and gets replaced less often.'
      ],
      facts: [
        ['Client', 'Kanto Coffee Works'],
        ['Year', '2026'],
        ['Role', 'Creative direction, identity, packaging'],
        ['With', 'Mika Aoki, print; Jun Ito, photography']
      ],
      caption: 'Packaging system, three sites',
      word: 'Kanto'
    },
    sable: {
      title: 'Sable & Sons',
      tag: 'Film, direction',
      year: '2025',
      lede: 'A joinery that has been making the same joint for ninety years, filmed without a script.',
      text: [
        'The third generation wanted a film that would help them win architectural work, not another wedding-style brand video. The obvious route was a montage of chisels. We shot the quiet parts instead: measuring, waiting, the walk to the timber yard.',
        'Two days on site, one camera, no lighting kit. The edit runs six minutes and has almost no music until the last forty seconds, when the piece being made finally fits together.',
        'It now plays at the start of every tender meeting they take, and the workshop has a two-year waiting list.'
      ],
      facts: [
        ['Client', 'Sable & Sons'],
        ['Year', '2025'],
        ['Role', 'Direction, treatment, edit'],
        ['With', 'Ren Takeda, camera; Aya Mori, sound']
      ],
      caption: 'Workshop film, six minutes',
      word: 'Sable'
    },
    meridian: {
      title: 'Hôtel Meridian',
      tag: 'Brand, digital',
      year: '2025',
      lede: 'Forty-two rooms above a ceramics town, and a website that had to sell them without a single stock photograph.',
      text: [
        'The hotel was nearly finished when I was brought in. The building was good; the brand was a beige wordmark and a booking engine with eleven steps.',
        'We built the identity from the building itself — the brass handrail, the lobby tiles, the way afternoon light sits on the stairwell — and photographed everything in one week with the rooms half-furnished. The booking flow went to three steps and a single page per room.',
        'Direct bookings rose 38% in the first season, which paid for the photography twice over.'
      ],
      facts: [
        ['Client', 'Hôtel Meridian'],
        ['Year', '2025'],
        ['Role', 'Brand direction, digital design'],
        ['With', 'Studio Kaze, build; Nao Fujita, photography']
      ],
      caption: 'Identity and booking, one season',
      word: 'Meridian'
    },
    nozomi: {
      title: 'Nozomi Foundation',
      tag: 'Identity, print',
      year: '2024',
      lede: 'A foundation that funds research nobody photographs, and wanted an identity that did not pretend otherwise.',
      text: [
        'Nozomi gives small grants to people working on unglamorous things: soil surveys, dialect archives, repair manuals. Their old identity was trying to look like a tech company.',
        'The new one is built on a single circle that never closes, drawn by hand each year by a different grantee. The annual report is printed in one colour on cheap paper, because that is what the money should be spent on.',
        'Applications went up by half. The board spent less on design than the year before.'
      ],
      facts: [
        ['Client', 'Nozomi Foundation'],
        ['Year', '2024'],
        ['Role', 'Identity, editorial design'],
        ['With', 'Hana Sato, print production']
      ],
      caption: 'Grant programme identity',
      word: 'Nozomi'
    },
    terrace: {
      title: 'Terrace House Records',
      tag: 'Art direction',
      year: '2024',
      lede: 'Twelve records in one year, each with its own artist, all of them needing to sit on the same shelf.',
      text: [
        'The label releases whatever its four founders like, which means the covers could easily look like twelve different labels. I set one rule: the artist controls the image, the label controls the grid and the type.',
        'That gave each sleeve room to be strange while the catalogue still reads as a set. We printed the first run on reversed board so the spines line up in a solid terracotta block.',
        'The twelfth sleeve won a small design prize. The label spent the money on a pressing plant deposit.'
      ],
      facts: [
        ['Client', 'Terrace House Records'],
        ['Year', '2024'],
        ['Role', 'Art direction, series design'],
        ['With', 'Four artists, twelve arguments']
      ],
      caption: 'Twelve sleeves, one shelf',
      word: 'Terrace'
    },
    akiyama: {
      title: 'Akiyama Ceramics',
      tag: 'Film, digital',
      year: '2023',
      lede: 'A kiln that fires for five days, and a film that refuses to speed any of it up.',
      text: [
        'Akiyama wanted to sell overseas, and every agency they spoke to proposed drone shots of the kiln at sunset. The truth is slower and stranger: five days of watching a fire through a hole in a wall.',
        'The film stays with the fire. It is eleven minutes long, and the only accelerated sequence is the cooling, because even the potter admits that part is boring.',
        'The site sells four pieces a month and has a waiting list for the rest. Nothing has been discounted since it launched.'
      ],
      facts: [
        ['Client', 'Akiyama Ceramics'],
        ['Year', '2023'],
        ['Role', 'Direction, edit, digital design'],
        ['With', 'Sora Hayashi, camera; Tom Akiyama, kiln']
      ],
      caption: 'Kiln film and catalogue',
      word: 'Akiyama'
    },
    harbor: {
      title: 'Harbor Line Ferries',
      tag: 'Digital',
      year: '2023',
      lede: 'Six islands, one timetable, and a website that people had given up complaining about.',
      text: [
        'The ferry company runs a route that changes with the tide, and the old site showed the schedule as a PDF photographed from a noticeboard. Passengers missed boats; the office took the calls.',
        'We rebuilt the timetable around the question people actually ask — can I get there and back today — and kept a paper card at the counter that matches the screen exactly.',
        'Support calls about the schedule fell by two thirds in the first month. The PDF still exists, because someone always asks.'
      ],
      facts: [
        ['Client', 'Harbor Line Ferries'],
        ['Year', '2023'],
        ['Role', 'Digital design, content'],
        ['With', 'Ken Watanabe, front-end']
      ],
      caption: 'Timetable and booking',
      word: 'Harbor'
    },
    field: {
      title: 'Field Notes Seed Library',
      tag: 'Identity',
      year: '2022',
      lede: 'A seed exchange run out of a shed in Hokkaido, with a mark that grows a little each season.',
      text: [
        'The library lends heirloom seeds to growers who return some at the end of the year. Its whole system is trust and envelopes, and it needed to look like something you would put on a kitchen shelf.',
        'The mark is a single line that gains a branch for every year the library survives. It is now on its fourth branch, drawn badly on purpose by whoever is running the desk.',
        'Membership doubled without a single advertisement, which is the only growth metric they care about.'
      ],
      facts: [
        ['Client', 'Field Notes Seed Library'],
        ['Year', '2022'],
        ['Role', 'Identity, print'],
        ['With', 'The growers of Higashikawa']
      ],
      caption: 'Lending library identity',
      word: 'Field'
    }
  };

  const order = ['kanto', 'sable', 'meridian', 'nozomi', 'terrace', 'akiyama', 'harbor', 'field'];
  const caseEl = doc.querySelector('[data-case]');
  const plate = doc.querySelector('[data-case-plate]');
  const refs = {
    index: doc.querySelector('[data-case-index]'),
    tag: doc.querySelector('[data-case-tag]'),
    year: doc.querySelector('[data-case-year]'),
    title: doc.querySelector('[data-case-title]'),
    lede: doc.querySelector('[data-case-lede]'),
    text: doc.querySelector('[data-case-text]'),
    facts: doc.querySelector('[data-case-facts]'),
    caption: doc.querySelector('[data-case-caption]'),
    word: plate ? plate.querySelector('.plate__word') : null
  };

  let current = null;
  let lastFocus = null;

  /* ---------- filtering ---------- */
  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-filter');
      filters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      let shown = 0;
      rows.forEach((row) => {
        const match = f === 'all' || row.getAttribute('data-cat') === f;
        row.hidden = !match;
        if (match) shown += 1;
      });
      if (count) count.textContent = `showing ${shown} of ${rows.length}`;
      if (empty) empty.hidden = shown !== 0;
    });
  });

  /* ---------- case overlay ---------- */
  function fill(id) {
    const p = PROJECTS[id];
    if (!p) return;
    current = id;
    refs.index.textContent = `Case ${order.indexOf(id) + 1} of ${order.length}`;
    refs.tag.textContent = p.tag.split(',')[0];
    refs.year.textContent = p.year;
    refs.title.textContent = p.title;
    refs.lede.textContent = p.lede;
    refs.text.innerHTML = p.text.map((t) => `<p>${t}</p>`).join('');
    refs.facts.innerHTML = p.facts
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join('');
    refs.caption.textContent = p.caption;
    if (refs.word) refs.word.textContent = p.word;
    plate.setAttribute('data-plate', id);
  }

  function openCase(id, push) {
    fill(id);
    lastFocus = doc.activeElement;
    caseEl.hidden = false;
    requestAnimationFrame(() => caseEl.setAttribute('data-open', 'true'));
    doc.body.classList.add('is-locked');
    const closeBtn = caseEl.querySelector('[data-case-close]');
    window.setTimeout(() => closeBtn && closeBtn.focus({ preventScroll: true }), 60);
    if (push !== false) history.pushState({ case: id }, '', `#${id}`);
  }

  function closeCase(pop) {
    caseEl.setAttribute('data-open', 'false');
    doc.body.classList.remove('is-locked');
    window.setTimeout(() => {
      if (caseEl.getAttribute('data-open') !== 'true') caseEl.hidden = true;
    }, 340);
    if (!pop) history.pushState({}, '', location.pathname);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    current = null;
  }

  function step(dir) {
    if (!current) return;
    const i = order.indexOf(current);
    const next = order[(i + dir + order.length) % order.length];
    fill(next);
    history.replaceState({ case: next }, '', `#${next}`);
  }

  archive.addEventListener('click', (e) => {
    const row = e.target.closest('.archive__row');
    if (!row) return;
    openCase(row.getAttribute('data-id'));
  });

  if (caseEl) {
    caseEl.querySelector('[data-case-close]').addEventListener('click', () => closeCase(false));
    caseEl.querySelector('[data-case-prev]').addEventListener('click', () => step(-1));
    caseEl.querySelector('[data-case-next]').addEventListener('click', () => step(1));

    doc.addEventListener('keydown', (e) => {
      if (caseEl.getAttribute('data-open') !== 'true') return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeCase(false);
      }
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    });

    window.addEventListener('popstate', () => {
      const id = location.hash.replace('#', '');
      if (PROJECTS[id]) openCase(id, false);
      else if (caseEl.getAttribute('data-open') === 'true') closeCase(true);
    });
  }

  /* deep links */
  const initial = location.hash.replace('#', '');
  if (PROJECTS[initial]) {
    window.requestAnimationFrame(() => openCase(initial, false));
  }
})();
