<script>
  import { RELEASES } from '../data/portfolio.js';

  let { narrow = false, activeIndex = 0, onOpen } = $props();
</script>

<div class="crate-sheet {narrow ? 'is-narrow' : ''}" role="region" aria-label="Releases in the crate" data-crate-sheet>
  <header class="cs-head">
    <p class="cs-run">Kogane pressings · crate 06</p>
    <h2 class="cs-title">Six releases</h2>
    <p class="cs-lede">
      {#if narrow}
        Tap a tape to open its release sheet.
      {:else}
        The front tape is in your hand. Scroll the crate to flip, or open any release here.
      {/if}
    </p>
  </header>

  <ol class="cs-list">
    {#each RELEASES as r, i (r.id)}
      <li class="cs-item {i === activeIndex ? 'is-active' : ''}">
        <button
          type="button"
          class="cs-row"
          data-crate-row={i}
          aria-current={i === activeIndex ? 'true' : undefined}
          onclick={() => onOpen(i)}
        >
          <span class="cs-n">{r.n}</span>
          <span class="cs-main">
            <span class="cs-name">{r.title}</span>
            <span class="cs-sub">{r.artist} — {r.format}</span>
          </span>
          <span class="cs-meta">
            <span class="cs-bpm">{r.bpm} BPM</span>
            <span class="cs-key">{r.key}</span>
          </span>
        </button>
      </li>
    {/each}
  </ol>

  <footer class="cs-foot">
    <span class="cs-foot-dot" aria-hidden="true"></span>
    Every lacquer cut on the Shimada VG-74 in this room.
  </footer>
</div>
