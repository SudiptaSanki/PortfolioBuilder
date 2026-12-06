/* ============================================================
   Blueprint glow grid — Kinetic Grid & Orbit
   A faint survey grid that thickens and lights up inside a radius
   around the pointer, with a live coordinate readout and pins that
   snap to the nearest intersection.
   ============================================================ */

export const meta = {
  slug: 'blueprint-glow-grid',
  name: 'Blueprint glow grid',
  blurb: 'A survey grid at 1:50 sits under the pointer. Lines thicken and light up inside the radius, the coordinate readout snaps to the nearest intersection, and clicks drop pins.',
  hint: 'move to glow · click to pin',
  kind: 'Grid',
  render: 'css + svg',
  tags: ['grid', 'pointer'],
  root: 'fx-bgg',
  tall: false,
};

export const html = `
  <div class="fx-bgg" data-fx="blueprint-glow-grid" tabindex="0" role="application" aria-label="Blueprint grid: move the pointer to light the grid, click to drop a survey pin">
    <div class="fx-bgg__plane" aria-hidden="true">
      <div class="fx-bgg__grid fx-bgg__grid--base"></div>
      <div class="fx-bgg__grid fx-bgg__grid--lit"></div>
      <svg class="fx-bgg__marks" viewBox="0 0 600 380" preserveAspectRatio="none" aria-hidden="true">
        <circle cx="300" cy="190" r="122" fill="none" stroke="rgba(242,242,242,.07)" stroke-width="1"/>
        <circle cx="300" cy="190" r="200" fill="none" stroke="rgba(242,242,242,.05)" stroke-width="1" stroke-dasharray="3 9"/>
        <path d="M300 20 V 360 M20 190 H 580" stroke="rgba(242,242,242,.05)" stroke-width="1" stroke-dasharray="6 10"/>
        <path d="M300 68 h 36 v 36 M300 312 h 36 v -36 M336 68" fill="none" stroke="rgba(46,229,157,.22)" stroke-width="1"/>
        <path d="M0 58 H 600 M0 322 H 600" stroke="rgba(242,242,242,.06)" stroke-width="1"/>
      </svg>
      <div class="fx-bgg__wash"></div>
      <div class="fx-bgg__cross"><i></i><i></i></div>
      <div class="fx-bgg__pins" data-pins></div>
    </div>

    <div class="fx-bgg__notes" aria-hidden="true">
      <span class="tl">AXIS A — SURVEY GRID</span>
      <span class="bl">MOVE TO GLOW · CLICK TO PIN</span>
      <span class="tr">SCALE 1:50 · REV C</span>
      <span class="bc">MODULE 28 PX</span>
    </div>

    <div class="fx-bgg__read">
      <span class="lbl">X</span><b data-x>0000</b>
      <span class="lbl">Y</span><b data-y>0000</b>
      <span class="snap" data-snap>—</span>
    </div>
  </div>
`;

