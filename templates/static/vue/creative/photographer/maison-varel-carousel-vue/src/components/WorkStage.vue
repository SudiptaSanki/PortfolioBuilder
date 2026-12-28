<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-vue-next'
import SiteHeader from './SiteHeader.vue'
import PlateCarousel from './PlateCarousel.vue'
import { PLATES } from '../data/plates.js'
import { SITE } from '../data/site.js'
import { createAtmosphere } from '../three/atmosphere.js'

const props = defineProps({
  active: { type: Boolean, default: false },
  ready: { type: Boolean, default: false },
  reduced: { type: Boolean, default: false },
})
const emit = defineEmits(['change', 'open'])

const canvasRef = ref(null)
const carouselRef = ref(null)
const activeIndex = ref(0)
const hintGone = ref(false)
const atmoOk = ref(true)
const atmoState = ref('pending')
let atmo = null

const activePlate = computed(() => PLATES[activeIndex.value] || PLATES[0])
const total = String(PLATES.length).padStart(2, '0')
const year = new Date().getFullYear()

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
    atmo.setVisible(props.active)
    atmo.setProgress(0)
  } else {
    atmoOk.value = false
    atmoState.value = 'fallback'
  }
  if (typeof window !== 'undefined') {
    window.__mv = window.__mv || {}
    window.__mv.atmosphere = atmo
    window.__mv.carousel = carouselRef.value ? carouselRef.value.debug() : null
  }
})

onBeforeUnmount(() => {
  if (atmo && atmo.dispose) atmo.dispose()
  atmo = null
  if (typeof window !== 'undefined' && window.__mv) {
    window.__mv.atmosphere = null
    window.__mv.carousel = null
  }
})

watch(
  () => props.active,
  (v) => {
    if (atmo && atmo.ok) atmo.setVisible(v)
  }
)
watch(
  () => props.reduced,
  (v) => {
    if (atmo && atmo.ok) atmo.setReduced(v)
  }
)
</script>

<template>
  <div class="work-view" :class="{ 'is-ready': ready }">
    <h1 class="sr-only">Maison Varel — art direction and still-life photography, selected works</h1>

    <SiteHeader active="work" />

    <main class="work-main">
      <div class="atmosphere" :class="{ 'is-fallback': !atmoOk }" aria-hidden="true">
        <canvas ref="canvasRef" class="atmosphere-canvas"></canvas>
      </div>

      <p class="turn-hint" :class="{ 'is-gone': hintGone }" aria-hidden="true">
        <span class="hint-fine">Drag, scroll or use ← → to turn the plates</span>
        <span class="hint-coarse">Swipe to turn the plates</span>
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
        <button type="button" class="caption-open" @click="openActive">
          <span>Open case study</span>
          <ArrowUpRight :size="14" :stroke-width="1.5" aria-hidden="true" />
        </button>
      </div>
    </main>

    <footer class="site-foot">
      <div class="foot-left">
        <p class="foot-copy">© <span class="tabular">{{ year }}</span> Maison Varel</p>
        <p class="foot-sub">Antwerp, Belgium</p>
      </div>

      <div class="foot-controls" role="group" aria-label="Carousel controls">
        <button type="button" class="round-btn" aria-label="Previous plate" @click="step(-1)">
          <ArrowLeft :size="17" :stroke-width="1.5" aria-hidden="true" />
        </button>
        <p class="foot-counter tabular" aria-hidden="true">{{ activePlate.no }} / {{ total }}</p>
        <button type="button" class="round-btn" aria-label="Next plate" @click="step(1)">
          <ArrowRight :size="17" :stroke-width="1.5" aria-hidden="true" />
        </button>
      </div>

      <div class="foot-right">
        <a class="foot-link" :href="`mailto:${SITE.email}`">{{ SITE.email }}</a>
        <p class="foot-socials">
          <a
            v-for="s in SITE.socials"
            :key="s.label"
            class="foot-link"
            :href="s.href"
            target="_blank"
            rel="noopener noreferrer"
            >{{ s.label }}</a
          >
        </p>
      </div>
    </footer>
  </div>
</template>
