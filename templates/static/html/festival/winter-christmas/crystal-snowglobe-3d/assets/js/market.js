/* ==========================================================================
   FROSTVALE — market.js
   A hand-drawn courtyard map: ten stalls, a fir tree, a carol stage,
   plus the evening schedule.
   ========================================================================== */

const TYPE = {
  mulled: { label: 'Mulled & cider', color: '#E11D48', ink: '#FFE3E8' },
  sweets: { label: 'Sweets & nuts', color: '#FBBF24', ink: '#2A1B06' },
  gifts: { label: 'Gifts & wrap', color: '#93C5FD', ink: '#0E2238' },
  carols: { label: 'Carols', color: '#3F7A5C', ink: '#EAF7F0' },
  letters: { label: 'Letters', color: '#C9C2D8', ink: '#241631' }
};

const STALLS = [
  {
    no: 1, name: 'Mulled & Mischief', type: 'mulled', angle: 0,
    keeper: 'Hedda & Bo', open: '16:00 – 21:00', price: 'Glögg €4 · flask €18',
    where: 'North gate, first on the left',
    desc: 'Two copper cauldrons, one recipe with too much cardamom, and a hip flask for the walk home. Ask for the “second cup” and Hedda will add a spoon of cloudberry jam.'
  },
  {
    no: 2, name: 'Kettle & Crumb', type: 'sweets', angle: 36,
    keeper: 'Ines Voll', open: '16:00 – 20:30', price: 'Gingerbread €2.50 · stollen €9',
    where: 'North-east corner, beside the braziers',
    desc: 'Gingerbread stamped with the Frostvale snowflake, stollen cut thick, and a jar of burnt-sugar butter that has ruined many a January diet.'
  },
  {
    no: 3, name: 'The Glasshouse', type: 'gifts', angle: 72,
    keeper: 'Marek of the works', open: '16:00 – 21:00', price: 'Baubles €12 · globes from €132',
    where: 'East arcade, widest counter',
    desc: 'Seconds, samples and one-off domes from the crystal works next door. Every globe here has a small flaw and a matching discount; Marek will point out the flaw before you find it.'
  },
  {
    no: 4, name: 'Fir & Flame', type: 'gifts', angle: 108,
    keeper: 'Aunt Vela', open: '16:00 – 21:00', price: 'Candles €8 · wax melts €5',
    where: 'East arcade, under the ivy',
    desc: 'Hand-dipped tapers in fir green and oxblood, beeswax stars, and a pot of wax over a low flame that makes the whole arcade smell like a church at Christmas.'
  },
  {
    no: 5, name: 'Ribbon Room', type: 'gifts', angle: 144,
    keeper: 'Ines & the wrapping bench', open: '16:00 – 21:00', price: 'Wrapping free with any purchase',
    where: 'South-east, by the stage steps',
    desc: 'Paper by the metre, satin by the reel, and two benches where you can wrap your own or let Ines do it while you talk. The studio upstairs keeps the same colours.'
  },
  {
    no: 6, name: 'Carol Kiosk', type: 'carols', angle: 180,
    keeper: 'The St Agnes choir', open: '17:30 – 21:00', price: 'Songbook €3 · lantern €14',
    where: 'South gate, facing the tree',
    desc: 'Printed songbooks with the harmonies written in, paper lanterns on canes, and the running order for the six o’clock sing. Choir members will teach you the alto line, badly and gladly.'
  },
  {
    no: 7, name: 'Nisse & Nut', type: 'sweets', angle: 216,
    keeper: 'Old Peder', open: '16:00 – 21:00', price: 'Roasted nuts €3.50 · marzipan €6',
    where: 'South-west corner, smells of burnt sugar',
    desc: 'Chestnuts and hazelnuts roasted in a drum, marzipan shaped like small pigs, and a wooden nisse by the till who has been “for sale” for eleven years.'
  },
  {
    no: 8, name: 'The Gilded Pear', type: 'gifts', angle: 252,
    keeper: 'Salka Rune', open: '16:00 – 20:30', price: 'Ornaments €9 – €48',
    where: 'West arcade, gold sign',
    desc: 'Blown-glass pears, walnuts and birds dipped in gold leaf. Salka will wrap each one in tissue and tell you which branch it wants to hang from.'
  },
  {
    no: 9, name: 'Post to the North', type: 'letters', angle: 288,
    keeper: 'The postal volunteers', open: '16:00 – 20:00', price: 'Letter free · wax seal €2',
    where: 'North-west corner, red post box',
    desc: 'Paper, pens, wax and a post box that goes somewhere mysterious on the 23rd. Volunteers will address it for you if your handwriting has given up in the cold.'
  },
  {
    no: 10, name: 'Snowline Sweets', type: 'sweets', angle: 324,
    keeper: 'Tove & the chocolate counter', open: '16:00 – 21:00', price: 'Candy canes €2 · bark €5',
    where: 'North-east arcade, striped awning',
    desc: 'Candy canes pulled on the hour, dark chocolate bark with sea salt and dried cranberries, and a bowl of sugar plums for anyone under ten or over seventy.'
  }
];