export const css = `
.fx-bgg{position:absolute;inset:0;overflow:hidden;background:
  radial-gradient(110% 100% at 50% 0%,#141917 0%,#0c0f0e 62%,#090b0a 100%);
  outline:none;border-radius:inherit;--mint:#2EE59D;--x:50%;--y:50%;--on:0.55;--ox:0px;--oy:0px;
  --step:28px;--ease:cubic-bezier(.16,1,.3,1)}
.fx-bgg:focus-visible{box-shadow:inset 0 0 0 2px var(--mint)}
.fx-bgg *{box-sizing:border-box}

.fx-bgg__plane{position:absolute;inset:0}

.fx-bgg__grid{position:absolute;inset:-40px;background-position:var(--ox) var(--oy);
  background-image:
    linear-gradient(90deg,rgba(242,242,242,.075) 1px,transparent 1px),
    linear-gradient(rgba(242,242,242,.075) 1px,transparent 1px);
  background-size:var(--step) var(--step);
  transition:background-position .5s var(--ease)}
.fx-bgg__grid--base::after{content:"";position:absolute;inset:0;background-image:
    linear-gradient(90deg,rgba(242,242,242,.035) 1px,transparent 1px),
    linear-gradient(rgba(242,242,242,.035) 1px,transparent 1px);
  background-size:calc(var(--step) * 5) calc(var(--step) * 5);background-position:var(--ox) var(--oy)}

.fx-bgg__grid--lit{opacity:var(--on);transition:opacity .45s var(--ease);
  background-image:
    linear-gradient(90deg,#2EE59D 2px,transparent 2px),
    linear-gradient(#2EE59D 2px,transparent 2px);
  filter:drop-shadow(0 0 6px rgba(46,229,157,.55));
  -webkit-mask-image:radial-gradient(circle 190px at var(--x) var(--y),#000 0%,rgba(0,0,0,.85) 34%,rgba(0,0,0,.28) 62%,transparent 80%);
  mask-image:radial-gradient(circle 190px at var(--x) var(--y),#000 0%,rgba(0,0,0,.85) 34%,rgba(0,0,0,.28) 62%,transparent 80%)}

.fx-bgg__marks{position:absolute;inset:0;width:100%;height:100%}

.fx-bgg__wash{position:absolute;inset:0;pointer-events:none;opacity:var(--on);
  background:radial-gradient(circle 230px at var(--x) var(--y),rgba(46,229,157,.17),rgba(46,229,157,.05) 42%,transparent 72%);
  transition:opacity .45s var(--ease)}

.fx-bgg__cross{position:absolute;left:var(--x);top:var(--y);width:0;height:0;pointer-events:none;opacity:var(--on)}
.fx-bgg__cross i{position:absolute;background:rgba(46,229,157,.6)}
.fx-bgg__cross i:first-child{left:-16px;top:0;width:32px;height:1px}
.fx-bgg__cross i:last-child{left:0;top:-16px;width:1px;height:32px}
.fx-bgg__cross::after{content:"";position:absolute;left:-3px;top:-3px;width:6px;height:6px;border-radius:50%;
  background:#2EE59D;box-shadow:0 0 12px rgba(46,229,157,.9)}

.fx-bgg__pin{position:absolute;transform:translate(-50%,-50%);pointer-events:none;display:grid;place-items:center}
.fx-bgg__pin::before{content:"";width:9px;height:9px;border:1px solid var(--mint);background:rgba(46,229,157,.18);
  box-shadow:0 0 0 3px rgba(46,229,157,.1)}
.fx-bgg__pin span{position:absolute;left:13px;top:-4px;white-space:nowrap;font:8px/1 "Commit Mono",monospace;
  letter-spacing:.14em;text-transform:uppercase;color:#cfe6db}
.fx-bgg__pin{animation:pin-in .32s var(--ease) both}
@keyframes pin-in{from{opacity:0;transform:translate(-50%,-50%) scale(.4)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}

.fx-bgg__notes{position:absolute;inset:12px;pointer-events:none;font:8px/1 "Commit Mono",monospace;
  letter-spacing:.16em;text-transform:uppercase;color:rgba(242,242,242,.3)}
.fx-bgg__notes span{position:absolute}
.fx-bgg__notes .tl{left:0;top:0}
.fx-bgg__notes .tr{right:0;top:0;color:rgba(46,229,157,.55)}
.fx-bgg__notes .bc{left:50%;bottom:0;transform:translateX(-50%);opacity:.7}
.fx-bgg__notes .bl{left:0;bottom:0;color:rgba(46,229,157,.5)}

.fx-bgg__read{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:inline-flex;align-items:center;gap:7px;
  padding:7px 11px;border:1px solid rgba(242,242,242,.11);border-radius:7px;background:rgba(10,12,11,.78);
  backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);pointer-events:none;white-space:nowrap}
.fx-bgg__read .lbl{font:8px/1 "Commit Mono",monospace;letter-spacing:.14em;color:#5a635c}
.fx-bgg__read b{font:500 11px/1 "Commit Mono",monospace;letter-spacing:.04em;color:#eef4f0}
.fx-bgg__read .snap{margin-left:6px;padding-left:9px;border-left:1px solid rgba(242,242,242,.14);
  font:8.5px/1 "Commit Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--mint)}
@media (max-width:560px){
  .fx-bgg__notes{inset:9px;font-size:7px;letter-spacing:.1em}
  .fx-bgg__notes .bl{display:none}
  .fx-bgg__read{bottom:9px;padding:6px 8px;gap:5px}
  .fx-bgg__read b{font-size:10px}
}
`;

