<script>
  // 2px scroll progress hairline across the top edge.
  // The fill-on-scroll rail is adapted from the chapter-spine-scrubber module in
  // component-packs/2026-12-06-kinetic-tactile-ui-pack (read-only source, not edited):
  // the spine rail's fill becomes a single quiet hairline with no ticks or chapter labels.
  import { onMount } from 'svelte';
  import { registerDebug } from './debug.js';

  let fillEl = $state(null);

  function progress() {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    return Math.min(1, Math.max(0, window.scrollY / max));
  }

  onMount(() => {
    let raf = 0;

    const paint = () => {
      raf = 0;
      if (fillEl) fillEl.style.transform = `scaleX(${progress().toFixed(4)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    const unreg = registerDebug('scroll', () => ({ scrollProgress: +progress().toFixed(4) }));

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      unreg();
    };
  });
</script>

<div class="scroll-rail" aria-hidden="true"><i bind:this={fillEl}></i></div>
