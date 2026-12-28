<script setup>
import { computed } from 'vue';
import { ChevronLeft, ChevronRight, FileText } from 'lucide-vue-next';

const props = defineProps({
  sample: { type: Object, required: true },
  index: { type: Number, default: 0 },
  total: { type: Number, default: 6 },
  circle: { type: Object, default: null },
  light: { type: String, default: 'bright' },
  coarse: { type: Boolean, default: false },
});
const emit = defineEmits(['prev', 'next', 'dossier']);

const nStr = computed(() => String(props.index + 1).padStart(2, '0'));
const totalStr = computed(() => String(props.total).padStart(2, '0'));
const uv = computed(() => props.light === 'uv');

const fieldUm = computed(() => parseFloat(props.sample.field) || 84);
const scalePx = computed(() => (props.circle ? Math.round((props.circle.r * 2 * props.sample.scaleUm) / fieldUm.value) : 0));

// The ring, ticks and scale bar live in an SVG overlay (shapes, not layout boxes) so that
// following the projected disc while the camera springs never triggers a layout shift.
const geom = computed(() => {
  const c = props.circle;
  if (!c) return null;
  return {
    x: c.x,
    y: c.y,
    r: c.r,
    sx: Math.round(c.x - c.r * 0.6),
    sy: Math.round(c.y + c.r * 0.7 + 14),
    len: 10,
  };
});
</script>

<template>
  <div class="scope-overlay" data-scope-overlay>
    <svg v-if="geom" class="scope-svg" aria-hidden="true">
      <circle class="scope-ring-svg" :cx="geom.x" :cy="geom.y" :r="geom.r" />
      <line class="scope-tick-svg" :x1="geom.x" :y1="geom.y - geom.r - 2" :x2="geom.x" :y2="geom.y - geom.r - geom.len - 2" />
      <line class="scope-tick-svg" :x1="geom.x" :y1="geom.y + geom.r + 2" :x2="geom.x" :y2="geom.y + geom.r + geom.len + 2" />
      <line class="scope-tick-svg" :x1="geom.x - geom.r - 2" :y1="geom.y" :x2="geom.x - geom.r - geom.len - 2" :y2="geom.y" />
      <line class="scope-tick-svg" :x1="geom.x + geom.r + 2" :y1="geom.y" :x2="geom.x + geom.r + geom.len + 2" :y2="geom.y" />
      <g :transform="`translate(${geom.sx}, ${geom.sy})`">
        <text class="scope-scale-text" :x="scalePx / 2" y="-9">{{ sample.scaleUm }} µm</text>
        <line class="scope-scale-line" x1="0" y1="0" :x2="scalePx" y2="0" />
        <line class="scope-scale-line" x1="0" y1="-5" x2="0" y2="5" />
        <line class="scope-scale-line" :x1="scalePx" y1="-5" :x2="scalePx" y2="5" />
      </g>
    </svg>

    <aside class="scope-card" aria-live="polite" data-scope-card>
      <p class="scope-kicker">
        Sample {{ nStr }} / {{ totalStr }} · {{ uv ? 'Fluorescence' : 'Brightfield' }}
      </p>
      <h2 class="scope-title">{{ sample.title }}</h2>
      <dl class="scope-meta">
        <div><dt>sample</dt><dd>{{ sample.cell }}</dd></div>
        <div><dt>channel</dt><dd>{{ sample.marker }}</dd></div>
        <div><dt>objective</dt><dd>{{ sample.objective }} · field {{ sample.field }}</dd></div>
      </dl>
      <p class="scope-tip">{{ coarse ? 'Tap the field to switch to the next sample.' : 'Click the field to switch to the next sample.' }}</p>
    </aside>

    <div class="scope-bar" role="group" aria-label="Sample controls" data-scope-bar>
      <button type="button" class="scope-btn" data-scope-prev aria-label="Previous sample" @click="emit('prev')">
        <ChevronLeft :size="18" :stroke-width="2.2" aria-hidden="true" />
        <span>Prev</span>
      </button>
      <span class="scope-count" aria-live="polite">{{ nStr }} / {{ totalStr }}</span>
      <button type="button" class="scope-btn" data-scope-next aria-label="Next sample" @click="emit('next')">
        <span>Next</span>
        <ChevronRight :size="18" :stroke-width="2.2" aria-hidden="true" />
      </button>
      <button type="button" class="scope-btn scope-btn--dossier" data-scope-dossier @click="emit('dossier')">
        <FileText :size="16" :stroke-width="1.9" aria-hidden="true" />
        <span>Dossier</span>
      </button>
    </div>
  </div>
</template>
