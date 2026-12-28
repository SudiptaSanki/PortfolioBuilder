import { define } from '../_kit.js';

/* 19 — Industry preset switcher pill
   A glass tab strip with four industry presets. Selecting one slides the
   indicator on a spring and morphs the whole preview below: colour story,
   diagonal cord wipe, question and answer copy, and the medallion letter.
   Full tablist semantics with arrow, Home and End keys. */

export const meta = {
  slug: 'industry-preset-switcher-pill',
  name: 'Industry preset switcher pill',
  group: 'Hero & Nav Micro-Interactions',
  blurb: 'A glass tab strip of four industry presets — Fitness, Coffee, Software, Fashion. Selecting a tab slides an elastic indicator and morphs the preview stage: colour story, diagonal cord wipe, question-and-answer copy and the medallion letter.',
  hint: 'click tabs or use arrow keys · Home / End · the preview re-skins live'
};

const html = `
<div class="fx-ips__inner" data-root>
  <div class="fx-ips__bg" aria-hidden="true"></div>

  <div class="fx-ips__top">
    <span class="fx-ips__tag"><i aria-hidden="true"></i>INDUSTRY PRESETS · 19</span>
    <span class="fx-ips__read"><b data-preset-read>FITNESS</b> · 01 / 04</span>
  </div>

  <div class="fx-ips__tabs" role="tablist" aria-label="Industry presets" data-tabs>
    <span class="fx-ips__ind" data-ind aria-hidden="true"></span>
    <button class="fx-ips__tab is-on" type="button" role="tab" data-tab="0" aria-selected="true" tabindex="0">Fitness</button>
    <button class="fx-ips__tab" type="button" role="tab" data-tab="1" aria-selected="false" tabindex="-1">Coffee</button>
    <button class="fx-ips__tab" type="button" role="tab" data-tab="2" aria-selected="false" tabindex="-1">Software</button>
    <button class="fx-ips__tab" type="button" role="tab" data-tab="3" aria-selected="false" tabindex="-1">Fashion</button>
  </div>

  <div class="fx-ips__stage" data-stage>
    <div class="fx-ips__base" aria-hidden="true"></div>
    <div class="fx-ips__wipe" data-wipe aria-hidden="true"></div>
    <p class="fx-ips__line fx-ips__line--q" data-q><span data-qtext>Need a plan?</span></p>
    <p class="fx-ips__line fx-ips__line--a" data-a><span data-atext>We got you.</span></p>
    <svg class="fx-ips__cord" data-cord viewBox="0 0 660 300" preserveAspectRatio="none" aria-hidden="true">
      <line data-cord-line x1="330" y1="-260" x2="330" y2="170"></line>
      <circle data-cord-dot cx="330" cy="170" r="3.2"></circle>
    </svg>
    <div class="fx-ips__rig" data-rig aria-hidden="true">
      <div class="fx-ips__tile" data-tile>
        <span class="fx-ips__grommet"></span>
        <span class="fx-ips__gloss"></span>
        <span class="fx-ips__letter" data-letter>P</span>
      </div>
    </div>
    <span class="fx-ips__swatch" data-swatch aria-hidden="true"></span>
  </div>

  <p class="fx-ips__hint">TABLIST · ROOLE INDICATOR · PREVIEW RE-SKINS ON EVERY SELECTION</p>
</div>
`;

