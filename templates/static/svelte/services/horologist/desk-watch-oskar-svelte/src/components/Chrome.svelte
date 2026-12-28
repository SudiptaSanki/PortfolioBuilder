<script>
  import { ArrowLeft, Check, Lightbulb } from 'lucide-svelte';

  let { view, lamp, coarse, narrow, dialogOpen, toast, onShortcut, onBack, onLamp } = $props();

  const activeView = $derived({ calibre: 'calibres', craft: 'craft', ledger: 'ledger', service: 'service' }[view] || null);
  const warm = $derived(lamp === 'warm');

  const hint = $derived.by(() => {
    if (dialogOpen) return null;
    if (narrow && view !== 'desk') return null;
    const tap = coarse;
    switch (view) {
      case 'desk':
        return tap
          ? 'Tap the movement to switch calibre. Tap a gear or Inspect for its dossier.'
          : 'Click the movement to cycle six calibres — the gears or Inspect open the dossier.';
      case 'calibre':
        return tap
          ? 'Swipe the bench to step calibres. Tap the movement or a row for its dossier.'
          : 'Scroll or use ← → to step through the six calibres. Click the movement for its dossier.';
      case 'craft':
        return tap
          ? 'Tools, finishing and craft — tap a heading to open a note.'
          : 'The brass loupe and screwdrivers open the tools, finishing and craft notes.';
      case 'ledger':
        return 'The ledger is open to its restoration log — switch tabs for the archive and awards.';
      case 'service':
        return 'Rates, the price guide and a commission form that returns an OL-26 reference.';
      default:
        return null;
    }
  });

  const lampLabel = $derived(
    warm
      ? 'Bench lamp: warm loupe spotlight is on. Switch back to daylight.'
      : 'Bench lamp: daylight is on. Switch to the warm loupe spotlight.',
  );
</script>

<nav class="shortcuts" aria-label="Bench shortcuts">
  <button
    type="button"
    class="pill-btn {activeView === 'calibres' ? 'is-on' : ''}"
    aria-pressed={activeView === 'calibres'}
    data-shortcut="calibres"
    onclick={() => onShortcut('calibres')}
  >
    Calibres
  </button>
  <button
    type="button"
    class="pill-btn {activeView === 'craft' ? 'is-on' : ''}"
    aria-pressed={activeView === 'craft'}
    data-shortcut="craft"
    onclick={() => onShortcut('craft')}
  >
    Craft
  </button>
  <button
    type="button"
    class="pill-btn {activeView === 'ledger' ? 'is-on' : ''}"
    aria-pressed={activeView === 'ledger'}
    data-shortcut="ledger"
    onclick={() => onShortcut('ledger')}
  >
    Ledger
  </button>
  <button
    type="button"
    class="pill-btn {activeView === 'service' ? 'is-on' : ''}"
    aria-pressed={activeView === 'service'}
    data-shortcut="service"
    onclick={() => onShortcut('service')}
  >
    Service
  </button>
  <button
    type="button"
    class="pill-btn is-lamp {warm ? 'is-on' : ''}"
    aria-pressed={warm}
    aria-label={lampLabel}
    data-lamp-toggle
    data-lamp={lamp}
    onclick={onLamp}
  >
    <Lightbulb size={15} strokeWidth={2.1} aria-hidden="true" />
    Lamp
  </button>
</nav>

{#if view !== 'desk'}
  <button type="button" class="back-pill" data-back onclick={onBack}>
    <ArrowLeft size={17} strokeWidth={2.2} aria-hidden="true" />
    Back to bench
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
