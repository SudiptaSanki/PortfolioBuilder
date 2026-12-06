/* ============================================================
   Pour scroll — Motion / 10
   A viscous fill rises through a pinned section as you scroll,
   inverting the type it swallows. Scroll the stage (or drag it).
   ============================================================ */

export const meta = {
  slug: 'pour-scroll',
  name: 'Pour scroll',
  blurb: 'Scroll the stage and a heavy liquid climbs through the section, swallowing the headline and flipping every letter it covers.',
  hint: 'scroll inside',
  kind: 'Scroll',
  render: 'dom + svg',
  tags: ['scroll', 'reveal'],
  root: 'fx-ps',
  tall: true,
};

export const html = `
  <div class="fx-ps" data-fx="pour-scroll" tabindex="0" role="region" aria-label="Pour scroll: scroll inside the panel to fill it">
    <div class="fx-ps__scroll">
      <div class="fx-ps__track">
        <div class="fx-ps__sticky">
          <div class="fx-ps__head">
            <span class="fx-ps__kick">Case 03 — scroll study</span>
            <span class="fx-ps__fill"><b data-fill>0</b>%</span>
          </div>

          <div class="fx-ps__copy">
            <h4>Liquid<br />state</h4>
            <p>A section that fills as you read it. Type inverts the moment the surface passes, so hierarchy survives the tide.</p>
            <div class="fx-ps__rows">
              <span><i></i>composite / 01</span>
              <span><i></i>viscosity 1.4</span>
              <span><i></i>density 0.98</span>
            </div>
          </div>

          <div class="fx-ps__subwrap" aria-hidden="true">
            <div class="fx-ps__copy fx-ps__copy--sub">
              <h4>Liquid<br />state</h4>
              <p>A section that fills as you read it. Type inverts the moment the surface passes, so hierarchy survives the tide.</p>
              <div class="fx-ps__rows">
                <span><i></i>composite / 01</span>
                <span><i></i>viscosity 1.4</span>
                <span><i></i>density 0.98</span>
              </div>
            </div>
          </div>

          <div class="fx-ps__liquid">
            <svg class="fx-ps__surface" viewBox="0 0 400 26" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 14 Q 50 4 100 14 T 200 14 T 300 14 T 400 14 V 26 H 0 Z"></path>
            </svg>
            <div class="fx-ps__bubbles" aria-hidden="true">
              <i style="--x:14%;--d:5.5s;--s:.8"></i>
              <i style="--x:31%;--d:7s;--s:.55"></i>
              <i style="--x:48%;--d:4.6s;--s:1"></i>
              <i style="--x:63%;--d:6.4s;--s:.7"></i>
              <i style="--x:79%;--d:5.1s;--s:.5"></i>
              <i style="--x:88%;--d:7.6s;--s:.9"></i>
            </div>
          </div>

          <div class="fx-ps__pour" aria-hidden="true"><span></span><span></span><span></span></div>
          <div class="fx-ps__rail" aria-hidden="true"><i></i></div>
        </div>
      </div>
    </div>
  </div>
`;

