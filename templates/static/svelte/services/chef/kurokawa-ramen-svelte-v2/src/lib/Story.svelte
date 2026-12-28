<script>
  import { onMount } from 'svelte';
  import { STORY, NOTES } from '../data/site.js';
  import { reveal } from './reveal.js';
  import imgRoom from '../assets/img/counter-room.webp';

  let statementEl = $state(null);
  const words = STORY.statement.split(' ');

  onMount(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const spans = statementEl ? [...statementEl.querySelectorAll('.statement__w')] : [];

    const paint = () => {
      if (!statementEl || !spans.length) return;
      if (reduced) {
        spans.forEach((s) => {
          s.style.opacity = '1';
          s.style.transform = 'none';
        });
        return;
      }
      const rect = statementEl.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = rect.height + vh * 0.62;
      const p = Math.min(1, Math.max(0, (vh * 0.88 - rect.top) / total));
      const n = spans.length;
      const head = p * (n + 4.4) - 1;
      spans.forEach((s, i) => {
        const t = Math.min(1, Math.max(0, (head - i) / 2.2));
        s.style.opacity = (0.16 + 0.84 * t).toFixed(3);
        s.style.transform = `translateY(${((1 - t) * 0.1).toFixed(3)}em)`;
      });
    };

    paint();
    if (reduced) return;
    let pending = 0;
    const onScroll = () => {
      if (pending) return;
      pending = requestAnimationFrame(() => {
        pending = 0;
        paint();
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(pending);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  });
</script>

<section id="story" class="section story" aria-labelledby="story-title">
  <div class="wrap">
    <div class="story__grid">
      <div class="story__text" {@attach reveal()}>
        <h2 id="story-title" class="section__title">{STORY.title}</h2>
        {#each STORY.paragraphs as para}
          <p class="story__p">{para}</p>
        {/each}
      </div>

      <figure class="story__figure" {@attach reveal({ delay: 140 })}>
        <img src={imgRoom} alt={STORY.figureAlt} width="1280" height="720" decoding="async" />
        <figcaption>{STORY.figureCaption}</figcaption>
      </figure>
    </div>

    <p class="statement" bind:this={statementEl}>
      {#each words as w, i}<span class="statement__w">{w}</span>{#if i < words.length - 1}{' '}{/if}{/each}
    </p>
  </div>

  <div class="wrap notes" {@attach reveal()}>
    <h2 class="notes__title">Notes from the counter</h2>
    <ul class="notes__list">
      {#each NOTES as n}
        <li class="note">
          <blockquote class="note__quote">“{n.quote}”</blockquote>
          <p class="note__who"><strong>{n.who}</strong><span>{n.since}</span></p>
        </li>
      {/each}
    </ul>
  </div>
</section>
