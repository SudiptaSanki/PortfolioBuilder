<script setup>
// Hero section (#work): the tilted 3D concave plate carousel on a full-viewport
// museum-white stage. Vertical scrolling is never intercepted — the page flows
// straight on to the Selected Works ledger. Horizontal wheel / Shift + wheel,
// drag, touch swipe, arrow keys and the two round buttons turn the plates.
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
import PlateCarousel from './PlateCarousel.vue'
import { PLATES } from '../data/plates.js'
import { createAtmosphere } from '../three/atmosphere.js'

const props = defineProps({
  active: { type: Boolean, default: false },
  ready: { type: Boolean, default: false },
  reduced: { type: Boolean, default: false },
})
const emit = defineEmits(['change', 'open'])

const rootRef = ref(null)
const canvasRef = ref(null)
const carouselRef = ref(null)
const activeIndex = ref(0)
const hintGone = ref(false)
const atmoOk = ref(true)
const atmoState = ref('pending')
const inView = ref(true)
let atmo = null
let io = null

const activePlate = computed(() => PLATES[activeIndex.value] || PLATES[0])
const total = String(PLATES.length).padStart(2, '0')

function onCarouselChange(i) {
  activeIndex.value = i
  emit('change', i)
  if (atmo && atmo.ok) atmo.setProgress(i / Math.max(1, PLATES.length - 1))
}

function onInteract() {
  hintGone.value = true
}

function openActive() {
  emit('open', activePlate.value.slug)
}

function step(dir) {
  if (carouselRef.value) carouselRef.value.stepBy(dir)
}

onMounted(async () => {
  await nextTick()
  try {
    const prefersReduced =
      props.reduced ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    atmo = createAtmosphere({ canvas: canvasRef.value, reducedMotion: prefersReduced })
  } catch (err) {
    atmo = { ok: false, error: String(err && err.message) }
  }
  if (atmo && atmo.ok) {
    atmoOk.value = true
    atmoState.value = atmo.software ? 'software' : 'gpu'
    atmo.setVisible(true)
    atmo.setProgress(0)
  } else {
    atmoOk.value = false
    atmoState.value = 'fallback'
  }
  // Pause the gallery light whenever the hero leaves the viewport.
  if (typeof IntersectionObserver !== 'undefined' && rootRef.value) {
    io = new IntersectionObserver(
      (entries) => {
        const e = entries[0]
        inView.value = !!e && e.isIntersecting
        if (atmo && atmo.ok) atmo.setVisible(inView.value)
      },
      { rootMargin: '0px', threshold: 0.02 }
    )
    io.observe(rootRef.value)
  }
  if (typeof window !== 'undefined') {
    window.__mv = window.__mv || {}
    window.__mv.atmosphere = atmo
    window.__mv.carousel = carouselRef.value ? carouselRef.value.debug() : null
  }
})

onBeforeUnmount(() => {
  if (io) io.disconnect()
  if (atmo && atmo.dispose) atmo.dispose()
  atmo = null
  if (typeof window !== 'undefined' && window.__mv) {
    window.__mv.atmosphere = null
    window.__mv.carousel = null
  }
})

watch(
  () => props.reduced,
  (v) => {
    if (atmo && atmo.ok) atmo.setReduced(v)
  }
)
</script>

<template>
  <section
    id="work"
    ref="rootRef"
    class="hero-section"
    data-section="work"
    aria-label="Selected work, plate carousel"
  >
    <h1 class="sr-only">Maison Varel, art direction and still-life photography, Antwerp</h1>

    <div class="atmosphere" :class="{ 'is-fallback': !atmoOk }" aria-hidden="true">
      <canvas ref="canvasRef" class="atmosphere-canvas"></canvas>
    </div>

    <div class="hero-stage" :class="{ 'is-ready': ready }">
      <p class="turn-hint" :class="{ 'is-gone': hintGone }" aria-hidden="true">
        <span class="hint-fine">Drag, or use the arrow keys, to turn the plates</span>
        <span class="hint-coarse">Swipe the plates to turn, or scroll on</span>
      </p>

      <PlateCarousel
        ref="carouselRef"
        :plates="PLATES"
        :reduced="reduced"
        :ready="ready"
        :active="active"
        @change="onCarouselChange"
        @open="(slug) => emit('open', slug)"
        @interact="onInteract"
      />

      <div class="plate-caption" aria-live="polite">
        <Transition name="cap" mode="out-in">
          <div class="caption-text" :key="activePlate.slug">
            <p class="caption-title">{{ activePlate.title }}</p>
            <p class="caption-meta">
              <span>{{ activePlate.discipline }}</span>
              <span class="tabular">{{ activePlate.year }}</span>
            </p>
          </div>
        </Transition>
        <button type="button" class="caption-open" @click="openActive">Open case study</button>
      </div>

      <div class="hero-controls">
        <button type="button" class="round-btn" aria-label="Previous plate" @click="step(-1)">
          <ArrowLeft :size="17" :stroke-width="1.5" aria-hidden="true" />
        </button>
        <p class="hero-counter tabular" aria-hidden="true">{{ activePlate.no }} / {{ total }}</p>
        <button type="button" class="round-btn" aria-label="Next plate" @click="step(1)">
          <ArrowRight :size="17" :stroke-width="1.5" aria-hidden="true" />
        </button>
      </div>

      <a class="scroll-cue" href="#index">
        <span class="scroll-cue-label">Scroll to explore</span>
        <span class="scroll-cue-rule" aria-hidden="true"></span>
      </a>
    </div>
  </section>
</template>
