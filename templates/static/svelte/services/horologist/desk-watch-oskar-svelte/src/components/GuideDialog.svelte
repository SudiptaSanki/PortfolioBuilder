<script>
  import { X, Printer } from 'lucide-svelte';
  import { GUIDE, PERSON } from '../data/portfolio.js';

  let { open = false, onClose } = $props();
  let dlg = $state(null);
  let openedAt = 0;

  function close() {
    if (dlg && dlg.open) dlg.close();
    else if (onClose) onClose();
  }

  function onBackdrop(e) {
    if (e.target === dlg && performance.now() - openedAt > 350) close();
  }

  function doPrint() {
    try {
      window.print();
    } catch (e) {
      /* noop */
    }
  }

  $effect(() => {
    const d = dlg;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      openedAt = performance.now();
      const btn = d.querySelector('.gd-close');
      if (btn) btn.focus();
    } else if (!open && d.open) {
      d.close();
    }
  });
</script>

<dialog bind:this={dlg} class="guide-dialog" aria-labelledby="guide-title" data-guide-dialog onclose={() => onClose && onClose()} onclick={onBackdrop}>
  {#if open}
    <article class="gd-sheet">
      <header class="gd-head">
        <div>
          <h2 id="guide-title" class="gd-name">{GUIDE.headline}</h2>
          <p class="gd-sub">{GUIDE.sub}</p>
          <p class="gd-contact">{GUIDE.contact}</p>
        </div>
        <div class="gd-tools">
          <button type="button" class="gd-print" data-guide-print onclick={doPrint}>
            <Printer size={15} strokeWidth={1.9} aria-hidden="true" />
            Print
          </button>
          <button type="button" class="gd-close" aria-label="Close price and service guide" data-guide-close onclick={close}>
            <X size={18} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </header>

      <section class="gd-section">
        <h3 class="gd-label">at a glance</h3>
        <dl class="gd-rows">
          {#each GUIDE.rows as r (r[0])}
            <div><dt>{r[0]}</dt><dd>{r[1]}</dd></div>
          {/each}
        </dl>
      </section>

      <div class="gd-cols">
        <section class="gd-section">
          <h3 class="gd-label">services</h3>
          <ul class="gd-list">
            {#each GUIDE.services as s (s)}
              <li>{s}</li>
            {/each}
          </ul>
          <h3 class="gd-label gd-label--second">what is included</h3>
          <ul class="gd-list">
            {#each GUIDE.included as s (s)}
              <li>{s}</li>
            {/each}
          </ul>
        </section>
        <section class="gd-section">
          <h3 class="gd-label">terms</h3>
          <ul class="gd-list">
            {#each GUIDE.terms as t (t)}
              <li>{t}</li>
            {/each}
          </ul>
        </section>
      </div>

      <footer class="gd-foot">
        <span>{PERSON.name} — price &amp; service guide · {PERSON.studio}</span>
        <span>{PERSON.email}</span>
      </footer>
    </article>
  {/if}
</dialog>
