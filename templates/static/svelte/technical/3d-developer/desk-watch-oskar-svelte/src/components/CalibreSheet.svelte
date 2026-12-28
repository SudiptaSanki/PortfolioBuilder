<script>
  import { CALIBRES } from '../data/portfolio.js';

  let { narrow = false, activeIndex = 0, onOpen } = $props();
</script>

<div class="calibre-sheet {narrow ? 'is-narrow' : ''}" role="region" aria-label="Six commissioned calibres" data-calibre-sheet>
  <header class="cs-head">
    <p class="cs-run">Werkstatt Lindqvist · movement holder</p>
    <h2 class="cs-title">Six calibres</h2>
    <p class="cs-lede">
      {#if narrow}
        Tap a calibre to bring it onto the holder and open its dossier.
      {:else}
        The calibre on the holder follows your scroll. Open any dossier here, or click the movement itself.
      {/if}
    </p>
  </header>

  <ol class="cs-list">
    {#each CALIBRES as c, i (c.id)}
      <li class="cs-item {i === activeIndex ? 'is-active' : ''}">
        <button
          type="button"
          class="cs-row"
          data-calibre-row={i}
          aria-current={i === activeIndex ? 'true' : undefined}
          onclick={() => onOpen(i)}
        >
          <span class="cs-n">{c.n}</span>
          <span class="cs-main">
            <span class="cs-name">{c.model}</span>
            <span class="cs-sub">{c.type}</span>
          </span>
          <span class="cs-meta">
            <span class="cs-jewels">{c.jewels} J</span>
            <span class="cs-beat">{c.beat.split(' · ')[0]}</span>
          </span>
        </button>
      </li>
    {/each}
  </ol>

  <footer class="cs-foot">
    <span class="cs-foot-dot" aria-hidden="true"></span>
    Every plate finished, jewelled and timed on this bench in Bern.
  </footer>
</div>
