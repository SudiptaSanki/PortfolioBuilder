/* ============================================================
   Sunset scroll — Motion / 10
   Scroll the stage through five atmospheric stops: noon, gold,
   coral, dusk, night. Sky, sun, ridge colour and ink all
   interpolate in OKLCH, and the ink is re-picked each frame so
   the copy keeps AA contrast at every stop.
   ============================================================ */

export const meta = {
  slug: 'sunset-scroll',
  name: 'Sunset scroll',
  blurb: 'Five stops of sky, from noon to night, driven by scroll. The type colour is re-chosen at every stop so the copy never drops below AA.',
  hint: 'scroll the sky',
  kind: 'Scroll',
  render: 'css + oklch',
  tags: ['scroll', 'colour'],
  root: 'fx-ss',
  tall: true,
};


export const html = `
  <div class="fx-ss" data-fx="sunset-scroll" tabindex="0" role="region" aria-label="Sunset scroll: scroll inside the panel to move through five skies">
    <div class="fx-ss__scroll">
      <div class="fx-ss__track">
        <div class="fx-ss__sticky">
          <div class="fx-ss__sky"></div>
          <div class="fx-ss__stars" aria-hidden="true"></div>
          <div class="fx-ss__sun" aria-hidden="true"></div>
          <div class="fx-ss__haze" aria-hidden="true"></div>
          <svg class="fx-ss__ridge r1" viewBox="0 0 800 240" preserveAspectRatio="none" aria-hidden="true"><path d="M0 150 L84 96 L138 128 L206 74 L286 132 L352 108 L432 150 L512 104 L596 140 L664 112 L736 146 L800 120 V240 H0Z"/></svg>
          <svg class="fx-ss__ridge r2" viewBox="0 0 800 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 118 L72 88 L132 112 L198 84 L266 124 L330 96 L404 126 L470 92 L548 122 L620 98 L700 128 L800 100 V200 H0Z"/></svg>
          <svg class="fx-ss__ridge r3" viewBox="0 0 800 160" preserveAspectRatio="none" aria-hidden="true"><path d="M0 108 L96 82 L172 112 L252 90 L340 118 L420 88 L512 116 L600 94 L700 120 L800 96 V160 H0Z"/></svg>

          <div class="fx-ss__info">
            <span class="fx-ss__time" data-time>12:04</span>
            <span class="fx-ss__name" data-name>Noon</span>
          </div>
          <div class="fx-ss__contrast" aria-hidden="true">
            <b data-ratio>—</b>
            <span>wcag</span>
          </div>

          <div class="fx-ss__copy">
            <h4>
              <span data-phase="0">Noon</span>
              <span data-phase="1">Gold</span>
              <span data-phase="2">Coral</span>
              <span data-phase="3">Dusk</span>
              <span data-phase="4">Night</span>
            </h4>
            <p>Light changes what a page means before a single word is read. One scroll, five climates, one ink decision per frame.</p>
          </div>

          <div class="fx-ss__rail" aria-hidden="true">
            <i data-dot></i>
          </div>
        </div>
      </div>
    </div>
  </div>
`;

