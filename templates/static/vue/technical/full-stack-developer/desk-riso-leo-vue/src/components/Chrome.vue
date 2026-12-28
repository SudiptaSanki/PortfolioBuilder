<script setup>
import { computed } from 'vue';
import { ArrowLeft, Check } from 'lucide-vue-next';

const props = defineProps({
  state: { type: Object, required: true },
  coarse: { type: Boolean, default: false },
  narrow: { type: Boolean, default: false },
  short: { type: Boolean, default: false },
  dialogOpen: { type: Boolean, default: false },
  toast: { type: Object, default: null },
});
const emit = defineEmits(['shortcut', 'back']);

const activeView = computed(() => ({ press: 'press', zines: 'zines', order: 'order' }[props.state.view] || null));

const hint = computed(() => {
  if (props.dialogOpen) return null;
  if (props.short) return null;
  if (props.narrow && props.state.view !== 'desk') return null;
  const tap = props.coarse;
  switch (props.state.view) {
    case 'desk':
      return tap
        ? 'Tap a numbered tab to switch plates, the print for its dossier. Drums and drift live in the Ink dock.'
        : 'Click a numbered tab to switch plates, the print for its dossier. Toggle drums and drag the drift in the Ink dock.';
    case 'press':
      return 'Six sections: the press, inks, papers, process and registration drift.';
    case 'zines':
      return 'Three tabs: zines, exhibitions and stockists.';
    case 'order':
      return 'One slip for commissions, wholesale or print orders — an LV-26 reference comes back.';
    default:
      return null;
  }
});

const neonOn = computed(() => props.state.light === 'neon');
</script>

<template>
  <nav class="shortcuts" aria-label="Studio shortcuts">
    <button
      type="button"
      class="pill-btn"
      :class="{ 'is-on': dialogOpen }"
      :aria-pressed="dialogOpen"
      data-shortcut="prints"
      @click="emit('shortcut', 'prints')"
    >
      Prints
    </button>
    <button
      type="button"
      class="pill-btn"
      :class="{ 'is-on': activeView === 'press' }"
      :aria-pressed="activeView === 'press'"
      data-shortcut="press"
      @click="emit('shortcut', 'press')"
    >
      Press
    </button>
    <button
      type="button"
      class="pill-btn"
      :class="{ 'is-on': activeView === 'zines' }"
      :aria-pressed="activeView === 'zines'"
      data-shortcut="zines"
      @click="emit('shortcut', 'zines')"
    >
      Zines
    </button>
    <button
      type="button"
      class="pill-btn"
      :class="{ 'is-on': activeView === 'order' }"
      :aria-pressed="activeView === 'order'"
      data-shortcut="order"
      @click="emit('shortcut', 'order')"
    >
      Order
    </button>
    <button
      type="button"
      class="pill-btn is-ink"
      :class="{ 'is-on': neonOn }"
      :aria-pressed="neonOn"
      :aria-label="neonOn ? 'Blacklight proofing on. Switch to studio daylight.' : 'Studio daylight. Switch to blacklight proofing.'"
      :data-light="state.light"
      data-light-toggle
      @click="emit('shortcut', 'ink')"
    >
      <span class="ink-dot" aria-hidden="true" />
      Ink
    </button>
  </nav>

  <Transition name="fade-down">
    <button v-if="state.view !== 'desk'" type="button" class="back-pill" data-back @click="emit('back')">
      <ArrowLeft :size="17" :stroke-width="2.2" aria-hidden="true" />
      Back to studio
    </button>
  </Transition>

  <Transition name="fade-up">
    <div v-if="hint" class="hint-pill" data-hint aria-live="polite">{{ hint }}</div>
  </Transition>

  <Transition name="fade-up">
    <div v-if="toast" class="toast-pill" role="status" aria-live="polite" data-toast>
      <Check :size="14" :stroke-width="2.6" aria-hidden="true" />
      {{ toast.msg }}
    </div>
  </Transition>
</template>