const css = `
.fx-ips{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#09090B;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;
  --ips-bg:#C6FF3D;--ips-bg2:#0F1400;--ips-ink:#0F1400;--ips-paper:#F8FAFC;--ips-tile:#0F1400;--ips-accent:#C6FF3D;--ips-qink:#0F1400}
.fx-ips,.fx-ips *,.fx-ips *::before,.fx-ips *::after{box-sizing:border-box}
.fx-ips__inner{position:absolute;inset:0;overflow:hidden}
.fx-ips__bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(70% 60% at 50% 78%,rgba(198,255,61,.1),transparent 62%),linear-gradient(180deg,#12141B 0%,#08090C 100%)}
.fx-ips__bg::after{content:"";position:absolute;inset:0;opacity:.45;
  background-image:radial-gradient(rgba(248,250,252,.12) 1px,transparent 1.2px);background-size:26px 26px;
  mask-image:radial-gradient(72% 72% at 50% 50%,#000,transparent 86%);-webkit-mask-image:radial-gradient(72% 72% at 50% 50%,#000,transparent 86%)}

.fx-ips__top{position:absolute;left:16px;right:16px;top:14px;z-index:8;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-ips__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#C6FF3D;
  border:1px solid rgba(198,255,61,.32);background:rgba(10,12,16,.66);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-ips__tag i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-ips__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#8B94A6;white-space:nowrap}
.fx-ips__read b{color:#C6FF3D}

.fx-ips__tabs{position:absolute;left:50%;top:46px;transform:translateX(-50%);z-index:8;display:flex;align-items:center;gap:3px;padding:4px;border-radius:999px;
  background:linear-gradient(140deg,rgba(255,255,255,.12),rgba(255,255,255,.04));border:1px solid rgba(248,250,252,.2);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.24),0 14px 26px rgba(0,0,0,.44);backdrop-filter:blur(14px);max-width:92%}
.fx-ips__ind{position:absolute;left:0;top:4px;bottom:4px;width:80px;border-radius:999px;z-index:0;pointer-events:none;
  background:linear-gradient(120deg,#D9FF6E,#C6FF3D 58%,#9FE21C);box-shadow:0 4px 12px rgba(198,255,61,.34),inset 0 1px 0 rgba(255,255,255,.7);
  transition:transform .52s cubic-bezier(.2,1.4,.32,1),width .45s cubic-bezier(.2,1.4,.32,1)}
.fx-ips__tab{position:relative;z-index:1;appearance:none;border:0;background:transparent;color:#B7C2D4;cursor:pointer;padding:8px 14px;border-radius:999px;
  font-family:'Switzer','Segoe UI',system-ui,sans-serif;font-size:clamp(11px,2.6cqw,13px);font-weight:600;letter-spacing:-.015em;outline:none;white-space:nowrap;
  transition:color .28s,transform .3s cubic-bezier(.2,1.5,.4,1)}
.fx-ips__tab:hover{color:#F8FAFC}
.fx-ips__tab:active{transform:scale(.95)}
.fx-ips__tab:focus-visible{box-shadow:0 0 0 2px #38BDF8}
.fx-ips__tab[aria-selected="true"]{color:#0F1400;font-weight:700}

.fx-ips__stage{position:absolute;left:4%;right:4%;top:98px;bottom:30px;z-index:4;border-radius:20px;overflow:hidden;
  border:1px solid rgba(248,250,252,.16);box-shadow:0 22px 44px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.2)}
.fx-ips__base{position:absolute;inset:0;background:
  radial-gradient(90% 80% at 50% 40%,rgba(255,255,255,.28),transparent 62%),var(--ips-bg);
  background-size:auto;transition:background .5s}
.fx-ips__base::after{content:"";position:absolute;inset:0;opacity:.6;background-image:radial-gradient(rgba(15,20,0,.14) 1px,transparent 1.2px);background-size:22px 22px}
.fx-ips__wipe{position:absolute;inset:0;background:radial-gradient(90% 80% at 50% 40%,rgba(255,255,255,.08),transparent 60%),var(--ips-bg2);will-change:clip-path;
  transition:background .5s}
.fx-ips__line{position:absolute;inset:0;margin:0;display:grid;place-items:center;text-align:center;padding:0 6% 4%;pointer-events:none;
  font-weight:700;letter-spacing:-.055em;line-height:.9;font-size:clamp(30px,8.2cqw,58px);will-change:clip-path;transition:color .45s}
.fx-ips__line span{display:block;max-width:10ch}
.fx-ips__line--q{z-index:2;color:var(--ips-qink)}
.fx-ips__line--a{z-index:3;color:var(--ips-paper)}
.fx-ips.is-swap .fx-ips__line span{animation:fx-ips-txt .5s cubic-bezier(.2,1.2,.3,1)}

.fx-ips__cord{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:4;pointer-events:none}
.fx-ips__cord line{stroke:var(--ips-qink);stroke-width:2px;stroke-linecap:round;transition:stroke .45s}
.fx-ips__cord circle{fill:var(--ips-qink);transition:fill .45s}
.fx-ips__rig{position:absolute;left:0;top:0;width:var(--fx-ips-tile);height:var(--fx-ips-tile);z-index:5;pointer-events:none;will-change:transform}
.fx-ips__tile{position:absolute;inset:0;border-radius:29%;transform-style:preserve-3d;will-change:transform;display:grid;place-items:center;
  background:radial-gradient(120% 90% at 26% 14%,rgba(255,255,255,.34),transparent 42%),linear-gradient(156deg,#2A2A2A 0%,#111 52%,#050505 100%);
  background-color:var(--ips-tile);border:1px solid rgba(255,255,255,.3);
  box-shadow:inset 0 2px 1px rgba(255,255,255,.4),inset 0 -8px 14px rgba(0,0,0,.6),0 16px 24px rgba(0,0,0,.4);transition:background-color .45s}
.fx-ips__tile::before{content:"";position:absolute;inset:7%;border-radius:26%;border:1px solid rgba(255,255,255,.14)}
.fx-ips__grommet{position:absolute;left:50%;top:-8%;width:21%;height:21%;transform:translateX(-50%);border-radius:50%;z-index:3;
  background:conic-gradient(from 210deg,#F8FAFC,#94A3B8 28%,#F8FAFC 52%,#64748B 74%,#F8FAFC);box-shadow:inset 0 0 0 26% #0B0D10,0 2px 5px rgba(0,0,0,.55)}
.fx-ips__gloss{position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;
  background:radial-gradient(66% 46% at 26% 15%,rgba(255,255,255,.6),rgba(255,255,255,.1) 44%,transparent 70%);mix-blend-mode:screen}
.fx-ips__letter{font-size:calc(var(--fx-ips-tile) * .46);font-weight:700;letter-spacing:-.06em;line-height:1;color:var(--ips-accent);z-index:1;text-shadow:0 2px 4px rgba(0,0,0,.55);transition:color .45s}
.fx-ips__swatch{position:absolute;right:12px;bottom:12px;z-index:6;display:inline-flex;align-items:center;gap:6px;padding:4px 8px;border-radius:999px;
  background:rgba(0,0,0,.45);color:#fff;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;backdrop-filter:blur(8px)}
.fx-ips__swatch::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--ips-bg);box-shadow:0 0 0 1px rgba(255,255,255,.5)}
.fx-ips__swatch::after{content:attr(data-word)}
.fx-ips__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(139,148,166,.72);z-index:7;pointer-events:none}

@keyframes fx-ips-txt{0%{transform:translateY(12%);opacity:.2}100%{transform:none;opacity:1}}
@container (max-width:420px){
  .fx-ips__read{display:none}
  .fx-ips__tabs{top:42px}
  .fx-ips__tab{padding:6px 9px;font-size:10px}
  .fx-ips__stage{top:86px;bottom:26px;left:3%;right:3%}
  .fx-ips__line{font-size:clamp(24px,9.4cqw,40px)}
  .fx-ips__top{left:11px;right:11px;top:11px}
  .fx-ips__tag{font-size:7px;padding:4px 7px}
}
@media (prefers-reduced-motion: reduce){
  .fx-ips__ind,.fx-ips__tab,.fx-ips__base,.fx-ips__wipe,.fx-ips__line,.fx-ips__cord line,.fx-ips__cord circle,.fx-ips__tile,.fx-ips__letter{transition:none !important}
  .fx-ips.is-swap .fx-ips__line span{animation:none}
}
`;

