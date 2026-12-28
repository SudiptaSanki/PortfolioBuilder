<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const el = ref(null)
const active = ref(false)

let x = 0
let y = 0
let cx = 0
let cy = 0
let raf = 0
let idle = 0
let on = false
let fine = false

function loop() {
  raf = 0
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) {
    cx = x
    cy = y
  } else {
    cx += (x - cx) * 0.26
    cy += (y - cy) * 0.26
  }
  if (el.value) el.value.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`
  if (Math.abs(x - cx) > 0.3 || Math.abs(y - cy) > 0.3) raf = requestAnimationFrame(loop)
}

function move(e) {
  if (!fine || (e.pointerType && e.pointerType !== 'mouse')) return
  x = e.clientX
  y = e.clientY
  if (!on) {
    on = true
    cx = x
    cy = y
    if (el.value) el.value.classList.add('is-on')
  }
  const t = e.target
  const hot = !!(t && t.closest && t.closest('a,button,select,input,textarea,[data-cursor]'))
  if (el.value) {
    el.value.classList.toggle('is-hot', hot)
    el.value.classList.toggle('is-field', !!(t && t.closest && t.closest('input,textarea,select')))
  }
  clearTimeout(idle)
  idle = setTimeout(() => {
    on = false
    if (el.value) el.value.classList.remove('is-on')
  }, 1400)
  if (!raf) raf = requestAnimationFrame(loop)
}

function down() {
  if (el.value) el.value.classList.add('is-down')
}
function up() {
  if (el.value) el.value.classList.remove('is-down')
}

onMounted(() => {
  fine = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches)
  if (!fine) return
  active.value = true
  document.documentElement.classList.add('has-reticle')
  window.addEventListener('pointermove', move, { passive: true })
  window.addEventListener('pointerdown', down, { passive: true })
  window.addEventListener('pointerup', up, { passive: true })
})

onBeforeUnmount(() => {
  clearTimeout(idle)
  if (raf) cancelAnimationFrame(raf)
  window.removeEventListener('pointermove', move)
  window.removeEventListener('pointerdown', down)
  window.removeEventListener('pointerup', up)
  document.documentElement.classList.remove('has-reticle')
})
</script>

<template>
  <div v-if="active" ref="el" class="reticle" aria-hidden="true">
    <i></i><i></i><i></i><i></i><b></b>
  </div>
</template>