/* ------------------------------------------------------------- svg pieces */
function scallopPath(w, h) {
  const x0 = -w / 2;
  const x1 = w / 2;
  const steps = 6;
  const step = w / steps;
  let d = `M${x0},${-h} L${x1},${-h} L${x1},${-h * 0.22}`;
  for (let i = 0; i < steps; i++) {
    const xa = x1 - i * step;
    const xb = xa - step;
    d += ` Q${(xa + xb) / 2},${-h * 0.22 + 13} ${xb},${-h * 0.22}`;
  }
  d += ' Z';
  return d;
}

function stallSvg(stall, index) {
  const t = TYPE[stall.type];
  const clipId = `clip-${index}`;
  const awning = scallopPath(120, 28);
  const stripes = [];
  for (let i = 1; i < 6; i += 2) {
    stripes.push(`<rect x="${-60 + i * 20}" y="-40" width="7" height="46" fill="#F4E9D8" opacity=".5"/>`);
  }
  return `
  <g class="stall-hit" data-stall="${stall.no}" tabindex="0" role="button" aria-label="Stall ${String(stall.no).padStart(2, '0')} — ${stall.name}, ${t.label}">
    <g class="stall-body">
      <ellipse cx="0" cy="42" rx="58" ry="10" fill="rgba(4,2,8,.45)"/>
      <rect x="-54" y="-4" width="108" height="40" rx="3" fill="#2A1B33"/>
      <rect x="-50" y="6" width="100" height="22" fill="#4A2C1C"/>
      <rect x="-50" y="6" width="100" height="22" fill="url(#counterShade)"/>
      <rect x="-58" y="2" width="116" height="6" rx="2" fill="#6B4A22"/>
      <rect x="-46" y="0" width="4" height="34" fill="#3A2418"/>
      <rect x="42" y="0" width="4" height="34" fill="#3A2418"/>
      <path d="${awning}" fill="${t.color}"/>
      <g clip-path="url(#${clipId})">
        ${stripes.join('')}
      </g>
      <path d="${awning}" fill="none" stroke="rgba(10,6,16,.55)" stroke-width="2"/>
      <path d="${awning}" fill="url(#awningShade)"/>
      <circle cx="0" cy="-22" r="12.5" fill="#160F24" stroke="${t.color}" stroke-width="1.7"/>
      <text x="0" y="-17.4" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" fill="${t.color}" stroke="none">${String(stall.no).padStart(2, '0')}</text>
      <circle class="stall-ring" cx="0" cy="4" r="72" fill="none" stroke="${t.color}" stroke-width="1.4" stroke-dasharray="3 6"/>
    </g>
  </g>`;
}

