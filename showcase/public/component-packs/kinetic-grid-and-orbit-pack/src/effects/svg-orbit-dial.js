/* ============================================================
   SVG orbit dial — Kinetic Grid & Orbit
   Eight geometric milestones orbit an SVG ring. Hover the dial to
   hold it, pick a speed, click a node to inspect that step. All
   geometry is computed per frame from one angle; nothing is a GIF.
   ============================================================ */

export const meta = {
  slug: 'svg-orbit-dial',
  name: 'SVG orbit dial',
  blurb: 'Eight milestones orbit one SVG ring. Hover to hold the dial, switch its speed, and click a node to open that step of the process.',
  hint: 'hover to hold · click a node',
  kind: 'Orbit',
  render: 'svg',
  tags: ['svg', 'pointer'],
  root: 'fx-sod',
  tall: false,
};



export const html = `
  <div class="fx-sod" data-fx="svg-orbit-dial" tabindex="0" role="application" aria-label="Orbit dial: eight milestones orbit the ring. Hover to hold, click a node to inspect it">
    <div class="fx-sod__wrap">
    <div class="fx-sod__dial" data-dial>
      <svg class="fx-sod__ring" viewBox="0 0 400 400" aria-hidden="true">
        <g data-ticks></g>
        <circle cx="200" cy="200" r="150" fill="none" stroke="rgba(242,242,242,.17)" stroke-width="1"/>
        <circle cx="200" cy="200" r="90" fill="none" stroke="rgba(242,242,242,.13)" stroke-width="1"/>
        <circle cx="200" cy="200" r="128" fill="none" stroke="rgba(46,229,157,.3)" stroke-width="1" stroke-dasharray="2 6"/>
        <circle cx="200" cy="200" r="37" fill="none" stroke="rgba(242,242,242,.14)" stroke-width="1"/>
        <path d="M200 34 l 7 12 h -14 z" fill="#2EE59D"/>
        <g stroke="rgba(242,242,242,.07)" stroke-width="1">
          <path d="M200 163 V 200 M200 200 V 237 M163 200 H 200 M200 200 H 237"/>
          <path d="M200 62 V 94 M338 200 H 306 M200 338 V 306 M62 200 H 94"/>
          <path d="M297 103 L 275 125 M103 103 L 125 125 M297 297 L 275 275 M103 297 L 125 275"/>
        </g>
        <g stroke="rgba(46,229,157,.28)" stroke-width="1">
          <path d="M200 50 V 66 M200 334 V 350 M50 200 H 66 M334 200 H 350"/>
        </g>
      </svg>
      <div class="fx-sod__hand" data-hand aria-hidden="true"><i></i></div>
      <div class="fx-sod__hub">
        <span class="k">orbit</span>
        <b data-angle>000°</b>
        <span class="s" data-hub>08 milestones</span>
      </div>
      <div class="fx-sod__nodes" data-nodes></div>
    </div>

    <div class="fx-sod__speed" role="group" aria-label="Orbit speed">
      <span>speed</span>
      <button type="button" data-speed="0.5">0.5×</button>
      <button type="button" data-speed="1" aria-pressed="true">1×</button>
      <button type="button" data-speed="2">2×</button>
    </div>
    </div>

    <div class="fx-sod__inspector">
      <div class="fx-sod__insp-top">
        <span data-step-code>STEP / —</span>
        <div class="fx-sod__nav">
          <button type="button" data-prev aria-label="Previous step">←</button>
          <span data-count>– / 8</span>
          <button type="button" data-next aria-label="Next step">→</button>
        </div>
      </div>
      <b data-title>Pick a milestone</b>
      <p data-line>Eight steps orbit the dial. Hover to hold it, click a node to read that step.</p>
    </div>
  </div>
`;

