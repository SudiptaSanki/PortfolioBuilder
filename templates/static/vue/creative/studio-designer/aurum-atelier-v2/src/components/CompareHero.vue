<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import SiteHeader from './SiteHeader.vue'
import { heroRaw, heroFinished, ring, studio } from '../data/collection.js'
import { useReducedMotion } from '../composables/useReducedMotion.js'

const heroEl = ref(null)
const handleEl = ref(null)
const reduced = useReducedMotion()

const HOME = 54
const MIN = 8
const MAX = 92

const splitPct = ref(HOME)
const dragging = ref(false)
let keyboardHold = false

let raf = 0
let lastT = 0
let targetX = 0
let targetY = 0
let curX = 0
let curY = 0
let targetSplit = HOME
let curSplit = HOME
let heroW = 0

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))

const ariaNow = computed(() => Math.round(splitPct.value))
const ariaText = computed(() => {
  const now = ariaNow.value
  return `${now}% raw metal casting, ${100 - now}% finished sapphire piece`
})

function apply() {
  const el = heroEl.value
  if (!el) return
  if (!heroW) heroW = el.clientWidth
  el.style.setProperty('--split', curSplit.toFixed(2) + '%')
  el.style.setProperty('--split-px', ((curSplit / 100) * heroW).toFixed(2) + 'px')
  el.style.setProperty('--px', curX.toFixed(4))
  el.style.setProperty('--py', curY.toFixed(4))
  const rounded = Math.round(curSplit)
  if (rounded !== splitPct.value) splitPct.value = rounded
}

function onResize() {
  if (heroEl.value) heroW = heroEl.value.clientWidth
  apply()
}

function tick(now) {
  const dt = lastT ? Math.min(0.08, Math.max(0.001, (now - lastT) / 1000)) : 0.016
  lastT = now
  // Time-based exponential easing: converges in ~350 ms at any frame rate.
  const k = 1 - Math.exp(-dt * 14)
  curSplit += (targetSplit - curSplit) * k
  curX += (targetX - curX) * k
  curY += (targetY - curY) * k
  apply()
  const settled =
    Math.abs(targetSplit - curSplit) < 0.04 &&
    Math.abs(targetX - curX) < 0.002 &&
    Math.abs(targetY - curY) < 0.002
  if (settled) {
    curSplit = targetSplit
    curX = targetX
    curY = targetY
    apply()
    raf = 0
    lastT = 0
  } else {
    raf = requestAnimationFrame(tick)
  }
}

function queue() {
  if (!raf) raf = requestAnimationFrame(tick)
}

function pctFromX(clientX) {
  const el = heroEl.value
  if (!el) return HOME
  const r = el.getBoundingClientRect()
  if (!r.width) return HOME
  return clamp(((clientX - r.left) / r.width) * 100, MIN, MAX)
}

function setSplitFromX(clientX) {
  targetSplit = pctFromX(clientX)
  if (reduced.value || dragging.value) {
    curSplit = targetSplit
    apply()
  } else {
    queue()
  }
}

function onPointerMove(e) {
  if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
  const el = heroEl.value
  if (!el) return
  const r = el.getBoundingClientRect()
  if (reduced.value) return
  if (r.width && r.height) {
    const inside =
      e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
    if (inside) {
      targetX = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1)
      targetY = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1)
      if (!dragging.value) targetSplit = pctFromX(e.clientX)
      queue()
    }
  }
}

function onHeroLeave() {
  targetX = 0
  targetY = 0
  if (!dragging.value && !keyboardHold) targetSplit = HOME
  if (reduced.value) {
    curX = 0
    curY = 0
    apply()
  } else {
    queue()
  }
}

function onDragMove(e) {
  if (!dragging.value) return
  setSplitFromX(e.clientX)
}

function endDrag() {
  if (!dragging.value) return
  dragging.value = false
  if (heroEl.value) heroEl.value.classList.remove('is-dragging')
  window.removeEventListener('pointermove', onDragMove)
  window.removeEventListener('pointerup', endDrag)
  window.removeEventListener('pointercancel', endDrag)
}

function startDrag(e) {
  if (e.button !== undefined && e.button !== 0) return
  e.preventDefault()
  keyboardHold = false
  dragging.value = true
  if (heroEl.value) heroEl.value.classList.add('is-dragging')
  setSplitFromX(e.clientX)
  window.addEventListener('pointermove', onDragMove)
  window.addEventListener('pointerup', endDrag)
  window.addEventListener('pointercancel', endDrag)
}

function onKey(e) {
  const key = e.key
  let next = targetSplit
  if (key === 'ArrowLeft' || key === 'ArrowDown') next -= 4
  else if (key === 'ArrowRight' || key === 'ArrowUp') next += 4
  else if (key === 'Home') next = MIN
  else if (key === 'End') next = MAX
  else if (key === 'PageDown') next -= 10
  else if (key === 'PageUp') next += 10
  else return
  e.preventDefault()
  keyboardHold = true
  targetSplit = clamp(next, MIN, MAX)
  if (reduced.value) {
    curSplit = targetSplit
    apply()
  } else {
    queue()
  }
}

