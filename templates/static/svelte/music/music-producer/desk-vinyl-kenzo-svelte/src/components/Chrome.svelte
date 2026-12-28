<script>
  import { ArrowLeft, Check } from 'lucide-svelte';

  let { view, needle, voicing, coarse, narrow, dialogOpen, toast, onShortcut, onBack, onNeedle } = $props();

  const activeView = $derived({ crate: 'releases', rig: 'rig', booking: 'book' }[view] || null);
  const down = $derived(needle === 'down');

  const hint = $derived.by(() => {
    if (dialogOpen) return null;
    if (narrow && view !== 'desk') return null;
    const tap = coarse;
    switch (view) {
      case 'desk':
        return tap
          ? 'Tap the deck for the needle. Tap the crate for releases.'
          : 'Click the deck to drop the needle — the crate holds six releases.';
      case 'crate':
        return tap
          ? 'Swipe the crate to flip tapes. Tap one for its release sheet.'
          : 'Scroll to flip through the six tapes. Click one for its release sheet.';
      case 'rig':
        return tap ? 'Studio rig and credits — tap Back to deck when done.' : 'The coiled headphones open the studio rig and credits.';
      case 'booking':
        return tap || coarse
          ? 'Rates, gear list and a KS-26 reference at the end.'
          : 'Rates and the booking form. The receipt comes back as a KS-26 reference.';
      default:
        return null;
    }
  });

  const needleLabel = $derived(
    down
      ? 'Tonearm: needle down, record spinning, audio on. Lift the needle.'
      : 'Tonearm: needle up, record stopped, audio muted. Drop the needle.',
  );
</script>

<nav class="shortcuts" aria-label="Desk shortcuts">
  <button
    type="button"
    class="pill-btn {view === 'desk' ? 'is-on' : ''}"
    aria-pressed={view === 'desk'}
    data-shortcut="deck"
    onclick={() => onShortcut('deck')}
  >
    Deck
  </button>
  <button
    type="button"
    class="pill-btn {activeView === 'releases' ? 'is-on' : ''}"
    aria-pressed={activeView === 'releases'}
    data-shortcut="releases"
    onclick={() => onShortcut('releases')}
  >
    Releases
  </button>
  <button
    type="button"
    class="pill-btn {activeView === 'rig' ? 'is-on' : ''}"
    aria-pressed={activeView === 'rig'}
    data-shortcut="rig"
    onclick={() => onShortcut('rig')}
  >
    Rig
  </button>
  <button
    type="button"
    class="pill-btn {activeView === 'book' ? 'is-on' : ''}"
    aria-pressed={activeView === 'book'}
    data-shortcut="book"
    onclick={() => onShortcut('book')}
  >
    Book
  </button>
  <button
    type="button"
    class="pill-btn is-needle {down ? 'is-on' : ''}"
    aria-pressed={down}
    aria-label={needleLabel}
    data-needle-toggle
    data-needle={needle}
    onclick={onNeedle}
  >
    <span class="needle-dot" aria-hidden="true"></span>
    Needle
  </button>
</nav>

{#if view !== 'desk'}
  <button type="button" class="back-pill" data-back onclick={onBack}>
    <ArrowLeft size={17} strokeWidth={2.2} aria-hidden="true" />
    Back to deck
  </button>
{/if}

{#if hint}
  <div class="hint-pill" data-hint aria-live="polite">{hint}</div>
{/if}

{#if toast}
  <div class="toast-pill" role="status" aria-live="polite" data-toast>
    <Check size={14} strokeWidth={2.6} aria-hidden="true" />
    {toast.msg}
  </div>
{/if}