export const css = `
.fx-sod{position:absolute;inset:0;overflow:hidden;background:
  radial-gradient(90% 80% at 50% 40%,#161a17 0%,#0c0e0d 68%,#090b0a 100%);
  outline:none;border-radius:inherit;--mint:#2EE59D;--ease:cubic-bezier(.16,1,.3,1);
  display:flex;flex-direction:column;padding:10px;gap:8px}
.fx-sod:focus-visible{box-shadow:inset 0 0 0 2px var(--mint)}
.fx-sod *{box-sizing:border-box}

.fx-sod__wrap{position:relative;flex:1;min-height:0;display:grid;place-items:center}
.fx-sod__dial{position:relative;height:100%;aspect-ratio:1;max-width:100%;max-height:100%}
.fx-sod__ring{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.fx-sod__ring circle{vector-effect:non-scaling-stroke}

.fx-sod__hand{position:absolute;left:50%;top:50%;width:37.5%;height:1px;transform-origin:0 50%;pointer-events:none}
.fx-sod__hand::before{content:"";position:absolute;left:0;top:0;width:100%;height:1px;
  background:linear-gradient(90deg,rgba(46,229,157,.05),rgba(46,229,157,.55))}
.fx-sod__hand i{position:absolute;right:-4px;top:-4px;width:9px;height:9px;border-radius:50%;background:var(--mint);
  box-shadow:0 0 0 4px rgba(46,229,157,.14),0 0 18px rgba(46,229,157,.55)}

.fx-sod__hub{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:grid;place-items:center;gap:3px;
  width:27%;aspect-ratio:1;border-radius:50%;text-align:center;pointer-events:none;
  background:radial-gradient(circle at 50% 35%,#151a17,#0b0d0c 78%);border:1px solid rgba(242,242,242,.08)}
.fx-sod__hub .k{font:8px/1 "Commit Mono",monospace;letter-spacing:.2em;text-transform:uppercase;color:#5d665f}
.fx-sod__hub b{font:500 clamp(15px,2.6vw,22px)/1 "Commit Mono",monospace;letter-spacing:-.02em;color:#f2f2f2}
.fx-sod__hub .s{font:7.5px/1.2 "Commit Mono",monospace;letter-spacing:.1em;text-transform:uppercase;color:#4b534d;max-width:90%}

.fx-sod__node{position:absolute;display:grid;place-items:center;width:34px;height:34px;padding:0;
  transform:translate(-50%,-50%);background:none;border:0;cursor:pointer;border-radius:50%;
  color:#c2cbc5;--hit:0}
.fx-sod__node::before{content:"";position:absolute;inset:-5px;border-radius:50%;border:1px solid transparent;transition:border-color .2s var(--ease)}
.fx-sod__node:hover::before,.fx-sod__node:focus-visible::before{border-color:rgba(46,229,157,.4)}
.fx-sod__node:focus-visible{outline:none}
.fx-sod__node b{display:block;width:12.5px;height:12.5px;background:currentColor;transition:transform .25s var(--ease),background .2s var(--ease)}
.fx-sod__node[data-shape="square"] b{border-radius:1px}
.fx-sod__node[data-shape="diamond"] b{transform:rotate(45deg) scale(.92)}
.fx-sod__node[data-shape="circle"] b{border-radius:50%}
.fx-sod__node[data-shape="triangle"] b{clip-path:polygon(50% 0,100% 100%,0 100%);border-radius:0}
.fx-sod__node[data-shape="hex"] b{clip-path:polygon(25% 4%,75% 4%,100% 50%,75% 96%,25% 96%,0 50%);border-radius:0}
.fx-sod__node[data-shape="plus"] b{clip-path:polygon(38% 0,62% 0,62% 38%,100% 38%,100% 62%,62% 62%,62% 100%,38% 100%,38% 62%,0 62%,0 38%,38% 38%);border-radius:0}
.fx-sod__node[data-shape="ring"] b{background:none;border:2px solid currentColor;border-radius:50%}
.fx-sod__node[data-shape="bar"] b{width:14px;height:5px;border-radius:1px}
.fx-sod__node span{position:absolute;top:calc(100% + 3px);left:50%;transform:translateX(-50%);white-space:nowrap;
  font:8px/1 "Commit Mono",monospace;letter-spacing:.12em;text-transform:uppercase;color:#7d8781;
  opacity:0;transition:opacity .2s var(--ease),color .2s var(--ease);pointer-events:none}
.fx-sod__node:hover span,.fx-sod__node:focus-visible span{opacity:1;color:#cfd6d1}
.fx-sod__node[aria-pressed="true"]{color:var(--mint)}
.fx-sod__node[aria-pressed="true"] span{opacity:1;color:var(--mint)}
.fx-sod__node[aria-pressed="true"] b{transform:scale(1.22)}
.fx-sod__node[data-shape="diamond"][aria-pressed="true"] b{transform:rotate(45deg) scale(1.15)}

.fx-sod__speed{position:absolute;left:0;top:0;z-index:6;display:inline-flex;align-items:center;gap:2px;
  padding:3px;border:1px solid rgba(242,242,242,.09);border-radius:8px;background:rgba(10,12,11,.6);
  backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-sod__speed span{padding:0 7px;font:8px/1 "Commit Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:#525a55}
.fx-sod__speed button{padding:5px 8px;border-radius:5px;font:9px/1 "Commit Mono",monospace;letter-spacing:.04em;color:#8b948e;transition:background .18s,color .18s}
.fx-sod__speed button:hover{color:#f2f2f2}
.fx-sod__speed button[aria-pressed="true"]{background:var(--mint);color:#0b0d0c}

.fx-sod__inspector{position:relative;flex:none;padding:8px 11px 9px;
  border:1px solid rgba(242,242,242,.1);border-radius:10px;background:rgba(10,12,11,.78);
  backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
.fx-sod__insp-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.fx-sod__insp-top>span{font:8.5px/1 "Commit Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--mint)}
.fx-sod__nav{display:inline-flex;align-items:center;gap:4px}
.fx-sod__nav button{width:26px;height:24px;display:grid;place-items:center;border:1px solid rgba(242,242,242,.1);
  border-radius:6px;color:#9aa39d;font-size:11px}
.fx-sod__nav button:hover{color:var(--mint);border-color:rgba(46,229,157,.45)}
.fx-sod__nav span{min-width:38px;text-align:center;font:8.5px/1 "Commit Mono",monospace;letter-spacing:.08em;color:#5d665f}
.fx-sod__inspector b{display:block;margin:5px 0 2px;font-size:13.5px;font-weight:600;letter-spacing:-.01em}
.fx-sod__inspector p{margin:0;font-size:11px;line-height:1.5;color:#9aa39d}
@media (max-width:560px){
  .fx-sod{padding:8px;gap:6px}
  .fx-sod__inspector{padding:8px 10px}
  .fx-sod__inspector p{font-size:10px}
  .fx-sod__node{width:30px;height:30px}
  .fx-sod__node span{display:none}
  .fx-sod__speed{left:8px;top:8px}
  .fx-sod__hub .s{display:none}
}
`;

