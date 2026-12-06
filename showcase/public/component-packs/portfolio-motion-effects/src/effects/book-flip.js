/* ============================================================
   Book flip — Motion / 10
   A real 3D spine turn: the leaf rotates around the gutter with
   front and back faces, drag it with the cursor or use the
   controls, and the spread settles when you let go.
   ============================================================ */

export const meta = {
  slug: 'book-flip',
  name: 'Book flip',
  blurb: 'An editorial spread that turns like print: grab the leaf and drag it over the spine, or click through with the controls. 3D transforms, front and back faces.',
  hint: 'drag the page',
  kind: '3D',
  render: 'css 3d',
  tags: ['3d', 'pointer'],
  root: 'fx-bf',
  tall: true,
};

export const html = `
  <div class="fx-bf" data-fx="book-flip" tabindex="0" role="application" aria-label="Book spread: drag the page or use next and previous">
    <div class="fx-bf__scene">
      <div class="fx-bf__book">
        <div class="fx-bf__page fx-bf__page--l" data-left></div>
        <div class="fx-bf__page fx-bf__page--r" data-right></div>
        <div class="fx-bf__leaf" data-leaf>
          <div class="fx-bf__face fx-bf__face--front" data-front></div>
          <div class="fx-bf__face fx-bf__face--back" data-back></div>
        </div>
        <div class="fx-bf__spine" aria-hidden="true"></div>
        <div class="fx-bf__shadow" data-shadow aria-hidden="true"></div>
        <div class="fx-bf__curl" aria-hidden="true"></div>
      </div>
    </div>
    <div class="fx-bf__nav">
      <button type="button" data-prev aria-label="Previous spread">←</button>
      <span data-spread>01 / 04</span>
      <button type="button" data-next aria-label="Next spread">→</button>
    </div>
  </div>
`;

