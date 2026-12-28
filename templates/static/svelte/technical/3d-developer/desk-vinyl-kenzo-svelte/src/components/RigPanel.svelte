<script>
  import { X } from 'lucide-svelte';
  import { RIG, CREDITS } from '../data/portfolio.js';

  let { onClose } = $props();
</script>

<aside class="panel rig-panel" role="region" aria-label="Studio rig and credits" data-panel="rig">
  <button type="button" class="panel-close" aria-label="Close studio rig and credits" onclick={onClose}>
    <X size={18} strokeWidth={2} aria-hidden="true" />
  </button>
  <header class="panel-head">
    <p class="panel-meta">Yamane YH-3 · coiled cable · one earcup taped teal</p>
    <h2 class="panel-title">Studio rig &amp; credits</h2>
    <p class="panel-lede">{RIG.intro}</p>
  </header>

  <div class="panel-scroll">
    <section class="g-block" aria-labelledby="rig-machines">
      <h3 id="rig-machines" class="g-label">the three machines</h3>
      <ul class="g-bodies">
        {#each RIG.machines as m (m.name)}
          <li class="g-body">
            <div class="g-body-top">
              <span class="g-body-name">{m.name}</span>
              <span class="g-body-kind">{m.kind}</span>
            </div>
            <p class="g-body-note">{m.note}</p>
          </li>
        {/each}
      </ul>
    </section>

    <section class="g-block" aria-labelledby="rig-chain">
      <h3 id="rig-chain" class="g-label">signal chain</h3>
      <ol class="g-chain">
        {#each RIG.chain as step, i (step)}
          <li><span class="g-chain-n">{String(i + 1).padStart(2, '0')}</span>{step}</li>
        {/each}
      </ol>
    </section>

    <section class="g-block" aria-labelledby="rig-outboard">
      <h3 id="rig-outboard" class="g-label">outboard &amp; tape</h3>
      <ul class="g-film">
        {#each RIG.outboard as o (o.name)}
          <li>
            <span class="g-film-name">{o.name}</span>
            <span class="g-film-note">{o.note}</span>
          </li>
        {/each}
      </ul>
    </section>

    <section class="g-block" aria-labelledby="rig-room">
      <h3 id="rig-room" class="g-label">room &amp; monitors</h3>
      <ul class="g-kit">
        {#each RIG.room as line (line)}
          <li>{line}</li>
        {/each}
      </ul>
      <p class="g-bag">{RIG.roomNote}</p>
    </section>

    <section class="g-block" aria-labelledby="rig-credits">
      <h3 id="rig-credits" class="g-label">selected credits</h3>
      <ul class="g-clients">
        {#each CREDITS as c (c.name)}
          <li>
            <span class="g-client-name">{c.name}</span>
            <span class="g-client-kind">{c.kind}</span>
            <span class="g-client-years">{c.years}</span>
          </li>
        {/each}
      </ul>
    </section>
  </div>
</aside>
