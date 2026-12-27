/* Oakhaven & Co. — route ledger: data, card render, filters, 3D flip logs. */

const PHOTO = (id, w = 760) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

const routes = [
  {
    code: 'AT-1', name: 'Western Passage', region: 'transatlantic', regionLabel: 'Transatlantic',
    legs: ['OKH', 'PIK', 'YQX', 'YHZ'], stops: '2 stops', air: 'HX-6 Vesper',
    block: '19h 10m', distance: '2,940 mi', fare: '£46', season: 'Apr — Sep',
    photo: 33736001, alt: 'Three vintage aircraft flying in formation through a pale sky.',
    log: [
      ['06:10', 'OKH — mail and eight cases loaded. Wind 250/12, runway 27.'],
      ['09:35', 'PIK Prestwick — fuel, soup, twenty minutes on the ground.'],
      ['17:50', 'YQX Gander — ceiling 900 ft. Held forty minutes over the bay.'],
      ['04:20 +1', 'YHZ Halifax — passengers ashore before the tide turned.']
    ],
    note: 'Last flown by Capt. F. Marrow with R/O Prue Aldiss. Two seats empty, both sold by Gander.'
  },
  {
    code: 'AT-2', name: 'Shannon Mail', region: 'transatlantic', regionLabel: 'Transatlantic',
    legs: ['OKH', 'BRS', 'SNN'], stops: '1 stop', air: 'HX-2 Perdita',
    block: '5h 05m', distance: '780 mi', fare: '£14', season: 'Year round',
    photo: 1831271, alt: 'An aircraft wing above a field of cloud, mountains below.',
    log: [
      ['07:20', 'OKH — eleven sacks of post, two passengers, one dog.'],
      ['09:05', 'BRS Bristol — post transferred, coffee refused.'],
      ['12:25', 'SNN Shannon — landed into wind, mail handed to the boat.']
    ],
    note: 'The dog was a terrier bound for a vet in Ennis and behaved better than the post.'
  },
  {
    code: 'AT-3', name: 'Azores Passage', region: 'transatlantic', regionLabel: 'Transatlantic',
    legs: ['OKH', 'LIS', 'PDL', 'YQX'], stops: '2 stops', air: 'HX-6 Vesper',
    block: '24h 40m', distance: '3,410 mi', fare: '£58', season: 'May — Aug',
    photo: 2421198, alt: 'Layers of ocean cloud and mountain ridges seen from an aircraft wing.',
    log: [
      ['05:40', 'OKH — sixteen aboard, freight in the rear hold.'],
      ['11:15', 'LIS Lisbon — fuel and a replacement magneto, ninety minutes.'],
      ['15:30', 'PDL Ponta Delgada — overnight, crew to the hotel on the hill.'],
      ['06:10 +1', 'YQX Gander — the long leg flown at 9,000 ft, wind on the tail.']
    ],
    note: 'The magneto had been rebuilt in Lisbon in 1934 and was still wearing its paper tag.'
  },
  {
    code: 'AT-4', name: 'Newfoundland Mail', region: 'transatlantic', regionLabel: 'Transatlantic',
    legs: ['OKH', 'GLA', 'YYT'], stops: '1 stop', air: 'HX-6 Vesper',
    block: '16h 25m', distance: '2,320 mi', fare: '£39', season: 'Apr — Sep',
    photo: 19095699, alt: 'Snow-covered peaks and cloud seen from an aircraft window.',
    log: [
      ['06:00', 'OKH — nine sacks, four passengers, one spare tail wheel.'],
      ['10:20', 'GLA Glasgow — weather report: icebergs south of 48.'],
      ['17:25', 'YYT St John\'s — fog lifting as we arrived, which is rare.']
    ],
    note: 'The spare tail wheel was not needed. It has been carried on eleven crossings.'
  },
  {
    code: 'AL-1', name: 'Bernese Shelf', region: 'alpine', regionLabel: 'Alpine',
    legs: ['OKH', 'ZRH', 'SMV'], stops: '1 stop', air: 'HX-4 Marrow',
    block: '7h 20m', distance: '740 mi', fare: '£17', season: 'May — Oct',
    photo: 27571817, alt: 'A silver 1930s biplane inside an arched hangar.',
    log: [
      ['07:10', 'OKH — four seats, soft bags only as per the card.'],
      ['10:40', 'ZRH Zürich — cloud on the ridge, waited fifty minutes.'],
      ['14:30', 'SMV Samedan — approach down the valley, wheels on gravel.']
    ],
    note: 'Samedan gravel eats tail wheels. We carry two.'
  },
  {
    code: 'AL-2', name: 'Dolomite Mail', region: 'alpine', regionLabel: 'Alpine',
    legs: ['OKH', 'ZRH', 'BZO', 'VCE'], stops: '2 stops', air: 'HX-2 Perdita',
    block: '6h 40m', distance: '690 mi', fare: '£18', season: 'May — Oct',
    photo: 38038516, alt: 'A four-blade propeller and red spinner seen from below against blue sky.',
    log: [
      ['07:40', 'OKH — six seats, two sacks of post, a crate of watches.'],
      ['11:05', 'ZRH Zürich — cloud at 6,400 ft on the northern ridge.'],
      ['13:20', 'BZO Bolzano — gorge clear, landed downhill, brakes warm.'],
      ['14:20', 'VCE Venezia — lagoon haze, no delay worth logging.']
    ],
    note: 'The watches were declared, counted twice, and arrived in the same number.'
  },
  {
    code: 'AL-3', name: 'High Tyrol', region: 'alpine', regionLabel: 'Alpine',
    legs: ['OKH', 'INN', 'SZG'], stops: '1 stop', air: 'HX-2 Perdita',
    block: '5h 55m', distance: '610 mi', fare: '£16', season: 'Jun — Sep',
    photo: 39500207, alt: 'A vintage propeller with a red cowling against a cloudy sky.',
    log: [
      ['08:00', 'OKH — nine aboard, one bicycle dismantled and tied.'],
      ['11:30', 'INN Innsbruck — mountain wind, approach from the east.'],
      ['13:55', 'SZG Salzburg — a passenger asked to see the log. We showed her.']
    ],
    note: 'The bicycle belonged to a man delivering it to his brother, who had bought it unseen.'
  },
  {
    code: 'AL-4', name: 'Jura Ridge', region: 'alpine', regionLabel: 'Alpine',
    legs: ['OKH', 'BSL', 'GVA'], stops: '1 stop', air: 'HX-4 Marrow',
    block: '4h 30m', distance: '430 mi', fare: '£12', season: 'Year round',
    photo: 16329636, alt: 'A radial engine and blue propeller blade close up.',
    log: [
      ['09:15', 'OKH — mail and two passengers, one of them the postmaster.'],
      ['12:00', 'BSL Basel — thirty minutes, weather read twice.'],
      ['13:45', 'GVA Genève — the lake in flat light, the ridge behind cloud.']
    ],
    note: 'The postmaster counted every sack at both ends. He has done so since 1931.'
  },
  {
    code: 'CN-1', name: 'Vienna Vespers', region: 'continental', regionLabel: 'Continental',
    legs: ['OKH', 'BRU', 'VIE'], stops: '1 stop', air: 'HX-6 Vesper',
    block: '9h 10m', distance: '1,150 mi', fare: '£24', season: 'Year round',
    photo: 19589879, alt: 'The aisle of a vintage airliner with red velvet seats.',
    log: [
      ['06:50', 'OKH — fourteen aboard, the galley stocked for a long lunch.'],
      ['10:30', 'BRU Bruxelles — fuel only, twenty-two minutes.'],
      ['16:00', 'VIE Wien — landed in the last of the light.']
    ],
    note: 'The lunch was cold chicken, rye bread and a bottle of something from the steward\'s own cellar.'
  },
  {
    code: 'CN-2', name: 'Loire Valley', region: 'continental', regionLabel: 'Continental',
    legs: ['OKH', 'NTE', 'TUF'], stops: '1 stop', air: 'HX-2 Perdita',
    block: '5h 20m', distance: '560 mi', fare: '£13', season: 'Apr — Oct',
    photo: 2382848, alt: 'A twin-engine aircraft standing in a wide hangar.',
    log: [
      ['08:20', 'OKH — eight aboard, two crates of medical glass.'],
      ['11:10', 'NTE Nantes — runway 25, crosswind eight knots.'],
      ['13:40', 'TUF Tours — glass delivered, all of it whole.']
    ],
    note: 'The glass was packed in straw by the sender and repacked in straw by us.'
  },
  {
    code: 'CN-3', name: 'Bay of Biscay', region: 'continental', regionLabel: 'Continental',
    legs: ['OKH', 'NTE', 'BIO'], stops: '1 stop', air: 'HX-2 Perdita',
    block: '7h 05m', distance: '820 mi', fare: '£21', season: 'Year round',
    photo: 5262808, alt: 'A propeller-driven aircraft being worked on inside a workshop hangar.',
    log: [
      ['07:15', 'OKH — nine seated, one crate of instruments.'],
      ['10:00', 'NTE Nantes — tide out, wind across the runway.'],
      ['14:20', 'BIO Bilbao — arrival in the lee of the hills, no bump.']
    ],
    note: 'The instruments were barometers. All nine read differently at Bilbao. All nine were right.'
  },
  {
    code: 'CN-4', name: 'Bavarian Lakes', region: 'continental', regionLabel: 'Continental',
    legs: ['OKH', 'STR', 'MUC'], stops: '1 stop', air: 'HX-4 Marrow',
    block: '6h 15m', distance: '610 mi', fare: '£15', season: 'May — Sep',
    photo: 33337437, alt: 'A yellow vintage aircraft in flight against a pale blue sky.',
    log: [
      ['08:45', 'OKH — three passengers, mail, a box of seedlings.'],
      ['12:20', 'STR Stuttgart — seedlings watered by the ground crew.'],
      ['15:00', 'MUC München — the lakes silver, the Alps faint behind.']
    ],
    note: 'The seedlings were for a hotel garden and are now, reportedly, a hedge.'
  },
  {
    code: 'CO-1', name: 'Wight Water', region: 'coastal', regionLabel: 'Coastal',
    legs: ['OKH', 'SOU', 'IOW'], stops: '1 stop', air: 'HX-4 Marrow',
    block: '2h 40m', distance: '180 mi', fare: '£7', season: 'Year round',
    photo: 33337426, alt: 'A yellow single-engine aircraft in flight in clear sky.',
    log: [
      ['10:10', 'OKH — two passengers, one of them a boy on his first flight.'],
      ['11:20', 'SOU Southampton — ten minutes on the grass.'],
      ['12:50', 'IOW Bembridge — the boy was allowed to hold the log.']
    ],
    note: 'He wrote his name in it in pencil. We have not rubbed it out.'
  },
  {
    code: 'CO-2', name: 'Hebridean Mail', region: 'coastal', regionLabel: 'Coastal',
    legs: ['OKH', 'GLA', 'SYY'], stops: '1 stop', air: 'HX-4 Marrow',
    block: '5h 10m', distance: '490 mi', fare: '£13', season: 'Year round',
    photo: 20260262, alt: 'Close-up of a 1930s radial engine and propeller.',
    log: [
      ['06:30', 'OKH — the mail, four passengers, a sack of newspapers.'],
      ['10:05', 'GLA Glasgow — newspapers sold at the fence, as usual.'],
      ['14:20', 'SYY Stornoway — wind 210/22, the sea running white.']
    ],
    note: 'The newspapers are the reason the route exists. Nobody has ever pretended otherwise.'
  },
  {
    code: 'CO-3', name: 'Cornish Light', region: 'coastal', regionLabel: 'Coastal',
    legs: ['OKH', 'NQY', 'ISC'], stops: '1 stop', air: 'HX-4 Marrow',
    block: '2h 15m', distance: '160 mi', fare: '£9', season: 'Apr — Oct',
    photo: 6593988, alt: 'A brass pocket compass on a dark wooden surface.',
    log: [
      ['15:40', 'OKH — three passengers and one bicycle.'],
      ['16:50', 'NQY Newquay — twenty minutes on the ground.'],
      ['17:55', 'ISC Scilly — the light going gold over the water.']
    ],
    note: 'Flown four times a week through summer. The bicycle has been on board twice.'
  },
  {
    code: 'CO-4', name: 'Frisian Sands', region: 'coastal', regionLabel: 'Coastal',
    legs: ['OKH', 'RTM', 'TEX'], stops: '1 stop', air: 'HX-2 Perdita',
    block: '3h 55m', distance: '310 mi', fare: '£11', season: 'Year round',
    photo: 5052064, alt: 'A cockpit filled with analogue instruments over the nose of an aircraft.',
    log: [
      ['09:00', 'OKH — six aboard, two crates of bulbs.'],
      ['11:05', 'RTM Rotterdam — customs in the office with the stove.'],
      ['13:10', 'TEX Texel — sand in the carburettor intake, cleaned.']
    ],
    note: 'Frisian sand gets everywhere. The carburettor was cleaned twice.'
  },
  {
    code: 'NM-1', name: 'Night Pouch, Leeds', region: 'night', regionLabel: 'Night mail',
    legs: ['OKH', 'LBA'], stops: 'Direct', air: 'HX-4 Marrow',
    block: '1h 50m', distance: '150 mi', fare: 'Post only', season: 'Year round',
    photo: 30622767, alt: 'Round dials and gauges lit dimly in a vintage cockpit.',
    log: [
      ['22:40', 'OKH — thirty-one sacks, the duty officer and no passengers.'],
      ['23:55', 'LBA Leeds — hand-over at the hangar door, no landing fee.'],
      ['00:30', 'OKH — aeroplane back in the house by half past midnight.']
    ],
    note: 'No passengers on night mail. It is written into the certificate and the insurance.'
  },
  {
    code: 'NM-2', name: 'Amsterdam Pouch', region: 'night', regionLabel: 'Night mail',
    legs: ['OKH', 'AMS'], stops: 'Direct', air: 'HX-2 Perdita',
    block: '2h 25m', distance: '240 mi', fare: 'Post only', season: 'Year round',
    photo: 19589879, alt: 'A vintage airliner aisle with red seats, empty before departure.',
    log: [
      ['23:10', 'OKH — eighteen sacks, two trainee pilots in the jump seats.'],
      ['01:05', 'AMS Schiphol — fog, waited forty minutes on the apron.'],
      ['03:40', 'OKH — the crew back in bed, the pouches on the early boat.']
    ],
    note: 'The trainees were allowed to hold the heading for eleven minutes over the sea.'
  },
  {
    code: 'NM-3', name: 'Paris Dawn Pouch', region: 'night', regionLabel: 'Night mail',
    legs: ['OKH', 'LBG'], stops: 'Direct', air: 'HX-2 Perdita',
    block: '2h 05m', distance: '220 mi', fare: 'Post only', season: 'Year round',
    photo: 27571817, alt: 'A silver biplane under the roof lights of a hangar at night.',
    log: [
      ['03:20', 'OKH — eleven sacks, a diplomatic packet, one sleepy courier.'],
      ['05:05', 'LBG Le Bourget — dawn just breaking, packet signed for.'],
      ['05:40', 'LBG — fuelled and away before the commercial traffic.']
    ],
    note: 'The courier slept through both landings and woke at the fence, convinced we had never left.'
  }
];

