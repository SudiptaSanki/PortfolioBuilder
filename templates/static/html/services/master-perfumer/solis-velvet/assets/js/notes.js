/* Solis Velvet — journal: still ribbon, Quina, origin notes, editions carousel. */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================= ribbon scenes ================= */
  const FRAMES = [
    { tag: 'Copper still · 07:20', scene: stillScene },
    { tag: 'Condenser · 08:05', scene: condenserScene },
    { tag: 'Wrapping table · 09:40', scene: wrapScene },
    { tag: 'Frost on the window · 07:55', scene: frostScene },
    { tag: 'Fir prunings · 08:30', scene: pineScene },
    { tag: 'Fig, cut · 10:15', scene: figScene },
    { tag: 'Yuzu peel · 11:00', scene: citrusScene },
    { tag: 'The seal · 16:40', scene: sealScene }
  ];

  function base(i, extra) {
    return `<svg class="scene" viewBox="0 0 240 180" aria-hidden="true">
      <defs>
        <linearGradient id="sky${i}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2A1433"/><stop offset="1" stop-color="#150A1A"/>
        </linearGradient>
        <linearGradient id="cu${i}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#7A4A22"/><stop offset=".4" stop-color="#E3A85C"/><stop offset=".7" stop-color="#B4783A"/><stop offset="1" stop-color="#5C3310"/>
        </linearGradient>
      </defs>
      <rect width="240" height="180" fill="url(#sky${i})"/>
      ${extra}
    </svg>`;
  }

  function stillScene(i) {
    return base(i, `
      <ellipse cx="120" cy="160" rx="62" ry="7" fill="#0D0411" opacity=".7"/>
      <g>
        <path d="M78 96 q0 -22 20 -26 v-16 h44 v16 q20 4 20 26 v30 q0 20 -42 20 t-42 -20Z" fill="url(#cu${i})" stroke="#F3D2A0" stroke-opacity=".35"/>
        <rect x="104" y="44" width="32" height="24" rx="3" fill="url(#cu${i})"/>
        <ellipse cx="120" cy="44" rx="16" ry="5" fill="#E3A85C"/>
        <path d="M120 44 v-18 q0 -6 8 -6 t14 8" stroke="#C98E4B" stroke-width="4" fill="none" stroke-linecap="round"/>
        <rect x="70" y="140" width="100" height="8" rx="2" fill="#3A2418"/>
        <g fill="#F59E0B">
          <path class="flame" d="M104 140 q6 -16 0 -22 q10 8 8 22Z" opacity=".85"/>
          <path class="flame" d="M120 142 q7 -18 0 -26 q12 10 9 26Z"/>
          <path class="flame" d="M136 140 q6 -16 0 -22 q10 8 8 22Z" opacity=".85"/>
        </g>
        <g fill="#FAF5FF" opacity=".7">
          <circle class="bub" cx="106" cy="128" r="2.2" style="animation-delay:0s"/>
          <circle class="bub" cx="120" cy="132" r="1.8" style="animation-delay:.9s"/>
          <circle class="bub" cx="132" cy="126" r="2.4" style="animation-delay:1.7s"/>
          <circle class="bub" cx="114" cy="134" r="1.5" style="animation-delay:2.4s"/>
        </g>
        <text x="120" y="112" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="6" letter-spacing="1.6" fill="#2A1408">SV · NO 1</text>
      </g>
      <path d="M180 34 q6 10 0 20" stroke="#C98E4B" stroke-width="1.4" fill="none" opacity=".5"/>
      <text x="16" y="168" font-family="'Commit Mono', monospace" font-size="5.6" letter-spacing="1.4" fill="#9C86A6">RUN 41 · 07:20</text>
    `);
  }

  function condenserScene(i) {
    return base(i, `
      <g stroke="url(#cu${i})" stroke-width="5" fill="none" stroke-linecap="round">
        <path d="M64 30 q46 8 46 26 t-46 26 t46 26 t-24 22"/>
      </g>
      <rect x="40" y="26" width="14" height="16" rx="2" fill="#C98E4B"/>
      <g fill="#F0AFCB">
        <circle class="drop" cx="152" cy="118" r="2.4" style="animation-delay:.2s"/>
        <circle class="drop" cx="152" cy="118" r="2" style="animation-delay:1.4s"/>
      </g>
      <path d="M138 96 h28 l-6 24 h-16Z" fill="#F5F3F7" opacity=".14" stroke="#FAF5FF" stroke-opacity=".3"/>
      <path d="M140 96 h24 l-3 10 h-18Z" fill="#F59E0B" opacity=".5"/>
      <text x="16" y="168" font-family="'Commit Mono', monospace" font-size="5.6" letter-spacing="1.4" fill="#9C86A6">CONDENSER · 08:05</text>
      <circle cx="206" cy="40" r="14" fill="none" stroke="#F59E0B" stroke-opacity=".25"/>
      <text x="206" y="43" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="6" fill="#F59E0B">9°</text>
    `);
  }

  function wrapScene(i) {
    return base(i, `
      <ellipse cx="120" cy="156" rx="66" ry="8" fill="#0D0411" opacity=".7"/>
      <rect x="56" y="86" width="128" height="62" rx="3" fill="#3A2044"/>
      <rect x="50" y="76" width="140" height="18" rx="3" fill="#4A2A58"/>
      <rect x="110" y="76" width="20" height="72" fill="#F5F3F7" opacity=".9"/>
      <rect x="56" y="112" width="128" height="6" fill="#F5F3F7" opacity=".9"/>
      <circle cx="120" cy="76" r="9" fill="#F59E0B"/>
      <path d="M120 76 q-18 -16 -24 -4 q-4 10 24 4Z" fill="#F5F3F7" opacity=".85"/>
      <path d="M120 76 q18 -16 24 -4 q4 10 -24 4Z" fill="#F5F3F7" opacity=".85"/>
      <g stroke="#2E7D5B" stroke-width="2" fill="none" opacity=".8">
        <path d="M168 92 q12 -14 20 -6 M168 92 q14 -2 18 8"/>
      </g>
      <text x="16" y="168" font-family="'Commit Mono', monospace" font-size="5.6" letter-spacing="1.4" fill="#9C86A6">WRAPPING · 09:40</text>
    `);
  }

  function frostScene(i) {
    return base(i, `
      <rect x="26" y="26" width="188" height="120" rx="2" fill="#1F1330" stroke="#FAF5FF" stroke-opacity=".2"/>
      <g stroke="#C6E4F5" stroke-opacity=".55" stroke-width="1" fill="none">
        <path d="M26 86 h188 M120 26 v120"/>
        <path d="M40 40 q30 30 40 84 M200 40 q-30 30 -40 84"/>
      </g>
      <g stroke="#F5F3F7" stroke-opacity=".7" stroke-width=".8" fill="none">
        <path d="M60 60 l10 10 M70 60 l-10 10 M150 120 l12 12 M162 120 l-12 12 M88 120 l8 8 M96 120 l-8 8"/>
      </g>
      <g fill="#FAF5FF">
        <circle class="flake" cx="60" cy="40" r="1.6" style="animation-delay:0s"/>
        <circle class="flake" cx="96" cy="56" r="1.2" style="animation-delay:1.1s"/>
        <circle class="flake" cx="150" cy="44" r="1.8" style="animation-delay:2s"/>
        <circle class="flake" cx="184" cy="70" r="1.3" style="animation-delay:.6s"/>
      </g>
      <text x="16" y="168" font-family="'Commit Mono', monospace" font-size="5.6" letter-spacing="1.4" fill="#9C86A6">FROST · 07:55</text>
    `);
  }

  function pineScene(i) {
    return base(i, `
      <path d="M30 150 q60 -40 110 -90 q30 -20 70 -24" stroke="#4A3A24" stroke-width="4" fill="none"/>
      <g stroke="#4F8C6B" stroke-width="1.7" fill="none">
        ${Array.from({ length: 22 }).map((_, k) => {
          const x = 44 + k * 8;
          const y = 148 - k * 5.2;
          return `<path d="M${x} ${y} l-10 -9 M${x} ${y} l-3 -13 M${x} ${y} l7 -12 M${x} ${y} l12 -9"/>`;
        }).join('')}
      </g>
      <g fill="#F59E0B" opacity=".9">
        <circle cx="150" cy="112" r="3"/><circle cx="186" cy="60" r="2.4"/>
      </g>
      <text x="16" y="168" font-family="'Commit Mono', monospace" font-size="5.6" letter-spacing="1.4" fill="#9C86A6">FIR · 08:30</text>
    `);
  }

  function figScene(i) {
    return base(i, `
      <ellipse cx="120" cy="150" rx="60" ry="7" fill="#0D0411" opacity=".6"/>
      <path d="M76 76 q22 -18 44 0 q18 18 0 44 q-22 22 -44 0 q-18 -26 0 -44Z" fill="#4E2138"/>
      <path d="M76 76 q22 -18 44 0 q18 18 0 44 q-22 22 -44 0 q-18 -26 0 -44Z" fill="#7A2F56" opacity=".55"/>
      <g fill="#F0AFCB" opacity=".85">
        ${Array.from({ length: 14 }).map((_, k) => `<circle cx="${86 + (k % 5) * 9}" cy="${92 + Math.floor(k / 5) * 10}" r="1.6"/>`).join('')}
      </g>
      <path d="M98 154 q0 -22 22 -22 q22 0 22 22Z" fill="#5C2A44"/>
      <path d="M160 62 q26 -12 34 8 q-20 18 -34 10 q-10 -8 0 -18Z" fill="#3E7A58" opacity=".85"/>
      <path d="M160 62 q20 14 34 8" stroke="#9FD8B6" stroke-width="1" fill="none" opacity=".6"/>
      <text x="16" y="168" font-family="'Commit Mono', monospace" font-size="5.6" letter-spacing="1.4" fill="#9C86A6">FIG · 10:15</text>
    `);
  }

  function citrusScene(i) {
    return base(i, `
      <circle cx="116" cy="94" r="40" fill="#D0870F"/>
      <circle cx="116" cy="94" r="40" fill="#F59E0B" opacity=".45"/>
      <circle cx="116" cy="94" r="30" fill="none" stroke="#FFF3D6" stroke-width="1.4" stroke-opacity=".7"/>
      <g stroke="#FFF3D6" stroke-width="1" stroke-opacity=".55">
        ${Array.from({ length: 8 }).map((_, k) => {
          const a = (k / 8) * Math.PI * 2;
          return `<path d="M116 94 L${116 + Math.cos(a) * 29} ${94 + Math.sin(a) * 29}"/>`;
        }).join('')}
      </g>
      <path d="M150 120 q34 -18 44 4 q-16 26 -44 14 q-16 -8 0 -18Z" fill="#E3A11B"/>
      <path d="M150 120 q30 10 44 4" stroke="#FFF3D6" stroke-width="1" fill="none" opacity=".6"/>
      <g fill="#FFE9B8" opacity=".8">
        <circle class="peel" cx="170" cy="150" r="1.4" style="animation-delay:.3s"/>
        <circle class="peel" cx="186" cy="144" r="1.1" style="animation-delay:1.2s"/>
      </g>
      <text x="16" y="168" font-family="'Commit Mono', monospace" font-size="5.6" letter-spacing="1.4" fill="#9C86A6">YUZU · 11:00</text>
    `);
  }

  function sealScene(i) {
    return base(i, `
      <ellipse cx="118" cy="150" rx="54" ry="7" fill="#0D0411" opacity=".6"/>
      <circle cx="118" cy="104" r="38" fill="#B4783A"/>
      <circle cx="118" cy="104" r="38" fill="url(#cu${i})"/>
      <circle cx="118" cy="104" r="29" fill="none" stroke="#4A2A10" stroke-opacity=".5"/>
      <text x="118" y="100" text-anchor="middle" font-family="Georgia, serif" font-size="17" letter-spacing="1" fill="#4A2A10">SV</text>
      <text x="118" y="116" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="4.6" letter-spacing="1.4" fill="#5C3310">HOLIDAY 2026</text>
      <rect x="110" y="44" width="16" height="40" rx="4" fill="#3A2418" transform="rotate(18 118 64)"/>
      <rect x="102" y="36" width="32" height="13" rx="3" fill="#5C3310" transform="rotate(18 118 64)"/>
      <text x="16" y="168" font-family="'Commit Mono', monospace" font-size="5.6" letter-spacing="1.4" fill="#9C86A6">SEAL · 16:40</text>
    `);
  }

  const ribbonTrack = $('#ribbon-track');
  if (ribbonTrack) {
    const cells = [];
    for (let pass = 0; pass < 2; pass++) {
      FRAMES.forEach((f, i) => {
        cells.push(`<figure class="ribbon__cell" data-frame="${i}" tabindex="0" aria-label="Frame ${i + 1}, ${f.tag}">
          ${f.scene(i)}
          <span class="frame-no">${String(i + 1).padStart(2, '0')}</span>
          <figcaption class="ribbon__tag">${f.tag}</figcaption>
        </figure>`);
      });
    }
    ribbonTrack.innerHTML = cells.join('');
    const cap = $('#ribbon-caption');
    $$('.ribbon__cell', ribbonTrack).forEach((cell) => {
      const apply = () => {
        const i = Number(cell.dataset.frame);
        if (cap) cap.textContent = `Frame ${String(i + 1).padStart(2, '0')} · ${FRAMES[i].tag}`;
      };
      cell.addEventListener('pointerenter', apply);
      cell.addEventListener('focus', apply);
    });
  }

  const ribbon = $('#ribbon');
  const ribbonToggle = $('#ribbon-toggle');
  const ribbonStatus = $('#ribbon-status');
  const ribbonStatusText = $('#ribbon-status-text');
  const ribbonIcon = $('#ribbon-icon');
  if (ribbonToggle && ribbon) {
    ribbonToggle.addEventListener('click', () => {
      const paused = !ribbon.classList.contains('is-paused');
      ribbon.classList.toggle('is-paused', paused);
      ribbonToggle.setAttribute('aria-pressed', paused ? 'true' : 'false');
      ribbonToggle.setAttribute('aria-label', paused ? 'Play the still room ribbon' : 'Pause the still room ribbon');
      ribbonStatus.classList.toggle('is-paused', paused);
      if (ribbonStatusText) ribbonStatusText.textContent = paused ? 'Paused' : 'Running';
      if (ribbonIcon) {
        ribbonIcon.innerHTML = paused
          ? '<path d="M4 2.5 13 8 4 13.5Z"/>'
          : '<rect x="3" y="2" width="3.4" height="12" rx=".6"/><rect x="9.6" y="2" width="3.4" height="12" rx=".6"/>';
      }
    });
  }

  /* ================= Quina ================= */
  const stage = $('#quina-stage');
  const quinaArt = $('#quina-art');
  const bubble = $('#quina-bubble');
  const greet = $('#quina-greet');
  let blinkTimer = 0;
  let bubbleTimer = 0;

  function setupQuina() {
    const face = $('.quina-face', quinaArt || document);
    if (!face) return;
    const eyes = $$('[data-eye]', face);
    const pupils = eyes.map((g) => $('circle', g));

    function look(e) {
      const pt = e.touches ? e.touches[0] : e;
      eyes.forEach((g, i) => {
        const r = g.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = pt.clientX - cx;
        const dy = pt.clientY - cy;
        const len = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1, len / 260) * 4.2;
        const p = pupils[i];
        if (p) {
          p.setAttribute('cx', String(Number(p.dataset.bx || 0) + (dx / len) * reach));
          p.setAttribute('cy', String(Number(p.dataset.by || 0) + (dy / len) * reach));
        }
      });
    }
    pupils.forEach((p) => { if (p) { p.dataset.bx = p.getAttribute('cx'); p.dataset.by = p.getAttribute('cy'); } });

    if (stage) {
      stage.addEventListener('pointermove', look);
      stage.addEventListener('pointerleave', () => {
        pupils.forEach((p) => { if (p) { p.setAttribute('cx', p.dataset.bx); p.setAttribute('cy', p.dataset.by); } });
      });
      stage.addEventListener('click', (e) => { if (e.target.closest('#quina-greet')) return; blink(); });
    }

    function blink() {
      face.classList.remove('is-blinking');
      void face.getBoundingClientRect();
      face.classList.add('is-blinking');
      window.clearTimeout(blinkTimer);
      blinkTimer = window.setTimeout(() => face.classList.remove('is-blinking'), 560);
    }

    function say(text) {
      if (!bubble) return;
      bubble.textContent = text;
      bubble.classList.add('is-in');
      window.clearTimeout(bubbleTimer);
      bubbleTimer = window.setTimeout(() => bubble.classList.remove('is-in'), 4200);
    }

    const lines = [
      'You are looking at the crooked label. It is part of the charm.',
      'Forty-one bottles of fig left. I am not one of them.',
      'The still is loud today. Ask me again after lunch.',
      'No, you cannot smell me. Yes, people try.'
    ];
    let line = 0;
    const hello = () => {
      blink();
      say(lines[line % lines.length]);
      line += 1;
    };
    if (greet) greet.addEventListener('click', hello);
    if (stage) stage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hello(); }
    });
    if (!reduce) window.setTimeout(() => say('You found the shelf. Take your time.'), 2600);
  }

  // site.js injects the svg before this script, but wait a tick in case of order changes
  if (quinaArt && !$('.art-quina', quinaArt)) {
    quinaArt.insertAdjacentHTML('afterbegin', window.SV.bottleWithEyes());
  }
  setupQuina();

  /* ================= botanical sprigs ================= */
  $$('.botany-card').forEach((card) => {
    const key = card.querySelector('[data-borne]');
    if (!key || card.querySelector('.botany-card__art')) return;
    card.insertAdjacentHTML('afterbegin', `<span class="botany-card__art" aria-hidden="true">${window.SV.sprig(key.dataset.borne)}</span>`);
  });

  /* ================= tooltips ================= */
  const tip = $('#tip');
  let tipTarget = null;

  function placeTip(el) {
    if (!tip) return;
    const r = el.getBoundingClientRect();
    const w = tip.offsetWidth;
    const h = tip.offsetHeight;
    let left = clamp(r.left + r.width / 2 - w / 2, 10, window.innerWidth - w - 10);
    let top = r.top - h - 9;
    if (top < 8) top = r.bottom + 9;
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  }

  function showTip(el) {
    if (!tip || !el.dataset.tip) return;
    tipTarget = el;
    tip.textContent = el.dataset.tip;
    tip.classList.add('is-in');
    tip.setAttribute('aria-hidden', 'false');
    placeTip(el);
  }
  function hideTip() {
    if (!tip) return;
    tipTarget = null;
    tip.classList.remove('is-in');
    tip.setAttribute('aria-hidden', 'true');
  }
  $$('[data-tip]').forEach((el) => {
    el.addEventListener('pointerenter', () => showTip(el));
    el.addEventListener('pointerleave', hideTip);
    el.addEventListener('focus', () => showTip(el));
    el.addEventListener('blur', hideTip);
  });
  window.addEventListener('scroll', () => { hideTip(); closePopover(); }, { passive: true });
  window.addEventListener('resize', () => { hideTip(); closePopover(); });

  /* ================= origin popovers ================= */
  const BORNE = {
    fir: {
      title: 'Silver fir', grower: 'Andreas Kofler', region: 'Val di Funes, Alto Adige', harvest: 'April prunings', still: 'Steam, 4 hours',
      copy: 'Andreas cuts the lower branches of forty-year-old trees in April, when the sap is moving and the needles hold their green. The prunings travel by cold truck, four days, and go into the still the morning they arrive.'
    },
    fig: {
      title: 'Black fig', grower: 'Quinta do Farelo', region: 'Silves, Algarve', harvest: 'Late August', still: 'Salted, then steam',
      copy: 'Figs are picked at dusk when the sugar is highest, split and salted for a day on trays, then distilled. The salt keeps the green edge that separates this note from jam.'
    },
    yuzu: {
      title: 'Yuzu peel', grower: 'Nakamura orchard', region: 'Umaji, Kōchi', harvest: 'November', still: 'Cold pressed',
      copy: 'The orchard presses the peel the same day it is picked and ships the oil in glass, because plastic flattens it within a week. The juice goes to a bakery down the road.'
    },
    cedar: {
      title: 'Cedar shavings', grower: 'Bellwood sawmill', region: 'Floyd County, Virginia', harvest: 'January', still: 'Smoked, then distilled',
      copy: 'Shavings swept from the floor of a mill that has cut the same stand of cedar for sixty years. They dry for a year in a barn before we smoke them with cade and run the distillate through copper.'
    },
    iris: {
      title: 'Iris root', grower: 'Podere Le Fonti', region: 'Chianti, Tuscany', harvest: 'Third-year rhizomes', still: 'Dried 5 years',
      copy: 'Rhizomes are lifted after three years in the ground, then dried in a stone room for five more. The smell only appears in the last year. It is why Midnight Fig costs what it does.'
    },
    labdanum: {
      title: 'Labdanum', grower: 'Herdade da Serra', region: 'Alentejo', harvest: 'July resin', still: 'Solvent, then washed',
      copy: 'Resin is combed from wild cistus bushes in July, in forty degrees, which is work nobody wants. We pay by the hour and not by the kilo. It fixes the other notes better than anything synthetic we have tried.'
    }
  };

  const pop = $('#popover');
  const popTitle = $('#popover-title');
  const popLedger = $('#popover-ledger');
  const popCopy = $('#popover-copy');
  let popTrigger = null;

  function openPopover(key, trigger) {
    const d = BORNE[key];
    if (!d || !pop) return;
    closePopover();
    popTrigger = trigger;
    popTitle.textContent = d.title;
    popLedger.innerHTML = '';
    [['Grower', d.grower], ['Region', d.region], ['Harvest', d.harvest], ['At the still', d.still]].forEach(([k, v]) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt'); dt.textContent = k;
      const dd = document.createElement('dd'); dd.textContent = v;
      row.append(dt, dd);
      popLedger.appendChild(row);
    });
    popCopy.textContent = d.copy;
    pop.classList.add('is-open');
    pop.setAttribute('aria-hidden', 'false');
    if (trigger) {
      trigger.setAttribute('aria-expanded', 'true');
      const r = trigger.getBoundingClientRect();
      const w = pop.offsetWidth;
      const h = pop.offsetHeight;
      let left = clamp(r.left + r.width / 2 - w / 2, 12, window.innerWidth - w - 12);
      let top = r.bottom + 10;
      if (top + h > window.innerHeight - 12) top = Math.max(12, r.top - h - 10);
      pop.style.left = left + 'px';
      pop.style.top = top + 'px';
    }
  }

  function closePopover() {
    if (!pop || !pop.classList.contains('is-open')) return;
    pop.classList.remove('is-open');
    pop.setAttribute('aria-hidden', 'true');
    if (popTrigger) { popTrigger.setAttribute('aria-expanded', 'false'); popTrigger = null; }
  }

  $$('[data-borne]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const key = btn.dataset.borne;
      if (popTrigger === btn) { closePopover(); return; }
      openPopover(key, btn);
    });
  });
  document.addEventListener('click', (e) => {
    if (!pop || !pop.classList.contains('is-open')) return;
    if (e.target.closest('#popover') || e.target.closest('[data-borne]')) return;
    closePopover();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && pop && pop.classList.contains('is-open')) {
      const t = popTrigger;
      closePopover();
      if (t) t.focus();
    }
  });
  const popClose = $('#popover-close');
  if (popClose) popClose.addEventListener('click', () => { const t = popTrigger; closePopover(); if (t) t.focus(); });

  /* ================= editions carousel ================= */
  const EDITIONS = [
    {
      name: 'The Soot Edition', code: 'Edition 01 · 120 numbered bottles', mood: 'cedar', scale: 'extrait',
      notes: ['Smoked cedar', 'Cade', 'Black pepper'],
      copy: 'Our winter extrait with a blackened pewter cap, dipped by hand. The first sixty went to people on the letter list, which is the only queue we have.',
      ledger: [['Bottles', '120, numbered'], ['Left this morning', '79'], ['Released', '21 November 2026'], ['Price', '€148']]
    },
    {
      name: 'Hiver Blanc', code: 'Edition 02 · 80 bottles', mood: 'citrus', scale: 'edp',
      notes: ['Frosted citrus', 'Silver leaf label'],
      copy: 'Frosted Citrus with a label pressed in silver leaf, which took four tries to get right and one afternoon to ruin. Bright, cold, and gone by February.',
      ledger: [['Bottles', '80'], ['Left this morning', '34'], ['Released', '28 November 2026'], ['Price', '€124']]
    },
    {
      name: 'Fig &amp; Ash', code: 'Edition 03 · 60 bottles', mood: 'fig', scale: 'extrait',
      notes: ['Black fig', 'Iris', 'Cade ash'],
      copy: 'Midnight Fig layered with a cade ash tincture that we made once and cannot make again. The iris lot is finished, so this is the last of it.',
      ledger: [['Bottles', '60'], ['Left this morning', '12'], ['Released', '2 December 2026'], ['Price', '€165']]
    },
    {
      name: 'The Twelve', code: 'Box edition · 24 boxes', mood: 'pine', shape: 'box',
      notes: ['Four scents', 'Ten millilitres each', 'Brass funnel'],
      copy: 'Four 10 ml bottles, a brass funnel and a card that lists every run number. Built for the person who cannot choose, or refuses to.',
      ledger: [['Boxes', '24'], ['Left this morning', '6'], ['Released', '5 December 2026'], ['Price', '€320']]
    }
  ];

  const trackEl = $('#car-track');
  if (trackEl) {
    trackEl.innerHTML = EDITIONS.map((e, i) => {
      const art = e.shape === 'box'
        ? window.SV.box('atelier')
        : window.SV.bottle(e.mood, { scale: e.scale });
      return `<div class="carousel__slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${EDITIONS.length}: ${e.name}" data-slide="${i}">
        <div class="carousel__art">${art}</div>
        <div class="carousel__body">
          <span class="mono" style="color:var(--amber)">${e.code}</span>
          <h3>${e.name}</h3>
          <p>${e.copy}</p>
          ${e.notes ? `<div class="sheet__notes" style="margin-top:14px">${e.notes.map((n) => `<span>${n}</span>`).join('')}</div>` : ''}
          <dl class="ledger">${e.ledger.map(([k, v]) => `<div><dt>${k}</dt><dd><b>${v}</b></dd></div>`).join('')}</dl>
          <a class="btn btn--ghost-dark btn--sm" style="margin-top:16px" href="gifts.html">See what is left
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>
          </a>
        </div>
      </div>`;
    }).join('');

    const slides = $$('.carousel__slide', trackEl);
    const dots = $('#car-dots');
    const prev = $('#car-prev');
    const next = $('#car-next');
    const count = $('#car-count');
    let index = 0;

    slides.forEach((s, i) => {
      const d = document.createElement('button');
      d.className = 'carousel__dot';
      d.type = 'button';
      d.setAttribute('role', 'tab');
      d.setAttribute('aria-label', `Edition ${i + 1}: ${EDITIONS[i].name.replace(/&amp;/g, 'and')}`);
      d.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      d.innerHTML = '<i></i>';
      d.addEventListener('click', () => goSlide(i));
      dots.appendChild(d);
    });

    function goSlide(i) {
      index = clamp(i, 0, slides.length - 1);
      trackEl.style.transform = `translate3d(${-index * 100}%,0,0)`;
      slides.forEach((s, k) => {
        s.setAttribute('aria-hidden', k === index ? 'false' : 'true');
        s.inert = k !== index;
      });
      $$('.carousel__dot', dots).forEach((d, k) => d.setAttribute('aria-selected', k === index ? 'true' : 'false'));
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index === slides.length - 1;
      if (count) count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    }
    if (prev) prev.addEventListener('click', () => goSlide(index - 1));
    if (next) next.addEventListener('click', () => goSlide(index + 1));

    const region = $('#editions');
    if (region) region.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); goSlide(index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goSlide(index - 1); }
    });

    let downX = null;
    trackEl.addEventListener('pointerdown', (e) => { downX = e.clientX; });
    trackEl.addEventListener('pointerup', (e) => {
      if (downX === null) return;
      const dx = e.clientX - downX;
      downX = null;
      if (Math.abs(dx) > 40) goSlide(index + (dx < 0 ? 1 : -1));
    });
    trackEl.addEventListener('pointercancel', () => { downX = null; });

    goSlide(0);
  }
})();
