import { define } from '../_kit.js';

/* 12 — Scattered fragment cluster
   Seven plates drift loose in the frame. On contact they spring into a tidy
   four-column cluster and lean toward the pointer; on exit they scatter again. */

export const meta = {
  slug: 'scattered-fragment-cluster',
  name: 'Scattered fragment cluster',
  group: 'Architectural Index & Layout',
  blurb: 'Seven plates drift loose in the frame. On contact they spring into a four-column cluster and lean toward the pointer; on exit they scatter again.',
  hint: 'hover to gather · click to pin'
};

const frag = (i, x, y, r) => `
      <span class="gx-sc__frag" data-frag data-x="${x}" data-y="${y}" data-r="${r}">
        <i aria-hidden="true"></i><b>PL-${String(i).padStart(2, '0')}</b>
      </span>`;

const html = `
<div class="gx-sc__stage" data-stage>
  <div class="gx-sc__top"><span>CLUSTER / 12</span><span>7 FRAGMENTS · SPRING</span></div>
  <div class="gx-sc__field" data-field>${frag(1, 8, 16, -7)}${frag(2, 34, 8, 4)}${frag(3, 62, 18, -3)}${frag(4, 82, 30, 6)}${frag(5, 16, 60, 5)}${frag(6, 46, 72, -5)}${frag(7, 74, 66, 3)}
      </div>
  <div class="gx-sc__foot"><span>SPRING 0.14 / 0.82</span><span data-read>SCATTERED</span></div>
</div>
`;

const css = `
.gx-sc{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(120% 120% at 30% 0%,#16191A 0%,#0E0F10 58%,#090A0A 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-sc *,.gx-sc *::before,.gx-sc *::after{box-sizing:border-box}
.gx-sc__stage{position:absolute;inset:0}
.gx-sc__top,.gx-sc__foot{position:absolute;left:20px;right:20px;display:flex;justify-content:space-between;z-index:3;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873;pointer-events:none}
.gx-sc__top{top:16px}
.gx-sc__foot{bottom:16px}
.gx-sc__foot [data-read]{color:#7FD8E8}
.gx-sc__field{position:absolute;inset:36px 18px 34px;overflow:hidden}
.gx-sc__frag{position:absolute;left:0;top:0;width:66px;height:46px;border:1px solid rgba(237,235,230,.2);border-radius:1px;
  background:linear-gradient(145deg,rgba(237,235,230,.09),rgba(237,235,230,.015));display:flex;align-items:flex-end;
  padding:5px;will-change:transform;cursor:pointer;transition:border-color .3s,box-shadow .3s}
.gx-sc__frag:hover{border-color:#7FD8E8;box-shadow:0 0 0 1px rgba(127,216,232,.25)}
.gx-sc__frag i{position:absolute;inset:6px;border-top:1px solid rgba(237,235,230,.18);border-left:1px solid rgba(237,235,230,.12)}
.gx-sc__frag:nth-child(2n) i{inset:5px 7px 9px 9px;border:0;border-right:1px solid rgba(127,216,232,.3)}
.gx-sc__frag b{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em;font-weight:400;color:#8C8D87}
.gx-sc__frag.is-gathered{background:linear-gradient(145deg,rgba(127,216,232,.12),rgba(237,235,230,.02))}
.gx-sc__field.is-on .gx-sc__frag{border-color:rgba(127,216,232,.34)}
`;

