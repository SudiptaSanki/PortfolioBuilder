<script setup>
// Full-bleed Editorial Case Study Sheet.
// Opens as a fixed, scrollable paper sheet over the gallery: gentle scale +
// opacity enter from centre (320 ms ease-out), faster exit (180 ms ease-out).
// Escape closes, Tab is trapped, ArrowLeft / ArrowRight step between plates,
// overscroll stays inside the sheet. Content changes in place when stepping so
// the transition never restarts and scroll returns to the top.
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
import SheetBar from './SheetBar.vue'
import { PLATES } from '../data/plates.js'
import { useFocusTrap } from '../composables/useFocusTrap.js'

const props = defineProps({
  plate: { type: Object, default: null },
  base: { type: String, default: 'work' },
})
const emit = defineEmits(['close', 'step'])

const sheetRef = ref(null)
const viewPlate = ref(props.plate)

const total = String(PLATES.length).padStart(2, '0')
const titleId = computed(() => `case-title-${viewPlate.value ? viewPlate.value.slug : 'plate'}`)

const idx = computed(() => {
  if (!viewPlate.value) return 0
  return Math.max(0, PLATES.findIndex((p) => p.slug === viewPlate.value.slug))
})
const prev = computed(() => PLATES[(idx.value - 1 + PLATES.length) % PLATES.length])
const next = computed(() => PLATES[(idx.value + 1) % PLATES.length])

const meta = computed(() => {
  const p = viewPlate.value
  if (!p) return []
  return [
    { label: 'Year', value: String(p.year), tabular: true },
    { label: 'Discipline', value: p.discipline },
    { label: 'Client', value: p.client },
    { label: 'Location', value: p.location },
    { label: 'Role', value: p.role },
    { label: 'Edition', value: p.edition, tabular: true },
    { label: 'Print', value: p.print, tabular: true },
  ]
})

useFocusTrap(sheetRef, { onEscape: () => emit('close') })

function onKeydown(e) {
  if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return
  const t = e.target
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    emit('step', 1)
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    emit('step', -1)
  }
}

watch(
  () => props.plate,
  (p) => {
    if (!p) return
    viewPlate.value = p
    const root = sheetRef.value
    if (root) root.scrollTop = 0
  }
)

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div
    v-if="viewPlate"
    ref="sheetRef"
    class="sheet case-sheet"
    role="dialog"
    aria-modal="true"
    :aria-labelledby="titleId"
    tabindex="-1"
  >
    <SheetBar
      :label="`Plate ${viewPlate.no} / ${total}`"
      :context="base === 'index' ? 'Index' : 'Work'"
      close-label="Close case study"
      @close="emit('close')"
    />

    <article class="case-article">
      <figure class="case-hero">
        <img
          :src="viewPlate.image"
          :alt="viewPlate.alt"
          :style="{ objectPosition: viewPlate.heroPosition }"
          draggable="false"
        />
      </figure>

      <div class="case-wrap">
        <header class="case-head">
          <p class="case-kicker">
            <span class="tabular">Plate {{ viewPlate.no }}</span>
            <span class="case-kicker-rule" aria-hidden="true"></span>
            <span>{{ viewPlate.discipline }}</span>
          </p>
          <h2 :id="titleId" class="case-title">{{ viewPlate.title }}</h2>
          <p class="case-summary">{{ viewPlate.summary }}</p>
        </header>

        <div class="case-grid">
          <dl class="case-meta" aria-label="Plate details">
            <div v-for="row in meta" :key="row.label" class="meta-row">
              <dt>{{ row.label }}</dt>
              <dd :class="{ tabular: row.tabular }">{{ row.value }}</dd>
            </div>
          </dl>

          <div class="case-essay">
            <p class="case-lede">{{ viewPlate.lede }}</p>
            <p v-for="(para, i) in viewPlate.body" :key="i">{{ para }}</p>

            <h3 class="case-sub">Approach</h3>
            <ul class="case-approach">
              <li v-for="point in viewPlate.approach" :key="point">{{ point }}</li>
            </ul>

            <dl class="case-credits">
              <div v-for="c in viewPlate.credits" :key="c.label" class="credit-row">
                <dt>{{ c.label }}</dt>
                <dd>{{ c.value }}</dd>
              </div>
            </dl>

            <p class="case-credit-line">
              Photograph by {{ viewPlate.source.photographer }} (Pexels). Sample project content written for
              this portfolio template.
            </p>
          </div>
        </div>
      </div>

      <nav class="case-pager" aria-label="More plates">
        <button type="button" class="pager-btn pager-prev" @click="emit('step', -1)">
          <span class="pager-thumb" aria-hidden="true">
            <img :src="prev.image" alt="" :style="{ objectPosition: prev.cardPosition }" draggable="false" />
          </span>
          <span class="pager-copy">
            <span class="pager-label"><ArrowLeft :size="15" :stroke-width="1.5" aria-hidden="true" />Previous plate</span>
            <span class="pager-title">{{ prev.title }}</span>
            <span class="pager-meta tabular">{{ prev.no }} / {{ total }} · {{ prev.year }}</span>
          </span>
        </button>

        <button type="button" class="pager-btn pager-next" @click="emit('step', 1)">
          <span class="pager-copy pager-copy-right">
            <span class="pager-label">Next plate<ArrowRight :size="15" :stroke-width="1.5" aria-hidden="true" /></span>
            <span class="pager-title">{{ next.title }}</span>
            <span class="pager-meta tabular">{{ next.no }} / {{ total }} · {{ next.year }}</span>
          </span>
          <span class="pager-thumb" aria-hidden="true">
            <img :src="next.image" alt="" :style="{ objectPosition: next.cardPosition }" draggable="false" />
          </span>
        </button>
      </nav>
    </article>
  </div>
</template>
