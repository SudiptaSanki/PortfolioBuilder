<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { useReducedMotion } from '../composables/useReducedMotion.js'

const props = defineProps({
  frames: { type: Array, required: true },
})

const reduced = useReducedMotion()
const shell = ref(null)
const viewport = ref(null)
const counter = ref(1)
const progress = ref(0)
const isDragging = ref(false)
const hovered = ref(false)
const focused = ref(false)

let maxScroll = 1
let stepDist = 200
let driftRaf = 0
let glideRaf = 0
let driftDir = 1
let driftCarry = 0
let driftT = 0
let lastInteract = 0
let visible = true
let drag = null
let ro = null
let io = null

const pad = (n) => String(n).padStart(2, '0')

function readScroll() {
  const vp = viewport.value
  if (!vp) return
  maxScroll = Math.max(1, vp.scrollWidth - vp.clientWidth)
  stepDist = maxScroll / Math.max(1, props.frames.length - 1)
  const idx = Math.min(
    props.frames.length - 1,
    Math.max(0, Math.round(vp.scrollLeft / Math.max(1, stepDist))),
  )
  counter.value = idx + 1
  progress.value = Math.min(1, Math.max(0, vp.scrollLeft / maxScroll))
}

function measure() {
  readScroll()
}

function markInteract() {
  lastInteract = performance.now()
}

function cancelGlide() {
  if (glideRaf) cancelAnimationFrame(glideRaf)
  glideRaf = 0
}

function step(dir) {
  const vp = viewport.value
  if (!vp) return
  markInteract()
  cancelGlide()
  const max = maxScroll
  let target = vp.scrollLeft + dir * stepDist
  if (dir < 0 && vp.scrollLeft <= 2) target = max
  else if (dir > 0 && vp.scrollLeft >= max - 2) target = 0
  target = Math.max(0, Math.min(max, target))
  vp.scrollTo({ left: target, behavior: reduced.value ? 'auto' : 'smooth' })
}

function goEdge(which) {
  const vp = viewport.value
  if (!vp) return
  markInteract()
  cancelGlide()
  vp.scrollTo({ left: which === 'end' ? maxScroll : 0, behavior: reduced.value ? 'auto' : 'smooth' })
}

function glide(v) {
  cancelGlide()
  const vp = viewport.value
  if (!vp) return
  const run = () => {
    if (!vp || isDragging.value) {
      glideRaf = 0
      return
    }
    vp.scrollLeft += v
    v *= 0.93
    if (Math.abs(v) > 0.4) glideRaf = requestAnimationFrame(run)
    else glideRaf = 0
  }
  glideRaf = requestAnimationFrame(run)
}

function onPointerDown(e) {
  if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
  if (e.button !== undefined && e.button !== 0) return
  const vp = viewport.value
  if (!vp) return
  drag = {
    id: e.pointerId,
    startX: e.clientX,
    startLeft: vp.scrollLeft,
    lastX: e.clientX,
    lastT: performance.now(),
    vel: 0,
  }
  isDragging.value = true
  markInteract()
  cancelGlide()
  try {
    vp.setPointerCapture(e.pointerId)
  } catch {
    /* pointer capture is best-effort */
  }
}

function onPointerMove(e) {
  if (!drag || e.pointerId !== drag.id) return
  const vp = viewport.value
  if (!vp) return
  const now = performance.now()
  const dt = Math.max(1, now - drag.lastT)
  const dx = e.clientX - drag.lastX
  drag.vel = -dx / dt
  drag.lastX = e.clientX
  drag.lastT = now
  vp.scrollLeft = drag.startLeft - (e.clientX - drag.startX)
  markInteract()
}

function onPointerUp(e) {
  if (!drag || e.pointerId !== drag.id) return
  const vp = viewport.value
  const vel = drag.vel
  try {
    if (vp) vp.releasePointerCapture(e.pointerId)
  } catch {
    /* ignore */
  }
  isDragging.value = false
  drag = null
  markInteract()
  if (vp && !reduced.value && Math.abs(vel) > 0.08) glide(vel * 16)
}

function onWheel(e) {
  const vp = viewport.value
  if (!vp) return
  const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY)
  const dx = horizontal ? e.deltaX : e.shiftKey ? e.deltaY : 0
  if (!dx) return
  const max = maxScroll
  if ((dx < 0 && vp.scrollLeft <= 0) || (dx > 0 && vp.scrollLeft >= max - 1)) return
  e.preventDefault()
  markInteract()
  cancelGlide()
  vp.scrollLeft += dx
}

function onKeydown(e) {
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    step(1)
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    step(-1)
  } else if (e.key === 'Home') {
    e.preventDefault()
    goEdge('start')
  } else if (e.key === 'End') {
    e.preventDefault()
    goEdge('end')
  }
}