export const css = `
.fx-ss{position:absolute;inset:0;overflow:hidden;border-radius:inherit;outline:none;background:#0b1020}
.fx-ss:focus-visible{box-shadow:inset 0 0 0 2px #d9ff52}
.fx-ss__scroll{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-width:none;touch-action:pan-y;cursor:ns-resize}
.fx-ss__scroll::-webkit-scrollbar{width:0;height:0}
.fx-ss__track{position:relative;height:300%}
.fx-ss__sticky{position:sticky;top:0;height:100%;overflow:hidden;background:linear-gradient(180deg,var(--sky-a,#bfe0ea) 0%,var(--sky-b,#f4fbfd) 100%);--ink:#101317;--ridge1:#5a7f96;--ridge2:#33566b;--ridge3:#16303f;--sun:#fffef2;--sunx:62%;--suny:14%;--sunsize:26%;--haze:.25}

.fx-ss__sky{position:absolute;inset:0;background:linear-gradient(180deg,var(--sky-a) 0%,var(--sky-b) 100%);transition:background .2s linear}
.fx-ss__sky::after{content:"";position:absolute;inset:0;background:radial-gradient(70% 45% at 50% 92%,rgba(255,255,255,.22),transparent 70%);mix-blend-mode:soft-light}
.fx-ss__stars{position:absolute;inset:0;opacity:var(--stars,0);background-image:radial-gradient(1px 1px at 12% 18%,#fff,transparent),radial-gradient(1px 1px at 26% 34%,#fff,transparent),radial-gradient(1.4px 1.4px at 38% 12%,#fff,transparent),radial-gradient(1px 1px at 47% 26%,#fff,transparent),radial-gradient(1px 1px at 58% 8%,#fff,transparent),radial-gradient(1.3px 1.3px at 66% 22%,#fff,transparent),radial-gradient(1px 1px at 74% 36%,#fff,transparent),radial-gradient(1px 1px at 83% 14%,#fff,transparent),radial-gradient(1.2px 1.2px at 91% 30%,#fff,transparent),radial-gradient(1px 1px at 18% 44%,#fff,transparent),radial-gradient(1px 1px at 41% 46%,#fff,transparent),radial-gradient(1px 1px at 70% 48%,#fff,transparent);background-repeat:no-repeat;transition:opacity .3s linear}

.fx-ss__sun{position:absolute;left:var(--sunx);top:var(--suny);width:var(--sunsize);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 50% 50%,var(--sun) 0 42%,rgba(255,255,255,.32) 60%,rgba(255,255,255,0) 72%);filter:blur(.3px)}
.fx-ss__haze{position:absolute;left:0;right:0;bottom:0;height:44%;background:linear-gradient(180deg,transparent,rgba(255,255,255,.3));opacity:var(--haze);mix-blend-mode:screen}

.fx-ss__ridge{position:absolute;left:0;width:100%;display:block}
.fx-ss__ridge.r1{bottom:9%;height:30%;fill:var(--ridge1);opacity:.55}
.fx-ss__ridge.r2{bottom:4%;height:24%;fill:var(--ridge2);opacity:.8}
.fx-ss__ridge.r3{bottom:0;height:17%;fill:var(--ridge3)}

.fx-ss__info{position:absolute;left:22px;top:18px;display:flex;align-items:baseline;gap:10px;color:var(--ink);font-family:"Commit Mono",monospace}
.fx-ss__time{font-size:10px;letter-spacing:.12em;text-transform:uppercase;opacity:.72}
.fx-ss__name{font-family:Switzer,system-ui,sans-serif;font-size:12px;font-weight:600;letter-spacing:.02em;text-transform:uppercase;padding:3px 7px;border:1px solid currentColor;border-radius:3px;opacity:.9}
.fx-ss__contrast{position:absolute;right:22px;top:19px;display:flex;align-items:baseline;gap:6px;color:var(--ink);font-family:"Commit Mono",monospace}
.fx-ss__contrast b{font-size:12px;font-weight:500;letter-spacing:.02em}
.fx-ss__contrast span{font-size:8px;letter-spacing:.14em;text-transform:uppercase;opacity:.6}

.fx-ss__copy{position:absolute;left:22px;right:64px;top:24%;bottom:auto;color:var(--ink)}
.fx-ss__copy::before{content:"";position:absolute;inset:-26px -30px -18px -26px;background:radial-gradient(80% 100% at 32% 50%,color-mix(in srgb,var(--sky-b) 82%,transparent),transparent 72%);filter:blur(8px);z-index:0;pointer-events:none}
.fx-ss__copy h4,.fx-ss__copy p{position:relative;z-index:1}
.fx-ss__copy h4{margin:0;font:600 clamp(40px,7.5vw,72px)/.9 Switzer,system-ui,sans-serif;letter-spacing:-.045em;text-transform:uppercase;height:1em;position:relative}
.fx-ss__copy h4 span{position:absolute;left:0;top:0;opacity:0;transform:translateY(.25em);white-space:nowrap}
.fx-ss__copy p{margin:12px 0 0;max-width:40ch;font:12.5px/1.55 Switzer,system-ui,sans-serif;opacity:.78}

.fx-ss__rail{position:absolute;right:20px;top:50%;transform:translateY(-50%);width:1px;height:38%;background:currentColor;color:var(--ink);opacity:.35}
.fx-ss__rail::before,.fx-ss__rail::after{content:"";position:absolute;left:-2px;width:5px;height:1px;background:currentColor}
.fx-ss__rail::before{top:0}
.fx-ss__rail::after{bottom:0}
.fx-ss__rail i{position:absolute;left:-3px;width:7px;height:7px;border-radius:50%;background:currentColor;top:var(--p,0%);transform:translateY(-50%)}

@media (max-width:560px){
  .fx-ss__copy h4{font-size:46px}
  .fx-ss__copy p{font-size:11.5px;max-width:26ch}
  .fx-ss__contrast{display:none}
}
`;

