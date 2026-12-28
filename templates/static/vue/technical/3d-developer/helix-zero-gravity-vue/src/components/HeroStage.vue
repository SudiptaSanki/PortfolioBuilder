<template>
  <section
    id="top"
    ref="heroEl"
    class="hero"
    :class="{ 'is-fallback': !supported }"
    aria-label="Helix 6 introduction"
  >
    <div v-if="supported" ref="stageEl" class="hero-stage" data-testid="helix-stage"></div>

    <div v-else class="hero-fallback" data-testid="webgl-fallback">
      <div class="hero-fallback__inner container">
        <p class="hero-fallback__note">
          The 3D helix needs WebGL. These are the same eight plates as a flat gallery.
        </p>
        <div class="hero-fallback__grid">
          <button
            v-for="(p, i) in projects"
            :key="p.id"
            type="button"
            class="hero-fallback__tile"
            @click="$emit('open', i)"
          >
            <span class="hero-fallback__art"><PlateArt :project="p" /></span>
            <span class="hero-fallback__meta">{{ p.index }}. {{ p.title }}</span>
          </button>
        </div>
      </div>
    </div>

    <div class="hero-overlay container">
      <div class="hero-copy">
        <p v-if="supported" class="hero-caption" data-testid="hero-caption">
          <span class="hero-caption__idx">Plate {{ current.index }}</span>
          <span class="hero-caption__slash">/</span>
          <span class="hero-caption__name">{{ current.title }}</span>
        </p>
        <h1 class="hero-title">Objects that fall, float and settle.</h1>
        <p class="hero-lede">
          Helix 6 is a six-person collective designing spatial interfaces, hardware and brand
          systems that respond to gravity, touch and time.
        </p>
        <div class="hero-actions">
          <a class="btn btn--primary" href="#work">See selected work</a>
          <a class="btn btn--ghost" href="#contact">Start an inquiry</a>
        </div>
      </div>
      <p v-if="supported" class="hero-scroll" aria-hidden="true">Scroll to turn the helix</p>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { isWebGLAvailable, createHelixStage } from '../three/helixStage.js'
import PlateArt from './PlateArt.vue'

const props = defineProps({
  projects: { type: Array, required: true },
  zeroG: { type: Boolean, default: false },
  filterIndexes: { type: Array, default: null },
  reducedMotion: { type: Boolean, default: false },
})
const emit = defineEmits(['open', 'focus'])

const heroEl = ref(null)
const stageEl = ref(null)
const supported = ref(true)
const focusIndex = ref(0)

const current = computed(() => props.projects[focusIndex.value] || props.projects[0])

let stage = null
let scrollHandler = null

function scrollProgress() {
  const el = heroEl.value
  if (!el) return 0
  const h = el.offsetHeight || window.innerHeight || 1
  return Math.min(1, Math.max(0, window.scrollY / h))
}

function initStage() {
  if (!stageEl.value) return
  if (!isWebGLAvailable()) {
    supported.value = false
    window.__helix6 = { isFallback: true, getState: () => null }
    return
  }
  try {
    stage = createHelixStage(stageEl.value, {
      projects: props.projects,
      reducedMotion: props.reducedMotion,
      onFocus: (i) => {
        focusIndex.value = i
        emit('focus', i)
      },
      onOpen: (i) => emit('open', i),
    })
    window.__helix6 = {
      isFallback: false,
      getState: () => (stage ? stage.getState() : null),
      focusPlate: (i) => stage && stage.focusPlate(i),
    }
    stage.setScroll(scrollProgress())
    if (props.zeroG) stage.setZeroG(true)
    if (props.filterIndexes) stage.setFilter(props.filterIndexes)
  } catch (err) {
    console.warn('Helix 6 WebGL stage unavailable', err)
    try {
      stage?.dispose()
    } catch {
      /* ignore */
    }
    stage = null
    supported.value = false
    window.__helix6 = { isFallback: true, getState: () => null }
  }
}

function focusPlate(i) {
  stage?.focusPlate(i)
}

onMounted(() => {
  initStage()
  scrollHandler = () => {
    if (stage) stage.setScroll(scrollProgress())
  }
  window.addEventListener('scroll', scrollHandler, { passive: true })
  window.addEventListener('resize', scrollHandler, { passive: true })
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (stage) stage.refreshTextures()
    })
  }
})

watch(
  () => props.zeroG,
  (v) => stage?.setZeroG(v),
)
watch(
  () => props.filterIndexes,
  (v) => stage?.setFilter(v),
)

onBeforeUnmount(() => {
  if (scrollHandler) {
    window.removeEventListener('scroll', scrollHandler)
    window.removeEventListener('resize', scrollHandler)
  }
  stage?.dispose()
  stage = null
  if (window.__helix6) delete window.__helix6
})

defineExpose({ focusPlate })
</script>
