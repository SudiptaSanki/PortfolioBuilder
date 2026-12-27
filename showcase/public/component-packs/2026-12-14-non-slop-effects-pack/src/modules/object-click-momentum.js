import { define } from '../_kit.js';

/* 05 — Object click momentum
   Three photographic objects float in a bounded field. Throw one and it
   carries its momentum into the walls, rebounds, spins, and then a spring
   pulls it back to its resting place. */

export const meta = {
  slug: 'object-click-momentum',
  name: 'Object click momentum',
  group: 'Non-Slop Website Effects',
  blurb: 'Three photographic objects thrown around a bounded field: real velocity, wall rebounds with restitution, spin, then a spring that pulls each one home.',
  hint: 'drag and throw an object'
};

const OBJECTS = [
  {
    img: 'https://images.unsplash.com/photo-1486574655068-162e94137442?auto=format&amp;fit=crop&amp;w=420&amp;h=420&q=78',
    alt: 'A small rangefinder camera and its lens on a white surface',
    label: 'BODY',
    home: [0.28, 0.34],
    size: 0.3
  },
  {
    img: 'https://images.unsplash.com/photo-1520500374161-c2f4f955fda5?auto=format&amp;fit=crop&amp;w=420&amp;h=420&q=78',
    alt: 'Camera parts laid out flat like a technical drawing',
    label: 'PARTS',
    home: [0.68, 0.3],
    size: 0.28
  },
  {
    img: 'https://images.unsplash.com/photo-1675574697371-93409a25257c?auto=format&amp;fit=crop&amp;w=420&amp;h=420&q=78',
    alt: 'The rear diffuser and exhausts of a sports car',
    label: 'DETAIL',
    home: [0.5, 0.68],
    size: 0.32
  }
];

const markup = OBJECTS.map((item, index) => `
      <div class="fx-mo__chip" data-chip="${index}" tabindex="0" role="img" aria-label="${item.alt}">
        <img loading="lazy" decoding="async" src="${item.img}" alt="${item.alt}" />
        <span class="fx-mo__num">${item.label}</span>
      </div>`).join('\n');

const html = `
<div class="fx-mo" data-root>
  <div class="fx-mo__field" data-field tabindex="0" role="application" aria-label="Three photographic objects in a bounded field. Drag one and throw it; it rebounds off the walls and springs back home. Press Enter to reset.">
    <div class="fx-mo__rule fx-mo__rule--x" aria-hidden="true"></div>
    <div class="fx-mo__rule fx-mo__rule--y" aria-hidden="true"></div>
${markup}
    <div class="fx-mo__target" aria-hidden="true"></div>
  </div>

  <div class="fx-mo__hud">
    <span class="fx-mo__tag">SPRING 0.14 · BOUNCE 0.62</span>
    <span class="fx-mo__read" data-read>V 0.0</span>
  </div>
  <p class="fx-mo__hint">DRAG AND THROW · CLICK TO KICK · ENTER TO RESET</p>
</div>
`;

const css = `
.fx-mo{position:relative;width:100%;height:100%;overflow:hidden;background:#080B16;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-mo *,.fx-mo *::before,.fx-mo *::after{box-sizing:border-box}
.fx-mo__field{position:absolute;inset:0;outline:none;cursor:grab;touch-action:none;overflow:hidden}
.fx-mo__field.is-drag{cursor:grabbing}
.fx-mo__field:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-mo__rule{position:absolute;background-image:linear-gradient(90deg,rgba(241,245,249,.1) 0 3px,transparent 3px 12px)}
.fx-mo__rule--x{left:0;right:0;top:50%;height:1px}
.fx-mo__rule--y{top:0;bottom:0;left:50%;width:1px;
  background-image:linear-gradient(180deg,rgba(241,245,249,.1) 0 3px,transparent 3px 12px)}
.fx-mo__chip{position:absolute;left:0;top:0;margin:0;padding:0;border:1px solid rgba(241,245,249,.18);
  border-radius:4px;overflow:hidden;background:#101526;will-change:transform;
  box-shadow:0 22px 44px rgba(0,0,0,.6);cursor:grab;appearance:none;text-align:left}
.fx-mo__chip:focus-visible{outline:2px solid #06B6D4;outline-offset:3px}
.fx-mo__chip img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none;
  filter:saturate(.9) contrast(1.05)}
.fx-mo__num{position:absolute;left:5px;bottom:4px;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:7px;letter-spacing:.18em;color:#F1F5F9;text-shadow:0 1px 4px rgba(0,0,0,.9)}
.fx-mo__target{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px 0 0 -27px;
  border:1px dashed rgba(139,92,246,.4);border-radius:50%;pointer-events:none}
.fx-mo__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:6}
.fx-mo__tag,.fx-mo__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-mo__tag{color:#C4B5FD}
.fx-mo__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-mo__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#5D6885;pointer-events:none;z-index:6}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#080B16] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="fx-mo__field absolute inset-0 cursor-grab overflow-hidden outline-none [touch-action:none]" data-field tabindex="0" role="application" aria-label="Three photographic objects in a bounded field. Drag one and throw it; it rebounds off the walls and springs back home. Press Enter to reset.">
    <div class="pointer-events-none absolute inset-x-0 top-1/2 h-px [background-image:linear-gradient(90deg,rgba(241,245,249,0.1)_0_3px,transparent_3px_12px)]" aria-hidden="true"></div>
    <div class="pointer-events-none absolute inset-y-0 left-1/2 w-px [background-image:linear-gradient(180deg,rgba(241,245,249,0.1)_0_3px,transparent_3px_12px)]" aria-hidden="true"></div>
${markup}
    <div class="pointer-events-none absolute left-1/2 top-1/2 -ml-[27px] -mt-[27px] h-[54px] w-[54px] rounded-full border border-dashed border-[rgba(139,92,246,0.4)]" aria-hidden="true"></div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[6] flex items-baseline justify-between gap-2.5">
    <span class="fx-mo__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#C4B5FD]">SPRING 0.14 · BOUNCE 0.62</span>
    <span class="fx-mo__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>V 0.0</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[6] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#5D6885]">DRAG AND THROW · CLICK TO KICK · ENTER TO RESET</p>
</div>
`;

