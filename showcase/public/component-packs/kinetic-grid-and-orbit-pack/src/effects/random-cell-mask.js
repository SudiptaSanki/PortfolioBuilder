/* ============================================================
   Random-cell SVG mask — Kinetic Grid & Orbit
   A 12 × 8 grid of crisp-edged mask cells, shuffled into a random
   order, snaps an architectural plate into view. Trigger it with
   the button, a click, or by scrolling it into frame.
   ============================================================ */

export const meta = {
  slug: 'random-cell-mask',
  name: 'Random-cell SVG mask',
  blurb: 'Ninety-six crisp mask cells, shuffled into a random order, snap an architectural plate into view — and take it away again on the next press.',
  hint: 'click the plate to reveal',
  kind: 'Mask',
  render: 'svg mask',
  tags: ['svg', 'mask', 'pointer'],
  root: 'fx-rcm',
  tall: false,
};

export const html = `
  <div class="fx-rcm" data-fx="random-cell-mask" tabindex="0" role="application" aria-label="Random cell mask: press the plate or the button to reveal it in shuffled tiles">
    <svg class="fx-rcm__svg" data-svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMid meet" aria-label="Architectural plate revealed through a shuffled grid mask">
      <defs>
        <pattern id="fx-rcm-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="7" fill="#EDE9DF"/>
          <path d="M0 0 V7" stroke="#12140F" stroke-width="1.6"/>
        </pattern>
        <mask data-mask maskUnits="userSpaceOnUse" x="0" y="0" width="480" height="320">
          <rect width="480" height="320" fill="#000"/>
          <g data-cells shape-rendering="crispEdges"></g>
        </mask>
      </defs>
      <g data-plate>
        <rect width="480" height="320" fill="#EDE9DF"/>
        <rect x="0.5" y="0.5" width="479" height="319" fill="none" stroke="#12140F" stroke-width="1" opacity=".5"/>
        <g stroke="#12140F" fill="none" stroke-width="1" opacity=".45">
          <path d="M24 24 H456 M24 296 H456"/>
        </g>
        <text x="24" y="44" font-family="ui-monospace,monospace" font-size="8" letter-spacing="1.6" fill="#12140F">PLATE 04 / SECTION</text>
        <text x="456" y="44" text-anchor="end" font-family="ui-monospace,monospace" font-size="8" letter-spacing="1.6" fill="#12140F">+24.60</text>

        <g fill="#12140F">
          <rect x="34" y="96" width="120" height="18"/>
          <rect x="34" y="126" width="152" height="18"/>
          <rect x="34" y="156" width="96" height="18"/>
          <rect x="34" y="186" width="152" height="76"/>
        </g>
        <rect x="34" y="186" width="152" height="10" fill="#2EE59D"/>

        <rect x="204" y="66" width="84" height="196" fill="#12140F"/>
        <g stroke="#EDE9DF" stroke-width="1">
          <path d="M204 106 H288 M204 146 H288 M204 186 H288"/>
          <path d="M246 66 V106 M246 146 V186 M246 214 V262"/>
        </g>
        <circle cx="246" cy="230" r="20" fill="#2EE59D"/>
        <circle cx="246" cy="230" r="7" fill="#12140F"/>

        <rect x="308" y="66" width="128" height="196" fill="url(#fx-rcm-hatch)" stroke="#12140F" stroke-width="1.5"/>
        <rect x="308" y="242" width="128" height="20" fill="#12140F"/>

        <g stroke="#12140F" stroke-width="1">
          <path d="M204 268 H436 M204 261 V275 M436 261 V275 M308 261 V275"/>
        </g>
        <text x="204" y="284" font-family="ui-monospace,monospace" font-size="8" letter-spacing="1.2" fill="#12140F">A</text>
        <text x="436" y="284" text-anchor="end" font-family="ui-monospace,monospace" font-size="8" letter-spacing="1.2" fill="#12140F">B / 21 600</text>

        <g fill="#12140F" font-family="ui-monospace,monospace" font-size="7" letter-spacing="1.2">
          <text x="204" y="58">TOWER</text>
          <text x="308" y="58">HATCHED SLAB</text>
        </g>
        <g stroke="#12140F" stroke-width="1" fill="none">
          <path d="M24 24 V40 M24 24 H40 M456 296 V280 M456 296 H440"/>
        </g>
      </g>
      <g data-outline shape-rendering="crispEdges" aria-hidden="true"></g>
    </svg>

    <button class="fx-rcm__trig" type="button" data-trigger>
      <span data-trigger-label>Reveal plate</span>
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8h12M9 3l5 5-5 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>

    <div class="fx-rcm__hud">
      <span class="fx-rcm__live"><i></i> 12 × 8 cells</span>
      <span data-read>0 / 96 revealed</span>
    </div>
  </div>
`;

