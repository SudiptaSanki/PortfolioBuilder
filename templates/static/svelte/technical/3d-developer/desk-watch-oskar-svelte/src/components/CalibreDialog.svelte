<script>
  import { X, ChevronLeft, ChevronRight } from 'lucide-svelte';
  import { CALIBRES } from '../data/portfolio.js';

  let { open = false, index = 0, onClose, onChange } = $props();

  let dlg = $state(null);
  let openedAt = 0;

  const total = CALIBRES.length;
  const idx = $derived(((index % total) + total) % total);
  const cal = $derived(CALIBRES[idx]);

  function close() {
    if (dlg && dlg.open) dlg.close();
    else if (onClose) onClose();
  }

  function step(dir) {
    if (onChange) onChange(((idx + dir) % total + total) % total);
  }

  function onBackdrop(e) {
    // ignore the same pointer gesture that opened the dialog (the trailing click event
    // can land on the freshly opened backdrop for a few milliseconds)
    if (e.target === dlg && performance.now() - openedAt > 350) close();
  }

  function onKey(e) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    }
  }

  $effect(() => {
    const d = dlg;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      openedAt = performance.now();
      const btn = d.querySelector('.sheet-close');
      if (btn) btn.focus();
    } else if (!open && d.open) {
      d.close();
    }
  });
</script>

<dialog
  bind:this={dlg}
  class="calibre-dialog"
  aria-labelledby="calibre-title"
  data-calibre-dialog
  onclose={() => onClose && onClose()}
  onclick={onBackdrop}
  onkeydown={onKey}
