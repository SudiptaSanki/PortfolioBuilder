<script>
  import { X, ChevronDown } from 'lucide-svelte';
  import { CRAFT } from '../data/portfolio.js';

  let { onClose } = $props();

  const sections = CRAFT.sections;
  let openId = $state(sections[0].id);
  const activeIdx = $derived(sections.findIndex((s) => s.id === openId));
  const active = $derived(activeIdx >= 0 ? sections[activeIdx] : null);

  function toggle(id) {
    openId = openId === id ? null : id;
  }
</script>

<aside class="panel craft-panel" role="region" aria-label="Tools, finishing and craft" data-panel="craft">
  <button type="button" class="panel-close" aria-label="Close tools, finishing and craft" onclick={onClose}>
    <X size={18} strokeWidth={2} aria-hidden="true" />
  </button>
  <header class="panel-head">
    <p class="panel-meta">Brass loupe · five precision screwdrivers</p>
    <h2 class="panel-title">Tools, finishing &amp; craft</h2>
    <p class="panel-lede">{CRAFT.intro}</p>
  </header>

  <div class="panel-scroll craft-scroll">
    <div class="acc" data-accordion>
      <h3 class="acc-h">
        {#each sections as sec, i (sec.id)}
          <button
            type="button"
            class="acc-btn {openId === sec.id ? 'is-open' : ''}"
            id="acc-btn-{sec.id}"
            aria-expanded={openId === sec.id}
            aria-controls="acc-view"
            data-acc={i}
            onclick={() => toggle(sec.id)}
          >
            <span class="acc-head-text">
              <span class="acc-title">{sec.title}</span>
              <span class="acc-kicker">{sec.kicker}</span>
            </span>
            <span class="acc-chev {openId === sec.id ? 'is-open' : ''}" aria-hidden="true">
              <ChevronDown size={18} strokeWidth={2} />
            </span>
          </button>
        {/each}
      </h3>
    </div>

    <div
      class="acc-view {active ? 'is-open' : ''}"
      id="acc-view"
      role="region"
      aria-labelledby={active ? `acc-btn-${active.id}` : undefined}
      aria-live="polite"
      data-acc-view
      data-open-id={active ? active.id : 'none'}
    >
      {#if active}
        <div class="acc-inner" data-acc-panel={activeIdx}>
          <p class="acc-body">{active.body}</p>
          <ul class="acc-points">
            {#each active.points as pt (pt)}
              <li>{pt}</li>
            {/each}
          </ul>
        </div>
      {/if}
    </div>
  </div>
</aside>
