/* ============================================================
   Flashlight mode — Motion / 10
   A radial light reveals a high-contrast spec sheet under the
   cursor: dimension lines, callouts and a lens readout. CSS masks
   with a smooth-following beam.
   ============================================================ */

export const meta = {
  slug: 'flashlight-mode',
  name: 'Flashlight mode',
  blurb: 'A dark blueprint hides the real page. Move the light across it and a high-contrast spec sheet appears under your hand — dimensions, callouts and all.',
  hint: 'move the light',
  kind: 'Reveal',
  render: 'css mask',
  tags: ['reveal', 'pointer'],
  root: 'fx-fm',
  tall: false,
};

export const html = `
  <div class="fx-fm" data-fx="flashlight-mode" tabindex="0" role="application" aria-label="Flashlight: move the pointer or drag to reveal the spec sheet">
    <div class="fx-fm__base" aria-hidden="true">
      <div class="fx-fm__grid"></div>
      <div class="fx-fm__ghost">
        <span class="fx-fm__kicker">Unit 04 / tactile interface</span>
        <h4>Hold<br />to<br />inspect</h4>
        <!-- dimmed duplicate of the hidden layout -->
        <div class="fx-fm__dimline d1"></div>
        <div class="fx-fm__dimline d2"></div>
        <div class="fx-fm__dimline d3"></div>
      </div>
      <div class="fx-fm__edge tl"></div>
      <div class="fx-fm__edge br"></div>
      <div class="fx-fm__tag">Blue grain — 02</div>
    </div>

    <div class="fx-fm__lit" aria-hidden="true">
      <div class="fx-fm__paper">
        <span class="fx-fm__kicker">Spec sheet / rev. c</span>
        <h4>GRIP<br />STUDY</h4>
        <p class="fx-fm__body">Machined aluminium body, bead-blasted and anodised. Rubberised grip face, 0.4&nbsp;mm seam, chamfered 12&nbsp;mm edge.</p>

        <svg class="fx-fm__dims" viewBox="0 0 420 260" preserveAspectRatio="none">
          <g class="dim">
            <path d="M56 212 H 246" />
            <path d="M56 205 V 219 M246 205 V 219" />
            <path d="M56 198 l 0 28 M246 198 l 0 28" opacity=".3" />
          </g>
          <g class="dim acc">
            <path d="M262 58 V 206" />
            <path d="M255 58 H 269 M255 206 H 269" />
          </g>
          <g class="lead">
            <path d="M150 150 L 206 92 L 246 92" />
            <circle cx="150" cy="150" r="2.6" />
            <path d="M96 78 L 138 78 L 168 118" />
            <circle cx="168" cy="118" r="2.6" />
          </g>
          <g class="hatch">
            <path d="M286 100 l 18 -18 M292 112 l 26 -26 M298 124 l 34 -34 M306 134 l 40 -40" />
          </g>
        </svg>

        <span class="fx-fm__lab lab-a">R 12.0 chamfer</span>
        <span class="fx-fm__lab lab-b">seam 0.4 mm</span>
        <span class="fx-fm__lab lab-c">grip / matte 40</span>
        <span class="fx-fm__num">382.40</span>
        <span class="fx-fm__scale">1 : 2</span>
      </div>
    </div>

    <div class="fx-fm__lens" aria-hidden="true">
      <span class="fx-fm__cross"></span>
      <span class="fx-fm__read" data-read>x 000 · y 000</span>
    </div>
  </div>
`;

