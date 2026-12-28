<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import SiteHeader from './SiteHeader.vue'
import FilmStrip from './FilmStrip.vue'
import { filmFrames, vessel, heroBackdrop, studio } from '../data/archive.js'
import { useReducedMotion } from '../composables/useReducedMotion.js'

const heroEl = ref(null)
const reduced = useReducedMotion()

let raf = 0
let lastT = 0
let targetX = 0
let targetY = 0
let curX = 0
let curY = 0

const clamp = (v) => Math.max(-1, Math.min(1, v))

function apply() {
  const el = heroEl.value
  if (el) {
    el.style.setProperty('--px', curX.toFixed(4))
    el.style.setProperty('--py', curY.toFixed(4))
  }
}

function tick(now) {
  const dt = lastT ? Math.min(0.08, Math.max(0, (now - lastT) / 1000)) : 0.016
  lastT = now
  // Time-based exponential easing: converges in ~450 ms regardless of frame rate.
  const k = 1 - Math.exp(-dt * 11)
  curX += (targetX - curX) * k
  curY += (targetY - curY) * k
  apply()
  if (Math.abs(targetX - curX) > 0.002 || Math.abs(targetY - curY) > 0.002) {
    raf = requestAnimationFrame(tick)
  } else {
    curX = targetX
    curY = targetY
    apply()
    raf = 0
    lastT = 0
  }
}

function queue() {
  if (!raf) raf = requestAnimationFrame(tick)
}

function onMove(e) {
  if (e.pointerType && e.pointerType !== 'mouse') return
  if (reduced.value) return
  const el = heroEl.value
  if (!el) return
  const r = el.getBoundingClientRect()
  if (!r.width || !r.height) return
  targetX = clamp(((e.clientX - r.left) / r.width) * 2 - 1)
  targetY = clamp(((e.clientY - r.top) / r.height) * 2 - 1)
  queue()
}

function onLeave() {
  targetX = 0
  targetY = 0
  queue()
}

function onBlur() {
  onLeave()
}

onMounted(() => {
  if (reduced.value) return
  window.addEventListener('pointermove', onMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)
  window.addEventListener('blur', onBlur)
})

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onMove)
  document.documentElement.removeEventListener('pointerleave', onLeave)
  window.removeEventListener('blur', onBlur)
  if (raf) cancelAnimationFrame(raf)
})
</script>

<template>
  <section ref="heroEl" class="hero" aria-labelledby="hero-title">
    <SiteHeader />

    <div class="hero-backdrop-wrap" aria-hidden="true">
      <img
        class="hero-backdrop"
        :src="heroBackdrop.src"
        alt=""
        :width="heroBackdrop.width"
        :height="heroBackdrop.height"
        draggable="false"
        decoding="async"
      />
    </div>
    <div class="hero-shade" aria-hidden="true"></div>

    <div class="hero-band">
      <div class="band-row">
        <p class="band-meta">
          <span class="band-dot" aria-hidden="true"></span>
          Maren Holt — Ceramic Archive
        </p>
        <p class="band-meta band-meta--r">
          {{ studio.volume }} <em>/</em> {{ studio.years }}
        </p>
      </div>

      <h1 class="hero-title" id="hero-title">
        <span class="sr-only">Maren Holt — Emerald &amp; Chrome Ceramic Archive</span>
        <span class="hero-word" aria-hidden="true">
          <span>H</span><span>O</span><span>L</span><span>T</span>
        </span>
      </h1>
    </div>

    <div class="hero-stage-body">
      <div class="hero-copy">
        <p class="hero-eyebrow"><span class="eyebrow-rule" aria-hidden="true"></span>Emerald &amp; chrome glaze study</p>
        <p class="hero-headline"><span class="hl-a">Vessels for</span> <em>still rooms.</em></p>
        <p class="hero-sub">Stoneware, celadon and flame-glazed forms, thrown by hand on Refshaleøen.</p>
        <div class="hero-actions">
          <a class="btn btn--emerald" href="#archive">Explore six plates <span class="btn-ico" aria-hidden="true">↓</span></a>
          <a class="btn btn--chrome" :href="`mailto:${studio.email}`">Enquire</a>
        </div>
      </div>

      <div class="hero-film-zone">
        <FilmStrip :frames="filmFrames" />

        <div class="hero-vessel">
          <span class="vessel-plinth" aria-hidden="true"></span>
          <span class="vessel-float">
            <img
              :src="vessel.src"
              :alt="vessel.alt"
              :width="vessel.width"
              :height="vessel.height"
              draggable="false"
              fetchpriority="high"
            />
          </span>
          <span class="vessel-tag" aria-hidden="true">Emerald + chrome — 2026</span>
        </div>
      </div>
    </div>

    <div class="hero-foot">
      <span class="hero-foot-l">{{ studio.place }} — 55°41′N</span>
      <span class="hero-foot-c">Studio open for {{ studio.status }} commissions</span>
      <span class="hero-foot-r">Scroll <i aria-hidden="true">↓</i></span>
    </div>
  </section>
</template>
