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
const emit = defineEmits(['shortcut', 'back']);

const activeView = computed(() => ({ methods: 'methods', binder: 'binder', contact: 'contact' }[props.state.view] || null));

const hint = computed(() => {
  if (props.dialogOpen) return null;
  if (props.state.view === 'scope') return null;
  if (props.narrow && props.state.view !== 'desk') return null;
  const tap = props.coarse;
  switch (props.state.view) {
    case 'desk':
      return tap
        ? 'Scroll the slide rack or tap a slide for its dossier. Tap the microscope to look down the eyepiece.'
        : 'Scroll the rack or click a slide for its dossier. Click the microscope to look down the eyepiece.';
    case 'scope':
      return tap ? 'Tap the field to switch sample — six slides, one eyepiece.' : 'Click the field to switch sample — six slides, one eyepiece.';
    case 'methods':
      return tap ? 'Tap a well on the plate map to read its value.' : 'Hover the plate map to read a well — the 3D plate follows the assay.';
    case 'binder':
      return tap ? 'Three tabs: protocols, datasets and open code.' : 'Three tabs: protocols, datasets and open code.';
    case 'contact':
      return tap ? 'One form for all three. A PN-26 reference comes back.' : 'One form for all three — collaborate, speak or join the lab. A PN-26 reference comes back.';
    default:
      return null;
  }
});

const uvOn = computed(() => props.state.light === 'uv');
</script>

<template>
  <nav class="shortcuts" aria-label="Bench shortcuts">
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
      :class="{ 'is-on': activeView === 'methods' }"
      :aria-pressed="activeView === 'methods'"
      data-shortcut="methods"
      @click="emit('shortcut', 'methods')"
    >
      Methods
    </button>
    <button
      type="button"
      class="pill-btn"
      :class="{ 'is-on': activeView === 'binder' }"
      :aria-pressed="activeView === 'binder'"
      data-shortcut="binder"
      @click="emit('shortcut', 'binder')"
    >
      Binder
    </button>
    <button
      type="button"
      class="pill-btn"
      :class="{ 'is-on': activeView === 'contact' }"
      :aria-pressed="activeView === 'contact'"
      data-shortcut="contact"
      @click="emit('shortcut', 'contact')"
    >
      Contact
    </button>
    <button
      type="button"
      class="pill-btn is-uv"
      :class="{ 'is-on': uvOn }"
      :aria-pressed="uvOn"
      :aria-label="uvOn ? 'UV fluorescence on. Switch to brightfield.' : 'Brightfield on. Switch to UV fluorescence.'"
      :data-light="state.light"
      data-light-toggle
      @click="emit('shortcut', 'uv')"
    >
      <span class="uv-dot" aria-hidden="true" />
      UV
    </button>
  </nav>

  <Transition name="fade-down">
    <button v-if="state.view !== 'desk'" type="button" class="back-pill" data-back @click="emit('back')">
      <ArrowLeft :size="17" :stroke-width="2.2" aria-hidden="true" />
      Back to bench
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