export const css = `
.fx-bf{position:absolute;inset:0;overflow:hidden;background:
  radial-gradient(90% 70% at 50% 18%,#1b1d20 0%,#0c0d0f 70%);
  border-radius:inherit;outline:none;touch-action:pan-y;cursor:grab}
.fx-bf.is-drag{cursor:grabbing}
.fx-bf:focus-visible{box-shadow:inset 0 0 0 2px #d9ff52}
.fx-bf__scene{position:absolute;inset:0 0 44px;display:grid;place-items:center;perspective:1600px;perspective-origin:50% 46%}
.fx-bf__book{position:relative;width:min(90%,620px);aspect-ratio:1.74;transform-style:preserve-3d;filter:drop-shadow(0 26px 34px rgba(0,0,0,.55))}
.fx-bf__page{position:absolute;top:0;width:50%;height:100%;overflow:hidden;background:#f2f0e9;color:#12120f}
.fx-bf__page--l{left:0;border-radius:3px 0 0 3px;box-shadow:inset -14px 0 22px -18px rgba(0,0,0,.55)}
.fx-bf__page--r{left:50%;border-radius:0 3px 3px 0;box-shadow:inset 14px 0 22px -18px rgba(0,0,0,.55)}
.fx-bf__leaf{position:absolute;left:50%;top:0;width:50%;height:100%;transform-origin:0 50%;transform-style:preserve-3d;z-index:4;pointer-events:none;will-change:transform}
.fx-bf__face{position:absolute;inset:0;overflow:hidden;background:#f2f0e9;color:#12120f;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:inset 0 0 40px rgba(0,0,0,.06)}
.fx-bf__face--front{border-radius:0 3px 3px 0}
.fx-bf__face--back{transform:rotateY(180deg);border-radius:3px 0 0 3px;box-shadow:inset 0 0 50px rgba(0,0,0,.12)}
.fx-bf__face::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.22),transparent 22%,transparent 80%,rgba(0,0,0,.1));opacity:var(--shade,0);pointer-events:none}
.fx-bf__spine{position:absolute;left:50%;top:0;bottom:0;width:14px;transform:translateX(-50%);background:linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,.28),rgba(0,0,0,0));z-index:5;pointer-events:none;opacity:.55}
.fx-bf__shadow{position:absolute;top:0;bottom:0;left:50%;width:50%;background:linear-gradient(90deg,rgba(0,0,0,.22),transparent 38%);opacity:0;z-index:3;pointer-events:none;transition:opacity .25s ease}
.fx-bf__curl{position:absolute;right:3px;bottom:3px;width:34px;height:34px;z-index:6;pointer-events:none;background:linear-gradient(135deg,transparent 48%,rgba(0,0,0,.18) 50%,#e2dfd5 53%,#cfcbc0 100%);border-radius:0 0 3px 4px;transform-origin:100% 100%;transition:transform .35s cubic-bezier(.16,1,.3,1)}
.fx-bf:hover .fx-bf__curl{transform:scale(1.18) translate(-2px,-2px)}

.fx-bf__nav{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);display:flex;align-items:center;gap:8px;z-index:8}
.fx-bf__nav button{display:grid;place-items:center;width:40px;height:34px;border:1px solid rgba(242,242,242,.18);border-radius:7px;color:#e8e8e8;font:12px/1 "Commit Mono",monospace;background:rgba(18,18,18,.7);backdrop-filter:blur(6px);transition:background .18s ease,border-color .18s ease,color .18s ease}
.fx-bf__nav button:hover{border-color:#d9ff52;color:#d9ff52}
.fx-bf__nav button:disabled{opacity:.3;cursor:not-allowed}
.fx-bf__nav span{font:9px/1 "Commit Mono",monospace;letter-spacing:.13em;text-transform:uppercase;color:rgba(242,242,242,.55);min-width:64px;text-align:center}

/* ---------- page interiors ---------- */
.fx-bf .pg{position:absolute;inset:0;padding:8% 9% 12%;display:flex;flex-direction:column;font-family:Switzer,system-ui,sans-serif;color:#12120f}
.fx-bf .pg .run{display:flex;justify-content:space-between;font:7.5px/1 "Commit Mono",monospace;letter-spacing:.16em;text-transform:uppercase;color:rgba(18,18,15,.55);border-bottom:1px solid rgba(18,18,15,.22);padding-bottom:6px;margin-bottom:auto}
.fx-bf .pg h3{margin:0;font-weight:600;letter-spacing:-.04em;line-height:.92}
.fx-bf .pg p{margin:0;font-size:clamp(8px,1.15vw,11.5px);line-height:1.6;color:rgba(18,18,15,.72)}
.fx-bf .pg .folio{position:absolute;bottom:3.5%;font:7.5px/1 "Commit Mono",monospace;letter-spacing:.1em;color:rgba(18,18,15,.5)}
.fx-bf .pg .folio.l{left:9%}
.fx-bf .pg .folio.r{right:9%}
.fx-bf .pg .lime{color:#7a9a00}
.fx-bf .pg .cobalt{color:#1b2fd0}
.fx-bf .pg .rule{height:1px;background:rgba(18,18,15,.3);margin:7px 0}
.fx-bf .pg .kicker{font:7.5px/1 "Commit Mono",monospace;letter-spacing:.16em;text-transform:uppercase;color:#e0502e;margin-bottom:8px}
.fx-bf .pg .display{font-size:clamp(26px,4.6vw,50px);font-weight:600;letter-spacing:-.05em;line-height:.9;text-transform:uppercase}
.fx-bf .pg .plate{flex:1;margin:10px 0;background:linear-gradient(135deg,#2438e0,#0d1466);position:relative;overflow:hidden}
.fx-bf .pg .plate::after{content:"";position:absolute;width:46%;aspect-ratio:1;border-radius:50%;background:#d9ff52;right:-8%;bottom:-14%}
.fx-bf .pg .swatches{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;flex:1;margin:9px 0}
.fx-bf .pg .swatches i{display:block;height:100%;border-radius:2px}
.fx-bf .pg .list{margin:6px 0 0;padding:0;list-style:none;font-size:clamp(8px,1.1vw,10.5px);line-height:1.9;color:rgba(18,18,15,.75)}
.fx-bf .pg .list b{font-family:"Commit Mono",monospace;font-weight:400;font-size:8px;letter-spacing:.06em;color:#1b2fd0;margin-right:6px}
.fx-bf .pg .big{font:500 clamp(44px,8vw,84px)/.8 "Commit Mono",monospace;letter-spacing:-.08em;color:#1b2fd0}
@media (max-width:560px){
  .fx-bf__book{width:94%}
  .fx-bf .pg .display{font-size:clamp(18px,5.4vw,26px)}
  .fx-bf .pg p{font-size:8px}
  .fx-bf .pg .run{font-size:6px}
}
`;

