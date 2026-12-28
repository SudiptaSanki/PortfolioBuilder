<script setup>
import { ref, watch, computed, nextTick } from 'vue';
import { X, ChevronLeft, ChevronRight } from 'lucide-vue-next';
import { PLATES, DRUMS } from '../data/riso.js';
import { paintPlate } from '../lib/plates.js';

const props = defineProps({
  open: { type: Boolean, default: false },
  index: { type: Number, default: 0 },
  layers: { type: Object, default: () => ({ pink: true, blue: true, yellow: true }) },
  misreg: { type: Number, default: 2 },
  light: { type: String, default: 'day' },
});
const emit = defineEmits(['close', 'change']);

const dlg = ref(null);
const canvasRef = ref(null);
const total = PLATES.length;
const norm = computed(() => ((props.index % total) + total) % total);
const plate = computed(() => PLATES[norm.value]);
const iStr = computed(() => String(norm.value + 1).padStart(2, '0'));
const mm = computed(() => (props.misreg * 0.35).toFixed(1));

function paint() {
  if (!canvasRef.value) return;
  paintPlate(canvasRef.value, plate.value.kind, {
    pink: !!props.layers.pink,
    blue: !!props.layers.blue,
    yellow: !!props.layers.yellow,
    misreg: props.misreg,
    mode: props.light === 'neon' ? 'neon' : 'day',
    opaque: props.light === 'neon',
  });
}

watch(
  () => props.open,
  async (v) => {
    await nextTick();
    if (!dlg.value) return;
    if (v && !dlg.value.open) {
      dlg.value.showModal();
      dlg.value.querySelector('.sheet-close')?.focus();
      await nextTick();
      paint();
    } else if (!v && dlg.value.open) {
      dlg.value.close();
    }
  },
);

watch([() => props.index, () => props.layers.pink, () => props.layers.blue, () => props.layers.yellow, () => props.misreg, () => props.light], async () => {
  if (!props.open) return;
  await nextTick();
  paint();
});

function close() {
  if (dlg.value && dlg.value.open) dlg.value.close();
  emit('close');
}
function onDialogClose() {
  // ignore a late native close event from a previous session if the dialog has already reopened
  if (dlg.value && !dlg.value.open) emit('close');
}
function onCancel() {
  if (dlg.value && !dlg.value.open) emit('close');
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
    @cancel="onCancel"
    @click="onBackdrop"
    @keydown="onKey"
  >
    <div v-if="open" class="sheet-inner">
      <button type="button" class="sheet-close" aria-label="Close edition dossier" data-sheet-close @click="close">
        <X :size="18" :stroke-width="2" aria-hidden="true" />
      </button>

      <figure class="sheet-fig">
        <div class="sheet-print" :class="{ 'is-neon': light === 'neon' }" data-sheet-print>
          <canvas
            ref="canvasRef"
            class="sheet-canvas"
            width="760"
            height="550"
            role="img"
            :aria-label="`Risograph plate ${plate.n}, ${plate.title}: three ink layers — pink, blue and yellow — printed on uncoated white paper`"
          />
          <span class="sheet-drift" aria-hidden="true">{{ mm }} mm drift</span>
        </div>
        <figcaption class="sheet-cap">
          <span class="sheet-layers" aria-label="Ink layers on this proof">
            <span v-for="d in DRUMS" :key="d.key" class="sheet-layer" :class="{ 'is-off': !layers[d.key] }" :style="{ '--ink': d.hex }">
              <span class="sheet-layer-dot" aria-hidden="true" />{{ d.short }} {{ layers[d.key] ? 'on' : 'out' }}
            </span>
          </span>
          <span class="sheet-mode">{{ light === 'neon' ? 'Blacklight proof' : 'Daylight proof' }}</span>
        </figcaption>
      </figure>

      <div class="sheet-body">
        <p class="sheet-kicker">Plate {{ plate.n }} / {{ String(total).padStart(2, '0') }} — {{ plate.paper }} {{ plate.gsm }} gsm</p>
        <h2 id="sheet-title" class="sheet-title">{{ plate.title }}</h2>
        <p class="sheet-meta-line">{{ plate.size }} · {{ plate.run }} · {{ plate.year }}</p>

        <dl class="sheet-meta">
          <div v-for="d in DRUMS" :key="d.key" class="sheet-meta-ink">
            <dt>
              <span class="sheet-layer-dot" :style="{ '--ink': d.hex, opacity: layers[d.key] ? 1 : 0.3 }" aria-hidden="true" />
              {{ d.label }} layer
            </dt>
            <dd>{{ plate.layers[d.key] }}</dd>
          </div>
          <div><dt>Paper stock</dt><dd>{{ plate.paper }} · {{ plate.gsm }} gsm</dd></div>
          <div><dt>Run size</dt><dd>{{ plate.run }}</dd></div>
          <div><dt>Binding</dt><dd>{{ plate.binding }}</dd></div>
          <div><dt>Edition</dt><dd>{{ plate.edition }} · {{ plate.colours }}</dd></div>
        </dl>

        <div class="sheet-section">
          <h3 class="sheet-label">Story note</h3>
          <p class="sheet-note">{{ plate.story }}</p>
        </div>
        <div class="sheet-section sheet-section--note">
          <h3 class="sheet-label">From the studio</h3>
          <p class="sheet-quote">{{ plate.note }}</p>
        </div>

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
