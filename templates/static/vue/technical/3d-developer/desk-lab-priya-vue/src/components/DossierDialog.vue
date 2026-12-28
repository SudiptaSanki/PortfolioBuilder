<script setup>
import { ref, watch, computed, nextTick, onBeforeUnmount } from 'vue';
import { X, ChevronLeft, ChevronRight } from 'lucide-vue-next';
import { SAMPLES } from '../data/lab.js';
import { createMicroscopyPainter } from '../lib/microscopy.js';

const props = defineProps({
  open: { type: Boolean, default: false },
  index: { type: Number, default: 0 },
  light: { type: String, default: 'bright' },
});
const emit = defineEmits(['close', 'change']);

const dlg = ref(null);
const canvasRef = ref(null);
const total = SAMPLES.length;
const sample = computed(() => SAMPLES[((props.index % total) + total) % total]);
const iStr = computed(() => String((((props.index % total) + total) % total) + 1).padStart(2, '0'));

let painter = null;
let raf = 0;
let t0 = 0;
let lastPaint = 0;
const reduced = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;

function paintAt(sec) {
  if (!canvasRef.value) return;
  if (!painter || painter.canvas !== canvasRef.value) painter = createMicroscopyPainter(canvasRef.value, 480);
  painter.paint(sample.value.kind, props.light === 'uv' ? 1 : 0, reduced ? 1.6 : sec);
}
function loop(now) {
  if (!props.open) return;
  raf = requestAnimationFrame(loop);
  if (now - lastPaint > 70) {
    lastPaint = now;
    paintAt(Math.min(600, (now - t0) / 1000));
  }
}
function startPainter() {
  cancelAnimationFrame(raf);
  t0 = performance.now();
  lastPaint = 0;
  paintAt(1.6);
  if (!reduced) raf = requestAnimationFrame(loop);
}

watch(
  () => props.open,
  async (v) => {
    await nextTick();
    if (!dlg.value) return;
    if (v && !dlg.value.open) {
      dlg.value.showModal();
      dlg.value.querySelector('.sheet-close')?.focus();
      startPainter();
    } else if (!v && dlg.value.open) {
      dlg.value.close();
    }
  },
);

watch([() => props.index, () => props.light], () => {
  if (props.open) paintAt(reduced ? 1.6 : Math.min(600, (performance.now() - t0) / 1000));
});

onBeforeUnmount(() => cancelAnimationFrame(raf));

function close() {
  if (dlg.value && dlg.value.open) dlg.value.close();
  else emit('close');
}
function onDialogClose() {
  cancelAnimationFrame(raf);
  emit('close');
}
function onBackdrop(e) {
  if (e.target === dlg.value) close();
}
function step(dir) {
  emit('change', (((props.index + dir) % total) + total) % total);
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
    data-dossier-dialog
    @close="onDialogClose"
    @click="onBackdrop"
    @keydown="onKey"
  >
    <div v-if="open" class="sheet-inner">
      <button type="button" class="sheet-close" aria-label="Close study dossier" data-sheet-close @click="close">
        <X :size="18" :stroke-width="2" aria-hidden="true" />
      </button>

      <figure class="sheet-fig">
        <div class="sheet-micro" :class="{ 'is-uv': light === 'uv' }" data-sheet-micro>
          <canvas ref="canvasRef" class="sheet-canvas" width="480" height="480" role="img" :aria-label="`Procedural micrograph for ${sample.title}: ${sample.cell}, ${sample.marker}`" />
          <span class="sheet-scale" aria-hidden="true">{{ sample.scaleUm }} µm</span>
        </div>
        <figcaption class="sheet-cap">
          <span>{{ sample.cell }}</span>
          <span>{{ sample.objective }}</span>
        </figcaption>
      </figure>

      <div class="sheet-body">
        <p class="sheet-kicker">Sample {{ sample.n }} / {{ String(total).padStart(2, '0') }} — {{ sample.type }}</p>
        <h2 id="sheet-title" class="sheet-title">{{ sample.study }}</h2>
        <p class="sheet-journal">
          <em>{{ sample.journal }}</em> · {{ sample.year }} · <span class="sheet-doi">doi:{{ sample.doi }} (placeholder)</span>
        </p>
        <p class="sheet-authors">{{ sample.authors }}</p>

        <dl class="sheet-meta">
          <div><dt>sample</dt><dd>{{ sample.cell }}</dd></div>
          <div><dt>channel</dt><dd>{{ sample.marker }}</dd></div>
          <div><dt>objective</dt><dd>{{ sample.objective }} · field {{ sample.field }}</dd></div>
          <div><dt>mode</dt><dd>{{ light === 'uv' ? 'Fluorescence — glow' : 'Brightfield — transmitted light' }}</dd></div>
        </dl>

        <div class="sheet-section">
          <h3 class="sheet-label">cohort &amp; methods</h3>
          <p class="sheet-note">{{ sample.cohort }}</p>
        </div>
        <div class="sheet-section sheet-section--find">
          <h3 class="sheet-label">key finding</h3>
          <p class="sheet-finding">{{ sample.finding }}</p>
        </div>
        <p class="sheet-quote">{{ sample.note }}</p>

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
