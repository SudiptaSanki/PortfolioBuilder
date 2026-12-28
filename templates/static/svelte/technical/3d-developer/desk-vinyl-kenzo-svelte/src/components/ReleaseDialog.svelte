<script>
  import { X, ChevronLeft, ChevronRight } from 'lucide-svelte';
  import { RELEASES } from '../data/portfolio.js';

  let { open = false, index = 0, onClose, onChange } = $props();

  let dlg = $state(null);

  const total = RELEASES.length;
  const idx = $derived(((index % total) + total) % total);
  const rel = $derived(RELEASES[idx]);

  function close() {
    if (dlg && dlg.open) dlg.close();
    else if (onClose) onClose();
  }

  function step(dir) {
    if (onChange) onChange(((idx + dir) % total + total) % total);
  }

  function onBackdrop(e) {
    if (e.target === dlg) close();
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
      const btn = d.querySelector('.sheet-close');
      if (btn) btn.focus();
    } else if (!open && d.open) {
      d.close();
    }
  });
</script>

<dialog
  bind:this={dlg}
  class="release-dialog"
  aria-labelledby="release-title"
  data-release-dialog
  onclose={() => onClose && onClose()}
  onclick={onBackdrop}
  onkeydown={onKey}
>
  {#if open}
    <article class="rd-inner">
      <button type="button" class="sheet-close" aria-label="Close release sheet" data-release-close onclick={close}>
        <X size={18} strokeWidth={2} aria-hidden="true" />
      </button>

      <div class="rd-art" aria-hidden="true">
        <div class="rd-disc" style="--paper:{rel.tone.paper}; --ink:{rel.tone.ink}; --mark:{rel.tone.mark}">
          <span class="rd-disc-ring"></span>
          <span class="rd-disc-arc">KOGANE MASTERING · TOKYO</span>
          <span class="rd-disc-mid">
            <span class="rd-disc-title">{rel.title}</span>
          </span>
          <span class="rd-disc-artist">{rel.artist.toUpperCase()}</span>
          <span class="rd-disc-side">SIDE {rel.side} · {rel.cat}</span>
          <span class="rd-disc-hole"></span>
        </div>
        <div class="rd-cassette" style="--paper:{rel.tone.paper}; --ink:{rel.tone.ink}; --mark:{rel.tone.mark}">
          <span class="rd-cas-spine"></span>
          <span class="rd-cas-label">
            <span class="rd-cas-cat">{rel.cat} · {rel.format.toUpperCase()}</span>
            <span class="rd-cas-title">{rel.title}</span>
            <span class="rd-cas-artist">{rel.artist.toUpperCase()}</span>
          </span>
          <span class="rd-cas-reel"></span>
          <span class="rd-cas-reel rd-cas-reel--b"></span>
        </div>
      </div>

      <div class="rd-body">
        <p class="rd-kicker">Release {rel.n} / {String(total).padStart(2, '0')} — {rel.year}</p>
        <h2 id="release-title" class="rd-title">{rel.title}</h2>
        <p class="rd-artist">{rel.artist} · {rel.genre}</p>

        <dl class="rd-meta">
          <div><dt>bpm</dt><dd>{rel.bpm}</dd></div>
          <div><dt>key</dt><dd>{rel.key}</dd></div>
          <div><dt>runtime</dt><dd>{rel.runtime}</dd></div>
          <div><dt>label</dt><dd>{rel.label}</dd></div>
          <div><dt>catalogue</dt><dd>{rel.cat}</dd></div>
          <div><dt>format</dt><dd>{rel.format}</dd></div>
          <div class="rd-meta-wide"><dt>pressing</dt><dd>{rel.pressing}</dd></div>
        </dl>

        <div class="rd-cols">
          <section class="rd-section" aria-labelledby="rd-gear-h">
            <h3 id="rd-gear-h" class="rd-label">gear chain</h3>
            <ol class="rd-gear" data-release-gear>
              {#each rel.gear as g (g)}
                <li>{g}</li>
              {/each}
            </ol>
          </section>
          <section class="rd-section" aria-labelledby="rd-tracks-h">
            <h3 id="rd-tracks-h" class="rd-label">tracks</h3>
            <ol class="rd-tracks">
              {#each rel.tracks as t (t[0])}
                <li><span>{t[0]}</span><span class="rd-track-len">{t[1]}</span></li>
              {/each}
            </ol>
          </section>
        </div>

        <p class="rd-note">{rel.note}</p>

        <div class="rd-nav">
          <button type="button" class="rd-arrow" data-release-prev onclick={() => step(-1)}>
            <ChevronLeft size={18} strokeWidth={2} aria-hidden="true" />
            Prev
          </button>
          <span class="rd-count" aria-live="polite">{String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
          <button type="button" class="rd-arrow" data-release-next onclick={() => step(1)}>
            Next
            <ChevronRight size={18} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  {/if}
</dialog>