/* ------------------------------------------------------------------ render */
const grid = document.querySelector('[data-grid]');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const card = (r) => `
<article class="rcard" data-region="${r.region}" data-route="${r.code}" data-key="${esc((r.name + ' ' + r.code + ' ' + r.legs.join(' ') + ' ' + r.air + ' ' + r.regionLabel + ' ' + r.season).toLowerCase())}">
  <div class="rcard__inner">
    <div class="rcard__face rcard__front">
      <figure class="rcard__media">
        <img src="${PHOTO(r.photo)}" alt="${esc(r.alt)}" width="1200" height="800" loading="lazy" decoding="async">
        <span class="rcard__season mono">${esc(r.season)}</span>
        <span class="rcard__stops mono">${esc(r.stops)}</span>
      </figure>
      <div class="rcard__body">
        <div class="rcard__topline">
          <span class="code">${r.code}</span>
          <span class="mono dim">${esc(r.regionLabel)}</span>
        </div>
        <h3>${esc(r.name)}</h3>
        <p class="rcard__legs mono">${r.legs.join(' <i>·</i> ')}</p>
        <dl class="rcard__metrics">
          <div><dt>Block</dt><dd>${esc(r.block)}</dd></div>
          <div><dt>Distance</dt><dd>${esc(r.distance)}</dd></div>
          <div><dt>Fare</dt><dd>${esc(r.fare)}</dd></div>
        </dl>
        <div class="rcard__foot">
          <span class="mono dim">${esc(r.air)}</span>
          <button class="rcard__flip" type="button" data-flip aria-label="Turn ${esc(r.name)} for the flight log">
            Flight log
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8a5 5 0 1 1 1.6 3.7M3 12V8.5h3.5" stroke="currentColor" stroke-width="1.3"/></svg>
          </button>
        </div>
      </div>
    </div>
    <div class="rcard__face rcard__back">
      <div class="rcard__perf" aria-hidden="true"></div>
      <header class="rcard__backhead">
        <span class="code">${r.code}</span>
        <span class="mono dim">Flight log · most recent</span>
      </header>
      <h4>${esc(r.name)}</h4>
      <ol class="rcard__log">
        ${r.log.map(([t, txt]) => `<li><b>${esc(t)}</b><span>${esc(txt)}</span></li>`).join('')}
      </ol>
      <p class="rcard__note">${esc(r.note)}</p>
      <footer class="rcard__backfoot">
        <button class="rcard__flip rcard__flip--back" type="button" data-unflip aria-label="Turn ${esc(r.name)} back">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.6-3.7M13 4v3.5H9.5" stroke="currentColor" stroke-width="1.3"/></svg>
          Return
        </button>
        <a class="link-arrow" href="charter.html?route=${r.code}#book">Request ${r.code}
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5"/></svg>
        </a>
      </footer>
    </div>
  </div>
</article>`;

