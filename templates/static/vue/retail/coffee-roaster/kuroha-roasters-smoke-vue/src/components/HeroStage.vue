<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import heroPhoto from '../assets/img/hero.webp'
import { BRAND } from '../data/site.js'
import { mountSmoke } from '../three/smoke.js'
import { openBooking } from '../lib/ui.js'
import { registerDebug } from '../lib/debug.js'

const canvasEl = ref(null)
let smoke = null
let unreg = null

onMounted(() => {
  smoke = mountSmoke(canvasEl.value)
  unreg = registerDebug('smoke', () => ({
    smoke: smoke ? smoke.snapshot() : null,
  }))
  if (typeof window !== 'undefined') {
    if (!window.__kuroha) window.__kuroha = {}
    window.__kuroha.smokeProbe = () => (smoke ? smoke.probe() : null)
  }
})

onBeforeUnmount(() => {
  if (unreg) unreg()
  if (smoke) smoke.destroy()
  smoke = null
  if (typeof window !== 'undefined' && window.__kuroha) delete window.__kuroha.smokeProbe
})
</script>

<template>
  <section id="top" class="hero" aria-labelledby="hero-title">
    <div class="hero__stage">
      <img
        class="hero__photo"
        :src="heroPhoto"
        alt="Golden espresso streaming from a bottomless portafilter into a steel jug on a sunlit espresso machine, with steam rising against a dark bar."
        width="2400"
        height="1350"
        fetchpriority="high"
        decoding="async"
      />
      <div class="hero__scrim" aria-hidden="true"></div>
      <div class="hero__fallback" aria-hidden="true"></div>
      <canvas ref="canvasEl" class="hero__smoke" aria-hidden="true"></canvas>

      <div class="hero__copy">
        <p class="hero__jp" lang="ja">{{ BRAND.jp }}</p>
        <h1 id="hero-title" class="hero__title">{{ BRAND.headline }}</h1>
        <p class="hero__lede">
          Single-origin beans roasted in Fitzroy every Tuesday and Friday, then poured across our nine-seat bar by
          the cup.
        </p>
        <div class="hero__cta">
          <button class="btn btn--copper hero__btn" type="button" v-magnet="[0.22, 6]" @click="openBooking">
            Book a tasting
          </button>
        </div>
      </div>

      <a class="hero__cue" href="#roasts" aria-label="Scroll to the roasts">
        <span>Scroll</span>
        <ChevronDown :size="18" :stroke-width="1.75" />
      </a>
    </div>
  </section>
</template>
