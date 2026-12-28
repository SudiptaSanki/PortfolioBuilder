<script setup>
// Split-text line-by-line scroll choreography.
// Each word is wrapped in its own overflow mask; words are then grouped into
// visual lines by their measured top offset and rise in a staggered wave, line
// by line, when the heading enters the viewport. Styling lives in base.css so
// every section title can share it. Falls back to a plain visible heading
// under prefers-reduced-motion.
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'

const props = defineProps({
  parts: { type: Array, required: true }, // [{ t: 'words ', em: true|false }]
  tag: { type: String, default: 'h2' },
  step: { type: Number, default: 90 },
})

const root = ref(null)
const shown = ref(false)

const tokens = []
for (const p of props.parts) {
  for (const w of String(p.t).split(/\s+/).filter(Boolean)) tokens.push({ w, em: !!p.em })
}
const fullText = props.parts
  .map((p) => p.t)
  .join('')
  .replace(/\s+/g, ' ')
  .trim()

let io = null
let ro = null
let raf = 0
let reduced = false

function measure() {
  const el = root.value
  if (!el) return
  const words = el.querySelectorAll('.split__w')
  const fs = parseFloat(getComputedStyle(el).fontSize) || 40
  // a new visual line means a top-offset jump of roughly half a line box —
  // larger than the few-pixel baseline shift of the italic accent words
  const rowThreshold = Math.max(10, fs * 0.5)
  let lastTop = -1e9
  let line = -1
  words.forEach((w, i) => {
    const top = w.getBoundingClientRect().top
    if (Math.abs(top - lastTop) > rowThreshold) {
      line++
      lastTop = top
    }
    const inner = w.firstElementChild
    if (inner) {
      inner.style.setProperty('--line', line)
      inner.style.setProperty('--wi', i)
    }
  })
  el.style.setProperty('--split-lines', String(line + 1))
}

function scheduleMeasure() {
  if (raf) cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    raf = 0
    measure()
  })
}

function reveal() {
  measure()
  shown.value = true
}

function observeResize() {
  ro = new ResizeObserver(scheduleMeasure)
  ro.observe(root.value)
  // re-measure once webfonts settle and after first paint (data-URI faces
  // decode asynchronously; the fallback face can wrap differently)
  document.fonts?.ready?.then(() => {
    scheduleMeasure()
    requestAnimationFrame(scheduleMeasure)
  }).catch(() => {})
  window.addEventListener('load', scheduleMeasure)
  ;[90, 260, 650].forEach((ms) => setTimeout(scheduleMeasure, ms))
}

onMounted(async () => {
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    // static presentation: no scroll choreography, but keep the word→line
    // map accurate for layout changes and resize
    shown.value = true
    await nextTick()
    measure()
    observeResize()
    return
  }
  await nextTick()
  measure()
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            reveal()
            io.disconnect()
            io = null
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
    )
    io.observe(root.value)
  } else {
    reveal()
  }
  observeResize()
})

onBeforeUnmount(() => {
  io?.disconnect()
  ro?.disconnect()
  window.removeEventListener('load', scheduleMeasure)
  if (raf) cancelAnimationFrame(raf)
})
</script>

<template>
  <component :is="tag" ref="root" class="split" :class="{ 'is-in': shown }" :aria-label="fullText">
    <span
      v-for="(tk, i) in tokens"
      :key="i"
      class="split__w"
      :class="{ 'split__w--em': tk.em }"
      aria-hidden="true"
    >
      <span class="split__i">{{ tk.w }}</span>
    </span>
  </component>
</template>
