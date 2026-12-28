<script>
  import { onMount } from 'svelte';
  import { ArrowDown } from 'lucide-svelte';
  import { SITE } from '../data/site.js';
  import { clamp, prefersReduced, magnetic } from './motion.js';

  // Velocity-reactive masthead. A lightweight DOM take on the Codrops
  // "velocity-based stretch shader": one scalar `velocity` (the uVelocity uniform)
  // decays back to 0 each frame, and every letter is stretched on Y weighted by a
  // sine wave across the viewport (strongest mid-screen, quiet at the edges).
  // All writes go straight to element.style.* - no Svelte state changes per frame.
  let mastheadEl = $state();
  let letters = [];
  let centers = [];
  let raf = 0;
  let vel = 0;
  let lastY = 0;

  function measure() {
    if (!mastheadEl) return;
    const y = window.scrollY;
    centers = letters.map((el) => {
      el.style.transform = '';
      const r = el.getBoundingClientRect();
      return r.top + y + r.height / 2;
    });
  }

  function apply(v) {
    const vh = window.innerHeight || 900;
    const y = window.scrollY;
    const strength = clamp(Math.abs(v) * 0.0055, 0, 0.34);
    const skew = clamp(v * 0.045, -5, 5);
    for (let i = 0; i < letters.length; i += 1) {
      const el = letters[i];
      if (!el) continue;
      const cy = (centers[i] ?? 0) - y;
      const wave = Math.sin(clamp(cy / vh, 0, 1) * Math.PI);
      const local = strength * wave;
      const skewLocal = skew * wave;
      el.style.transform = `scaleY(${(1 + local).toFixed(4)}) skewY(${skewLocal.toFixed(3)}deg)`;
    }
    if (mastheadEl) {
      mastheadEl.style.setProperty('--u-velocity', v.toFixed(2));
      mastheadEl.dataset.velocity = v.toFixed(1);
    }
  }

  function tick() {
    vel *= 0.86; // decay smoothly back to zero once scrolling stops
    if (Math.abs(vel) < 0.06) {
      vel = 0;
      apply(0);
      raf = 0;
      return;
    }
    apply(vel);
    raf = requestAnimationFrame(tick);
  }

  function onScroll() {
    if (prefersReduced()) return;
    const y = window.scrollY;
    const dy = y - lastY;
    lastY = y;
    vel = clamp(vel + dy * 0.62, -110, 110);
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function onResize() {
    measure();
    if (!prefersReduced() && !raf) apply(0);
  }

  onMount(() => {
    if (prefersReduced()) return;
    letters = Array.from(mastheadEl.querySelectorAll('.masthead__ch'));
    lastY = window.scrollY;
    measure();
    apply(0);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        measure();
        apply(vel);
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (raf) cancelAnimationFrame(raf);
      for (const el of letters) el.style.transform = '';
    };
  });
</script>

<section class="hero" id="hero" aria-labelledby="hero-title">
  <div class="hero__inner">
    <p class="hero__kicker">{SITE.tagline}</p>

    <h1 id="hero-title" class="masthead" bind:this={mastheadEl} aria-label="Maru Press">
      {#each ['Maru', 'Press'] as word, wi (word)}
        <span class="masthead__word" aria-hidden="true" data-word={wi}>
          {#each [...word] as ch, ci (ci)}<span class="masthead__ch">{ch}</span>{/each}
        </span>
      {/each}
    </h1>

    <div class="hero__foot">
      <p class="hero__line">{SITE.line}</p>
      <div class="hero__links">
        <a class="hero__browse" href="#catalog" {@attach magnetic(0.14, 3)}>Browse the catalog</a>
        <a class="hero__cue" href="#catalog" aria-label="Scroll to the catalog">
          <ArrowDown size={18} strokeWidth={1.5} />
        </a>
      </div>
    </div>
  </div>
</section>
