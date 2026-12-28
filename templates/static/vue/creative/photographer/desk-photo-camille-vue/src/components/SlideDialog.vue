<script setup>
import { ref, watch, computed, nextTick } from 'vue';
import { X, ChevronLeft, ChevronRight } from 'lucide-vue-next';
import { SLIDES } from '../data/portfolio.js';

const props = defineProps({
  open: { type: Boolean, default: false },
  index: { type: Number, default: 0 },
});
const emit = defineEmits(['close', 'change']);

const dlg = ref(null);
const total = SLIDES.length;
const slide = computed(() => SLIDES[((props.index % total) + total) % total]);
const nStr = computed(() => String(slide.value.n).padStart(2, '0'));
const iStr = computed(() => String(((props.index % total) + total) % total + 1).padStart(2, '0'));

watch(
  () => props.open,
  async (v) => {
    await nextTick();
    if (!dlg.value) return;
    if (v && !dlg.value.open) {
      dlg.value.showModal();
      dlg.value.querySelector('.sheet-close')?.focus();
    } else if (!v && dlg.value.open) {
      dlg.value.close();
    }
  },
);

function close() {
  if (dlg.value && dlg.value.open) dlg.value.close();
  else emit('close');
}

function onDialogClose() {
  emit('close');
}

function onBackdrop(e) {
  if (e.target === dlg.value) close();
}

function step(dir) {
  emit('change', ((props.index + dir) % total + total) % total);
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
</script>

<template>
  <dialog
    ref="dlg"
    class="sheet-dialog"
    aria-labelledby="sheet-title"
    data-slide-dialog
    @close="onDialogClose"
    @click="onBackdrop"
    @keydown="onKey"
  >
    <div class="sheet-inner" v-if="open">
      <button type="button" class="sheet-close" aria-label="Close series sheet" data-sheet-close @click="close">
        <X :size="18" :stroke-width="2" aria-hidden="true" />
      </button>

      <figure class="sheet-fig">
        <div class="sheet-frame" :class="{ 'is-square': slide.square }">
          <img :src="slide.photo" :alt="`${slide.title} — ${slide.place}, ${slide.year}`" width="960" height="640" />
        </div>
        <figcaption class="sheet-cap">
          <span>{{ slide.place }}</span>
          <span>{{ slide.year }}</span>
        </figcaption>
      </figure>

      <div class="sheet-body">
        <p class="sheet-kicker">Series {{ slide.n }} / {{ String(total).padStart(2, '0') }} — {{ slide.format }}</p>
        <h2 id="sheet-title" class="sheet-title">{{ slide.title }}</h2>
        <p class="sheet-place">{{ slide.place }}, {{ slide.year }}</p>

        <dl class="sheet-meta">
          <div><dt>camera</dt><dd>{{ slide.camera }}</dd></div>
          <div><dt>lens</dt><dd>{{ slide.lens }}</dd></div>
          <div><dt>film</dt><dd>{{ slide.film }}</dd></div>
          <div><dt>exposure</dt><dd>{{ slide.exposure }}</dd></div>
          <div><dt>print</dt><dd>{{ slide.print }}</dd></div>
        </dl>

        <p class="sheet-note">{{ slide.note }}</p>

        <div class="sheet-nav">
          <button type="button" class="sheet-arrow" data-sheet-prev @click="step(-1)">
            <ChevronLeft :size="18" :stroke-width="2" aria-hidden="true" />
            Prev
          </button>
          <span class="sheet-count" aria-live="polite">{{ iStr }} / {{ String(total).padStart(2, '0') }}</span>
          <button type="button" class="sheet-arrow" data-sheet-next @click="step(1)">
            Next
            <ChevronRight :size="18" :stroke-width="2" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  </dialog>
</template>