function onBlur() {
  targetX = 0
  targetY = 0
  if (!dragging.value) queue()
}

onMounted(() => {
  if (heroEl.value) heroW = heroEl.value.clientWidth
  apply()
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('blur', onBlur)
  window.addEventListener('resize', onResize, { passive: true })
  if (heroEl.value) heroEl.value.addEventListener('pointerleave', onHeroLeave)
})

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('blur', onBlur)
  window.removeEventListener('resize', onResize)
  if (heroEl.value) heroEl.value.removeEventListener('pointerleave', onHeroLeave)
  endDrag()
  if (raf) cancelAnimationFrame(raf)
})
</script>

<template>
  <section id="hero" ref="heroEl" class="hero" aria-labelledby="hero-title">
    <SiteHeader />

    <!-- Plane 1 — raw metal casting photograph (base layer) -->
    <div class="hero-plane hero-plane--raw" aria-hidden="true">
      <img
        :src="heroRaw.src"
        :alt="heroRaw.alt"
        :width="heroRaw.width"
        :height="heroRaw.height"
        draggable="false"
        fetchpriority="high"
        decoding="sync"
      />
    </div>

    <!-- Plane 2 — finished sapphire photograph, revealed right of the clip-path seam -->
    <div class="hero-clip" aria-hidden="true">
      <div class="hero-plane hero-plane--finished">
        <img
          :src="heroFinished.src"
          alt=""
          :width="heroFinished.width"
          :height="heroFinished.height"
          draggable="false"
          decoding="sync"
        />
      </div>
    </div>

    <div class="hero-grid" aria-hidden="true"></div>
    <div class="hero-scrim" aria-hidden="true"></div>

    <!-- Plane 3 — oversized AURUM wordmark -->
    <div class="hero-word" aria-hidden="true">AURUM</div>

    <!-- Plane 4 — rembg sculpted silver ring cutout (inner ring hole transparent) -->
    <div class="hero-ring" aria-hidden="true">
      <span class="ring-halo"></span>
      <span class="ring-parallax">
        <span class="ring-float">
          <img
            :src="ring.src"
            alt=""
            :width="ring.width"
            :height="ring.height"
            draggable="false"
            fetchpriority="high"
          />
        </span>
      </span>
      <span class="ring-tag">The Solitaire — 925 silver · hand-engraved</span>
    </div>

    <div class="hero-labels">
      <span class="hero-label hero-label--raw">
        <i aria-hidden="true"></i>Raw cast · 925 silver
      </span>
      <span class="hero-label hero-label--fin">
        <i aria-hidden="true"></i>Finished · Ceylon sapphire
      </span>
    </div>

    <div class="hero-copy">
      <p class="eyebrow"><span class="eyebrow-rule" aria-hidden="true"></span>Silver &amp; sapphire jewellery studio — {{ studio.volume }} / 2026</p>
      <h1 id="hero-title" class="hero-title">
        <span class="sr-only">Aurum Atelier — Silver &amp; Sapphire Jewellery Studio</span>
        <span class="hero-title-line" aria-hidden="true">Cast raw.</span>
        <span class="hero-title-line hero-title-line--b" aria-hidden="true">Set in <em>sapphire.</em></span>
      </h1>
      <p class="hero-sub">Hand-forged silver and unheated Ceylon sapphires, made one at a time between Antwerp and Jaipur.</p>
      <div class="hero-actions">
        <a class="btn btn--sapphire" href="#plates">Explore six plates <span class="btn-ico" aria-hidden="true">↓</span></a>
        <a class="btn btn--silver" :href="`mailto:${studio.email}`">Commission a piece</a>
      </div>
    </div>

    <!-- Interactive clip-path seam: drag on touch, hover or drag with a mouse, arrow keys on keyboard -->
    <div class="compare-seam" aria-hidden="true"></div>
    <div
      ref="handleEl"
      class="compare-handle"
      :class="{ 'is-dragging': dragging }"
      role="slider"
      tabindex="0"
      aria-label="Compare raw metal casting with the finished sapphire piece — drag, hover or use arrow keys"
      :aria-valuemin="MIN"
      :aria-valuemax="MAX"
      :aria-valuenow="ariaNow"
      :aria-valuetext="ariaText"
      @pointerdown="startDrag"
      @keydown="onKey"
    >
      <span class="handle-knob" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square">
          <path d="M9.5 7.5 5 12l4.5 4.5M14.5 7.5 19 12l-4.5 4.5" />
        </svg>
      </span>
      <span class="handle-pips" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
    </div>

    <div class="hero-foot">
      <span class="hero-foot-l">{{ studio.place }} — {{ studio.coords }}</span>
      <span class="hero-foot-c">Atelier open for {{ studio.status }} commissions</span>
      <span class="hero-foot-r">Drag the seam <i aria-hidden="true">⇄</i></span>
    </div>
  </section>
</template>