function buildMap() {
  const svg = document.getElementById('market-map');
  if (!svg) return;
  const cx = 450;
  const cy = 390;
  const rx = 316;
  const ry = 254;

  const sorted = STALLS.map((s, i) => {
    const a = (s.angle * Math.PI) / 180;
    return { ...s, i, x: cx + Math.sin(a) * rx, y: cy - Math.cos(a) * ry };
  }).sort((a, b) => a.y - b.y);

  const stallMarkup = sorted.map((s) => {
    const deg = s.angle;
    const label = `<text class="stall-label" x="${s.x.toFixed(1)}" y="${(s.y + 58).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="8.4" letter-spacing="1.4" fill="#C9C2D8" opacity=".9">${s.name.replace(/^The /, '').split(' ')[0].toUpperCase()}</text>`;
    return `<g transform="translate(${s.x.toFixed(1)},${s.y.toFixed(1)}) rotate(${deg}) scale(0.86)">${stallSvg(s, s.i)}</g>${label}`;
  }).join('');

  const lanterns = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    const x = cx + Math.sin(a) * 352;
    const y = cy - Math.cos(a) * 290;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.4" fill="#FBBF24" opacity="${0.35 + (i % 3) * 0.18}"/>`;
  }).join('');

  svg.innerHTML = `
    <defs>
      <radialGradient id="plazaGlow" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="#2B1B3E"/>
        <stop offset="70%" stop-color="#1B1129"/>
        <stop offset="100%" stop-color="#140D21"/>
      </radialGradient>
      <linearGradient id="awningShade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="rgba(255,255,255,.16)"/>
        <stop offset="55%" stop-color="rgba(255,255,255,0)"/>
        <stop offset="100%" stop-color="rgba(0,0,0,.22)"/>
      </linearGradient>
      <linearGradient id="counterShade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="rgba(255,255,255,.14)"/>
        <stop offset="100%" stop-color="rgba(0,0,0,.28)"/>
      </linearGradient>
      <radialGradient id="treeGlow" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stop-color="rgba(251,191,36,.22)"/>
        <stop offset="100%" stop-color="rgba(251,191,36,0)"/>
      </radialGradient>
      ${STALLS.map((s, i) => `<clipPath id="clip-${i}"><path d="${scallopPath(120, 34)}"/></clipPath>`).join('')}
      <pattern id="cobble" width="26" height="26" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="6" r="1.1" fill="rgba(241,245,249,.07)"/>
        <circle cx="19" cy="17" r="1.1" fill="rgba(241,245,249,.05)"/>
      </pattern>
    </defs>

    <rect width="900" height="760" fill="#140D21"/>
    <rect width="900" height="760" fill="url(#cobble)"/>

    <!-- approach lanes -->
    <g stroke="rgba(241,245,249,.16)" stroke-width="1.2" stroke-dasharray="2 7" fill="none">
      <path d="M450 756 V 650"/>
      <path d="M60 128 L 268 258"/>
      <path d="M840 128 L 632 258"/>
      <path d="M44 648 L 262 552"/>
      <path d="M856 648 L 638 552"/>
    </g>
    <text x="450" y="742" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" letter-spacing="4" fill="#7C6E97">KETTLE LANE</text>

    <!-- courtyard -->
    <ellipse cx="${cx}" cy="${cy}" rx="352" ry="290" fill="url(#plazaGlow)"/>
    <ellipse cx="${cx}" cy="${cy}" rx="352" ry="290" fill="none" stroke="rgba(251,191,36,.18)" stroke-width="1"/>
    <ellipse cx="${cx}" cy="${cy}" rx="318" ry="262" fill="none" stroke="rgba(241,245,249,.10)" stroke-width="1" stroke-dasharray="1 6"/>
    ${lanterns}

    <!-- carol stage -->
    <g transform="translate(${cx},288)">
      <ellipse cx="0" cy="0" rx="112" ry="38" fill="#241733" stroke="rgba(241,245,249,.14)"/>
      <ellipse cx="0" cy="-6" rx="112" ry="38" fill="#2B1B3E" stroke="rgba(251,191,36,.22)"/>
      <path d="M-112,-6 A112,38 0 0 1 112,-6" fill="none" stroke="rgba(251,191,36,.28)"/>
      <text x="0" y="-12" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9" letter-spacing="3" fill="#D8C7A6">CAROL STAGE</text>
      <text x="0" y="8" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.5" letter-spacing="2" fill="#8E7FAA">BRASS BAND · 18:00</text>
      <g stroke="#8C7F5A" stroke-width="1.2" fill="none" opacity=".7">
        <path d="M-70,-24 v-14 M70,-24 v-14"/>
      </g>
      <g fill="#FBBF24" opacity=".8">
        <circle cx="-70" cy="-40" r="2.4"/><circle cx="70" cy="-40" r="2.4"/>
      </g>
    </g>

    <!-- central tree -->
    <g transform="translate(${cx},${cy + 72})">
      <ellipse cx="0" cy="34" rx="86" ry="20" fill="rgba(251,191,36,.06)"/>
      <circle cx="0" cy="0" r="118" fill="url(#treeGlow)"/>
      <rect x="-9" y="6" width="18" height="34" rx="2" fill="#5C3A22"/>
      <path d="M0,-96 L38,-24 L-38,-24 Z" fill="#2F6B4F"/>
      <path d="M0,-58 L50,16 L-50,16 Z" fill="#356F53"/>
      <path d="M0,-18 L60,48 L-60,48 Z" fill="#3F7A5C"/>
      <path d="M0,-96 L-26,-50 L26,-50 Z" fill="#F1F5F9" opacity=".18"/>
      <g fill="#FBBF24">
        <circle cx="-22" cy="-8" r="2.6"/><circle cx="18" cy="-30" r="2.2"/><circle cx="30" cy="22" r="2.6"/>
        <circle cx="-38" cy="26" r="2.2"/><circle cx="4" cy="-70" r="2.2"/><circle cx="-6" cy="38" r="2.6"/>
      </g>
      <path d="M0,-112 l3.2,7.4 8,0.8 -6,5.4 1.8,7.8 -7,-4 -7,4 1.8,-7.8 -6,-5.4 8,-0.8z" fill="#FBBF24"/>
      <text x="0" y="86" text-anchor="middle" font-family="ui-monospace, monospace" font-size="7.5" letter-spacing="3" fill="#8E7FAA">THE COURTYARD FIR</text>
    </g>

    ${stallMarkup}

    <!-- archway -->
    <g transform="translate(${cx},670)">
      <path d="M-40,28 V-2 A40,40 0 0 1 40,-2 V28" fill="none" stroke="rgba(241,245,249,.2)" stroke-width="2"/>
      <circle cx="0" cy="-2" r="3" fill="#FBBF24" opacity=".7"/>
    </g>
  `;
}