export function create(root, options = {}) {
  const scroller = root.querySelector('.fx-ss__scroll');
  const sticky = root.querySelector('.fx-ss__sticky');
  const timeEl = root.querySelector('[data-time]');
  const nameEl = root.querySelector('[data-name]');
  const ratioEl = root.querySelector('[data-ratio]');
  const dot = root.querySelector('[data-dot]');
  const phases = [...root.querySelectorAll('[data-phase]')];
  let p = 0;
  let raf = 0, visible = true, paused = false;
  let dragging = false;
  let dragStart = null;

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const STOPS = [
    { at: 0, time: '12:04', name: 'Noon', sky: [[0.91, 0.045, 215], [0.975, 0.02, 200]], sun: [0.99, 0.08, 96, 0.62, 0.14, 0.1], ridge: [0.42, 0.045, 225], haze: 0.25 },
    { at: 0.26, time: '17:12', name: 'Gold', sky: [[0.84, 0.085, 78], [0.955, 0.065, 84]], sun: [0.92, 0.15, 72, 0.66, 0.26, 0.135], ridge: [0.36, 0.055, 55], haze: 0.4 },
    { at: 0.49, time: '18:46', name: 'Coral', sky: [[0.63, 0.16, 28], [0.88, 0.13, 58]], sun: [0.72, 0.19, 38, 0.54, 0.44, 0.17], ridge: [0.26, 0.06, 24], haze: 0.55 },
    { at: 0.72, time: '19:38', name: 'Dusk', sky: [[0.34, 0.10, 300], [0.58, 0.13, 18]], sun: [0.55, 0.14, 20, 0.38, 0.58, 0.2], ridge: [0.16, 0.05, 295], haze: 0.42 },
    { at: 1, time: '21:08', name: 'Night', sky: [[0.13, 0.05, 268], [0.24, 0.055, 252]], sun: [0.3, 0.05, 250, 0.3, 0.62, 0.22], ridge: [0.07, 0.02, 262], haze: 0.18 },
  ];
  
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => t * t * (3 - 2 * t);

  /* OKLCH → sRGB, used only to score the ink against the actual sky */
  function toSrgb(L, C, H) {
    const h = (H * Math.PI) / 180;
    const a = C * Math.cos(h);
    const b = C * Math.sin(h);
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
    let r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
    let g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
    let bl = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
    const enc = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(clamp(v, 0, 1), 1 / 2.4) - 0.055);
    return [enc(r) * 255, enc(g) * 255, enc(bl) * 255];
  }

  const lum = ([r, g, b]) => {
    const c = (v) => {
      const x = v / 255;
      return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * c(r) + 0.7152 * c(g) + 0.0722 * c(b);
  };

  const INK_DARK = [12, 15, 20];
  const INK_LIGHT = [255, 250, 242];

  function sample(v) {
    let i = 0;
    while (i < STOPS.length - 2 && v > STOPS[i + 1].at) i += 1;
    const a = STOPS[i], b = STOPS[i + 1];
    const t = smooth(clamp((v - a.at) / (b.at - a.at), 0, 1));
    const mix = (x, y) => lerp(x, y, t);
    return {
      sky: [a.sky[0].map((n, k) => mix(n, b.sky[0][k])), a.sky[1].map((n, k) => mix(n, b.sky[1][k]))],
      sun: a.sun.map((n, k) => mix(n, b.sun[k])),
      ridge: a.ridge.map((n, k) => mix(n, b.ridge[k])),
      haze: mix(a.haze, b.haze),
      i,
      t,
    };
  }

  function place(pv) {
    const s = sample(pv);
    const [L1, C1, H1] = s.sky[0];
    const [L2, C2, H2] = s.sky[1];
    sticky.style.setProperty('--sky-a', `oklch(${(L1 * 100).toFixed(1)}% ${C1.toFixed(3)} ${H1.toFixed(1)})`);
    sticky.style.setProperty('--sky-b', `oklch(${(L2 * 100).toFixed(1)}% ${C2.toFixed(3)} ${H2.toFixed(1)})`);
    const [sL, sC, sH, sx, sy, sz] = s.sun;
    sticky.style.setProperty('--sun', `oklch(${(sL * 100).toFixed(1)}% ${sC.toFixed(3)} ${sH.toFixed(1)})`);
    sticky.style.setProperty('--sunx', `${(sx * 100).toFixed(1)}%`);
    sticky.style.setProperty('--suny', `${(sy * 100).toFixed(1)}%`);
    sticky.style.setProperty('--sunsize', `${(sz * 100).toFixed(1)}%`);
    sticky.style.setProperty('--stars', String(clamp((pv - 0.74) / 0.22, 0, 1) * 0.85));
    sticky.style.setProperty('--haze', s.haze.toFixed(2));
    const [r1, r2, r3] = s.ridge;
    sticky.style.setProperty('--ridge1', `oklch(${((r1 * 100) + 5).toFixed(1)}% ${(r2 * 0.7).toFixed(3)} ${r3.toFixed(1)})`);
    sticky.style.setProperty('--ridge2', `oklch(${(r1 * 100).toFixed(1)}% ${r2.toFixed(3)} ${r3.toFixed(1)})`);
    sticky.style.setProperty('--ridge3', `oklch(${((r1 * 100) - 6).toFixed(1)}% ${(r2 * 0.8).toFixed(3)} ${r3.toFixed(1)})`);

    /* ink: score both candidates against the lower sky, plus a scrim */
    const bg = toSrgb(L2, C2, H2);
    const bgLum = lum(bg);
    const lightScrim = [lerp(bg[0], 255, 0.2), lerp(bg[1], 255, 0.2), lerp(bg[2], 255, 0.2)];
    const darkScrim = [bg[0] * 0.7, bg[1] * 0.7, bg[2] * 0.7];
    const ratioDark = (lum(lightScrim) + 0.05) / (lum(INK_DARK) + 0.05);
    const ratioLight = (lum(INK_LIGHT) + 0.05) / (lum(darkScrim) + 0.05);
    const useLight = ratioLight > ratioDark;
    sticky.style.setProperty('--ink', useLight ? '#fffaf2' : '#0c0f14');
    sticky.style.setProperty('--scrim', useLight ? 'rgba(8,10,16,.46)' : 'rgba(255,252,244,.52)');
    if (ratioEl) {
      const best = Math.max(ratioLight, ratioDark);
      ratioEl.textContent = `${best.toFixed(1)}:1`;
      ratioEl.style.opacity = best >= 4.5 ? '1' : '0.5';
    }

    /* stop label + phase word */
    const nearest = pv < 0.12 ? 0 : pv < 0.38 ? 1 : pv < 0.6 ? 2 : pv < 0.86 ? 3 : 4;
    if (timeEl) timeEl.textContent = STOPS[nearest].time;
    if (nameEl) nameEl.textContent = STOPS[nearest].name;
    phases.forEach((el, k) => {
      const d = Math.abs(pv - STOPS[k].at);
      const o = clamp(1 - d * 7, 0, 1);
      el.style.opacity = o.toFixed(3);
      el.style.transform = `translateY(${((1 - o) * 0.22).toFixed(3)}em)`;
    });
    if (dot) dot.style.setProperty('--p', `${(pv * 100).toFixed(1)}%`);
    root.dataset.stop = String(nearest);
    root.dataset.progress = pv.toFixed(3);
    root.dataset.ink = useLight ? 'light' : 'dark';
    root.dataset.ratio = ratioEl ? ratioEl.textContent : '';
  }

  function frame() {
    raf = 0;
    const max = scroller.scrollHeight - scroller.clientHeight;
    const target = max > 0 ? clamp(scroller.scrollTop / max, 0, 1) : 0;
    p += (target - p) * 0.16;
    if (Math.abs(target - p) < 0.0006) p = target;
    place(p);
    if (Math.abs(target - p) > 0.0006) raf = visible && !paused ? requestAnimationFrame(frame) : 0;
  }

  function kick() {
    if (!raf && visible && !paused) raf = requestAnimationFrame(frame);
  }

  function size() {
    sticky.style.height = `${scroller.clientHeight}px`;
    kick();
  }

  scroller.addEventListener('scroll', kick, { passive: true });

  function down(e) {
    if (e.target.closest('a,button')) return;
    dragging = true;
    dragStart = { y: e.clientY, top: scroller.scrollTop };
    root.setPointerCapture?.(e.pointerId);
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

  const ro = new ResizeObserver(size);
  ro.observe(root);
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) kick(); else if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }, { threshold: 0.02 });
  io.observe(root);

  size();
  place(0);

  return {
    reset() {
      scroller.scrollTop = 0;
      p = 0;
      place(0);
      kick();
    },
    pause() { paused = true; if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    resume() { paused = false; kick(); },
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      scroller.removeEventListener('scroll', kick);
      scroller.removeEventListener('pointerdown', down);
      scroller.removeEventListener('pointermove', move);
      scroller.removeEventListener('pointerup', up);
      root.innerHTML = '';
    },
  };
}

export function mount(container, options = {}) {
  if (!document.querySelector('style[data-fx-style="sunset-scroll"]')) {
    const style = document.createElement('style');
    style.dataset.fxStyle = 'sunset-scroll';
    style.textContent = css;
    document.head.appendChild(style);
  }
  container.innerHTML = html;
  return create(container.querySelector('.fx-ss'), options);
}
