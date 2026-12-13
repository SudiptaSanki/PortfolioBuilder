import { define } from '../_kit.js';

/* 29 — Season swap
   One scene, four states. The sky, the sun, the hills and the
   particle system all change with the season, and the particles
   change kind rather than only colour. */

export const meta = {
  slug: 'season-swap',
  name: 'Season swap',
  group: '10 Website Effects',
  blurb: 'A landscape that changes season on demand: sky, sun, hills and weather all move together, with snow, petals, sunbeams and leaves as four separate kinds of particle.',
  hint: 'switch through all four seasons'
};

const html = `
<div class="gx-ss__stage" data-stage data-season="winter">
  <div class="gx-ss__bar">
    <span class="gx-ss__brand">FIELD STATION</span>
    <span class="gx-ss__read" data-read>WINTER · SNOW</span>
  </div>

  <div class="gx-ss__frame" data-frame>
    <div class="gx-ss__sky" aria-hidden="true"></div>
    <div class="gx-ss__sun" aria-hidden="true"></div>
    <svg class="gx-ss__hills" viewBox="0 0 240 110" preserveAspectRatio="none" aria-hidden="true">
      <path class="gx-ss__hillBack" d="M0 74 Q 40 46 82 66 T 160 58 Q 204 44 240 70 L240 110 L0 110 Z" />
      <path class="gx-ss__hillFront" d="M0 88 Q 48 64 96 82 T 176 76 Q 214 66 240 84 L240 110 L0 110 Z" />
      <path class="gx-ss__tree" d="M51 90h2V80h-2z M52 58l9 14H43z M52 68l10 13H42z" />
    </svg>
    <canvas class="gx-ss__canvas" data-canvas></canvas>
    <p class="gx-ss__temp" data-temp>−2° · still air</p>
  </div>

  <div class="gx-ss__tabs" role="tablist" aria-label="Season">
    <button class="gx-ss__tab is-on" type="button" role="tab" aria-selected="true" data-season="winter">Winter</button>
    <button class="gx-ss__tab" type="button" role="tab" aria-selected="false" data-season="spring">Spring</button>
    <button class="gx-ss__tab" type="button" role="tab" aria-selected="false" data-season="summer">Summer</button>
    <button class="gx-ss__tab" type="button" role="tab" aria-selected="false" data-season="autumn">Autumn</button>
  </div>
</div>
`;