export const css = `
.fx-rcm{position:absolute;inset:0;overflow:hidden;background:#0c0e0d;outline:none;border-radius:inherit;--mint:#2EE59D}
.fx-rcm:focus-visible{box-shadow:inset 0 0 0 2px var(--mint)}
.fx-rcm *{box-sizing:border-box}

.fx-rcm__svg{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:pointer}

.fx-rcm__trig{position:absolute;right:12px;bottom:12px;display:inline-flex;align-items:center;gap:8px;
  padding:8px 12px;border:1px solid rgba(46,229,157,.55);border-radius:8px;background:rgba(10,12,11,.82);
  color:#e8f5ef;font:9px/1 "Commit Mono",monospace;letter-spacing:.12em;text-transform:uppercase;
  backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);transition:background .2s,border-color .2s,transform .15s}
.fx-rcm__trig:hover{background:rgba(46,229,157,.16);border-color:var(--mint)}
.fx-rcm__trig:active{transform:scale(.97)}
.fx-rcm__trig svg{width:11px;height:11px;color:var(--mint)}

.fx-rcm__hud{position:absolute;left:12px;bottom:12px;display:inline-flex;align-items:center;gap:14px;
  padding:7px 10px;border:1px solid rgba(242,242,242,.1);border-radius:7px;background:rgba(10,12,11,.74);
  font:9px/1 "Commit Mono",monospace;letter-spacing:.12em;text-transform:uppercase;color:#8b948e;pointer-events:none}
.fx-rcm__live{display:inline-flex;align-items:center;gap:6px;color:#c6cfc9}
.fx-rcm__live i{width:5px;height:5px;border-radius:50%;background:var(--mint);box-shadow:0 0 8px rgba(46,229,157,.8)}
@media (max-width:560px){
  .fx-rcm__hud{font-size:8px;letter-spacing:.08em;gap:9px}
  .fx-rcm__trig{font-size:8px;padding:7px 9px}
}
`;