export const css = `
.fx-ps{position:absolute;inset:0;overflow:hidden;background:#101211;border-radius:inherit;outline:none}
.fx-ps:focus-visible{box-shadow:inset 0 0 0 2px #d9ff52}
.fx-ps__scroll{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-width:none;touch-action:pan-y;cursor:ns-resize}
.fx-ps__scroll::-webkit-scrollbar{width:0;height:0}
.fx-ps__track{position:relative;height:260%}
.fx-ps__sticky{position:sticky;top:0;height:100%;overflow:hidden;--clip:0%;background:
  radial-gradient(90% 70% at 85% 12%,#1c211e 0%,#101211 62%),
  #101211;color:#e9ece5;--fill:0%;--fillpx:0px}

.fx-ps__head{position:absolute;left:22px;right:22px;top:18px;display:flex;justify-content:space-between;align-items:baseline;z-index:6;font:9px/1 "Commit Mono",monospace;letter-spacing:.14em;text-transform:uppercase}
.fx-ps__kick{color:rgba(233,236,229,.5)}
.fx-ps__fill{color:#d9ff52;font-weight:500}
.fx-ps__fill b{font-weight:600}

.fx-ps__copy{position:absolute;left:22px;right:22px;top:50%;transform:translateY(-48%);z-index:3}
.fx-ps__copy h4{margin:0;font:600 clamp(46px,8.5vw,84px)/.86 Switzer,system-ui,sans-serif;letter-spacing:-.05em;text-transform:uppercase}
.fx-ps__copy p{margin:16px 0 0;max-width:42ch;font:13.5px/1.6 Switzer,system-ui,sans-serif;color:rgba(233,236,229,.62)}
.fx-ps__rows{display:flex;flex-wrap:wrap;gap:8px 20px;margin-top:18px;font:9px/1 "Commit Mono",monospace;letter-spacing:.1em;text-transform:uppercase;color:rgba(233,236,229,.46)}
.fx-ps__rows span{display:inline-flex;align-items:center;gap:7px}
.fx-ps__rows i{width:4px;height:4px;border-radius:50%;background:#d9ff52}

.fx-ps__subwrap{position:absolute;inset:0;z-index:5;pointer-events:none;clip-path:inset(var(--clip) 0 0 0)}
.fx-ps__copy--sub{color:#0d1208;z-index:5}
.fx-ps__copy--sub h4{color:#0d1208}
.fx-ps__copy--sub p{color:rgba(13,18,8,.72)}
.fx-ps__copy--sub .fx-ps__rows{color:rgba(13,18,8,.6)}
.fx-ps__copy--sub .fx-ps__rows i{background:#0d1208}

.fx-ps__liquid{position:absolute;left:0;right:0;bottom:0;height:var(--fill);z-index:4;
  background:linear-gradient(180deg,#e7ff8a 0%,#c9f43c 22%,#9fd81a 70%,#79a913 100%);
  transition:height .08s linear}
.fx-ps__liquid::after{content:"";position:absolute;inset:0;background:
  radial-gradient(60% 40% at 20% 10%,rgba(255,255,255,.5),transparent 60%),
  radial-gradient(40% 30% at 80% 60%,rgba(255,255,255,.18),transparent 70%)}
.fx-ps__surface{position:absolute;left:0;right:0;top:-14px;width:100%;height:16px;display:block}
.fx-ps__surface path{fill:#e7ff8a}

.fx-ps__bubbles{position:absolute;inset:0;overflow:hidden}
.fx-ps__bubbles i{position:absolute;left:var(--x);bottom:-20px;width:calc(10px * var(--s));height:calc(10px * var(--s));border-radius:50%;background:rgba(255,255,255,.5);border:1px solid rgba(255,255,255,.65);animation:ps-rise var(--d) linear infinite;opacity:.0}
@keyframes ps-rise{0%{transform:translateY(0) scale(.7);opacity:0}15%{opacity:.85}100%{transform:translateY(-340px) scale(1.1);opacity:0}}

.fx-ps__pour{position:absolute;top:0;left:56%;width:120px;height:calc(100% - var(--fill));transform:translateX(-50%);pointer-events:none;z-index:2;opacity:0;transition:opacity .4s ease}
.fx-ps__pour span{position:absolute;top:0;left:50%;transform:translateX(-50%);border-radius:10px;background:linear-gradient(180deg,rgba(217,255,82,0) 0%,rgba(217,255,82,.85) 34%,rgba(159,216,26,.35) 100%);filter:blur(3px)}
.fx-ps__pour span:nth-child(1){width:13px;height:100%}
.fx-ps__pour span:nth-child(2){height:30%;top:18%;left:43%;width:4px;opacity:.6;filter:blur(2px)}
.fx-ps__pour span:nth-child(3){height:14%;top:58%;left:58%;width:3px;opacity:.45;filter:blur(2px)}
.fx-ps.is-pouring .fx-ps__pour{opacity:.75}

.fx-ps__rail{position:absolute;right:9px;top:0;bottom:0;width:2px;background:rgba(233,236,229,.09);z-index:6}
.fx-ps__rail i{position:absolute;left:-2px;width:6px;height:26px;border-radius:3px;background:#d9ff52;top:calc(100% - var(--fill) - 13px)}

@media (max-width:560px){
  .fx-ps__copy h4{font-size:52px}
  .fx-ps__copy p{font-size:12px;max-width:30ch}
  .fx-ps__rows{display:none}
}
`;