const css = `
.gx-ss{position:relative;width:100%;height:100%;overflow:hidden;background:#07090E;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-ss *,.gx-ss *::before,.gx-ss *::after{box-sizing:border-box}
.gx-ss__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-ss__bar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-ss__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-ss__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#B6C2CF}
.gx-ss__frame{position:relative;flex:1;min-height:0;overflow:hidden;transition:background .6s}
.gx-ss__sky{position:absolute;inset:0;background:linear-gradient(to bottom,var(--sky1),var(--sky2))}
.gx-ss__sun{position:absolute;left:64%;top:20%;width:26px;height:26px;border-radius:50%;
  background:var(--sun);opacity:var(--sunA);filter:blur(.4px);box-shadow:0 0 26px var(--sun)}
.gx-ss__hills{position:absolute;left:0;right:0;bottom:0;width:100%;height:62%}
.gx-ss__hillBack{fill:var(--hill1);transition:fill .6s}
.gx-ss__hillFront{fill:var(--hill2);transition:fill .6s}
.gx-ss__tree{fill:var(--tree);stroke:none;transition:fill .6s;opacity:.9}
.gx-ss__canvas{position:absolute;inset:0;display:block;width:100%;height:100%}
.gx-ss__temp{position:absolute;left:12px;bottom:10px;margin:0;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7.5px;letter-spacing:.14em;text-transform:uppercase;color:rgba(233,239,246,.55)}
.gx-ss__tabs{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid rgba(226,238,250,.1)}
.gx-ss__tab{appearance:none;border:0;border-right:1px solid rgba(226,238,250,.08);background:transparent;
  color:#8593A3;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;
  text-transform:uppercase;padding:9px 4px;cursor:pointer;transition:color .2s,background .2s}
.gx-ss__tab:last-child{border-right:0}
.gx-ss__tab:hover{color:#E9EFF6;background:rgba(226,238,250,.04)}
.gx-ss__tab.is-on{color:#0B0E12;background:var(--accent)}
.gx-ss__stage[data-season="winter"]{--sky1:#0E2438;--sky2:#2A4A63;--hill1:#2E4B5C;--hill2:#1D3341;--sun:#DDEBF5;--sunA:.5;--tree:#8FA9B8;--accent:#8FD8EC}
.gx-ss__stage[data-season="spring"]{--sky1:#8FD3E8;--sky2:#DDF0E4;--hill1:#5FA97A;--hill2:#3C7F5A;--sun:#FFE9A8;--sunA:.9;--tree:#2E5A3D;--accent:#E79BC0}
.gx-ss__stage[data-season="summer"]{--sky1:#2D8FD1;--sky2:#9FD6E8;--hill1:#4E9E63;--hill2:#2F7346;--sun:#FFD166;--sunA:1;--tree:#1F4A2C;--accent:#FFD166}
.gx-ss__stage[data-season="autumn"]{--sky1:#5A3B4E;--sky2:#D08A5C;--hill1:#8A5A34;--hill2:#5F3B22;--sun:#FFB27A;--sunA:.8;--tree:#3A2417;--accent:#E08A4E}
@media (prefers-reduced-motion:reduce){.gx-ss__sky,.gx-ss__hillBack,.gx-ss__hillFront,.gx-ss__tree{transition:none}}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#07090E] text-[#E9EFF6]" data-stage data-season="winter">
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">FIELD STATION</span>
    <span class="font-mono text-[8px] tracking-[0.1em] text-[#B6C2CF]" data-read>WINTER · SNOW</span>
  </div>
  <div class="relative min-h-0 flex-1 overflow-hidden" data-frame>
    <div class="absolute inset-0 bg-[linear-gradient(to_bottom,#0E2438,#2A4A63)]" aria-hidden="true"></div>
    <div class="absolute left-[64%] top-[20%] h-[26px] w-[26px] rounded-full bg-[#DDEBF5] opacity-50" aria-hidden="true"></div>
    <svg class="absolute inset-x-0 bottom-0 h-[62%] w-full" viewBox="0 0 240 110" preserveAspectRatio="none" aria-hidden="true">
      <path fill="#2E4B5C" d="M0 74 Q 40 46 82 66 T 160 58 Q 204 44 240 70 L240 110 L0 110 Z" />
      <path fill="#1D3341" d="M0 88 Q 48 64 96 82 T 176 76 Q 214 66 240 84 L240 110 L0 110 Z" />
    </svg>
    <canvas class="absolute inset-0 block h-full w-full" data-canvas></canvas>
    <p class="absolute bottom-2.5 left-3 m-0 font-mono text-[7.5px] uppercase tracking-[0.14em] text-[rgba(233,239,246,0.55)]" data-temp>−2° · still air</p>
  </div>
  <div class="grid grid-cols-4 border-t border-[rgba(226,238,250,0.1)]" role="tablist" aria-label="Season">
    <button class="border-0 border-r border-[rgba(226,238,250,0.08)] bg-transparent px-1 py-2.5 font-mono text-[7.5px] uppercase tracking-[0.12em] text-[#8593A3] hover:text-[#E9EFF6]" type="button" role="tab" aria-selected="true" data-season="winter">Winter</button>
    <button class="border-0 border-r border-[rgba(226,238,250,0.08)] bg-transparent px-1 py-2.5 font-mono text-[7.5px] uppercase tracking-[0.12em] text-[#8593A3] hover:text-[#E9EFF6]" type="button" role="tab" aria-selected="false" data-season="spring">Spring</button>
    <button class="border-0 border-r border-[rgba(226,238,250,0.08)] bg-transparent px-1 py-2.5 font-mono text-[7.5px] uppercase tracking-[0.12em] text-[#8593A3] hover:text-[#E9EFF6]" type="button" role="tab" aria-selected="false" data-season="summer">Summer</button>
    <button class="border-0 bg-transparent px-1 py-2.5 font-mono text-[7.5px] uppercase tracking-[0.12em] text-[#8593A3] hover:text-[#E9EFF6]" type="button" role="tab" aria-selected="false" data-season="autumn">Autumn</button>
  </div>
</div>
`;