export const css = `
.fx-fm{position:absolute;inset:0;overflow:hidden;background:#0b0e10;cursor:none;outline:none;border-radius:inherit;--x:50%;--y:46%;--r:132px;--sx:0.5;--sy:0.46}
.fx-fm:focus-visible{box-shadow:inset 0 0 0 2px #d9ff52}
.fx-fm *{box-sizing:border-box}

.fx-fm__base,.fx-fm__lit{position:absolute;inset:0}
.fx-fm__base{background:radial-gradient(120% 100% at 30% 20%,#131a1d 0%,#0a0d0f 70%)}
.fx-fm__grid{position:absolute;inset:0;background-image:linear-gradient(rgba(180,215,205,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(180,215,205,.06) 1px,transparent 1px);background-size:34px 34px;mask-image:linear-gradient(120deg,#000 20%,transparent 85%)}

.fx-fm__ghost{position:absolute;left:8%;right:8%;top:12%;bottom:12%;display:flex;flex-direction:column;justify-content:space-between}
.fx-fm__kicker{font:9px/1 "Commit Mono",monospace;letter-spacing:.16em;text-transform:uppercase;color:rgba(178,206,198,.42)}
.fx-fm__ghost h4{margin:0;font:600 clamp(34px,6vw,58px)/.9 Switzer,system-ui,sans-serif;letter-spacing:-.035em;color:rgba(206,226,219,.16);text-transform:uppercase}
.fx-fm__dimline{position:absolute;border:1px dashed rgba(178,206,198,.14)}

.fx-fm__edge{position:absolute;width:16px;height:16px;border:1px solid rgba(178,206,198,.2)}
.fx-fm__edge.tl{left:12px;top:12px;border-right:0;border-bottom:0}
.fx-fm__edge.br{right:12px;bottom:12px;border-left:0;border-top:0}
.fx-fm__tag{position:absolute;right:14px;top:14px;font:9px/1 "Commit Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:rgba(178,206,198,.38)}

/* ---- the lit layer ---- */
.fx-fm__lit{
  background:#e4e8dc;
  -webkit-mask-image:radial-gradient(circle var(--r) at var(--x) var(--y),#000 0,#000 62%,rgba(0,0,0,.6) 86%,transparent 100%);
  mask-image:radial-gradient(circle var(--r) at var(--x) var(--y),#000 0,#000 62%,rgba(0,0,0,.6) 86%,transparent 100%);
  pointer-events:none;
}
.fx-fm__paper{position:absolute;inset:0;color:#101210;background:
  radial-gradient(120% 90% at 22% 14%,rgba(255,255,255,.22),transparent 62%),
  repeating-linear-gradient(0deg,rgba(16,18,16,.05) 0 1px,transparent 1px 27px),
  repeating-linear-gradient(90deg,rgba(16,18,16,.05) 0 1px,transparent 1px 27px);
}
.fx-fm__paper::before{content:"";position:absolute;inset:14px;border:1px solid rgba(16,18,16,.32);pointer-events:none}
.fx-fm__paper::after{content:"";position:absolute;left:14px;right:14px;top:52px;height:1px;background:rgba(16,18,16,.28)}
.fx-fm .fx-fm__kicker{position:absolute;left:28%;top:16%;color:#101210;font:9px/1 "Commit Mono",monospace;letter-spacing:.16em;text-transform:uppercase}
.fx-fm__paper h4{position:absolute;left:50%;transform:translateX(-50%);top:26%;width:86%;text-align:center;margin:0;font:600 clamp(34px,6vw,58px)/.86 Switzer,system-ui,sans-serif;letter-spacing:-.04em;text-transform:uppercase}
.fx-fm__body{position:absolute;left:50%;transform:translateX(-50%);top:62%;width:56%;margin:0;text-align:center;font:11.5px/1.55 Switzer,system-ui,sans-serif;color:#23261f}
.fx-fm__dims{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.fx-fm__dims .dim path{stroke:#e0502e;stroke-width:1;fill:none}
.fx-fm__dims .dim.acc path{stroke:#2a46e8}
.fx-fm__dims .lead path{stroke:#101210;stroke-width:1;fill:none}
.fx-fm__dims .lead circle{fill:#e0502e}
.fx-fm__dims .hatch path{stroke:rgba(16,18,16,.5);stroke-width:1;fill:none}
.fx-fm__lab{position:absolute;font:9px/1.3 "Commit Mono",monospace;letter-spacing:.08em;text-transform:uppercase;color:#101210;background:rgba(238,240,233,.86);padding:2px 4px}
.fx-fm__lab.lab-a{left:7%;top:52%}
.fx-fm__lab.lab-b{right:8%;top:78%;color:#2a46e8}
.fx-fm__lab.lab-c{left:8%;top:33%}
.fx-fm__num{position:absolute;right:10%;top:22%;font:600 15px/1 "Commit Mono",monospace;letter-spacing:.02em;color:#e0502e}
.fx-fm__scale{position:absolute;right:26px;bottom:26px;font:9px/1 "Commit Mono",monospace;letter-spacing:.14em;color:#101210}

.fx-fm__lens{position:absolute;left:var(--x);top:var(--y);width:1px;height:1px;pointer-events:none}
.fx-fm__lens::before{content:"";position:absolute;left:calc(var(--r) * -1);top:calc(var(--r) * -1);width:calc(var(--r) * 2);height:calc(var(--r) * 2);border-radius:50%;border:1px solid rgba(217,255,82,.42);box-shadow:0 0 0 1px rgba(0,0,0,.06),inset 0 0 42px rgba(217,255,82,.05);mix-blend-mode:difference}
.fx-fm__lens::after{content:"";position:absolute;left:-7px;top:-7px;width:14px;height:14px;border-radius:50%;border:1px solid rgba(217,255,82,.75)}
.fx-fm__cross::before,.fx-fm__cross::after{content:"";position:absolute;background:rgba(217,255,82,.7)}
.fx-fm__cross::before{left:-13px;top:0;width:8px;height:1px}
.fx-fm__cross::after{left:5px;top:0;width:8px;height:1px}
.fx-fm__read{position:absolute;left:16px;top:14px;white-space:nowrap;font:9px/1 "Commit Mono",monospace;letter-spacing:.1em;color:var(--acid,#d9ff52);text-transform:uppercase}
@media (max-width:560px){
  .fx-fm{--r:104px}
  .fx-fm__paper h4{font-size:38px}
  .fx-fm__body{display:none}
  .fx-fm__lab.lab-c{display:none}
}
`;