function driftLoop(now) {
  driftRaf = 0
  const vp = viewport.value
  if (!vp || reduced.value || !visible || document.hidden) {
    driftT = 0
    return
  }
  if (!driftT) driftT = now
  const dt = Math.min(0.1, Math.max(0, (now - driftT) / 1000))
  driftT = now
  // Pause while the visitor drags, hovers or focuses the rail — but keep the
  // loop alive so the gentle drift resumes on its own once they let go.
  if (!isDragging.value && !hovered.value && !focused.value && performance.now() - lastInteract >= 1000 && maxScroll > 6) {
    if (vp.scrollLeft >= maxScroll - 1) {
      if (driftDir !== -1) {
        driftDir = -1
        driftCarry = 0
      }
    } else if (vp.scrollLeft <= 1) {
      if (driftDir !== 1) {
        driftDir = 1
        driftCarry = 0
      }
    }
    // scrollLeft rounds to whole pixels in Chromium, so accumulate the gentle
    // ~16 px/second drift (frame-rate independent) and commit whole pixels.
    driftCarry += driftDir * dt * 16
    if (Math.abs(driftCarry) >= 1) {
      const whole = Math.trunc(driftCarry)
      driftCarry -= whole
      vp.scrollLeft += whole
    }
  }
  driftRaf = requestAnimationFrame(driftLoop)
}

function startDrift() {
  if (reduced.value || !visible || driftRaf) return
  driftT = 0
  driftRaf = requestAnimationFrame(driftLoop)
}

function stopDrift() {
  if (driftRaf) cancelAnimationFrame(driftRaf)
  driftRaf = 0
  driftT = 0
}

watch(reduced, (v) => {
  if (v) {
    stopDrift()
    cancelGlide()
  } else {
    startDrift()
  }
})

onMounted(() => {
  measure()
  window.addEventListener('resize', measure)
  window.addEventListener('load', measure)
  if (typeof ResizeObserver !== 'undefined' && viewport.value) {
    ro = new ResizeObserver(measure)
    ro.observe(viewport.value)
  }
  if (typeof IntersectionObserver !== 'undefined' && shell.value) {
    io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        visible = !!(entry && entry.isIntersecting)
        if (visible) startDrift()
        else stopDrift()
      },
      { threshold: 0.1 },
    )
    io.observe(shell.value)
  } else {
    startDrift()
  }
  requestAnimationFrame(measure)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', measure)
  window.removeEventListener('load', measure)
  if (ro) ro.disconnect()
  if (io) io.disconnect()
  stopDrift()
  cancelGlide()
})
</script>

<template>
  <div
    ref="shell"
    class="film-shell"
    @pointerenter="hovered = true"
    @pointerleave="hovered = false"
    @focusin="focused = true"
    @focusout="focused = false"
  >
    <div
        ref="viewport"
        class="film-viewport"
        :class="{ 'is-dragging': isDragging }"
        tabindex="0"
        role="region"
        aria-label="Interactive photo filmstrip — twelve frames. Drag, scroll, or use the left and right arrow keys to browse."
        @scroll.passive="readScroll"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
        @wheel="onWheel"
        @keydown="onKeydown"
        @dragstart.prevent
      >
        <div class="film-track">
          <figure
            v-for="(f, i) in frames"
            :key="i"
            class="film-frame"
            :class="{ 'is-wide': f.width > f.height }"
          >
            <img
              :src="f.img"
              :alt="f.alt"
              :width="f.width"
              :height="f.height"
              draggable="false"
              decoding="async"
            />
            <figcaption class="film-cap">
              <span class="film-num">{{ pad(i + 1) }}</span>
              <span class="film-label">{{ f.label }}</span>
            </figcaption>
          </figure>
        </div>
      </div>

      <span class="film-scrim film-scrim--l" aria-hidden="true"></span>
      <span class="film-scrim film-scrim--r" aria-hidden="true"></span>

      <div class="film-controls">
        <p class="film-hint">
          <span class="film-hint-ico" aria-hidden="true">↔</span>
          Drag the strip
        </p>
        <div class="film-ctl-right">
          <span class="film-counter" aria-live="polite">
            <b>{{ pad(counter) }}</b><i>/</i>{{ pad(frames.length) }}
          </span>
          <span class="film-progress" aria-hidden="true">
            <i :style="{ transform: `scaleX(${progress})` }"></i>
          </span>
          <button type="button" class="film-btn" aria-label="Previous filmstrip frame" @click="step(-1)">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <path d="M12.5 4.5 7 10l5.5 5.5" />
            </svg>
          </button>
          <button type="button" class="film-btn" aria-label="Next filmstrip frame" @click="step(1)">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <path d="M7.5 4.5 13 10l-5.5 5.5" />
            </svg>
          </button>
        </div>
      </div>
  </div>
</template>