const twCss = `
div[data-gx="season-swap"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-ss__tab.is-on{color:#0B0E12;background:#8FD8EC}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const frame = root.querySelector('[data-frame]');
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const temp = root.querySelector('[data-temp]');
  const tabs = Array.from(root.querySelectorAll('[data-season][role="tab"]'));
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const signal = ac.signal;

  const COPY = {
    winter: ['WINTER · SNOW', '−2° · still air', '#DDEBF5'],
    spring: ['SPRING · BLOSSOM', '14° · light breeze', '#FFC8DC'],
    summer: ['SUMMER · SUNBEAM', '28° · high sun', '#FFD166'],
    autumn: ['AUTUMN · LEAVES', '11° · gusts', '#E08A4E']
  };

  let W = 0;
  let H = 0;
  let dpr = 1;
  let raf = 0;
  let alive = true;
  let season = 'winter';
  let t = 0;
  let lastDraw = 0;
  const parts = [];

  function size() {
    const rect = frame.getBoundingClientRect();
    W = Math.max(1, Math.round(rect.width));
    H = Math.max(1, Math.round(rect.height));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seed() {
    parts.length = 0;
    const count = season === 'autumn' ? 22 : season === 'summer' ? 16 : 34;
    for (let i = 0; i < count; i += 1) {
      parts.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1 + Math.random() * 2.4,
        v: 0.3 + Math.random() * 0.9,
        drift: (Math.random() - 0.5) * 0.6,
        rot: Math.random() * 6.28,
        spin: (Math.random() - 0.5) * 0.06,
        len: 6 + Math.random() * 12
      });
    }
  }

  function draw() {
    if (!alive) return;
    const now = performance.now();
    if (now - lastDraw < 28) { raf = window.requestAnimationFrame(draw); return; }
    lastDraw = now;
    t += 0.016;
    ctx.clearRect(0, 0, W, H);

    if (season === 'summer') {
      for (let i = 0; i < parts.length; i += 1) {
        const p = parts[i];
        p.x += 1.6;
        p.y += 0.7;
        if (p.x > W + 40 || p.y > H + 40) { p.x = -30; p.y = Math.random() * H * 0.6; }
        const g = ctx.createLinearGradient(p.x, p.y, p.x + p.len * 2, p.y + p.len);
        g.addColorStop(0, 'rgba(255,209,102,0)');
        g.addColorStop(0.5, 'rgba(255,209,102,.30)');
        g.addColorStop(1, 'rgba(255,209,102,0)');
        ctx.strokeStyle = g;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.len * 2, p.y + p.len);
        ctx.stroke();
      }
    } else {
      parts.forEach((p) => {
        p.y += p.v * (season === 'winter' ? 1 : 0.8);
        p.x += p.drift + Math.sin(t * 1.4 + p.rot) * (season === 'spring' ? 0.7 : 0.35);
        p.rot += p.spin;
        if (p.y > H + 8) { p.y = -8; p.x = Math.random() * W; }
        if (p.x < -8) p.x = W + 8;
        if (p.x > W + 8) p.x = -8;

        if (season === 'winter') {
          ctx.fillStyle = 'rgba(240,250,255,.9)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 0.8, 0, Math.PI * 2);
          ctx.fill();
        } else if (season === 'spring') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = 'rgba(255,182,208,.85)';
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.8, p.r * 1.1, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = ['#E08A4E', '#C6603A', '#F2B05C'][Math.floor(p.r * 3) % 3];
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.6, p.r * 0.9, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(58,36,23,.5)';
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(-p.r, 0);
          ctx.lineTo(p.r, 0);
          ctx.stroke();
          ctx.restore();
        }
      });
    }

    read.textContent = COPY[season][0];
    temp.textContent = COPY[season][1];
    stage.dataset.particles = String(parts.length);
    raf = window.requestAnimationFrame(draw);
  }

  function setSeason(next) {
    season = next;
    stage.dataset.season = season;
    tabs.forEach((tab) => {
      const on = tab.dataset.season === season;
      tab.classList.toggle('is-on', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.style.background = on ? COPY[season][2] : '';
      tab.style.color = on ? '#0B0E12' : '';
    });
    read.textContent = COPY[season][0];
    temp.textContent = COPY[season][1];
    seed();
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => setSeason(tab.dataset.season), { signal });
  });

  const observer = new ResizeObserver(() => { size(); seed(); });
  observer.observe(frame);
  size();
  setSeason('winter');
  draw();

  return () => {
    alive = false;
    ac.abort();
    observer.disconnect();
    window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-ss',
  componentName: 'SeasonSwap'
});

export const mount = component.mount;
export const code = component.code;
export default component;