const twHtml = `
<div class="relative h-full min-h-[320px] w-full overflow-hidden bg-[#0E0E0E] text-[#EDEBE6]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 z-[3] flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>CLUSTER / 12</span><span>7 FRAGMENTS · SPRING</span>
  </div>
  <div class="absolute inset-x-[18px] bottom-[34px] top-9 overflow-hidden" data-field>
    <span class="absolute left-0 top-0 flex h-[46px] w-[66px] cursor-pointer items-end rounded-[1px] border border-[rgba(237,235,230,0.2)] bg-[linear-gradient(145deg,rgba(237,235,230,0.09),rgba(237,235,230,0.015))] p-[5px] hover:border-[#7FD8E8]" data-frag data-x="8" data-y="16" data-r="-7"><b class="font-mono text-[7px] font-normal tracking-[0.12em] text-[#8C8D87]">PL-01</b></span>
    <span class="absolute left-0 top-0 flex h-[46px] w-[66px] cursor-pointer items-end rounded-[1px] border border-[rgba(237,235,230,0.2)] bg-[linear-gradient(145deg,rgba(237,235,230,0.09),rgba(237,235,230,0.015))] p-[5px] hover:border-[#7FD8E8]" data-frag data-x="34" data-y="8" data-r="4"><b class="font-mono text-[7px] font-normal tracking-[0.12em] text-[#8C8D87]">PL-02</b></span>
    <span class="absolute left-0 top-0 flex h-[46px] w-[66px] cursor-pointer items-end rounded-[1px] border border-[rgba(237,235,230,0.2)] bg-[linear-gradient(145deg,rgba(237,235,230,0.09),rgba(237,235,230,0.015))] p-[5px] hover:border-[#7FD8E8]" data-frag data-x="62" data-y="18" data-r="-3"><b class="font-mono text-[7px] font-normal tracking-[0.12em] text-[#8C8D87]">PL-03</b></span>
    <span class="absolute left-0 top-0 flex h-[46px] w-[66px] cursor-pointer items-end rounded-[1px] border border-[rgba(237,235,230,0.2)] bg-[linear-gradient(145deg,rgba(237,235,230,0.09),rgba(237,235,230,0.015))] p-[5px] hover:border-[#7FD8E8]" data-frag data-x="82" data-y="30" data-r="6"><b class="font-mono text-[7px] font-normal tracking-[0.12em] text-[#8C8D87]">PL-04</b></span>
    <span class="absolute left-0 top-0 flex h-[46px] w-[66px] cursor-pointer items-end rounded-[1px] border border-[rgba(237,235,230,0.2)] bg-[linear-gradient(145deg,rgba(237,235,230,0.09),rgba(237,235,230,0.015))] p-[5px] hover:border-[#7FD8E8]" data-frag data-x="16" data-y="60" data-r="5"><b class="font-mono text-[7px] font-normal tracking-[0.12em] text-[#8C8D87]">PL-05</b></span>
    <span class="absolute left-0 top-0 flex h-[46px] w-[66px] cursor-pointer items-end rounded-[1px] border border-[rgba(237,235,230,0.2)] bg-[linear-gradient(145deg,rgba(237,235,230,0.09),rgba(237,235,230,0.015))] p-[5px] hover:border-[#7FD8E8]" data-frag data-x="46" data-y="72" data-r="-5"><b class="font-mono text-[7px] font-normal tracking-[0.12em] text-[#8C8D87]">PL-06</b></span>
    <span class="absolute left-0 top-0 flex h-[46px] w-[66px] cursor-pointer items-end rounded-[1px] border border-[rgba(237,235,230,0.2)] bg-[linear-gradient(145deg,rgba(237,235,230,0.09),rgba(237,235,230,0.015))] p-[5px] hover:border-[#7FD8E8]" data-frag data-x="74" data-y="66" data-r="3"><b class="font-mono text-[7px] font-normal tracking-[0.12em] text-[#8C8D87]">PL-07</b></span>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 z-[3] flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>SPRING 0.14 / 0.82</span><span class="text-[#7FD8E8]" data-read>SCATTERED</span>
  </div>
</div>
`;

const twCss = `
.gx-sc{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-sc [data-field].is-on [data-frag]{border-color:rgba(127,216,232,.34)}
`;