export function create(root, options = {}) {
  const scroller = root.querySelector('.fx-ps__scroll');
  const sticky = root.querySelector('.fx-ps__sticky');
  const path = root.querySelector('.fx-ps__surface path');
  const fillEl = root.querySelector('[data-fill]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let p = 0, target = 0;
  let raf = 0, visible = true, paused = false;
  let last = performance.now();
  let waveT = 0;
  let dragging = false;
  let dragStart = null;

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  function size() {
    sticky.style.height = `${scroller.clientHeight}px`;
    kick();
  }

  function progress() {
    const max = scroller.scrollHeight - scroller.clientHeight;
    return max > 0 ? clamp(scroller.scrollTop / max, 0, 1) : 0;
  }

  function setPath(amp) {
    const w = 400;
    const pts = [];
    const segments = 8;
    for (let i = 0; i <= segments; i += 1) {
      const x = (i / segments) * w;
      const y = 13 + Math.sin(i * 1.35 + waveT) * amp + Math.sin(i * 0.7 - waveT * 0.6) * amp * 0.5;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    path.setAttribute('d', `${pts.join(' ')} V 26 H 0 Z`);
  }

  function frame(now) {
    const dt = Math.min(50, now - last);
    last = now;
    waveT += dt / 900;
    const t = progress();
    target = t;
    /* viscous: the liquid lags behind the wheel, then catches up */
    p += (target - p) * (reduced ? 1 : 0.16);
    if (Math.abs(target - p) < 0.0008) p = target;

    const pct = Math.round(p * 100);
    sticky.style.setProperty('--fill', `${(p * 100).toFixed(2)}%`);
    sticky.style.setProperty('--clip', `${((1 - p) * 100).toFixed(2)}%`);
    if (fillEl) fillEl.textContent = String(pct);
    root.dataset.fill = p.toFixed(3);
    setPath(4 + Math.sin(waveT * 0.8) * 1.5);
    root.classList.toggle('is-pouring', p > 0.02 && p < 0.98);

    const settled = Math.abs(target - p) < 0.001;
    raf = visible && !paused ? requestAnimationFrame(frame) : 0;
    if (!raf && settled) raf = 0;
  }

  function kick() {
    last = performance.now();
    if (!raf && visible && !paused) raf = requestAnimationFrame(frame);
  }

  scroller.addEventListener('scroll', kick, { passive: true });

  /* dragging the stage scrolls it too — reliable on touch and trackpads alike */
  function down(e) {
    if (e.target.closest('a,button')) return;
    dragging = true;
    dragStart = { y: e.clientY, top: scroller.scrollTop };
    root.setPointerCapture?.(e.pointerId);
    kick();
  }
  function move(e) {
    if (!dragging) return;
    scroller.scrollTop = dragStart.top - (e.clientY - dragStart.y);
  }
  function up() { dragging = false; }

  scroller.addEventListener('pointerdown', down);
  scroller.addEventListener('pointermove', move);
  scroller.addEventListener('pointerup', up);
  scroller.addEventListener('pointercancel', up);

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) kick(); else if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }, { threshold: 0.02 });
  io.observe(root);

  const ro = new ResizeObserver(size);
  ro.observe(root);

  size();
  setPath(4);
  kick();

  return {
    reset() {
      scroller.scrollTop = 0;
      target = 0; p = 0;
      sticky.style.setProperty('--fill', '0%');
      sticky.style.setProperty('--clip', '100%');
      if (fillEl) fillEl.textContent = '0';
      root.dataset.fill = '0.000';
      kick();
    },
    pause() { paused = true; if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    resume() { paused = false; kick(); },
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      scroller.removeEventListener('scroll', kick);
      scroller.removeEventListener('pointerdown', down);
      scroller.removeEventListener('pointermove', move);
      scroller.removeEventListener('pointerup', up);
      root.innerHTML = '';
    },
  };
}

export function mount(container, options = {}) {
  if (!document.querySelector('style[data-fx-style="pour-scroll"]')) {
    const style = document.createElement('style');
    style.dataset.fxStyle = 'pour-scroll';
    style.textContent = css;
    document.head.appendChild(style);
  }
  container.innerHTML = html;
  return create(container.querySelector('.fx-ps'), options);
}