export function create(root, options = {}) {
  const STEPS = [
    { name: 'Brief', code: 'A-01', line: 'Scope, constraints, and the one sentence the building has to earn.' },
    { name: 'Survey', code: 'A-02', line: 'Site, light and neighbouring mass — measured before it is imagined.' },
    { name: 'Massing', code: 'A-03', line: 'Blocks in section. If a move cannot be drawn twice, it is not a move.' },
    { name: 'Grid', code: 'A-04', line: 'Column lines, a module that repeats, and the bays that refuse to.' },
    { name: 'Skin', code: 'A-05', line: 'Material, joint and shadow gap: the envelope at 1:20.' },
    { name: 'Detail', code: 'A-06', line: 'The 1:5 that decides the 1:1. Moisture, tolerance, sequence.' },
    { name: 'Document', code: 'A-07', line: 'Drawings a contractor can build from without calling you.' },
    { name: 'Handover', code: 'A-08', line: 'Walk the building, list what snags, close the list.' },
  ];

  const SHAPES = ['square', 'diamond', 'circle', 'triangle', 'hex', 'plus', 'ring', 'bar'];

  const dial = root.querySelector('[data-dial]');
  const nodesWrap = root.querySelector('[data-nodes]');
  const ticks = root.querySelector('[data-ticks]');
  const hand = root.querySelector('[data-hand]');
  const angleOut = root.querySelector('[data-angle]');
  const hubOut = root.querySelector('[data-hub]');
  const codeOut = root.querySelector('[data-step-code]');
  const titleOut = root.querySelector('[data-title]');
  const lineOut = root.querySelector('[data-line]');
  const countOut = root.querySelector('[data-count]');
  const speedBtns = [...root.querySelectorAll('[data-speed]')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 72 ticks, every ninth heavy */
  for (let i = 0; i < 72; i += 1) {
    const a = i * 5;
    const heavy = i % 9 === 0;
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', '200');
    line.setAttribute('y1', heavy ? '45' : '49');
    line.setAttribute('x2', '200');
    line.setAttribute('y2', heavy ? '58' : '53');
    line.setAttribute('stroke', heavy ? 'rgba(46,229,157,.6)' : 'rgba(242,242,242,.16)');
    line.setAttribute('stroke-width', heavy ? '1.4' : '1');
    line.setAttribute('transform', `rotate(${a} 200 200)`);
    ticks.appendChild(line);
  }

  const nodes = STEPS.map((step, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'fx-sod__node';
    b.dataset.node = String(i);
    b.dataset.shape = SHAPES[i];
    b.setAttribute('aria-label', `Step ${i + 1}, ${step.name}`);
    b.setAttribute('aria-pressed', 'false');
    b.innerHTML = `<b></b><span>${String(i + 1).padStart(2, '0')} ${step.name}</span>`;
    b.addEventListener('click', () => select(i));
    b.addEventListener('pointerenter', () => { hovering = true; root.dataset.paused = '1'; });
    b.addEventListener('pointerleave', () => { hovering = false; root.dataset.paused = hold ? '1' : '0'; });
    b.addEventListener('focus', () => { hovering = true; root.dataset.paused = '1'; });
    b.addEventListener('blur', () => { hovering = false; root.dataset.paused = hold ? '1' : '0'; });
    nodesWrap.appendChild(b);
    return b;
  });

  let speed = 1;
  let hold = reduced;
  let hovering = false;
  let active = -1;
  let angle = -90;
  let W = 0, H = 0, R = 0;
  let paused = false, visible = true;
  let raf = 0, last = performance.now();
  let frames = 0, clock = 0;

  function select(i) {
    active = (i + STEPS.length) % STEPS.length;
    const step = STEPS[active];
    nodes.forEach((n, k) => n.setAttribute('aria-pressed', String(k === active)));
    codeOut.textContent = `step ${String(active + 1).padStart(2, '0')} / ${step.code}`;
    titleOut.textContent = step.name;
    lineOut.textContent = step.line;
    countOut.textContent = `${active + 1} / 8`;
    hubOut.textContent = step.name;
    root.dataset.active = String(active);
  }

  function setSpeed(value) {
    speed = value;
    speedBtns.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.speed) === value)));
    root.dataset.speed = String(value);
  }

  function place() {
    const rect = dial.getBoundingClientRect();
    W = rect.width; H = rect.height;
    hand.style.transform = `rotate(${angle}deg)`;
    nodes.forEach((node, i) => {
      const a = ((angle + i * 45) * Math.PI) / 180;
      const x = 50 + 32 * Math.cos(a);
      const y = 50 + 32 * Math.sin(a);
      node.style.left = `${x}%`;
      node.style.top = `${y}%`;
      node.style.zIndex = String(Math.round(20 + 10 * Math.sin(a)));
    });
    const shown = ((Math.round(angle) % 360) + 360) % 360;
    angleOut.textContent = `${String(shown).padStart(3, '0')}°`;
    root.dataset.angle = String(shown);
  }

  function frame(now) {
    const dt = Math.min(0.22, Math.max(0, now - last) / 1000);
    last = now;
    const frozen = paused || hold || hovering || reduced;
    if (!frozen) { angle += dt * 9 * speed; clock += dt; frames += 1; }
    place();
    root.dataset.paused = frozen ? '1' : '0';
    root.dataset.frames = String(frames);
    root.dataset.clock = clock.toFixed(2);
    if (visible && !paused && !reduced) raf = requestAnimationFrame(frame);
    else raf = 0;
  }

  function kick() {
    if (!raf && visible && !paused) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }

  dial.addEventListener('pointerenter', () => { hovering = true; });
  dial.addEventListener('pointerleave', () => { hovering = false; });
  root.addEventListener('pointerenter', () => kick());

  speedBtns.forEach((b) => b.addEventListener('click', () => setSpeed(Number(b.dataset.speed))));
  root.querySelector('[data-prev]').addEventListener('click', () => select(active < 0 ? 7 : active - 1));
  root.querySelector('[data-next]').addEventListener('click', () => select(active < 0 ? 0 : active + 1));

  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); select(active < 0 ? 0 : active + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); select(active < 0 ? 7 : active - 1); }
    else if (e.key === ' ') { e.preventDefault(); hold = !hold; }
  });

  const ro = new ResizeObserver(() => place());
  ro.observe(dial);

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    root.dataset.offscreen = visible ? '0' : '1';
    if (visible) kick(); else if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }, { threshold: 0.02 });
  io.observe(root);

  setSpeed(1);
  root.dataset.active = '-1';
  root.dataset.paused = reduced ? '1' : '0';
  place();
  kick();

  return {
    reset() {
      active = -1;
      angle = -90;
      hold = reduced;
      hovering = false;
      setSpeed(1);
      nodes.forEach((n) => n.setAttribute('aria-pressed', 'false'));
      codeOut.textContent = 'STEP / —';
      titleOut.textContent = 'Pick a milestone';
      lineOut.textContent = 'Eight steps orbit the dial. Hover to hold it, click a node to read that step.';
      countOut.textContent = '– / 8';
      hubOut.textContent = '08 milestones';
      root.dataset.active = '-1';
      frames = 0;
      clock = 0;
      place();
      kick();
    },
    pause() { paused = true; if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    resume() { paused = false; kick(); },
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      root.innerHTML = '';
    },
  };
}

export function mount(container, options = {}) {
  if (!document.querySelector('style[data-fx-style="svg-orbit-dial"]')) {
    const style = document.createElement('style');
    style.dataset.fxStyle = 'svg-orbit-dial';
    style.textContent = css;
    document.head.appendChild(style);
  }
  container.innerHTML = html;
  return create(container.querySelector('.fx-sod'), options);
}
