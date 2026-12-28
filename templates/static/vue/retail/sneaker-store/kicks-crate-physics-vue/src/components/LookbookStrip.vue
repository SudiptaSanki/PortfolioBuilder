<script setup>
// 03 · Lookbook highlights — horizontal scroll-snap strip of five poster plates.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { LOOKBOOK } from '../data/merch.js'
import LookArt from './LookArt.vue'

const strip = ref(null)
const index = ref(0)
const atStart = ref(true)
const atEnd = ref(false)

const counter = computed(() => `${String(index.value + 1).padStart(2, '0')} / ${String(LOOKBOOK.length).padStart(2, '0')}`)

function reduced() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function step(dir) {
  const el = strip.value
  if (!el) return
  const card = el.querySelector('.look')
  const w = card ? card.getBoundingClientRect().width + 20 : 360
  el.scrollBy({ left: dir * w, behavior: reduced() ? 'auto' : 'smooth' })
}

function onScroll() {
  const el = strip.value
  if (!el) return
  const max = el.scrollWidth - el.clientWidth
  atStart.value = el.scrollLeft <= 4
  atEnd.value = el.scrollLeft >= max - 4
  const card = el.querySelector('.look')
  const w = card ? card.getBoundingClientRect().width + 20 : 360
  index.value = Math.min(LOOKBOOK.length - 1, Math.max(0, Math.round(el.scrollLeft / w)))
}

onMounted(() => {
  onScroll()
  strip.value?.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})
onBeforeUnmount(() => {
  strip.value?.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})
</script>

<template>
  <section id="lookbook" class="sec sec--lookbook" aria-labelledby="lookbook-title">
    <div class="sec__wrap">
      <header class="sec__head sec__head--row">
        <div>
          <p class="eyebrow"><span>03</span> LOOKBOOK HIGHLIGHTS</p>
          <h2 id="lookbook-title" class="sec__title">WORN AT<br />THE STOP.</h2>
        </div>
        <div class="lookbook__nav">
          <p class="sec__lede sec__lede--narrow">
            Five plates from the autumn cut. Every piece in them went on a table first.
          </p>
          <div class="lookbook__arrows">
            <span class="lookbook__counter" aria-live="polite">{{ counter }}</span>
            <button type="button" class="arrow" aria-label="Previous look" :disabled="atStart" @click="step(-1)">←</button>
            <button type="button" class="arrow" aria-label="Next look" :disabled="atEnd" @click="step(1)">→</button>
          </div>
        </div>
      </header>

      <div ref="strip" class="strip" tabindex="0" aria-label="Lookbook plates, scroll horizontally">
        <article v-for="l in LOOKBOOK" :key="l.code" class="look" :style="{ '--accent': l.accent }">
          <div class="look__plate">
            <LookArt :kind="l.art" />
          </div>
          <div class="look__meta">
            <span class="look__code">{{ l.code }} · {{ l.city }}</span>
            <h3 class="look__title">{{ l.title }}</h3>
            <p class="look__line">{{ l.line }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
