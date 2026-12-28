<script setup>
// 2px scroll progress hairline across the top edge.
// The fill-on-scroll rail is adapted from the chapter-spine-scrubber module in
// component-packs/2026-12-06-kinetic-tactile-ui-pack (read-only source, not edited):
// the spine rail's fill becomes a single quiet hairline with no ticks or chapter labels.
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { registerDebug } from '../lib/debug.js'

const fillEl = ref(null)
let raf = 0
let unreg = null
let poll = 0
let lastSig = ''

function progress() {
  const doc = document.documentElement
  const max = Math.max(1, doc.scrollHeight - window.innerHeight)
  return Math.min(1, Math.max(0, window.scrollY / max))
}

function signature() {
  return `${window.scrollY}|${window.innerHeight}|${document.documentElement.scrollHeight}`
}

function paint() {
  raf = 0
  lastSig = signature()
  if (fillEl.value) fillEl.value.style.transform = `scaleX(${progress().toFixed(4)})`
}

function onScroll() {
  if (!raf) raf = requestAnimationFrame(paint)
}

onMounted(() => {
  paint()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  // Fallback poll for coalesced or dropped scroll events (programmatic jumps).
  poll = setInterval(() => {
    if (!raf && signature() !== lastSig) onScroll()
  }, 150)
  unreg = registerDebug('scroll', () => ({ scrollProgress: +progress().toFixed(4) }))
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  clearInterval(poll)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (unreg) unreg()
})
</script>

<template>
  <div class="scroll-rail" aria-hidden="true"><i ref="fillEl"></i></div>
</template>
