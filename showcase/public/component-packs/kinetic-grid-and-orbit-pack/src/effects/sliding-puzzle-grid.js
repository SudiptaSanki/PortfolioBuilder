/* ============================================================
   Sliding puzzle grid — Kinetic Grid & Orbit
   A 4 × 4 plate cut into fifteen tiles and one gap. Tiles live on
   registered CSS custom properties (--col / --row) so the grid
   itself animates; the pointer rounds and lifts nearby tiles.
   ============================================================ */

export const meta = {
  slug: 'sliding-puzzle-grid',
  name: 'Sliding puzzle grid',
  blurb: 'Fifteen tiles, one gap, a plate that comes apart. Tiles slide on --col and --row, and the ones under your cursor round off and lift as you go.',
  hint: 'click a tile beside the gap',
  kind: 'Grid',
  render: 'css grid',
  tags: ['grid', 'pointer'],
  root: 'fx-spg',
  tall: false,
};

export const html = `
  <div class="fx-spg" data-fx="sliding-puzzle-grid" tabindex="0" role="application" aria-label="Sliding puzzle: click a tile beside the gap, or use the arrow keys">
    <div class="fx-spg__frame">
      <div class="fx-spg__head">
        <span class="fx-spg__tag"><i></i> Plate 08 / kinetic grid</span>
        <span class="fx-spg__status" data-status>scrambled</span>
      </div>
      <div class="fx-spg__stage"><div class="fx-spg__board" data-board></div></div>
      <div class="fx-spg__foot">
        <span data-read>moves 000</span>
        <span class="fx-spg__mid">click a tile beside the gap</span>
        <span class="fx-spg__keys">arrows also move</span>
      </div>
    </div>
  </div>
`;

