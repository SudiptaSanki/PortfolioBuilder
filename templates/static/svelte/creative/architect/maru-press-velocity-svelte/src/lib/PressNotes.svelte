<script>
  import { onMount } from 'svelte';
  import { PRESS_NOTES } from '../data/site.js';
  import { PHOTOS } from '../data/photos.js';
  import { clamp, easeOutCubic, prefersReduced, wipeIn, reveal } from './motion.js';

  // Two photographs are unclipped by scroll position (inset clip-path, left to
  // right) while the image settles from scale 1.14 to 1. Scrubbed, reversible,
  // and fully opened when prefers-reduced-motion is set.
  let figInk = $state();
  let figPaper = $state();
  let raf = 0;

  function pairs() {
    return [figInk, figPaper].filter(Boolean).map((el) => ({ el, img: el.querySelector('img') }));
  }

  function paint() {
    const vh = window.innerHeight || 900;
    for (const { el, img } of pairs()) {
      const r = el.getBoundingClientRect();
      const local = clamp((vh * 0.94 - r.top) / (vh * 0.62), 0, 1);
      const e = easeOutCubic(local);
      el.style.clipPath = `inset(0 ${((1 - e) * 100).toFixed(2)}% 0 0)`;
      if (img) img.style.transform = `scale(${(1.14 - 0.14 * e).toFixed(4)})`;
    }
  }

  function onScroll() {
    if (prefersReduced() || raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      paint();
    });
  }

  onMount(() => {
    if (prefersReduced()) {
      for (const { el, img } of pairs()) {
        el.style.clipPath = 'none';
        if (img) img.style.transform = '';
      }
      return;
    }
    paint();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  });
</script>

<section class="section notes dark" id="notes" aria-labelledby="notes-title">
  <div class="wrap">
    <header class="notes__head">
      <h2 id="notes-title" class="sec-title" {@attach wipeIn()}>{PRESS_NOTES.heading}</h2>
      <p class="sec-intro notes__intro" {@attach reveal({ delay: 70 })}>{PRESS_NOTES.intro}</p>
    </header>

    <div class="notes__body">
      <figure class="notes__fig notes__fig--ink scrub-wipe" bind:this={figInk}>
        <span class="imgwrap">
          <img
            src={PHOTOS.pressInk.src}
            width={PHOTOS.pressInk.width}
            height={PHOTOS.pressInk.height}
            alt="A letterpress ink drum rolling warm orange ink across the roller"
            draggable="false"
          />
        </span>
        <figcaption>{PRESS_NOTES.captionInk}</figcaption>
      </figure>

      <div class="notes__col">
        <ul class="notes__list" role="list">
          {#each PRESS_NOTES.notes as n, i (n.title)}
            <li class="note" {@attach reveal({ delay: 40 + i * 70 })}>
              <span class="note__rule" aria-hidden="true"></span>
              <h3 class="note__title">{n.title}</h3>
              <p class="note__body">{n.body}</p>
            </li>
          {/each}
        </ul>

        <figure class="notes__fig notes__fig--paper scrub-wipe" bind:this={figPaper}>
          <span class="imgwrap">
            <img
              src={PHOTOS.pressPaper.src}
              width={PHOTOS.pressPaper.width}
              height={PHOTOS.pressPaper.height}
              alt="The corner of a neat stack of white paper sheets in soft raking light"
              draggable="false"
            />
          </span>
          <figcaption>{PRESS_NOTES.captionPaper}</figcaption>
        </figure>
      </div>
    </div>
  </div>
</section>