function setup(root) {
  const field = root.querySelector('[data-field]');
  const frags = Array.from(root.querySelectorAll('[data-frag]'));
  const read = root.querySelector('[data-read]');
  if (!field || !frags.length) return () => {};
  const ac = new AbortController();
  const state = frags.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }));
  const scatter = frags.map(() => ({ x: 0, y: 0 }));
  const cluster = frags.map(() => ({ x: 0, y: 0 }));
  let gathered = false;
  let pinned = false;
  let pointer = { x: 0, y: 0, on: false };
  let raf = 0;
  let size = { w: 0, h: 0 };

  const measure = () => {
    const rect = field.getBoundingClientRect();
    size = { w: rect.width, h: rect.height };
    const fw = 66;
    const fh = 46;
    frags.forEach((frag, index) => {
      const px = parseFloat(frag.dataset.x) / 100;
      const py = parseFloat(frag.dataset.y) / 100;
      scatter[index].x = Math.max(0, Math.min(size.w - fw, px * size.w - fw / 2));
      scatter[index].y = Math.max(0, Math.min(size.h - fh, py * size.h - fh / 2));
      const col = index % 4;
      const row = Math.floor(index / 4);
      cluster[index].x = size.w / 2 + (col - 1.5) * 74 - fw / 2;
      cluster[index].y = size.h / 2 + (row - 0.5) * 54 - fh / 2;
    });
  };

  measure();
  frags.forEach((frag, index) => {
    state[index].x = scatter[index].x;
    state[index].y = scatter[index].y;
    frag.style.transform = 'translate3d(' + scatter[index].x + 'px,' + scatter[index].y + 'px,0) rotate(' + frag.dataset.r + 'deg)';
  });

  const enter = () => { gathered = true; field.classList.add('is-on'); if (read) read.textContent = 'GATHERED'; };
  const leave = () => {
    if (!pinned) { gathered = false; field.classList.remove('is-on'); if (read) read.textContent = 'SCATTERED'; }
    pointer.on = false;
  };
  const move = (event) => {
    const rect = field.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.on = true;
  };
  const click = () => {
    pinned = !pinned;
    gathered = pinned || gathered;
    field.classList.toggle('is-on', gathered);
    if (read) read.textContent = pinned ? 'PINNED' : (gathered ? 'GATHERED' : 'SCATTERED');
  };

  field.addEventListener('pointerenter', enter, { signal: ac.signal });
  field.addEventListener('pointerleave', leave, { signal: ac.signal });
  field.addEventListener('pointermove', move, { signal: ac.signal });
  field.addEventListener('click', click, { signal: ac.signal });

  let observer = null;
  if ('ResizeObserver' in window) {
    observer = new ResizeObserver(measure);
    observer.observe(field);
  }

  const frame = () => {
    frags.forEach((frag, index) => {
      const target = gathered ? cluster[index] : scatter[index];
      let goalX = target.x;
      let goalY = target.y;
      if (pointer.on && gathered) {
        const cx = state[index].x + 33;
        const cy = state[index].y + 23;
        const dx = pointer.x - cx;
        const dy = pointer.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const pull = Math.max(0, 1 - dist / 220) * 9;
        goalX += (dx / dist) * pull;
        goalY += (dy / dist) * pull;
      }
      const s = state[index];
      s.vx = (s.vx + (goalX - s.x) * 0.13) * 0.80;
      s.vy = (s.vy + (goalY - s.y) * 0.13) * 0.80;
      s.x += s.vx;
      s.y += s.vy;
      const rotation = parseFloat(frag.dataset.r) * (gathered ? 0.35 : 1);
      const lean = gathered ? (s.vx * 0.4) : 0;
      frag.style.transform = 'translate3d(' + s.x.toFixed(2) + 'px,' + s.y.toFixed(2) + 'px,0) rotate(' + (rotation + lean).toFixed(2) + 'deg)';
      frag.classList.toggle('is-gathered', gathered && pointer.on);
    });
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    if (observer) observer.disconnect();
    frags.forEach((frag) => {
      frag.style.transform = '';
      frag.classList.remove('is-gathered');
    });
    field.classList.remove('is-on');
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-sc',
  componentName: 'ScatteredFragmentCluster'
});

export const mount = component.mount;
export const code = component.code;
export default component;
