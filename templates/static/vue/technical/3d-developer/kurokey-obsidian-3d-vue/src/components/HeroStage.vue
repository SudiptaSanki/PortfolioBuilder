<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import { createKurokeyHero } from '../three/kurokey.js'

const emit = defineEmits(['ready'])

const stageEl = ref(null)
const canvasEl = ref(null)
const fallback = ref(false)
let engine = null

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  try {
    const res = createKurokeyHero({
      canvas: canvasEl.value,
      stageEl: stageEl.value,
      reducedMotion: reduced,
    })
    if (!res || !res.api) {
      fallback.value = true
      emit('ready', null)
      return
    }
    engine = res
    window.__kurokey = res.api
    window.__kurokeyReady = true
    emit('ready', res.api)
  } catch (err) {
    console.warn('[kurokey] WebGL stage unavailable, showing static fallback.', err)
    fallback.value = true
    emit('ready', null)
  }
})

onBeforeUnmount(() => {
  if (engine) engine.dispose()
  if (window.__kurokey) delete window.__kurokey
  window.__kurokeyReady = false
})
</script>

<template>
  <section id="top" ref="stageEl" class="hero" aria-labelledby="hero-title">
    <div class="hero__backdrop" aria-hidden="true"></div>

    <canvas
      ref="canvasEl"
      class="hero__canvas"
      role="img"
      aria-label="Interactive 3D model of the K65 Obsidian keyboard. Click any keycap, or type on your own keyboard, to press it."
    ></canvas>

    <div v-if="fallback" class="hero__fallback" aria-hidden="true">
      <svg viewBox="0 0 600 200" class="hero__fallback-svg">
        <g fill="none" stroke="rgba(56,189,248,0.55)" stroke-width="1.4">
          <rect x="20" y="24" width="560" height="152" rx="16" fill="rgba(20,22,28,0.9)" />
          <g fill="rgba(31,36,48,0.95)" stroke="rgba(241,243,247,0.22)">
            <rect v-for="i in 12" :key="'a' + i" :x="44 + (i - 1) * 28" y="44" width="22" height="22" rx="4" />
            <rect v-for="i in 10" :key="'b' + i" :x="58 + (i - 1) * 28" y="74" width="22" height="22" rx="4" />
            <rect v-for="i in 9" :key="'c' + i" :x="74 + (i - 1) * 28" y="104" width="22" height="22" rx="4" />
            <rect x="44" y="134" width="44" height="22" rx="4" />
            <rect x="94" y="134" width="160" height="22" rx="4" />
            <rect x="260" y="134" width="44" height="22" rx="4" />
            <rect x="310" y="134" width="44" height="22" rx="4" />
            <rect x="360" y="134" width="44" height="22" rx="4" />
            <rect x="410" y="74" width="32" height="22" rx="4" />
            <rect x="448" y="74" width="32" height="22" rx="4" />
            <rect x="486" y="74" width="70" height="82" rx="4" />
          </g>
        </g>
      </svg>
      <p class="hero__fallback-note">3D preview unavailable in this browser — showing a static layout.</p>
    </div>

    <div class="hero__scrim" aria-hidden="true"></div>

    <div class="hero__copy wrap">
      <h1 id="hero-title" class="hero__title">KuroKey</h1>
      <p class="hero__line">Machined aluminum and smoked-glass boards.</p>
      <a class="link-quiet hero__cue" href="#editions">
        Explore build
        <ChevronDown :size="16" :stroke-width="1.8" aria-hidden="true" />
      </a>
    </div>
  </section>
</template>
