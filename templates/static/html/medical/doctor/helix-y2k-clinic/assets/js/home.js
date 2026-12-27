/* Helix & Co. — home stage.
   Pointer tilt on the four-plane monolith, a light scroll parallax on the
   cut-out, and a seamless reading ticker. All of it yields to
   prefers-reduced-motion. */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector('[data-hero]');
const mono = document.querySelector('[data-mono]');

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ------------------------------------------------------------- pointer tilt */
if (hero && mono && !reduce.matches) {
  const face = mono.querySelector('.mono__face');
  let tx = 0;
  let ty = 0;
  let cx = 0;
  let cy = 0;
  let raf = 0;

  const render = () => {
    cx += (tx - cx) * 0.09;
    cy += (ty - cy) * 0.09;
    face.style.setProperty('--ry', `${(cx * 6.5).toFixed(2)}deg`);
    face.style.setProperty('--rx', `${(-cy * 5).toFixed(2)}deg`);
    if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(render);
    else raf = 0;
  };

  const kick = () => { if (!raf) raf = requestAnimationFrame(render); };

  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    tx = clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1);
    ty = clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1);
    mono.style.setProperty('--scope-y', `${(-ty * 10).toFixed(1)}px`);
    kick();
  });

  hero.addEventListener('pointerleave', () => {
    tx = 0; ty = 0;
    mono.style.setProperty('--scope-y', '0px');
    kick();
  });
}

/* ------------------------------------------------------------ scroll depth */
if (hero && mono && !reduce.matches) {
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const r = hero.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, r.height), 0, 1);
      mono.style.transform = `translate3d(0, ${(p * 34).toFixed(1)}px, 0) scale(${(1 - p * 0.035).toFixed(4)})`;
      const scope = mono.querySelector('.mono__scope');
      if (scope) scope.style.opacity = String(clamp(1 - p * 1.6, 0.25, 1));
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ----------------------------------------------------------------- ticker */
const track = document.querySelector('[data-ticker]');
if (track) {
  const items = Array.from(track.children);
  items.forEach((el) => {
    const clone = el.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });
}

window.HelixHome = { reduce };