export function create(root, options = {}) {
  const read = root.querySelector('[data-read]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, H = 0, dpr = 1;
  let tx = 0.5, ty = 0.46, x = 0.5, y = 0.46;
  let radius = 0;
  let engaged = false;
  let raf = 0, visible = true, paused = false;
  let t0 = performance.now();

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  function resize() {
    const r = root.getBoundingClientRect();
    W = r.width; H = r.height;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    radius = Math.min(W, H) * 0.37;
    root.style.setProperty('--r', `${Math.round(radius)}px`);
    place(true);
  }

  function place(snap) {
    if (snap) { x = tx; y = ty; }
    root.style.setProperty('--x', `${(x * 100).toFixed(2)}%`);
    root.style.setProperty('--y', `${(y * 100).toFixed(2)}%`);
    root.style.setProperty('--sx', x.toFixed(3));
    root.style.setProperty('--sy', y.toFixed(3));
    if (read) read.textContent = `x ${String(Math.round(x * W)).padStart(3, '0')} · y ${String(Math.round(y * H)).padStart(3, '0')}`;
    root.dataset.px = x.toFixed(3);
    root.dataset.py = y.toFixed(3);
  }

  function frame(now) {
    const t = (now - t0) / 1000;
    if (!engaged && !reduced) {
      /* a slow search pattern until the first hand arrives */
      tx = 0.48 + Math.sin(t * 0.55) * 0.3;
      ty = 0.46 + Math.cos(t * 0.38) * 0.22;
    }
    const ease = reduced ? 1 : 0.14;
    x += (tx - x) * ease;
    y += (ty - y) * ease;
    place(false);
    raf = visible && !paused ? requestAnimationFrame(frame) : 0;
  }

  function kick() {
    if (!raf && visible && !paused) { t0 = performance.now(); raf = requestAnimationFrame(frame); }
  }

  function point(e) {
    const r = root.getBoundingClientRect();
    tx = clamp((e.clientX - r.left) / r.width, 0, 1);
    ty = clamp((e.clientY - r.top) / r.height, 0, 1);
    engaged = true;
  }

  function onMove(e) { point(e); kick(); }
  function onDown(e) { point(e); root.setPointerCapture?.(e.pointerId); kick(); }
  function onLeave() { /* keep the beam where it was */ }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerdown', onDown);
  root.addEventListener('pointerleave', onLeave);

  const ro = new ResizeObserver(resize);
  ro.observe(root);

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) kick(); else if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }, { threshold: 0.02 });
  io.observe(root);

  resize();
  kick();

  return {
    reset() {
      engaged = false;
      tx = x = 0.5; ty = y = 0.46;
      radius = Math.min(W, H) * 0.37;
      root.style.setProperty('--r', `${Math.round(radius)}px`);
      place(true);
      kick();
    },
    pause() { paused = true; if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    resume() { paused = false; kick(); },
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerdown', onDown);
      root.innerHTML = '';
    },
  };
}

export function mount(container, options = {}) {
  if (!document.querySelector('style[data-fx-style="flashlight-mode"]')) {
    const style = document.createElement('style');
    style.dataset.fxStyle = 'flashlight-mode';
    style.textContent = css;
    document.head.appendChild(style);
  }
  container.innerHTML = html;
  return create(container.querySelector('.fx-fm'), options);
}