>
  {#if open}
    <article class="cd-inner">
      <button type="button" class="sheet-close" aria-label="Close calibre dossier" data-calibre-close onclick={close}>
        <X size={18} strokeWidth={2} aria-hidden="true" />
      </button>

      <div
        class="cd-art"
        aria-hidden="true"
        style="--plate:{cal.tone.plate}; --ink:{cal.tone.ink}; --accent:{cal.tone.accent}; --jewel:{cal.tone.jewel}"
      >
        <svg viewBox="0 0 300 300" class="cd-svg" role="presentation">
          <defs>
            <radialGradient id="cd-brass" cx="35%" cy="30%" r="80%">
              <stop offset="0%" stop-color="#f0d68a" />
              <stop offset="55%" stop-color="#c8a14b" />
              <stop offset="100%" stop-color="#7d5f1d" />
            </radialGradient>
          </defs>
          <circle cx="150" cy="150" r="146" fill="url(#cd-brass)" />
          <circle cx="150" cy="150" r="146" fill="none" stroke="#33260a" stroke-opacity="0.5" stroke-width="2" />
          <circle cx="150" cy="150" r="136" fill="none" stroke="#33260a" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="2 5" />
          <circle cx="150" cy="150" r="120" fill="var(--plate)" stroke="#1b2a23" stroke-opacity="0.55" stroke-width="2" />
          <circle cx="150" cy="150" r="120" fill="none" stroke="var(--ink)" stroke-opacity="0.35" stroke-width="1" />
          <circle cx="150" cy="150" r="96" fill="none" stroke="var(--ink)" stroke-opacity="0.3" stroke-width="1" />

          <!-- bridge arm -->
          <path d="M96 52 Q120 86 132 112" fill="none" stroke="#a8b2ba" stroke-width="15" stroke-linecap="round" />
          <path d="M96 52 Q120 86 132 112" fill="none" stroke="#1b2a23" stroke-opacity="0.35" stroke-width="1.2" />

          <!-- gear train -->
          <g class="cd-gears">
            <g class="cd-gear cd-gear--a" transform="translate(186 128)">
              <circle r="34" fill="none" stroke="var(--accent)" stroke-width="7" stroke-dasharray="5 4" />
              <circle r="25" fill="none" stroke="var(--accent)" stroke-width="4" />
              <path d="M-25 0H25M0 -25V25M-17 -17L17 17M17 -17L-17 17" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" />
              <circle r="6" fill="var(--plate)" stroke="var(--ink)" stroke-width="2" />
            </g>
            <g class="cd-gear cd-gear--b" transform="translate(118 156)">
              <circle r="26" fill="none" stroke="var(--ink)" stroke-opacity="0.8" stroke-width="6" stroke-dasharray="4 4" />
              <circle r="16" fill="none" stroke="var(--ink)" stroke-opacity="0.8" stroke-width="3" />
              <path d="M-16 0H16M0 -16V16" stroke="var(--ink)" stroke-opacity="0.8" stroke-width="3" stroke-linecap="round" />
              <circle r="5" fill="var(--plate)" stroke="var(--ink)" stroke-width="2" />
            </g>
            <g class="cd-gear cd-gear--c" transform="translate(168 196)">
              <circle r="19" fill="none" stroke="#2d588a" stroke-width="6" stroke-dasharray="3 4" />
              <circle r="9" fill="none" stroke="#2d588a" stroke-width="3" />
              <circle r="6.5" fill="var(--jewel)" stroke="#5e0f22" stroke-width="2" />
            </g>
          </g>

          <!-- balance wheel -->
          <g class="cd-balance" transform="translate(112 116)">
            <circle r="34" fill="none" stroke="#c4ccd2" stroke-width="5" />
            <circle r="30" fill="none" stroke="#c4ccd2" stroke-opacity="0.5" stroke-width="1.4" stroke-dasharray="2 4" />
            <path d="M-34 0H34M0 -34V34" stroke="#c4ccd2" stroke-width="3" />
            <circle r="5" fill="var(--jewel)" stroke="#5e0f22" stroke-width="2" />
          </g>

          <!-- jewels -->
          <circle cx="150" cy="150" r="9" fill="var(--jewel)" stroke="#5e0f22" stroke-width="3" />
          <circle cx="222" cy="196" r="5" fill="var(--jewel)" />
          <circle cx="96" cy="206" r="5" fill="var(--jewel)" />
          <circle cx="212" cy="76" r="4" fill="var(--jewel)" />

          <!-- hands -->
          <g class="cd-hands">
            <path d="M150 150 L150 84" stroke="#2d588a" stroke-width="7" stroke-linecap="round" />
            <path d="M150 150 L200 168" stroke="#2d588a" stroke-width="5" stroke-linecap="round" />
            <circle cx="150" cy="150" r="8" fill="#c8a14b" stroke="#33260a" stroke-width="2" />
          </g>
          <g class="cd-seconds">
            <path d="M150 150 L150 42" stroke="#b52343" stroke-width="2.2" stroke-linecap="round" />
            <circle cx="150" cy="150" r="4" fill="#b52343" />
          </g>
        </svg>
        <span class="cd-art-cap">{cal.calibre} · {cal.finish}</span>
      </div>

      <div class="cd-body">
        <p class="cd-kicker">Calibre {cal.n} / {String(total).padStart(2, '0')} — {cal.year}</p>
        <h2 id="calibre-title" class="cd-title">{cal.model}</h2>
        <p class="cd-type">{cal.type}</p>

        <dl class="cd-meta">
          <div><dt>jewels</dt><dd>{cal.jewels}</dd></div>
          <div><dt>beat rate</dt><dd>{cal.beat}</dd></div>
          <div><dt>power reserve</dt><dd>{cal.power}</dd></div>
          <div><dt>case size</dt><dd>{cal.caseSize}</dd></div>
          <div><dt>calibre</dt><dd>{cal.calibre}</dd></div>
          <div><dt>finish</dt><dd>{cal.finish}</dd></div>
        </dl>

        <div class="cd-cols">
          <section class="cd-section" aria-labelledby="cd-arch-h">
            <h3 id="cd-arch-h" class="cd-label">architecture</h3>
            <ol class="cd-arch" data-calibre-arch>
              {#each cal.arch as a (a)}
                <li>{a}</li>
              {/each}
            </ol>
          </section>
          <section class="cd-section" aria-labelledby="cd-prov-h">
            <h3 id="cd-prov-h" class="cd-label">provenance</h3>
            <p class="cd-prov" data-calibre-prov>{cal.provenance}</p>
          </section>
        </div>

        <p class="cd-note">{cal.note}</p>

        <div class="cd-nav">
          <button type="button" class="cd-arrow" data-calibre-prev onclick={() => step(-1)}>
            <ChevronLeft size={18} strokeWidth={2} aria-hidden="true" />
            Prev
          </button>
          <span class="cd-count" aria-live="polite">{String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
          <button type="button" class="cd-arrow" data-calibre-next onclick={() => step(1)}>
            Next
            <ChevronRight size={18} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  {/if}
</dialog>
