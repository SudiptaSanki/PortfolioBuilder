<script>
  import { X, Printer } from 'lucide-svelte';
  import { GEARLIST, PERSON } from '../data/portfolio.js';

  let { open = false, onClose } = $props();
  let dlg = $state(null);

  function close() {
    if (dlg && dlg.open) dlg.close();
    else if (onClose) onClose();
  }

  function onBackdrop(e) {
    if (e.target === dlg) close();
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
      const btn = d.querySelector('.gl-close');
      if (btn) btn.focus();
    } else if (!open && d.open) {
      d.close();
    }
  });
</script>

<dialog bind:this={dlg} class="gearlist-dialog" aria-labelledby="gearlist-title" data-gearlist-dialog onclose={() => onClose && onClose()} onclick={onBackdrop}>
  {#if open}
    <article class="gl-sheet">
      <header class="gl-head">
        <div>
          <h2 id="gearlist-title" class="gl-name">{GEARLIST.headline}</h2>
          <p class="gl-sub">{GEARLIST.sub}</p>
          <p class="gl-contact">{GEARLIST.contact}</p>
        </div>
        <div class="gl-tools">
          <button type="button" class="gl-print" data-gearlist-print onclick={doPrint}>
            <Printer size={15} strokeWidth={1.9} aria-hidden="true" />
            Print
          </button>
          <button type="button" class="gl-close" aria-label="Close gear list" data-gearlist-close onclick={close}>
            <X size={18} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </header>

      <section class="gl-section">
        <h3 class="gl-label">at a glance</h3>
        <dl class="gl-rows">
          {#each GEARLIST.rows as r (r[0])}
            <div><dt>{r[0]}</dt><dd>{r[1]}</dd></div>
          {/each}
        </dl>
      </section>

      <div class="gl-cols">
        <section class="gl-section">
          <h3 class="gl-label">machines</h3>
          <ul class="gl-list">
            {#each GEARLIST.machines as m (m)}
              <li>{m}</li>
            {/each}
          </ul>
          <h3 class="gl-label gl-label--second">outboard &amp; tape</h3>
          <ul class="gl-list">
            {#each GEARLIST.outboard as o (o)}
              <li>{o}</li>
            {/each}
          </ul>
        </section>
        <section class="gl-section">
          <h3 class="gl-label">room</h3>
          <ul class="gl-list">
            {#each GEARLIST.room as line (line)}
              <li>{line}</li>
            {/each}
          </ul>
          <h3 class="gl-label gl-label--second">selected credits</h3>
          <ul class="gl-list">
            {#each GEARLIST.credits as c (c)}
              <li>{c}</li>
            {/each}
          </ul>
        </section>
      </div>

      <section class="gl-section">
        <h3 class="gl-label">terms</h3>
        <ul class="gl-list gl-list--terms">
          {#each GEARLIST.terms as t (t)}
            <li>{t}</li>
          {/each}
        </ul>
      </section>

      <footer class="gl-foot">
        <span>{PERSON.name} — gear list · Kogane Mastering</span>
        <span>{PERSON.email}</span>
      </footer>
    </article>
  {/if}
</dialog>