export const css = `
.fx-spg{position:absolute;inset:0;display:grid;place-items:center;padding:14px;background:
  radial-gradient(120% 90% at 50% -10%,#181c19 0%,#0d0f0e 62%,#0a0c0b 100%);
  outline:none;border-radius:inherit;--mint:#2EE59D;--ease:cubic-bezier(.2,.9,.2,1)}
.fx-spg:focus-visible{box-shadow:inset 0 0 0 2px var(--mint)}
.fx-spg *{box-sizing:border-box}

.fx-spg__frame{display:flex;flex-direction:column;height:100%;width:100%;max-width:min(100%,520px);gap:10px;
  padding:12px;border:1px solid rgba(242,242,242,.1);border-radius:12px;background:linear-gradient(180deg,rgba(255,255,255,.025),transparent 40%);
  width:min(100%,392px);min-width:0;align-self:center}
.fx-spg__head,.fx-spg__foot{display:flex;align-items:center;justify-content:space-between;gap:12px;
  font:9px/1 "Commit Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:#6f7672}
.fx-spg__tag{display:inline-flex;align-items:center;gap:7px}
.fx-spg__tag i{width:5px;height:5px;border-radius:50%;background:var(--mint);box-shadow:0 0 10px rgba(46,229,157,.7)}
.fx-spg__status{color:#9aa29d}
.fx-spg[data-solved="1"] .fx-spg__status{color:var(--mint)}
.fx-spg__keys{color:#4d5450}
.fx-spg__mid{color:#8a938d;letter-spacing:.1em}
@media (max-width:720px){.fx-spg__keys{display:none}}

.fx-spg__stage{flex:1;min-height:0;display:grid;place-items:center;overflow:hidden}
.fx-spg__board{position:relative;width:120px;height:120px;--gap:7px;--cell:26px;
  border:1px solid rgba(242,242,242,.07);border-radius:8px;background:#0b0d0c;overflow:hidden;
  transition:box-shadow .5s var(--ease)}
.fx-spg__board::before{content:"";position:absolute;inset:0;pointer-events:none;z-index:3;
  background:repeating-linear-gradient(90deg,rgba(242,242,242,.035) 0 1px,transparent 1px var(--gap))}
.fx-spg[data-solved="1"] .fx-spg__board{box-shadow:inset 0 0 0 1px rgba(46,229,157,.7),0 0 44px rgba(46,229,157,.18)}

@property --col{syntax:"<number>";inherits:false;initial-value:0}
@property --row{syntax:"<number>";inherits:false;initial-value:0}

.fx-spg__tile{
  position:absolute;left:0;top:0;
  width:var(--cell);height:var(--cell);
  transform:translate3d(calc(var(--col) * (var(--cell) + var(--gap))),calc(var(--row) * (var(--cell) + var(--gap))),0);
  transition:--col .4s var(--ease),--row .4s var(--ease),scale .2s var(--ease),border-radius .2s var(--ease),box-shadow .2s var(--ease);
  scale:calc(1 + var(--near,0) * .055);
  border-radius:calc(5px + var(--near,0) * 10px);
  border:1px solid rgba(242,242,242,.13);
  background-color:#121513;
  background-image:var(--plate);
  background-size:400% 400%;
  background-position:calc(var(--ox) * 33.3333%) calc(var(--oy) * 33.3333%);
  background-repeat:no-repeat;
  box-shadow:0 1px 0 rgba(255,255,255,.06) inset,0 calc(var(--near,0) * 10px) calc(var(--near,0) * 22px) rgba(0,0,0,.5);
  cursor:pointer;overflow:hidden;
  -webkit-tap-highlight-color:transparent;
}
.fx-spg__tile::after{content:attr(data-n);position:absolute;left:7px;bottom:4px;
  font:600 calc(var(--cell) * .17)/1 "Commit Mono",monospace;letter-spacing:-.04em;
  color:rgba(242,242,242,.82);mix-blend-mode:difference}
.fx-spg__tile::before{content:"";position:absolute;inset:0;border-radius:inherit;
  background:linear-gradient(150deg,rgba(46,229,157,.16),transparent 46%);
  opacity:calc(var(--near,0) * .9)}
.fx-spg__tile.is-hot{border-color:rgba(46,229,157,.75)}
.fx-spg__tile.is-blocked{cursor:default}

.fx-spg__gap{position:absolute;border-radius:5px;border:1px dashed rgba(46,229,157,.28);
  background:radial-gradient(circle at 50% 50%,rgba(46,229,157,.07),transparent 70%);
  transition:transform .4s var(--ease),width .3s var(--ease),height .3s var(--ease)}

.fx-spg__solved{position:absolute;inset:0;z-index:4;display:grid;place-items:center;pointer-events:none;
  opacity:0;transition:opacity .5s var(--ease);background:radial-gradient(circle,rgba(46,229,157,.12),transparent 62%)}
.fx-spg[data-solved="1"] .fx-spg__solved{opacity:1}
.fx-spg__solved span{font:600 11px/1 "Commit Mono",monospace;letter-spacing:.34em;text-transform:uppercase;color:var(--mint);
  padding:8px 12px;border:1px solid rgba(46,229,157,.5);border-radius:999px;background:rgba(10,12,11,.7)}
@media (max-width:560px){.fx-spg{padding:6px}.fx-spg__frame{padding:6px;gap:6px;width:100%}.fx-spg__mid{display:none}.fx-spg__board{--gap:6px}}
`;