/* ------------------------------------------------------------- detail card */
const emptyEl = document.querySelector('[data-stall-empty]');
const bodyEl = document.querySelector('[data-stall-body]');
const sNo = document.querySelector('[data-s-no]');
const sType = document.querySelector('[data-s-type]');
const sName = document.querySelector('[data-s-name]');
const sDesc = document.querySelector('[data-s-desc]');
const sKeeper = document.querySelector('[data-s-keeper]');
const sOpen = document.querySelector('[data-s-open]');
const sPrice = document.querySelector('[data-s-price]');
const sWhere = document.querySelector('[data-s-where]');

let activeNo = null;

function selectStall(no) {
  const stall = STALLS.find((s) => s.no === no);
  if (!stall) return;
  activeNo = no;
  if (emptyEl) emptyEl.hidden = true;
  if (bodyEl) bodyEl.hidden = false;
  if (sNo) sNo.textContent = `Stall ${String(stall.no).padStart(2, '0')}`;
  if (sType) sType.textContent = TYPE[stall.type].label;
  if (sName) sName.textContent = stall.name;
  if (sDesc) sDesc.textContent = stall.desc;
  if (sKeeper) sKeeper.textContent = stall.keeper;
  if (sOpen) sOpen.textContent = stall.open;
  if (sPrice) sPrice.textContent = stall.price;
  if (sWhere) sWhere.textContent = stall.where;

  document.querySelectorAll('.stall-hit').forEach((el) => {
    el.classList.toggle('is-active', Number(el.dataset.stall) === no);
    el.setAttribute('aria-pressed', Number(el.dataset.stall) === no ? 'true' : 'false');
  });
  if (window.Frostvale) window.Frostvale.audio.play('starlight');

  // nudge focus for keyboard users who activated via Enter
  const card = document.getElementById('stall-detail');
  if (card && card.scrollIntoView && window.matchMedia('(max-width: 980px)').matches) {
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function bindStalls() {
  document.querySelectorAll('.stall-hit').forEach((el) => {
    el.addEventListener('click', () => selectStall(Number(el.dataset.stall)));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectStall(Number(el.dataset.stall));
      }
    });
  });
}

