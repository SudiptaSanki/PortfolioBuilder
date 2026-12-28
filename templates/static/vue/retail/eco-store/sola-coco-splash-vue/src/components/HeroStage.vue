<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import { createSolacocoHero } from '../three/solacoco.js'
import { FLAVORS, FLAVOR_BY_ID } from '../data/catalog.js'
import CanArt from './CanArt.vue'

const props = defineProps({
  flavor: { type: String, default: 'raw' },
})
const emit = defineEmits(['ready', 'select'])

const stageEl = ref(null)
const canvasEl = ref(null)
const fallback = ref(false)
let engine = null

function select(id) {
  emit('select', id)
}

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  try {
    const res = createSolacocoHero({
      canvas: canvasEl.value,
      stageEl: stageEl.value,
      reducedMotion: reduced,
      initialFlavor: props.flavor,
    })
    if (!res || !res.api) {
      fallback.value = true
      emit('ready', null)
      return
    }
    engine = res
    window.__solacoco = res.api
    window.__solacocoReady = true
    emit('ready', res.api)
  } catch (err) {
    console.warn('[solacoco] WebGL stage unavailable, showing static fallback.', err)
    fallback.value = true
    emit('ready', null)
  }
})

onBeforeUnmount(() => {
  if (engine) engine.dispose()
  if (window.__solacoco) delete window.__solacoco
  window.__solacocoReady = false
})
</script>

<template>
  <section id="top" ref="stageEl" class="hero" aria-labelledby="hero-title">
    <div class="hero__backdrop" aria-hidden="true">
      <span class="hero__sun"></span>
      <span class="hero__halo"></span>
    </div>

    <canvas
      ref="canvasEl"
      class="hero__canvas"
      role="img"
      aria-label="Interactive 3D can of Sola Coco cold-pressed green coconut water, ringed by electric-cyan splash ribbons and floating droplets. The flavor buttons below change the can's label."
    ></canvas>

    <div v-if="fallback" class="hero__fallback" aria-hidden="true">
      <CanArt :flavor="FLAVOR_BY_ID[flavor]" :static="true" />
      <p class="hero__fallback-note">The 3D can could not start in this browser, so here is the label instead.</p>
    </div>

    <div class="hero__copy wrap">
      <h1 id="hero-title" class="hero__title">Sola Coco</h1>
      <p class="hero__line">Pressed green coconuts. Nothing else.</p>
      <a class="link-quiet hero__cue" href="#flavors">
        Explore flavors
        <ChevronDown :size="16" :stroke-width="1.9" aria-hidden="true" />
      </a>
    </div>

    <div class="hero__switch" role="group" aria-label="Choose a flavor for the 3D can">
      <button
        v-for="f in FLAVORS"
        :key="f.id"
        type="button"
        class="flavor-pick"
        :class="{ 'is-active': flavor === f.id }"
        :aria-pressed="flavor === f.id ? 'true' : 'false'"
        :data-flavor="f.id"
        :style="{ '--dot': f.accent }"
        @click="select(f.id)"
      >
        <span class="flavor-pick__dot" aria-hidden="true"></span>
        {{ f.name }}
      </button>
    </div>
  </section>
</template>