export function create(root, options = {}) {
  const N = 4;
  const board = root.querySelector('[data-board]');
  const stageEl = root.querySelector('.fx-spg__stage');
  const status = root.querySelector('[data-status]');
  const read = root.querySelector('[data-read]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gapPx = () => (parseFloat(getComputedStyle(board).getPropertyValue('--gap')) || 7);

  const PLATE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <rect width="400" height="400" fill="#E9E6DB"/>
  <g stroke="#12140F" fill="none" opacity=".2">
  <path d="M0 100H400M0 200H400M0 300H400M100 0V400M200 0V400M300 0V400"/>
  </g>
  <g stroke="#12140F" fill="none" stroke-width="1.4" opacity=".42">
  <circle cx="200" cy="200" r="42"/><circle cx="200" cy="200" r="88"/><circle cx="200" cy="200" r="134"/><circle cx="200" cy="200" r="180"/>
  </g>
  <path d="M28 372 L372 28" stroke="#2EE59D" stroke-width="16"/>
  <path d="M28 372 L372 28" stroke="#12140F" stroke-width="2"/>
  <rect x="146" y="146" width="108" height="108" fill="#12140F"/>
  <circle cx="200" cy="200" r="27" fill="#2EE59D"/>
  <text x="200" y="211" text-anchor="middle" font-family="ui-monospace,monospace" font-size="26" font-weight="700" fill="#12140F">08</text>
  <g fill="#12140F">
  <rect x="18" y="18" width="20" height="4"/><rect x="18" y="18" width="4" height="20"/>
  <rect x="362" y="378" width="20" height="4"/><rect x="378" y="360" width="4" height="20"/>
  </g>
</svg>`;

  root.style.setProperty('--plate', `url("data:image/svg+xml,${encodeURIComponent(PLATE)}")`);

  const gapEl = document.createElement('div');
  gapEl.className = 'fx-spg__gap';
  const solvedEl = document.createElement('div');
  solvedEl.className = 'fx-spg__solved';
  solvedEl.innerHTML = '<span>plate solved</span>';

  const tiles = [];
  const state = new Array(N * N).fill(0);
  let blank = N * N - 1;
  let moves = 0;
  let paused = false;
  let visible = true;

  for (let i = 0; i < N * N - 1; i += 1) {
    const el = document.createElement('div');
    el.className = 'fx-spg__tile';
    el.dataset.n = String(i + 1);
    el.dataset.idx = String(i);
    el.style.setProperty('--ox', String(i % N));
    el.style.setProperty('--oy', String(Math.floor(i / N)));
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', `Tile ${i + 1}`);
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      tryMove(state.indexOf(Number(el.dataset.n)), true);
    });
    el.addEventListener('pointerenter', (e) => hover(e, el));
    el.addEventListener('pointermove', (e) => hover(e, el));
    el.addEventListener('pointerleave', () => el.style.setProperty('--near', '0'));
    board.appendChild(el);
    tiles.push(el);
  }
  board.append(gapEl, solvedEl);

  function hover(e, el) {
    const r = el.getBoundingClientRect();
    const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
    const reach = Math.max(r.width, 40);
    el.style.setProperty('--near', String(Math.max(0, 1 - d / (reach * 1.1)).toFixed(3)));
  }

  function layout() {
    const gap = gapPx();
    const size = Math.max(140, Math.min(stageEl.clientWidth, stageEl.clientHeight));
    board.style.width = `${size}px`;
    board.style.height = `${size}px`;
    const cell = Math.max(20, (size - gap * (N - 1) - 2) / N);
    board.style.setProperty('--cell', `${cell.toFixed(2)}px`);
    gapEl.style.width = `${cell.toFixed(2)}px`;
    gapEl.style.height = `${cell.toFixed(2)}px`;
    placeGap(false);
  }

  function placeGap(animate) {
    const cell = parseFloat(board.style.getPropertyValue('--cell')) || 60;
    const gap = gapPx();
    const col = blank % N;
    const row = Math.floor(blank / N);
    if (!animate) gapEl.style.transition = 'none';
    gapEl.style.transform = `translate3d(${col * (cell + gap)}px,${row * (cell + gap)}px,0)`;
    if (!animate) {
      /* force a reflow so the next move animates again */
      void gapEl.offsetWidth;
      gapEl.style.transition = '';
    }
  }

  function paint() {
    for (const el of tiles) {
      const value = Number(el.dataset.n);
      const idx = state.indexOf(value);
      el.style.setProperty('--col', String(idx % N));
      el.style.setProperty('--row', String(Math.floor(idx / N)));
      el.classList.toggle('is-hot', isAdjacent(idx));
      el.classList.toggle('is-blocked', !isAdjacent(idx));
      el.setAttribute('aria-label', `Tile ${value}, column ${(idx % N) + 1}, row ${Math.floor(idx / N) + 1}`);
    }
    placeGap(true);
    read.textContent = `moves ${String(moves).padStart(3, '0')}`;
    const solved = state.every((v, i) => (i === N * N - 1 ? v === 0 : v === i + 1));
    root.dataset.solved = solved ? '1' : '0';
    root.dataset.moves = String(moves);
    root.dataset.blank = String(blank);
    root.dataset.order = state.map((v) => v || 0).join(',');
    status.textContent = solved ? 'plate solved' : moves === 0 ? 'scrambled' : 'in play';
    if (solved && !reduced) {
      root.animate?.(
        [{ filter: 'brightness(1)' }, { filter: 'brightness(1.35)' }, { filter: 'brightness(1)' }],
        { duration: 620, easing: 'ease-out' }
      );
    }
  }

  function isAdjacent(idx) {
    const c = idx % N;
    const r = Math.floor(idx / N);
    const bc = blank % N;
    const br = Math.floor(blank / N);
    return Math.abs(c - bc) + Math.abs(r - br) === 1;
  }

  function tryMove(idx, count) {
    if (idx < 0 || idx >= N * N || !isAdjacent(idx)) return false;
    const value = state[idx];
    state[blank] = value;
    state[idx] = 0;
    blank = idx;
    if (count) moves += 1;
    paint();
    return true;
  }

  function shuffle() {
    /* walk back to solved, then scramble with legal moves only */
    state.fill(0);
    for (let i = 0; i < N * N - 1; i += 1) state[i] = i + 1;
    blank = N * N - 1;
    moves = 0;
    const steps = reduced ? 30 : 90;
    let last = -1;
    for (let s = 0; s < steps; s += 1) {
      const optionsIdx = [];
      const c = blank % N;
      const r = Math.floor(blank / N);
      if (c > 0) optionsIdx.push(blank - 1);
      if (c < N - 1) optionsIdx.push(blank + 1);
      if (r > 0) optionsIdx.push(blank - N);
      if (r < N - 1) optionsIdx.push(blank + N);
      const pool = optionsIdx.filter((i) => i !== last);
      const pick = pool[Math.floor(Math.random() * pool.length)];
      last = blank;
      tryMove(pick, false);
    }
    if (isSolvedNow()) tryMove((blank % N === 0 ? blank + 1 : blank - 1), false);
    moves = 0;
    paint();
  }

  function isSolvedNow() {
    return state.every((v, i) => (i === N * N - 1 ? v === 0 : v === i + 1));
  }

  function onKey(e) {
    const map = { ArrowLeft: 1, ArrowRight: -1, ArrowUp: N, ArrowDown: -N };
    const delta = map[e.key];
    if (delta === undefined) return;
    /* the tile on the far side of the gap slides into it */
    const bc = blank % N;
    const target = blank + delta;
    if ((e.key === 'ArrowLeft' && bc === N - 1) || (e.key === 'ArrowRight' && bc === 0)) return;
    if (target < 0 || target >= N * N) return;
    e.preventDefault();
    tryMove(target, true);
  }

  root.addEventListener('keydown', onKey);

  const ro = new ResizeObserver(() => layout());
  ro.observe(stageEl);

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    root.dataset.offscreen = visible ? '0' : '1';
  }, { threshold: 0.02 });
  io.observe(root);

  layout();
  shuffle();

  /* entrance: tiles settle in from below, once */
  if (!reduced) {
    tiles.forEach((el, i) => {
      el.animate?.([{ opacity: 0 }, { opacity: 1 }], {
        duration: 420,
        delay: i * 18,
        easing: 'cubic-bezier(.2,.9,.2,1)',
        fill: 'backwards',
      });
    });
  }

  return {
    reset() {
      shuffle();
    },
    pause() { paused = true; },
    resume() { paused = false; },
    destroy() {
      ro.disconnect();
      io.disconnect();
      root.removeEventListener('keydown', onKey);
      root.innerHTML = '';
    },
    get state() { return { moves, blank, solved: isSolvedNow(), paused, visible }; },
  };
}

export function mount(container, options = {}) {
  if (!document.querySelector('style[data-fx-style="sliding-puzzle-grid"]')) {
    const style = document.createElement('style');
    style.dataset.fxStyle = 'sliding-puzzle-grid';
    style.textContent = css;
    document.head.appendChild(style);
  }
  container.innerHTML = html;
  return create(container.querySelector('.fx-spg'), options);
}