export function create(root, options = {}) {
  const STEP = 28;
  const pinsWrap = root.querySelector('[data-pins]');
  const xOut = root.querySelector('[data-x]');
  const yOut = root.querySelector('[data-y]');
  const snapOut = root.querySelector('[data-snap]');
  const cross = root.querySelector('.fx-bgg__cross');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 0, H = 0;
  let x = 0.5, y = 0.5;
  let nx = -1, ny = -1;
  let raf = 0;
  let pins = 0;
  let engaged = false;

  function measure() {
    const r = root.getBoundingClientRect();
    W = r.width; H = r.height;
  }

  function snapLabel(px, py) {
    const col = Math.round(px / STEP);
    const row = Math.round(py / STEP);
    const letter = String.fromCharCode(65 + ((col % 26) + 26) % 26);
    return `${letter}-${String(Math.abs(row)).padStart(2, '0')}`;
  }

  function place() {
    const px = x * W;
    const py = y * H;
    root.style.setProperty('--x', `${px.toFixed(1)}px`);
    root.style.setProperty('--y', `${py.toFixed(1)}px`);
    root.style.setProperty('--ox', `${(px * 0.03).toFixed(1)}px`);
    root.style.setProperty('--oy', `${(py * 0.03).toFixed(1)}px`);
    root.style.setProperty('--on', engaged ? '1' : '0.5');
    xOut.textContent = String(Math.round(px)).padStart(4, '0');
    yOut.textContent = String(Math.round(py)).padStart(4, '0');
    const label = snapLabel(px, py);
    snapOut.textContent = label;
    root.dataset.x = String(Math.round(px));
    root.dataset.y = String(Math.round(py));
    root.dataset.snap = label;
    cross.style.opacity = engaged ? '1' : '0.55';
  }

  function point(e) {
    const r = root.getBoundingClientRect();
    x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    engaged = true;
    place();
  }

  function addPin() {
    const px = x * W;
    const py = y * H;
    const gx = Math.round(px / STEP) * STEP;
    const gy = Math.round(py / STEP) * STEP;
    const pin = document.createElement('div');
    pin.className = 'fx-bgg__pin';
    pin.style.left = `${gx}px`;
    pin.style.top = `${gy}px`;
    pin.innerHTML = `<span>${snapLabel(px, py)}</span>`;
    pinsWrap.appendChild(pin);
    pins += 1;
    if (pinsWrap.children.length > 6) pinsWrap.firstElementChild.remove();
    root.dataset.pins = String(pinsWrap.children.length);
    /* the pin marker is visual only; the data attribute is the state */
    root.dataset.pinTotal = String(pins);
  }

  root.addEventListener('pointermove', (e) => { point(e); });
  root.addEventListener('pointerdown', (e) => {
    point(e);
    root.setPointerCapture?.(e.pointerId);
    addPin();
  });
  root.addEventListener('pointerleave', () => { engaged = false; place(); });

  root.addEventListener('keydown', (e) => {
    const stepPx = e.shiftKey ? 1 : STEP;
    const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (move) {
      e.preventDefault();
      engaged = true;
      x = Math.min(1, Math.max(0, x + (move[0] * stepPx) / W));
      y = Math.min(1, Math.max(0, y + (move[1] * stepPx) / H));
      place();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      engaged = true;
      addPin();
    }
  });

  const ro = new ResizeObserver(measure);
  ro.observe(root);

  const io = new IntersectionObserver(([entry]) => {
    root.dataset.offscreen = entry.isIntersecting ? '0' : '1';
    if (entry.isIntersecting && !reduced) {
      /* drift the beam into view once, then let the hand take over */
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function drift() {
        x += (0.5 - x) * 0.06;
        y += (0.44 - y) * 0.06;
        place();
        if (Math.abs(0.5 - x) + Math.abs(0.44 - y) > 0.004) raf = requestAnimationFrame(drift);
        else raf = 0;
      });
    } else if (!entry.isIntersecting && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }, { threshold: 0.15 });
  io.observe(root);

  measure();
  place();

  return {
    reset() {
      pinsWrap.innerHTML = '';
      pins = 0;
      root.dataset.pins = '0';
      root.dataset.pinTotal = '0';
      engaged = false;
      x = 0.5; y = 0.5;
      measure();
      place();
    },
    pause() { if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    resume() {},
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      root.innerHTML = '';
    },
  };
}

export function mount(container, options = {}) {
  if (!document.querySelector('style[data-fx-style="blueprint-glow-grid"]')) {
    const style = document.createElement('style');
    style.dataset.fxStyle = 'blueprint-glow-grid';
    style.textContent = css;
    document.head.appendChild(style);
  }
  container.innerHTML = html;
  return create(container.querySelector('.fx-bgg'), options);
}