export function create(root, options = {}) {
  const left = root.querySelector('[data-left]');
  const right = root.querySelector('[data-right]');
  const leaf = root.querySelector('[data-leaf]');
  const front = root.querySelector('[data-front]');
  const back = root.querySelector('[data-back]');
  const shadow = root.querySelector('[data-shadow]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const spreadEl = root.querySelector('[data-spread]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0;
  let angle = 0;
  let dragging = null;
  let anim = 0;
  let raf = 0;

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const page = (inner, side, folio) => `<div class="pg">${inner}<span class="folio ${side}">${folio}</span></div>`;

  const SPREADS = [
    {
      left: page(
        `<span class="run"><span>Form / 01</span><span>Kinetics</span></span>
         <div class="display" style="margin:auto 0">Turn<br>the<br>page</div>
         <p style="margin-top:10px">A spread you can push — <span class="cobalt">the leaf answers</span> to the hand, not a timer.</p>`,
        'l',
        'ii'
      ),
      right: page(
        `<span class="run"><span>Chapter one</span><span>p. 01</span></span>
         <span class="kicker">Editorial motion</span>
         <h3 class="display" style="font-size:clamp(24px,4vw,44px)">Kinetic<br>typography</h3>
         <div class="rule"></div>
         <p>Type that moves is still type: the grid has to survive the gesture. Every turn here keeps its margins, its folio and its baseline — only the leaf crosses the gutter.</p>
         <div class="plate" style="height:24%;margin-top:auto"></div>`,
        'r',
        '01'
      ),
    },
    {
      left: page(
        `<span class="run"><span>Plate / 02</span><span>Palette</span></span>
         <div class="swatches"><i style="background:#1b2fd0"></i><i style="background:#d9ff52"></i><i style="background:#e0502e"></i></div>
         <p><b class="cobalt">Cobalt</b> carries structure, <span class="lime">acid</span> marks the live edge, coral is reserved for the hand.</p>`,
        'l',
        'iv'
      ),
      right: page(
        `<span class="run"><span>Index</span><span>p. 02</span></span>
         <span class="kicker">Contents</span>
         <ul class="list">
           <li><b>01</b>Kinetic typography</li>
           <li><b>02</b>Shard fracture</li>
           <li><b>03</b>Cloth transitions</li>
           <li><b>04</b>Liquid fills</li>
           <li><b>05</b>Refraction</li>
           <li><b>06</b>Trail systems</li>
         </ul>
         <div class="plate" style="height:18%;margin-top:auto"></div>`,
        'r',
        '02'
      ),
    },
    {
      left: page(
        `<span class="run"><span>Numeral</span><span>38</span></span>
         <div class="big" style="margin:auto 0">38</div>
         <p>Percent of a page turn that is shadow. The rest is paper.</p>`,
        'l',
        'vi'
      ),
      right: page(
        `<span class="run"><span>Specimen</span><span>p. 03</span></span>
         <span class="kicker">Reading order</span>
         <h3 class="display" style="font-size:clamp(20px,3.4vw,38px)">A spread<br>is a pair</h3>
         <div class="rule"></div>
         <p>Left and right are one sentence. Turn the leaf slowly and the sentence finishes itself; turn it fast and you get the gesture instead. Both are correct.</p>
         <p style="margin-top:auto;font-family:'Commit Mono',monospace;font-size:7.5px;letter-spacing:.12em;text-transform:uppercase;color:#1b2fd0">drag · click · arrow keys</p>`,
        'r',
        '03'
      ),
    },
    {
      left: page(
        `<span class="run"><span>Colophon</span><span>End</span></span>
         <div class="display" style="margin:auto 0;font-size:clamp(22px,4vw,40px)">Made<br>to be<br>handled</div>
         <p>Set in Switzer and Commit Mono. Ink on a screen.</p>`,
        'l',
        'viii'
      ),
      right: page(
        `<span class="run"><span>Contact</span><span>p. 04</span></span>
         <span class="kicker">End matter</span>
         <h3 class="display" style="font-size:clamp(20px,3.4vw,36px)">Start<br>a book</h3>
         <div class="rule"></div>
         <p>studio@example.com<br />+44 20 7946 0021</p>
         <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end">
           <span style="font:8px/1 'Commit Mono',monospace;letter-spacing:.12em;color:rgba(18,18,15,.5)">FOL. 04</span>
           <span style="width:26px;height:26px;border-radius:50%;background:#d9ff52"></span>
         </div>`,
        'r',
        '04'
      ),
    },
  ];

  function render(index) {
    left.innerHTML = SPREADS[index].left;
    right.innerHTML = SPREADS[index].right;
    if (spreadEl) spreadEl.textContent = `${String(index + 1).padStart(2, '0')} / ${String(SPREADS.length).padStart(2, '0')}`;
    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === SPREADS.length - 1;
    root.dataset.spread = String(index);
  }

  function apply(a, shade) {
    angle = clamp(a, -180, 0);
    leaf.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
    const s = clamp(shade === undefined ? Math.abs(angle) / 180 : shade, 0, 1);
    leaf.style.setProperty('--shade', (s * 0.55).toFixed(3));
    shadow.style.opacity = (s * 0.9).toFixed(3);
  }

  function animateTo(target, done) {
    cancelAnimationFrame(anim);
    const from = angle;
    const t0 = performance.now();
    const dur = reduced ? 1 : 640;
    function step(now) {
      const t = clamp((now - t0) / dur, 0, 1);
      const e = 1 - Math.pow(1 - t, 3);
      apply(from + (target - from) * e);
      if (t < 1) anim = requestAnimationFrame(step);
      else if (done) done();
    }
    anim = requestAnimationFrame(step);
  }

  function next() {
    if (i >= SPREADS.length - 1 || dragging) return;
    const n = i + 1;
    front.innerHTML = SPREADS[i].right;
    back.innerHTML = SPREADS[n].left;
    right.innerHTML = SPREADS[n].right;
    left.innerHTML = SPREADS[i].left;
    leaf.style.display = '';
    apply(0);
    animateTo(-180, () => {
      i = n;
      render(i);
      apply(0);
      leaf.style.display = 'none';
    });
  }

  function prev() {
    if (i <= 0 || dragging) return;
    const n = i - 1;
    front.innerHTML = SPREADS[n].right;
    back.innerHTML = SPREADS[i].left;
    left.innerHTML = SPREADS[n].left;
    right.innerHTML = SPREADS[i].right;
    leaf.style.display = '';
    apply(-180);
    animateTo(0, () => {
      i = n;
      render(i);
      apply(0);
      leaf.style.display = 'none';
    });
  }

  function down(e) {
    if (e.target.closest('.fx-bf__nav')) return;
    cancelAnimationFrame(anim);
    const r = root.getBoundingClientRect();
    dragging = { x0: e.clientX, x: e.clientX - r.left, mode: null, dx: 0 };
    root.classList.add('is-drag');
    root.setPointerCapture?.(e.pointerId);
    apply(0, 0);
  }

  function prepare(dir) {
    if (dragging.mode === dir) return;
    dragging.mode = dir;
    leaf.style.display = '';
    if (dir === 'fwd') {
      front.innerHTML = SPREADS[i].right;
      back.innerHTML = i < SPREADS.length - 1 ? SPREADS[i + 1].left : SPREADS[i].right;
      right.innerHTML = i < SPREADS.length - 1 ? SPREADS[i + 1].right : SPREADS[i].right;
      apply(0, 0);
    } else {
      front.innerHTML = SPREADS[i - 1].right;
      back.innerHTML = SPREADS[i].left;
      left.innerHTML = SPREADS[i - 1].left;
      right.innerHTML = SPREADS[i].right;
      apply(-180, 0);
    }
  }

  function move(e) {
    if (!dragging) return;
    const w = leaf.getBoundingClientRect().width || 1;
    const dx = e.clientX - dragging.x0;
    dragging.dx = dx;
    if (dx < -4 && i < SPREADS.length - 1) {
      prepare('fwd');
      apply(-clamp(-dx / w, 0, 1) * 180);
    } else if (dx > 4 && i > 0) {
      prepare('back');
      apply(-180 + clamp(dx / w, 0, 1) * 180);
    }
  }

  function up() {
    if (!dragging) return;
    const dx = dragging.dx || 0;
    const w = leaf.getBoundingClientRect().width || 1;
    const mode = dragging.mode;
    const tap = dragging.x < root.clientWidth / 2 ? 'prev' : 'next';
    dragging = null;
    root.classList.remove('is-drag');
    if (!mode) {
      leaf.style.display = 'none';
      if (tap === 'next') next(); else prev();
      return;
    }
    leaf.style.display = '';
    if (mode === 'fwd') {
      if (-dx / w > 0.32 && i < SPREADS.length - 1) {
        animateTo(-180, () => {
          i += 1;
          render(i);
          apply(0);
          leaf.style.display = 'none';
        });
      } else {
        animateTo(0, () => {
          render(i);
          apply(0);
          leaf.style.display = 'none';
        });
      }
    } else if (dx / w > 0.32 && i > 0) {
      animateTo(0, () => {
        i -= 1;
        render(i);
        apply(0);
        leaf.style.display = 'none';
      });
    } else {
      animateTo(-180, () => {
        render(i);
        apply(0);
        leaf.style.display = 'none';
      });
    }
  }

  function onKey(e) {
    if (e.key === 'ArrowRight') { next(); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { prev(); e.preventDefault(); }
  }

  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);
  root.addEventListener('pointerdown', down);
  root.addEventListener('pointermove', move);
  root.addEventListener('pointerup', up);
  root.addEventListener('pointercancel', up);
  root.addEventListener('keydown', onKey);

  render(0);
  apply(0, 0);
  leaf.style.display = 'none';

  return {
    reset() {
      cancelAnimationFrame(anim);
      i = 0;
      render(0);
      apply(0, 0);
      leaf.style.display = 'none';
      dragging = null;
      root.classList.remove('is-drag');
    },
    next, prev,
    pause() { cancelAnimationFrame(anim); },
    resume() {},
    destroy() {
      cancelAnimationFrame(anim);
      root.removeEventListener('pointerdown', down);
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerup', up);
      root.removeEventListener('keydown', onKey);
      root.innerHTML = '';
    },
  };
}

export function mount(container, options = {}) {
  if (!document.querySelector('style[data-fx-style="book-flip"]')) {
    const style = document.createElement('style');
    style.dataset.fxStyle = 'book-flip';
    style.textContent = css;
    document.head.appendChild(style);
  }
  container.innerHTML = html;
  return create(container.querySelector('.fx-bf'), options);
}