const twHtml = `
<div class="fx-ips__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-ips__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-ips__top pointer-events-none absolute inset-x-4 top-3.5 z-[8] flex items-center justify-between gap-2">
    <span class="fx-ips__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>INDUSTRY PRESETS · 19</span>
    <span class="fx-ips__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]"><b data-preset-read>FITNESS</b> · 01 / 04</span>
  </div>

  <div class="fx-ips__tabs absolute left-1/2 top-[46px] z-[8] flex max-w-[92%] -translate-x-1/2 items-center gap-1 rounded-full p-1" role="tablist" aria-label="Industry presets" data-tabs>
    <span class="fx-ips__ind pointer-events-none absolute bottom-1 left-0 top-1 z-0 rounded-full" data-ind aria-hidden="true"></span>
    <button class="fx-ips__tab is-on relative z-[1] cursor-pointer whitespace-nowrap rounded-full border-0 bg-transparent px-3.5 py-2 font-semibold" type="button" role="tab" data-tab="0" aria-selected="true" tabindex="0">Fitness</button>
    <button class="fx-ips__tab relative z-[1] cursor-pointer whitespace-nowrap rounded-full border-0 bg-transparent px-3.5 py-2 font-semibold" type="button" role="tab" data-tab="1" aria-selected="false" tabindex="-1">Coffee</button>
    <button class="fx-ips__tab relative z-[1] cursor-pointer whitespace-nowrap rounded-full border-0 bg-transparent px-3.5 py-2 font-semibold" type="button" role="tab" data-tab="2" aria-selected="false" tabindex="-1">Software</button>
    <button class="fx-ips__tab relative z-[1] cursor-pointer whitespace-nowrap rounded-full border-0 bg-transparent px-3.5 py-2 font-semibold" type="button" role="tab" data-tab="3" aria-selected="false" tabindex="-1">Fashion</button>
  </div>

  <div class="fx-ips__stage absolute bottom-[30px] left-[4%] right-[4%] top-[98px] z-[4] overflow-hidden rounded-[20px]" data-stage>
    <div class="fx-ips__base absolute inset-0" aria-hidden="true"></div>
    <div class="fx-ips__wipe absolute inset-0" data-wipe aria-hidden="true"></div>
    <p class="fx-ips__line fx-ips__line--q absolute inset-0 z-[2] m-0 grid place-items-center text-center font-bold uppercase" data-q><span data-qtext>Need a plan?</span></p>
    <p class="fx-ips__line fx-ips__line--a absolute inset-0 z-[3] m-0 grid place-items-center text-center font-bold uppercase" data-a><span data-atext>We got you.</span></p>
    <svg class="fx-ips__cord pointer-events-none absolute inset-0 z-[4] size-full overflow-visible" data-cord viewBox="0 0 660 300" preserveAspectRatio="none" aria-hidden="true">
      <line data-cord-line x1="330" y1="-260" x2="330" y2="170"></line>
      <circle data-cord-dot cx="330" cy="170" r="3.2"></circle>
    </svg>
    <div class="fx-ips__rig pointer-events-none absolute left-0 top-0 z-[5]" data-rig aria-hidden="true">
      <div class="fx-ips__tile absolute inset-0 grid place-items-center rounded-[29%]" data-tile>
        <span class="fx-ips__grommet absolute left-1/2 top-[-8%] z-[3] aspect-square w-[21%] -translate-x-1/2 rounded-full"></span>
        <span class="fx-ips__gloss pointer-events-none absolute inset-0 z-[2] rounded-[inherit]"></span>
        <span class="fx-ips__letter relative z-[1] font-bold leading-none" data-letter>P</span>
      </div>
    </div>
    <span class="fx-ips__swatch inline-flex items-center gap-1.5 rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]" data-swatch aria-hidden="true"></span>
  </div>

  <p class="fx-ips__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">TABLIST · ROOLE INDICATOR · PREVIEW RE-SKINS ON EVERY SELECTION</p>
</div>
`;

