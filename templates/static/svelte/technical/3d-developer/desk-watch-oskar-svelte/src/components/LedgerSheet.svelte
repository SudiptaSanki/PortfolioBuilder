<script>
  import { LEDGER } from '../data/portfolio.js';

  let { narrow = false } = $props();

  let tab = $state('log');

  function onTabKey(e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      tab = tab === 'log' ? 'archive' : 'log';
      const id = tab === 'log' ? '[data-ledger-tab="log"]' : '[data-ledger-tab="archive"]';
      const el = document.querySelector(id);
      if (el) el.focus();
    }
  }
</script>

<div class="ledger-sheet {narrow ? 'is-narrow' : ''}" role="region" aria-label="Service ledger" data-ledger-sheet>
  <header class="ls-head">
    <p class="ls-run">Oxblood service ledger · Vol. VII</p>
    <h2 class="ls-title">Written in ink</h2>
    <div class="ls-tabs" role="tablist" aria-label="Ledger sections" tabindex="-1" onkeydown={onTabKey}>
      <button
        type="button"
        role="tab"
        class="ls-tab {tab === 'log' ? 'is-on' : ''}"
        id="ls-tab-log"
        aria-selected={tab === 'log'}
        aria-controls="ls-panel-log"
        data-ledger-tab="log"
        onclick={() => (tab = 'log')}
      >
        Restoration Log
      </button>
      <button
        type="button"
        role="tab"
        class="ls-tab {tab === 'archive' ? 'is-on' : ''}"
        id="ls-tab-archive"
        aria-selected={tab === 'archive'}
        aria-controls="ls-panel-archive"
        data-ledger-tab="archive"
        onclick={() => (tab = 'archive')}
      >
        Archive &amp; Awards
      </button>
    </div>
  </header>

  <div class="ls-body" role="tabpanel" id="ls-panel-{tab}" aria-labelledby="ls-tab-{tab}" data-ledger-panel={tab}>
    {#if tab === 'log'}
      <p class="ls-lead">{LEDGER.log.lead}</p>
      <ol class="ls-log" data-ledger-log>
        {#each LEDGER.log.entries as e (e.piece)}
          <li class="ls-entry">
            <div class="ls-entry-top">
              <span class="ls-year">{e.year}</span>
              <span class="ls-piece">{e.piece}</span>
            </div>
            <p class="ls-work">{e.work}</p>
            <p class="ls-result">{e.result}</p>
          </li>
        {/each}
      </ol>
    {:else}
      <p class="ls-lead">{LEDGER.archive.lead}</p>
      <section class="ls-sec" aria-labelledby="ls-exh-h" data-ledger-archive>
        <h3 id="ls-exh-h" class="ls-label">exhibitions &amp; showings</h3>
        <ul class="ls-list">
          {#each LEDGER.archive.exhibitions as x (x.title)}
            <li>
              <span class="ls-year">{x.year}</span>
              <span class="ls-li-main"><strong>{x.title}</strong><span class="ls-li-sub">{x.where}</span></span>
            </li>
          {/each}
        </ul>
      </section>
      <section class="ls-sec" aria-labelledby="ls-awards-h">
        <h3 id="ls-awards-h" class="ls-label">awards</h3>
        <ul class="ls-list ls-list--awards">
          {#each LEDGER.archive.awards as a (a.title)}
            <li>
              <span class="ls-year">{a.year}</span>
              <span class="ls-li-main"><strong>{a.title}</strong><span class="ls-li-sub">{a.body}</span></span>
            </li>
          {/each}
        </ul>
      </section>
      <section class="ls-sec" aria-labelledby="ls-press-h">
        <h3 id="ls-press-h" class="ls-label">press</h3>
        <ul class="ls-press">
          {#each LEDGER.archive.press as p (p)}
            <li>{p}</li>
          {/each}
        </ul>
      </section>
    {/if}
  </div>

  <footer class="ls-foot">
    <span class="ls-foot-dot" aria-hidden="true"></span>
    {LEDGER.intro}
  </footer>
</div>
