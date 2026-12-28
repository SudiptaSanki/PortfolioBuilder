<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { createStudio } from '../three/studio.js'

const props = defineProps({
  glaze: { type: String, default: 'celadon' },
})

const stageEl = ref(null)
const canvasEl = ref(null)
const fallback = ref(false)

let api = null
let ticking = false

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

// Scroll drives two things on the fixed stage:
//   1. orbit progress 0 → 1 as the hero scrolls into Section 01 — The Glaze Study
//   2. a calm fade-out across the tail of the study as the Edition Index arrives
function updateScroll() {
  ticking = false
  const vh = window.innerHeight
  const y = window.scrollY || window.pageYOffset || 0
  const glazeEl = document.getElementById('glaze')
  const glazeTop = glazeEl ? glazeEl.offsetTop : vh
  const glazeH = glazeEl ? glazeEl.offsetHeight : vh

  if (api) {
    const p = Math.min(1, Math.max(0, y / Math.max(1, glazeTop)))
    api.setOrbit(p)
  }

  const f0 = glazeTop + glazeH * 0.55
  const f1 = glazeTop + glazeH * 0.98
  const fade = 1 - smooth(f0, f1, y)
  const active = fade > 0.05
  if (api) api.setActive(active)
  if (stageEl.value) {
    stageEl.value.style.opacity = fade.toFixed(3)
    stageEl.value.classList.toggle('is-active', active)
    stageEl.value.classList.toggle('is-hidden', !active)
  }
}

function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(updateScroll)
}

function onResize() {
  onScroll()
}

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  try {
    api = createStudio({ canvas: canvasEl.value, reducedMotion: reduced })
    if (props.glaze !== 'celadon') api.setGlaze(props.glaze, { immediate: true })
  } catch (err) {
    fallback.value = true
    stageEl.value?.setAttribute('data-webgl', 'off')
    console.warn('Hana Sato Studio: WebGL unavailable, showing static vessel.', err)
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
  updateScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
  api?.dispose()
  api = null
})

watch(
  () => props.glaze,
  (id) => {
    api?.setGlaze(id)
  }
)
</script>

<template>
  <div ref="stageEl" class="stage is-active" :data-webgl="fallback ? 'off' : 'on'">
    <canvas
      ref="canvasEl"
      class="stage__canvas"
      role="img"
      aria-label="A hand-thrown chawan tea bowl with a companion yunomi cup, glazed in pale celadon and turning slowly under soft studio light. Drag to turn the vessels."
    ></canvas>

    <div v-if="fallback" class="stage__fallback" aria-hidden="true">
      <svg viewBox="0 0 520 280" fill="none">
        <path d="M80 118 C96 196 160 232 260 234 C360 234 424 196 440 118" stroke="#ECEAE2" stroke-opacity=".55" stroke-width="1.2" />
        <path d="M80 118 C130 100 206 92 260 92 C314 92 390 100 440 118" stroke="#ECEAE2" stroke-opacity=".55" stroke-width="1.2" />
        <path d="M196 234 L202 252 C206 262 314 262 318 252 L324 234" stroke="#ECEAE2" stroke-opacity=".55" stroke-width="1.2" />
        <path d="M120 116 C160 134 214 142 260 142 C306 142 360 134 400 116" stroke="#B85A44" stroke-width="1.4" />
        <path d="M392 100 C398 60 372 44 388 14" stroke="#ECEAE2" stroke-opacity=".3" stroke-width="1" />
      </svg>
      <span>Quiet Clay · static view</span>
    </div>

    <div class="stage__vignette" aria-hidden="true"></div>
  </div>
</template>
