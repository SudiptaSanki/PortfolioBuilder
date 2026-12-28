<script>
  import { onMount } from 'svelte';
  import { STRIP } from '../data/site.js';
  import { PHOTOS } from '../data/photos.js';
  import { clamp, easeOutCubic, prefersReduced } from './motion.js';

  // Full-width monograph strip. Scroll position drives a staggered clip-path wipe
  // (left to right, panel by panel) while the inner photograph settles from
  // scale 1.20 to 1; scroll velocity adds a small kinetic drift inside each frame.
  // Writes styles directly, one rAF loop that stops itself when idle.
  const STAGGER = 0.13;
  const SPAN = 0.55;

  let sectionEl = $state();
  let figures = [];
  let raf = 0;
  let vel = 0;
  let lastY = 0;
  let progress = 0;
  let painted = -1;

  const frameOf = (el) => el.querySelector('.strip__frame');

  function paint(p, v) {
    for (let i = 0; i < figures.length; i += 1) {
      const el = figures[i];
      if (!el) continue;
      const local = clamp((p - i * STAGGER) / SPAN, 0, 1);
      const e = easeOutCubic(local);
      el.style.clipPath = `inset(0 ${((1 - e) * 100).toFixed(2)}% 0 0)`;
      const img = frameOf(el)?.querySelector('img');
      if (img) {
        const drift = clamp(v * -0.045, -2.4, 2.4);
        img.style.transform = `scale(${(1.2 - 0.2 * e).toFixed(4)}) translateX(${((1 - e) * -3 + drift).toFixed(2)}%)`;
      }
    }
    painted = p;
  }

  function computeProgress() {
    if (!sectionEl) return 1;
    const vh = window.innerHeight || 900;
    const top = sectionEl.getBoundingClientRect().top;
    // At rest on the hero the panels are part-way through their staggered wipe
    // (p ~ 0.58); the wipe finishes within roughly 230px of scroll.
    return clamp((vh * 0.91 - top) / (vh * 0.61), 0, 1);
  }

  function openAll() {
    for (const el of figures) {
      if (!el) continue;
      el.style.clipPath = 'none';
      const img = frameOf(el)?.querySelector('img');
      if (img) img.style.transform = '';
    }
  }

  function tick() {
    vel *= 0.86;
    const next = computeProgress();
    const moved = Math.abs(next - painted) > 0.0004;
    progress = next;
    paint(progress, vel);
    const idle = Math.abs(vel) < 0.06 && !moved;
    if (idle) {
      vel = 0;
      paint(progress, 0);
      raf = 0;
      return;
    }
    raf = requestAnimationFrame(tick);
  }

  function onScroll() {
    if (prefersReduced()) return;
    const y = window.scrollY;
    const dy = y - lastY;
    lastY = y;
    vel = clamp(vel + dy * 0.6, -110, 110);
    if (!raf) raf = requestAnimationFrame(tick);
  }

  onMount(() => {
    if (prefersReduced()) {
      openAll();
      return;
    }
    lastY = window.scrollY;
    progress = computeProgress();
    paint(progress, 0);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  });
</script>

<section class="strip" bind:this={sectionEl} aria-label="Selected monographs">
  <div class="strip__track">
    {#each STRIP as item, i (item.title)}
      <figure class="strip__panel" bind:this={figures[i]}>
        <div class="strip__frame">
          <img
            src={PHOTOS[item.photo].src}
            width={PHOTOS[item.photo].width}
            height={PHOTOS[item.photo].height}
            alt={item.alt}
            draggable="false"
            decoding="async"
          />
        </div>
        <figcaption class="strip__cap">
          <span class="strip__title">{item.title}</span>
          <span class="strip__meta">{item.meta}</span>
        </figcaption>
      </figure>
    {/each}
  </div>
</section>
