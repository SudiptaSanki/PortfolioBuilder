<script setup>
import { computed } from 'vue';
import { ArrowLeft, Check } from 'lucide-vue-next';

const props = defineProps({
  state: { type: Object, required: true },
  coarse: { type: Boolean, default: false },
  narrow: { type: Boolean, default: false },
  dialogOpen: { type: Boolean, default: false },
  toast: { type: Object, default: null },
});
const emit = defineEmits(['shortcut', 'back', 'light']);

const activeView = computed(() => ({ camera: 'gear', press: 'press', booking: 'book' }[props.state.view] || null));

const hint = computed(() => {
  if (props.dialogOpen) return null;
  // On phones the pill row lives at the bottom and panels are bottom sheets, so the
  // whisper hint only appears on the desk view itself.
  if (props.narrow && props.state.view !== 'desk') return null;
  const tap = props.coarse;
  switch (props.state.view) {
    case 'desk':
      return tap
        ? 'Drag the loupe across the slides. Tap one to open its series.'
        : 'Move the loupe across the slides. Click one to open its series.';
    case 'camera':
      return tap ? 'Tap the camera again to fire the shutter.' : 'Click the camera again to fire the shutter.';
    case 'press':
      return tap ? 'Exhibitions first, then press — tap the tabs.' : 'Exhibitions on the left page, press clippings on the right.';
    case 'booking':
      return tap ? 'Rates and the booking form — one CB-26 reference at the end.' : 'Rates and the booking form. The receipt comes back as a CB-26 reference.';
    default:
      return null;
  }
});

const lightOn = computed(() => props.state.light === 'on');
</script>

<template>
  <nav class="shortcuts" aria-label="Desk shortcuts">
    <button
      type="button"
      class="pill-btn"
      :class="{ 'is-on': dialogOpen }"
      :aria-pressed="dialogOpen"
      data-shortcut="slides"
      @click="emit('shortcut', 'slides')"
    >
      Slides
    </button>
    <button
      type="button"
      class="pill-btn"
      :class="{ 'is-on': activeView === 'gear' }"
      :aria-pressed="activeView === 'gear'"
      data-shortcut="gear"
      @click="emit('shortcut', 'gear')"
    >
      Gear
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
      :class="{ 'is-on': activeView === 'book' }"
      :aria-pressed="activeView === 'book'"
      data-shortcut="book"
      @click="emit('shortcut', 'book')"
    >
      Book
    </button>
    <button
      type="button"
      class="pill-btn is-light"
      :class="{ 'is-on': !lightOn }"
      :aria-pressed="lightOn"
      :aria-label="lightOn ? 'Light table: 5500 K white on. Switch to safelight red.' : 'Light table: safelight red. Switch to 5500 K white.'"
      :data-light="state.light"
      data-light-toggle
      @click="emit('light')"
    >
      <span class="light-dot" aria-hidden="true" />
      Light
    </button>
  </nav>

  <Transition name="fade-down">
    <button v-if="state.view !== 'desk'" type="button" class="back-pill" data-back @click="emit('back')">
      <ArrowLeft :size="17" :stroke-width="2.2" aria-hidden="true" />
      Back to desk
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