export function create(root, options = {}) {
  const COLS = 12;
  const ROWS = 8;
  const svg = root.querySelector('[data-svg]');
  const maskEl = root.querySelector('[data-mask]');
  const plate = root.querySelector('[data-plate]');
  const cellsWrap = root.querySelector('[data-cells]');
  const outline = root.querySelector('[data-outline]');
  const trigger = root.querySelector('[data-trigger]');
  const triggerLabel = root.querySelector('[data-trigger-label]');
  const read = root.querySelector('[data-read]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* unique ids so two mounts on one page cannot fight over the mask */
  const uid = Math.random().toString(36).slice(2, 8);
  const maskId = `fx-rcm-mask-${uid}`;
  const hatchId = `fx-rcm-hatch-${uid}`;
  maskEl.id = maskId;
  plate.setAttribute('mask', `url(#${maskId})`);
  const hatch = svg.querySelector('pattern');
  if (hatch) hatch.id = hatchId;
  const hatched = svg.querySelector('rect[fill="url(#fx-rcm-hatch)"]');
  if (hatched) hatched.setAttribute('fill', `url(#${hatchId})`);

  const CW = 480 / COLS;
  const CH = 320 / ROWS;
  const cells = [];
  const order = [];
  for (let r = 0; r < ROWS; r += 1) {
    for (let c = 0; c < COLS; c += 1) {
      const guide = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      guide.setAttribute('x', String(c * CW + 0.5));
      guide.setAttribute('y', String(r * CH + 0.5));
      guide.setAttribute('width', String(CW - 1));
      guide.setAttribute('height', String(CH - 1));
      guide.setAttribute('fill', 'none');
      guide.setAttribute('stroke', 'rgba(242,242,242,.13)');
      guide.setAttribute('stroke-width', '1');
      outline.appendChild(guide);
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', String(c * CW));
      rect.setAttribute('y', String(r * CH));
      rect.setAttribute('width', String(CW + 0.4));
      rect.setAttribute('height', String(CH + 0.4));
      rect.setAttribute('fill', '#000');
      rect.dataset.i = String(cells.length);
      cellsWrap.appendChild(rect);
      cells.push({ el: rect, on: false });
      order.push(cells.length - 1);
    }
  }

  let progress = 0;      /* 0 = covered, 1 = revealed */
  let target = 0;
  let from = 0;
  let raf = 0;
  let started = 0;
  let revealed = 0;
  let triggered = false;

  function shuffleOrder() {
    for (let i = order.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
  }

  function apply(p) {
    const n = cells.length;
    let count = 0;
    /* rank of each cell inside the shuffled order */
    for (let rank = 0; rank < n; rank += 1) {
      const cell = cells[order[rank]];
      const on = rank / n < p;
      if (on) count += 1;
      if (on !== cell.on) {
        cell.on = on;
        cell.el.setAttribute('fill', on ? '#fff' : '#000');
      }
    }
    revealed = count;
    outline.setAttribute('opacity', String(Math.max(0, 1 - p * 1.6)));
    root.dataset.revealed = String(revealed);
    root.dataset.progress = p.toFixed(3);
    root.dataset.state = p > 0.999 ? 'revealed' : p < 0.001 ? 'covered' : 'moving';
    read.textContent = `${revealed} / ${n} revealed`;
    triggerLabel.textContent = target > 0.5 ? 'Cover plate' : 'Reveal plate';
    trigger.setAttribute('aria-label', target > 0.5 ? 'Cover the plate' : 'Reveal the plate');
  }

  function tick(now) {
    const t = Math.min(1, Math.max(0, (now - started) / 620));
    const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const p = from + (target - from) * ease;
    progress = p;
    apply(p);
    if (t < 1) {
      raf = requestAnimationFrame(tick);
    } else {
      progress = target;
      apply(target);
      raf = 0;
      started = 0;
    }
  }

  function go(value) {
    if (reduced) {
      target = value;
      progress = value;
      apply(value);
      return;
    }
    from = progress;
    target = value;
    started = performance.now();
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  }

  function toggle() {
    shuffleOrder();
    go(target > 0.5 ? 0 : 1);
  }

  trigger.addEventListener('click', (e) => { e.stopPropagation(); toggle(); });
  svg.addEventListener('click', toggle);
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
  });

  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting && !triggered) {
        triggered = true;
        shuffleOrder();
        go(1);
      }
      root.dataset.offscreen = entry.isIntersecting ? '0' : '1';
    }
  }, { threshold: 0.45 });
  io.observe(root);

  apply(0);
  triggerLabel.textContent = 'Reveal plate';

  return {
    reset() {
      triggered = false;
      shuffleOrder();
      go(0);
      /* if the stage is already in view, the fresh observation re-arms the reveal */
      io.unobserve(root);
      io.observe(root);
    },
    pause() { if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    resume() {
      if (progress !== target && !raf) { from = progress; started = performance.now(); raf = requestAnimationFrame(tick); }
    },
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      root.innerHTML = '';
    },
    get state() { return { progress, target, revealed, triggered }; },
  };
}

export function mount(container, options = {}) {
  if (!document.querySelector('style[data-fx-style="random-cell-mask"]')) {
    const style = document.createElement('style');
    style.dataset.fxStyle = 'random-cell-mask';
    style.textContent = css;
    document.head.appendChild(style);
  }
  container.innerHTML = html;
  return create(container.querySelector('.fx-rcm'), options);
}