/* ----------------------------------------------------------------- filters */
function bindFilters() {
  const chips = Array.from(document.querySelectorAll('[data-filter]'));
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;
      chips.forEach((c) => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
      document.querySelectorAll('.stall-hit').forEach((el) => {
        const stall = STALLS.find((s) => s.no === Number(el.dataset.stall));
        const show = filter === 'all' || (stall && stall.type === filter);
        el.classList.toggle('is-dim', !show);
        el.setAttribute('aria-disabled', show ? 'false' : 'true');
      });
    });
  });
}

/* ---------------------------------------------------------------- schedule */
const SCHEDULE = [
  {
    day: 'Friday 11 December', rows: [
      ['16:00', 'Stalls open', 'Ten stalls, braziers lit, first glögg poured', 'Courtyard'],
      ['17:00', 'Lantern making', 'Paper, cane and a little too much glue', 'Ribbon Room'],
      ['18:00', 'Brass band carols', 'Forty minutes, sing along if you know it', 'Carol stage'],
      ['19:30', 'Glögg tasting', 'Four recipes, one vote, no refunds', 'Stall 01'],
      ['20:00', 'Candy cane pulling', 'On the hour, every hour, until close', 'Stall 10'],
      ['21:00', 'Last pour & lantern walk', 'Out through the arch and down Kettle Lane', 'South gate']
    ]
  },
  {
    day: 'Saturday 12 December', rows: [
      ['16:00', 'Stalls open', 'The busiest evening of the season', 'Courtyard'],
      ['16:30', 'Wreath workshop', 'Fir, eucalyptus, ribbon. Bring secateurs', 'Ribbon Room'],
      ['17:30', 'Story hour', 'The Snowman of Kettle Lane, read aloud', 'Carol stage'],
      ['18:00', 'Choir of St Agnes', 'Nine voices, one very old hymn', 'Carol stage'],
      ['19:00', 'Snowman building', 'Judged by height, hat and general attitude', 'Courtyard'],
      ['20:00', 'Wrap marathon', 'Free wrapping for anything you bought tonight', 'Ribbon Room'],
      ['21:00', 'Lantern walk', 'Down to the river and back by the bridge', 'South gate']
    ]
  },
  {
    day: 'Sunday 13 December', rows: [
      ['15:00', 'Stalls open early', 'Gingerbread before the light goes', 'Courtyard'],
      ['16:00', 'Letter writing', 'Paper, pens, wax seals and a post box', 'Stall 09'],
      ['17:00', 'Glögg & gingerbread pairing', 'A short, warm, slightly chaotic talk', 'Stall 01'],
      ['17:30', 'Carol singalong', 'The full songbook, harmonies included', 'Carol stage'],
      ['19:00', 'Ornament swap', 'Bring one, take one, no questions', 'Stall 08'],
      ['20:30', 'Closing bells', 'The courtyard goes quiet until Thursday', 'Carol stage']
    ]
  }
];

function renderDay(index) {
  const list = document.getElementById('sched-list');
  if (!list) return;
  const day = SCHEDULE[index];
  if (!day) return;
  const now = new Date();
  const dayMap = { 5: 0, 6: 1, 0: 2 };
  const todayIndex = dayMap[now.getDay()];
  const minutes = now.getHours() * 60 + now.getMinutes();

  list.innerHTML = day.rows.map(([time, what, sub, where]) => {
    const [h, m] = time.split(':').map(Number);
    const isNow = todayIndex === index && minutes >= h * 60 + m && minutes < h * 60 + m + 55;
    return `<div class="sched-row${isNow ? ' is-now' : ''}">
      <time>${time}</time>
      <div class="what"><b>${what}</b><span>${sub}</span></div>
      <span class="where">${where}</span>
    </div>`;
  }).join('');
}

function bindDays() {
  const tabs = Array.from(document.querySelectorAll('[data-day]'));
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.setAttribute('aria-pressed', t === tab ? 'true' : 'false'));
      renderDay(Number(tab.dataset.day));
    });
  });
}

/* ------------------------------------------------------------------ boot */
buildMap();
bindStalls();
bindFilters();
bindDays();
renderDay(0);

// deep-link a stall: market.html?stall=5
const params = new URLSearchParams(window.location.search);
const wanted = Number(params.get('stall'));
if (wanted) selectStall(wanted);