const twCss = `
.fx-mo__field:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-mo__chip{position:absolute;left:0;top:0;margin:0;padding:0;border:1px solid rgba(241,245,249,0.18);border-radius:4px;overflow:hidden;background:#101526;will-change:transform;box-shadow:0_22px_44px_rgba(0,0,0,0.6);cursor:grab;appearance:none;text-align:left}
.fx-mo__chip:focus-visible{outline:2px solid #06B6D4;outline-offset:3px}
.fx-mo__chip img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none;filter:saturate(0.9) contrast(1.05)}
.fx-mo__num{position:absolute;left:5px;bottom:4px;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.18em;color:#F1F5F9;text-shadow:0 1px 4px rgba(0,0,0,0.9)}
`;

function setup(root) {
  const field = root.querySelector('[data-field]');
  const chips = Array.from(root.querySelectorAll('[data-chip]'));
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const LABELS = ['BODY', 'PARTS', 'DETAIL'];
  let width = field.clientWidth || 660;
  let height = field.clientHeight || 432;
  let raf = 0;
  let active = 0;
  const HOMES = [
    { home: [0.28, 0.34], scale: 0.3 },
    { home: [0.68, 0.3], scale: 0.28 },
    { home: [0.5, 0.68], scale: 0.32 }
  ];

  const items = chips.map((node, index) => {
    const item = HOMES[index];
    return {
      node: node,
      size: 0,
      home: { x: 0, y: 0 },
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rot: (index - 1) * 4,
      spin: 0,
      drag: false,
      pointerId: -1,
      grabX: 0,
      grabY: 0,
      lastX: 0,
      lastY: 0,
      lastT: 0,
      homeX: item.home[0],
      homeY: item.home[1],
      scale: item.size
    };
  });

  function resize() {
    width = field.clientWidth || width;
    height = field.clientHeight || height;
    items.forEach((item) => {
      item.size = Math.max(74, Math.min(190, Math.min(width, height) * item.scale));
      item.node.style.width = item.size + 'px';
      item.node.style.height = item.size + 'px';
      item.home.x = width * item.homeX - item.size / 2;
      item.home.y = height * item.homeY - item.size / 2;
      if (item.drag) return;
      if (item.x === 0 && item.y === 0) {
        item.x = item.home.x;
        item.y = item.home.y;
      } else {
        item.x = Math.max(0, Math.min(width - item.size, item.x));
        item.y = Math.max(0, Math.min(height - item.size, item.y));
      }
    });
    paint();
  }

  function paint() {
    items.forEach((item) => {
      item.node.style.transform = 'translate3d(' + item.x.toFixed(1) + 'px,' + item.y.toFixed(1) + 'px,0) rotate(' + item.rot.toFixed(2) + 'deg)';
    });
    const speed = Math.sqrt(items[active].vx * items[active].vx + items[active].vy * items[active].vy);
    read.textContent = 'V ' + speed.toFixed(1) + ' · ' + LABELS[active];
  }

  function step() {
    const friction = 0.985;
    const bounce = 0.62;
    const spring = 0.14;
    items.forEach((item) => {
      if (item.drag) return;
      const dx = item.home.x - item.x;
      const dy = item.home.y - item.y;
      const speed = Math.sqrt(item.vx * item.vx + item.vy * item.vy);
      if (speed < 0.6) {
        item.vx += dx * spring * 0.06;
        item.vy += dy * spring * 0.06;
      }
      item.vx *= friction;
      item.vy *= friction;
      item.x += item.vx;
      item.y += item.vy;
      item.rot += item.spin;
      item.spin *= 0.96;

      const maxX = width - item.size;
      const maxY = height - item.size;
      if (item.x < 0) { item.x = 0; item.vx = Math.abs(item.vx) * bounce; item.spin += 1.4; }
      if (item.x > maxX) { item.x = maxX; item.vx = -Math.abs(item.vx) * bounce; item.spin -= 1.4; }
      if (item.y < 0) { item.y = 0; item.vy = Math.abs(item.vy) * bounce; item.spin -= 1.4; }
      if (item.y > maxY) { item.y = maxY; item.vy = -Math.abs(item.vy) * bounce; item.spin += 1.4; }
    });
    paint();
    raf = window.requestAnimationFrame(step);
  }

  items.forEach((item, index) => {
    item.node.addEventListener('pointerdown', (event) => {
      active = index;
      item.drag = true;
      item.pointerId = event.pointerId;
      field.classList.add('is-drag');
      const rect = field.getBoundingClientRect();
      item.grabX = event.clientX - rect.left - item.x;
      item.grabY = event.clientY - rect.top - item.y;
      item.lastX = event.clientX;
      item.lastY = event.clientY;
      item.lastT = performance.now();
      item.vx = 0;
      item.vy = 0;
      item.node.style.zIndex = '20';
      if (item.node.setPointerCapture) {
        try { item.node.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
      }
    }, { signal });

    item.node.addEventListener('pointermove', (event) => {
      if (!item.drag) return;
      const rect = field.getBoundingClientRect();
      item.x = event.clientX - rect.left - item.grabX;
      item.y = event.clientY - rect.top - item.grabY;
      const now = performance.now();
      const dt = Math.max(8, now - item.lastT);
      item.vx = ((event.clientX - item.lastX) / dt) * 14;
      item.vy = ((event.clientY - item.lastY) / dt) * 14;
      item.spin = item.vx * 0.12;
      item.lastX = event.clientX;
      item.lastY = event.clientY;
      item.lastT = now;
      paint();
    }, { signal });

    const release = () => {
      if (!item.drag) return;
      item.drag = false;
      field.classList.remove('is-drag');
      item.node.style.zIndex = '1';
      const speed = Math.sqrt(item.vx * item.vx + item.vy * item.vy);
      if (speed < 0.8) {
        item.vx += (Math.random() - 0.5) * 3;
        item.vy += (Math.random() - 0.5) * 3;
      }
    };
    item.node.addEventListener('pointerup', release, { signal });
    item.node.addEventListener('pointercancel', release, { signal });

    item.node.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        active = index;
        item.vx += (Math.random() - 0.5) * 16;
        item.vy -= 8 + Math.random() * 8;
        item.spin += (Math.random() - 0.5) * 6;
      }
    }, { signal });
  });

  field.addEventListener('pointerdown', (event) => {
    const rect = field.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    items.forEach((item, index) => {
      const cx = item.x + item.size / 2;
      const cy = item.y + item.size / 2;
      const dx = cx - px;
      const dy = cy - py;
      const distance = Math.max(50, Math.sqrt(dx * dx + dy * dy));
      if (distance < item.size * 1.4) {
        item.vx += (dx / distance) * 11;
        item.vy += (dy / distance) * 11;
        item.spin += (dx / distance) * 3;
        active = index;
      }
    });
  }, { signal });

  field.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      items.forEach((item, index) => {
        item.x = item.home.x;
        item.y = item.home.y;
        item.vx = 0;
        item.vy = 0;
        item.rot = (index - 1) * 4;
        item.spin = 0;
      });
      paint();
    }
  }, { signal });

  if (window.ResizeObserver) {
    const observer = new window.ResizeObserver(resize);
    observer.observe(field);
    ac.signal.addEventListener('abort', () => observer.disconnect());
  } else {
    window.addEventListener('resize', resize, { signal });
  }

  resize();
  if (!reduce) {
    raf = window.requestAnimationFrame(step);
    ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  }
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-mo',
  componentName: 'ObjectMomentum'
});

export const mount = component.mount;
export const code = component.code;
export default component;
