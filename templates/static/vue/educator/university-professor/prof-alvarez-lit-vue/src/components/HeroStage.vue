<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { PHOTOS } from '../data/photos'
import { useReducedMotion } from '../composables/useReducedMotion'
import { useAudio } from '../composables/useAudio'
import cutUrl from '../assets/alvarez-typewriter.webp'

const { reduced } = useReducedMotion()
const { playPage } = useAudio()

const stage = ref(null)
const mx = ref(0)
const my = ref(0)
const sy = ref(0)
let rafScroll = null

function onMove(e) {
  if (reduced.value || e.pointerType === 'touch' || !stage.value) return
  const r = stage.value.getBoundingClientRect()
  if (!r.width || !r.height) return
  mx.value = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2))
  my.value = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2))
}

function onLeave() {
  mx.value = 0
  my.value = 0
}

function updateScroll() {
  rafScroll = null
  const vh = window.innerHeight || 800
  sy.value = Math.max(0, Math.min(1.25, window.scrollY / vh))
}

function onScroll() {
  if (rafScroll) return
  rafScroll = requestAnimationFrame(updateScroll)
}

// Z-depth → parallax multipliers: far planes drift opposite and slowly,
// nearer planes follow the pointer and rise against the scroll.
const l1Style = computed(() => {
  if (reduced.value) return {}
  return {
    transform: `translate3d(${(mx.value * -9).toFixed(2)}px, ${(my.value * -5 + sy.value * 54).toFixed(2)}px, 0) scale(1.04)`,
  }
})
const l2Style = computed(() => {
  if (reduced.value) return {}
  return {
    transform: `translate3d(${(mx.value * -5).toFixed(2)}px, ${(my.value * -3 + sy.value * 28).toFixed(2)}px, 0)`,
  }
})
const l3Style = computed(() => {
  if (reduced.value) return {}
  return {
    transform: `translate3d(${(mx.value * 4).toFixed(2)}px, ${(my.value * 2.5 - sy.value * 10).toFixed(2)}px, 0)`,
  }
})
const l4Style = computed(() => {
  if (reduced.value) return {}
  return {
    transform: `translate3d(${(mx.value * 16).toFixed(2)}px, ${(my.value * 9 - sy.value * 22).toFixed(2)}px, 0) rotate(${(mx.value * 1.6).toFixed(2)}deg)`,
  }
})

onMounted(() => {
  updateScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  if (rafScroll) cancelAnimationFrame(rafScroll)
})
</script>

<template>
  <section
    ref="stage"
    class="hero"
    aria-labelledby="hero-title"
    @pointermove="onMove"
    @pointerleave="onLeave"
  >
    <div class="hero-planes" aria-hidden="false">
      <!-- L1 · Z −180 · real Pexels library photograph, left-bleed vertical panorama -->
      <div class="plane plane-l1" data-depth="-180" :style="l1Style">
        <div class="hero-glow"></div>
        <figure class="panorama">
          <img
            :src="PHOTOS.heroLibrary"
            alt="Archive stacks and a rolling ladder in a dim historic library"
            width="1600"
            height="1064"
            fetchpriority="high"
            decoding="async"
          />
          <span class="pan-wash"></span>
          <span class="pan-rule"></span>
        </figure>
        <p class="pan-folio">Plate 01 — Archive stacks, Old Library Court</p>
        <p class="pan-caption" aria-hidden="true">Fig. L1 · Old Library Court · photographic plate · Pexels 38796476</p>
      </div>

      <!-- L2 · Z −90 · editorial margin rule, 12-col grid, ruler ticks and film grain -->
      <div class="plane plane-l2" data-depth="-90" :style="l2Style" aria-hidden="true">
        <div class="hud-grid"></div>
        <div class="hud-margin"></div>
        <div class="hud-ticks"></div>
        <span class="hud-crop c1"></span>
        <span class="hud-crop c2"></span>
        <span class="hud-crop c3"></span>
        <span class="hud-crop c4"></span>
        <span class="hud-rule-h"></span>
        <span class="hud-tag tr">Vol. XII · Folio 01 · 2026–27</span>
        <span class="hud-tag br">Optical margin · 12 col · Baseline 72</span>
        <div class="grain"></div>
      </div>

      <!-- L3 · Z +40 · bold right-aligned editorial display typography -->
      <div class="plane plane-l3" data-depth="40" :style="l3Style">
        <div class="hero-copy">
          <p class="hero-kicker">Calderbridge University · Faculty of Humanities</p>
          <h1 id="hero-title" class="hero-title">
            <span class="t1">ALVAREZ</span>
            <span class="t2"><i>·</i> LIT</span>
          </h1>
          <p class="hero-role">Chair of Comparative Literature &amp; Philosophy</p>
          <p class="hero-stand">
            Sentences are small architectures for attention. Here we read them slowly — across
            languages, centuries, and the seam between the page and the world.
          </p>
          <div class="hero-cta">
            <a class="btn btn-primary" href="#/seminars" @click="playPage">
              Explore the seminars <span class="arr" aria-hidden="true">→</span>
            </a>
            <a class="btn btn-ghost" href="#/scansion" @click="playPage">Open the Scansion Lab</a>
          </div>
          <p class="hero-meta">
            <span>Spring term 2027</span>
            <span>12 seminars</span>
            <span>4 fields</span>
            <span>One open desk</span>
          </p>
        </div>
      </div>

      <!-- L4 · Z +145 · rembg transparent cut-out of a vintage mechanical typewriter -->
      <div class="plane plane-l4" data-depth="145" :style="l4Style">
        <div class="cut-wrap">
          <span class="cut-halo" aria-hidden="true"></span>
          <div class="cut-frame">
            <img
              class="cut-img"
              :src="cutUrl"
              alt="Cut-out of a vintage Continental mechanical typewriter with round keys"
              width="1000"
              height="1042"
              decoding="async"
            />
          </div>
          <p class="cut-cap"><b>Fig. L4</b> — Continental portable, c. 1957<br />rembg cut-out · pointer tilt &amp; scroll parallax</p>
        </div>
      </div>
    </div>
  </section>
</template>
