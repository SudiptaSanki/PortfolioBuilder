<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import portrait from '../assets/hero-cutout.webp'

const emit = defineEmits(['to-films'])

const rootEl = ref(null)
const liveEl = ref(null)

let raf = 0
let tx = 0
let ty = 0
let reduce = false

function apply() {
  raf = 0
  const el = rootEl.value
  if (!el) return
  el.style.setProperty('--px', tx.toFixed(3))
  el.style.setProperty('--py', ty.toFixed(3))
  if (liveEl.value) {
    liveEl.value.textContent = `x ${Math.round(736 + tx * 118)} · y ${Math.round(430 + ty * 96)}`
  }
}

function onMove(e) {
  const el = rootEl.value
  if (!el) return
  const r = el.getBoundingClientRect()
  tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1))
  ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1))
  if (!raf) raf = requestAnimationFrame(apply)
}

function onLeave() {
  tx = 0
  ty = 0
  if (!raf) raf = requestAnimationFrame(apply)
}

onMounted(() => {
  reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) return
  const el = rootEl.value
  el.addEventListener('pointermove', onMove)
  el.addEventListener('pointerleave', onLeave)
})
onBeforeUnmount(() => {
  const el = rootEl.value
  if (el) {
    el.removeEventListener('pointermove', onMove)
    el.removeEventListener('pointerleave', onLeave)
  }
  if (raf) cancelAnimationFrame(raf)
})

function toFilms(e) {
  e.preventDefault()
  emit('to-films')
}
</script>

<template>
  <section id="top" ref="rootEl" class="hero" aria-label="Kenji Takahashi, introduction">
    <div class="hero__grain" aria-hidden="true"></div>

    <div class="hero__band">
      <!-- whisper-thin cyan tracking frame + corner ticks + tiny coordinates -->
      <div class="hero__frame" aria-hidden="true">
        <span class="hero__edge hero__edge--l"></span>
        <span class="hero__edge hero__edge--r"></span>
        <span class="hero__tick hero__tick--tl"></span>
        <span class="hero__tick hero__tick--tr"></span>
        <span class="hero__tick hero__tick--bl"></span>
        <span class="hero__tick hero__tick--br"></span>
        <span class="hero__coord hero__coord--tl">x 000 · y 000</span>
        <span class="hero__coord hero__coord--tr">35.18° N · 136.90° E</span>
        <span class="hero__coord hero__coord--bl">reel 2018 / 2025</span>
        <span class="hero__scale">
          <i><b>∞</b></i><i><b>10</b></i><i><b>3</b></i><i><b>1.5</b></i><i><b>1 m</b></i>
        </span>
      </div>

      <div class="hero__glow" aria-hidden="true"></div>

      <!-- tucked typography: script accent + condensed italic caps, sitting behind the shoulder -->
      <div class="hero__type">
        <span class="hero__script" aria-hidden="true">Quiet</span>
        <h1 class="hero__caps" aria-label="Quiet frames hold longer">
          <span class="hero__line hero__line--1" aria-hidden="true"><span class="hero__skew">Frames</span></span>
          <span class="hero__line hero__line--2" aria-hidden="true"><span class="hero__skew">Hold</span></span>
          <span class="hero__line hero__line--3" aria-hidden="true"><span class="hero__skew">Longer</span></span>
        </h1>
      </div>

      <!-- outlined human cutout -->
      <figure class="hero__figure">
        <img
          class="hero__portrait"
          :src="portrait"
          width="889"
          height="1042"
          alt="Kenji Takahashi in a dark studio, arms crossed in a black leather jacket, looking straight at the camera"
          decoding="async"
          fetchpriority="high"
        />
        <!-- hairline tracking marks: dotted leader + target box + live coordinate readout -->
        <div class="hero__marks" aria-hidden="true">
          <svg viewBox="0 0 889 1042" preserveAspectRatio="none" focusable="false">
            <path
              d="M134 578 L 222 120"
              fill="none"
              stroke="rgba(56,189,248,.7)"
              stroke-width="1"
              stroke-dasharray="1 7"
              stroke-linecap="round"
              vector-effect="non-scaling-stroke"
            />
            <rect
              x="118"
              y="566"
              width="24"
              height="24"
              fill="none"
              stroke="rgba(125,211,252,.85)"
              stroke-width="1"
              vector-effect="non-scaling-stroke"
            />
            <circle cx="130" cy="578" r="2" fill="#7DD3FC" />
          </svg>
          <span class="hero__readout">
            <span class="hero__readout-live" ref="liveEl">x 736 · y 430</span>
            <span class="hero__readout-cap">focus lock</span>
          </span>
        </div>
      </figure>
    </div>

    <div class="hero__foot">
      <p class="hero__role">
        <span class="hero__role-main">Documentary filmmaker &amp; cinematographer</span><span class="hero__role-place"> · Kanazawa, Japan</span>
      </p>
      <a class="hero__cue" href="#films" data-cursor="hot" @click="toFilms">
        <span class="hero__cue-word">Scroll</span>
        <span class="hero__cue-line" aria-hidden="true"><span class="hero__cue-dot"></span></span>
      </a>
    </div>
  </section>
</template>
