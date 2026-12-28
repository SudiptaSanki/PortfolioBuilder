<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const el = ref(null)
const active = ref(false)
let enabled = false
let raf = 0
let mx = -100
let my = -100
let cx = -100
let cy = -100
let visible = false
let mq = null
let mo = null

const INTERACTIVE =
  'a, button, [role="button"], [role="switch"], [role="slider"], input, select, textarea, label, tr[tabindex], .reel-card, .tier-card, .gear-item, [data-cursor]'

function onMove(e) {
  mx = e.clientX
  my = e.clientY
  if (!visible) {
    visible = true
    cx = mx
    cy = my
    if (el.value) el.value.classList.add('is-visible')
  }
}
function onOver(e) {
  const hit = e.target instanceof Element ? e.target.closest(INTERACTIVE) : null
  active.value = !!hit
}
function onDown() {
  if (el.value) el.value.classList.add('is-down')
}
function onUp() {
  if (el.value) el.value.classList.remove('is-down')
}
function onLeave() {
  visible = false
  if (el.value) el.value.classList.remove('is-visible')
}
function loop() {
  raf = requestAnimationFrame(loop)
  cx += (mx - cx) * 0.24
  cy += (my - cy) * 0.24
  if (el.value) el.value.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`
}
function syncDialogs() {
  const open = !!document.querySelector('dialog[open]')
  document.documentElement.classList.toggle('has-dialog-open', open)
}
function applyEnv() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const fine = window.matchMedia('(pointer: fine)').matches
  const wide = window.innerWidth >= 1024
  const next = fine && wide && !reduce
  if (next === enabled) return
  enabled = next
  document.documentElement.classList.toggle('has-freq-cursor', enabled)
  if (enabled) {
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    if (!raf) raf = requestAnimationFrame(loop)
    syncDialogs()
  } else {
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerover', onOver)
    window.removeEventListener('pointerdown', onDown)
    window.removeEventListener('pointerup', onUp)
    document.removeEventListener('pointerleave', onLeave)
    if (raf) cancelAnimationFrame(raf)
    raf = 0
    visible = false
    if (el.value) el.value.classList.remove('is-visible')
  }
}

onMounted(() => {
  mq = window.matchMedia('(pointer: fine)')
  applyEnv()
  mq.addEventListener?.('change', applyEnv)
  window.addEventListener('resize', applyEnv, { passive: true })
  const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)')
  reduceMq.addEventListener?.('change', applyEnv)
  if ('MutationObserver' in window) {
    mo = new MutationObserver(syncDialogs)
    mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] })
  }
})

onBeforeUnmount(() => {
  enabled = false
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('pointerover', onOver)
  window.removeEventListener('pointerdown', onDown)
  window.removeEventListener('pointerup', onUp)
  window.removeEventListener('resize', applyEnv)
  document.removeEventListener('pointerleave', onLeave)
  if (mo) mo.disconnect()
  if (raf) cancelAnimationFrame(raf)
  document.documentElement.classList.remove('has-freq-cursor', 'has-dialog-open')
})
</script>

<template>
  <div ref="el" class="freq-cursor" data-testid="freq-cursor" aria-hidden="true" :class="{ 'is-active': active }">
    <span class="freq-cursor__echo"></span>
    <span class="freq-cursor__echo freq-cursor__echo--2"></span>
    <span class="freq-cursor__ring"></span>
    <span class="freq-cursor__dot"></span>
    <span class="freq-cursor__label">440 Hz</span>
  </div>
</template>