if (grid) {
  grid.innerHTML = routes.map(card).join('');

  const cards = Array.from(grid.querySelectorAll('.rcard'));
  const status = document.querySelector('[data-status]');
  const reset = document.querySelector('[data-reset]');
  const empty = document.querySelector('[data-empty]');
  const q = document.querySelector('[data-q]');
  const chips = Array.from(document.querySelectorAll('[data-filter]'));
  let activeRegion = 'all';
  let query = '';

  const apply = () => {
    let shown = 0;
    cards.forEach((c) => {
      const regionOk = activeRegion === 'all' || c.dataset.region === activeRegion;
      const queryOk = !query || c.dataset.key.includes(query);
      const on = regionOk && queryOk;
      c.hidden = !on;
      if (on) shown += 1;
    });
    if (status) status.textContent = `${shown} route${shown === 1 ? '' : 's'} shown`;
    if (empty) empty.hidden = shown !== 0;
    if (reset) reset.hidden = query === '' && activeRegion === 'all';
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeRegion = chip.dataset.filter;
      chips.forEach((c) => {
        const on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', String(on));
      });
      apply();
    });
  });

  if (q) {
    q.addEventListener('input', () => {
      query = q.value.trim().toLowerCase();
      apply();
    });
  }

  if (reset) {
    reset.addEventListener('click', () => {
      activeRegion = 'all';
      query = '';
      if (q) q.value = '';
      chips.forEach((c) => {
        const on = c.dataset.filter === 'all';
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', String(on));
      });
      apply();
    });
  }

  /* 3D flip */
  grid.addEventListener('click', (e) => {
    const flip = e.target.closest('[data-flip]');
    const unflip = e.target.closest('[data-unflip]');
    if (!flip && !unflip) return;
    const cardEl = e.target.closest('.rcard');
    if (!cardEl) return;
    const on = !cardEl.classList.contains('is-flipped');
    cardEl.classList.toggle('is-flipped', on);
    const back = cardEl.querySelector('.rcard__back');
    const frontBtn = cardEl.querySelector('.rcard__front [data-flip]');
    if (back) back.inert = !on;
    if (frontBtn) frontBtn.inert = on;
    const target = on ? cardEl.querySelector('[data-unflip]') : frontBtn;
    if (target) target.focus({ preventScroll: true });
  });

  /* start every back face inert */
  cards.forEach((c) => {
    const back = c.querySelector('.rcard__back');
    if (back) back.inert = true;
  });

  apply();
  window.OakhavenRoutes = { routes, apply, count: cards.length };
}