const twCss = css;

function setup(root) {
  const PRESETS = [
    { name: 'FITNESS', bg: '#C6FF3D', bg2: '#0F1400', ink: '#0F1400', qink: '#0F1400', paper: '#F8FAFC', tile: '#0F1400', accent: '#C6FF3D', letter: 'P', q: 'Need a plan?', a: 'We got you.', word: 'LIME · OBSIDIAN' },
    { name: 'COFFEE', bg: '#F1E4D3', bg2: '#2A1A10', ink: '#3A2414', qink: '#3A2414', paper: '#FFF8F1', tile: '#2A1A10', accent: '#E8B06B', letter: 'E', q: 'Running low on beans?', a: 'Sorted.', word: 'CREAM · ROAST' },
    { name: 'SOFTWARE', bg: '#2F5BFF', bg2: '#FFD23F', ink: '#F2F5FF', qink: '#F2F5FF', paper: '#0B1B5C', tile: '#0D1640', accent: '#FFD23F', letter: 'S', q: 'Drowning in tabs?', a: 'Try Stackly.', word: 'COBALT · GOLD' },
    { name: 'FASHION', bg: '#111111', bg2: '#E8E2D6', ink: '#F5F2EA', qink: '#F5F2EA', paper: '#1B1A18', tile: '#E8E2D6', accent: '#1B1A18', letter: 'M', q: 'Nothing to wear?', a: 'Maison Lune.', word: 'NOIR · BONE' }
  ];
  const tabs = root.querySelector('[data-tabs]');
  const tabBtns = Array.from(root.querySelectorAll('[data-tab]'));
  const ind = root.querySelector('[data-ind]');
  const stage = root.querySelector('[data-stage]');
  const wipe = root.querySelector('[data-wipe]');
  const qLayer = root.querySelector('[data-q]');
  const aLayer = root.querySelector('[data-a]');
  const qText = root.querySelector('[data-qtext]');
  const aText = root.querySelector('[data-atext]');
  const svg = root.querySelector('[data-cord]');
  const line = root.querySelector('[data-cord-line]');
  const dot = root.querySelector('[data-cord-dot]');
  const rig = root.querySelector('[data-rig]');
  const tile = root.querySelector('[data-tile]');
  const letterEl = root.querySelector('[data-letter]');
  const presetRead = root.querySelector('[data-preset-read]');
  const swatch = root.querySelector('[data-swatch]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 1, H = 1, K = { x: 0, y: 0 }, L = 1, tileSize = 76;
  let theta = 0.26, rest = 0, disp = 0, vel = 0, clock = 0, current = 0;
  let raf = 0, last = 0, alive = true;

  function measure() {
    const r = stage.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    tileSize = Math.max(60, Math.min(W * 0.13, 100, H * 0.28));
    K = { x: W / 2, y: -H * 1.05 };
    L = H * 0.56 - K.y;
    svg.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0));
    root.style.setProperty('--fx-ips-tile', tileSize.toFixed(1) + 'px');
    render();
    placeIndicator();
  }

  function placeIndicator() {
    const btn = tabBtns[current];
    if (!btn) return;
    ind.style.width = btn.offsetWidth.toFixed(1) + 'px';
    ind.style.transform = 'translateX(' + btn.offsetLeft.toFixed(1) + 'px)';
  }

  function clipFor(dx, dy, keepLeft) {
    const pts = [[0, 0], [W, 0], [W, H], [0, H]];
    const out = [];
    const side = (px, py) => (dx * (py - K.y) - dy * (px - K.x)) * (keepLeft ? 1 : -1);
    for (let i = 0; i < 4; i++) {
      const a = pts[i], b = pts[(i + 1) % 4];
      const sa = side(a[0], a[1]), sb = side(b[0], b[1]);
      if (sa >= 0) out.push(a);
      if ((sa >= 0) !== (sb >= 0)) {
        const t = sa / (sa - sb);
        out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      }
    }
    if (!out.length) return 'polygon(0px 0px,0px 0px,0px 0px)';
    return 'polygon(' + out.map((p) => p[0].toFixed(1) + 'px ' + p[1].toFixed(1) + 'px').join(',') + ')';
  }

  function render() {
    const s = Math.sin(theta), c = Math.cos(theta);
    const cx = K.x + s * L, cy = K.y + c * L, half = tileSize / 2;
    const px = cx - s * tileSize * 0.56, py = cy - c * tileSize * 0.56;
    line.setAttribute('x1', K.x.toFixed(1)); line.setAttribute('y1', K.y.toFixed(1));
    line.setAttribute('x2', px.toFixed(1)); line.setAttribute('y2', py.toFixed(1));
    dot.setAttribute('cx', px.toFixed(1)); dot.setAttribute('cy', py.toFixed(1));
    qLayer.style.clipPath = clipFor(s, c, true);
    aLayer.style.clipPath = clipFor(s, c, false);
    wipe.style.clipPath = clipFor(s, c, false);
    rig.style.transform = 'translate3d(' + (cx - half).toFixed(1) + 'px,' + (cy - half).toFixed(1) + 'px,0) rotate(' + theta.toFixed(4) + 'rad)';
    tile.style.transform = 'rotateX(' + (9 + Math.max(-5, Math.min(5, vel * 1.2))).toFixed(2) + 'deg) rotateY(' + Math.max(-26, Math.min(26, -theta * 28 + vel * 2.2)).toFixed(2) + 'deg)';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    rest = 0.3 * Math.sin((clock * 2 * Math.PI) / 3.8);
    vel += (-7 * disp - 1.1 * vel) * dt;
    disp += vel * dt;
    theta = Math.max(-1.0, Math.min(1.0, rest + disp));
    render();
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function select(index, focus) {
    current = (index + PRESETS.length) % PRESETS.length;
    const p = PRESETS[current];
    const st = root.style;
    st.setProperty('--ips-bg', p.bg);
    st.setProperty('--ips-bg2', p.bg2);
    st.setProperty('--ips-ink', p.ink);
    st.setProperty('--ips-qink', p.qink);
    st.setProperty('--ips-paper', p.paper);
    st.setProperty('--ips-tile', p.tile);
    st.setProperty('--ips-accent', p.accent);
    qText.textContent = p.q;
    aText.textContent = p.a;
    letterEl.textContent = p.letter;
    presetRead.textContent = p.name;
    swatch.dataset.word = p.word;
    root.querySelector('.fx-ips__read').lastChild.textContent = ' · 0' + (current + 1) + ' / 04';
    tabBtns.forEach((b, i) => {
      const on = i === current;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    placeIndicator();
    root.classList.remove('is-swap'); void root.offsetWidth; root.classList.add('is-swap');
    if (focus) tabBtns[current].focus();
    if (!reduce) start();
  }

  tabBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => select(i, false));
    btn.addEventListener('keydown', (e) => {
      let next = -1;
      if (e.key === 'ArrowRight') next = current + 1;
      else if (e.key === 'ArrowLeft') next = current - 1;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = PRESETS.length - 1;
      if (next >= 0) { e.preventDefault(); select(next, true); }
    });
  });

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(() => { measure(); placeIndicator(); }); ro.observe(root); }
  else window.addEventListener('resize', measure);
  measure();
  select(0, false);
  if (!reduce) start();

  return () => {
    alive = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ips',
  componentName: 'IndustryPresetSwitcher'
});

export const mount = component.mount;
export const code = component.code;
export default component;
