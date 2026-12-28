<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { HERO, px } from '../data/photos'
import { EDITION_BY_ID, POSTER_IDS } from '../data/editions'
import pressCutout from '../assets/press-cutout.webp'
import { useReducedMotion } from '../composables/useReducedMotion'
import { playPull } from '../composables/useAudio'

const { reduced } = useReducedMotion()

const heroRef = ref(null)
const waveRef = ref(null)
const stageRef = ref(null)
const cylRef = ref(null)

// Eight 2026 sheets on the hero barrel filmstrip.
const films = computed(() =>
  POSTER_IDS.map((id) => {
    const e = EDITION_BY_ID[id]
    return {
      id: e.id,
      no: e.no,
      title: e.title,
      alt: e.alt,
      src: px(e.pexels, 640),
    }
  })
)

// ---- Cloth-wave mesh canvas (plane 1) --------------------------------------
let raf = 0
let waveCtx = null
let waveW = 0
let waveH = 0
let dpr = 1
const pointer = { x: 0, y: 0 }
let lastT = 0
const STEPS = 8 // 45° between posters on the barrel
let angle = 0
let dragging = false
let dragStartX = 0
let dragStartAngle = 0
let visible = true
let io = null
let ro = null

function sizeCanvas() {
  const c = waveRef.value
  if (!c) return
  const rect = c.getBoundingClientRect()
  dpr = Math.min(2, (typeof window !== 'undefined' && window.devicePixelRatio) || 1)
  waveW = Math.max(1, Math.round(rect.width))
  waveH = Math.max(1, Math.round(rect.height))
  c.width = Math.round(waveW * dpr)
  c.height = Math.round(waveH * dpr)
  waveCtx = c.getContext('2d')
  drawWave(reduced.value ? 0 : lastT)
}

function drawWave(t) {
  const ctx = waveCtx
  if (!ctx) return
  const w = waveW
  const h = waveH
  if (!w || !h) return
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, w, h)
  const pxv = reduced.value ? 0 : pointer.x
  const pyv = reduced.value ? 0 : pointer.y

  // Weft threads — long sine lines that sag with pointer and time.
  const rows = 15
  for (let r = 0; r < rows; r++) {
    const depth = r / (rows - 1)
    const baseY = h * (0.08 + 0.84 * depth)
    ctx.beginPath()
    for (let x = 0; x <= w; x += 14) {
      const u = x / w
      const amp = (7 + 15 * depth) * (0.45 + 0.55 * Math.sin(t * 0.4 + r * 0.55))
      const wave =
        Math.sin(u * 6.4 + t * 0.85 + r * 0.46 + pxv * 1.7) * amp +
        Math.sin(u * 13.1 - t * 0.5 + r * 0.9) * amp * 0.28
      const y = baseY + wave + pyv * 16 * (depth - 0.5)
      if (x === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    const lime = r === 2 || r === 10
    const violet = !lime && r % 4 === 1
    ctx.strokeStyle = lime
      ? 'rgba(132, 204, 22, 0.62)'
      : violet
        ? 'rgba(139, 92, 246, 0.6)'
        : 'rgba(248, 250, 252, 0.15)'
    ctx.lineWidth = lime ? 1.5 : 1
    ctx.stroke()
  }

  // Warp threads — vertical curves crossing the weft to read as woven cloth.
  const cols = 26
  for (let c = 0; c <= cols; c++) {
    const u = c / cols
    ctx.beginPath()
    for (let y = 0; y <= h; y += 15) {
      const v = y / h
      const sway = Math.sin(v * 7.2 + t * 0.75 + c * 0.52) * 13 * Math.sin(Math.PI * v)
      const x = u * w + sway + pxv * 11 * Math.sin(Math.PI * v)
      if (y === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.strokeStyle = c % 6 === 0 ? 'rgba(139, 92, 246, 0.3)' : 'rgba(248, 250, 252, 0.09)'
    ctx.lineWidth = 1
    ctx.stroke()
  }

  // A few woven knots where the accent threads cross.
  ctx.fillStyle = 'rgba(132, 204, 22, 0.8)'
  for (let i = 0; i < 12; i++) {
    const u = (i + 0.5) / 12
    const v = i % 2 === 0 ? 0.2 : 0.78
    const x = u * w + Math.sin(v * 7.2 + t * 0.6 + i) * 8
    const y = h * v + Math.sin(u * 6.4 + t * 0.8 + i * 0.4) * 12
    ctx.beginPath()
    ctx.arc(x, y, 1.7, 0, Math.PI * 2)
    ctx.fill()
  }
}

// ---- Barrel filmstrip ------------------------------------------------------
function radiusPx() {
  const stage = stageRef.value
  if (!stage) return 360
  const item = stage.querySelector('.film-item')
  const cardW = item ? item.getBoundingClientRect().width : 280
  return cardW / 2 / Math.tan(Math.PI / STEPS)
}

function applyBarrel() {
  const cyl = cylRef.value
  const stage = stageRef.value
  if (!cyl || !stage) return
  stage.style.setProperty('--radius', radiusPx().toFixed(1) + 'px')
  cyl.style.transform = `translateZ(calc(var(--radius) * -1)) rotateY(${angle.toFixed(2)}deg)`
}

function tick(now) {
  raf = requestAnimationFrame(tick)
  if (reduced.value) return
  const dt = Math.min(0.05, lastT ? (now - lastT) / 1000 : 0.016)
  lastT = now
  if (!dragging && visible && !document.hidden) {
    angle -= 7.5 * dt
  }
  applyBarrel()
  if (waveCtx && visible) drawWave(now / 1000)
}

function onDragStart(e) {
  if (reduced.value) return
  dragging = true
  dragStartX = e.clientX
  dragStartAngle = angle
  try {
    e.currentTarget.setPointerCapture(e.pointerId)
  } catch {
    /* ignore */
  }
}

function onDragMove(e) {
  if (!dragging) return
  angle = dragStartAngle + (e.clientX - dragStartX) * 0.32
  applyBarrel()
}

function onDragEnd(e) {
  if (!dragging) return
  dragging = false
  try {
    e.currentTarget.releasePointerCapture(e.pointerId)
  } catch {
    /* ignore */
  }
}

// ---- Pointer & scroll parallax --------------------------------------------
let pRaf = 0
function onPointerMove(e) {
  if (reduced.value) return
  const el = heroRef.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const nx = ((e.clientX - r.left) / r.width) * 2 - 1
  const ny = ((e.clientY - r.top) / r.height) * 2 - 1
  pointer.x = Math.max(-1, Math.min(1, nx))
  pointer.y = Math.max(-1, Math.min(1, ny))
  if (!pRaf) {
    pRaf = requestAnimationFrame(() => {
      pRaf = 0
      el.style.setProperty('--px', pointer.x.toFixed(3))
      el.style.setProperty('--py', pointer.y.toFixed(3))
    })
  }
}

function onScroll() {
  if (reduced.value) return
  const el = heroRef.value
  if (!el) return
  const sc = Math.max(0, Math.min(1, window.scrollY / (el.offsetHeight || 1)))
  el.style.setProperty('--sc', sc.toFixed(3))
}

function scrollToWall() {
  const wall = document.getElementById('gallery-wall')
  if (wall) wall.scrollIntoView({ behavior: reduced.value ? 'auto' : 'smooth', block: 'start' })
}

function onKey(e) {
  if (reduced.value) return
  if (e.key === 'ArrowLeft') {
    angle += 22.5
    applyBarrel()
    playPull(0.3)
  } else if (e.key === 'ArrowRight') {
    angle -= 22.5
    applyBarrel()
    playPull(0.3)
  }
}

watch(reduced, (r) => {
  if (r) {
    if (heroRef.value) {
      heroRef.value.style.setProperty('--px', '0')
      heroRef.value.style.setProperty('--py', '0')
      heroRef.value.style.setProperty('--sc', '0')
    }
    sizeCanvas()
  }
})

onMounted(() => {
  sizeCanvas()
  applyBarrel()
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(() => {
      sizeCanvas()
      applyBarrel()
    })
    if (waveRef.value) ro.observe(waveRef.value)
    if (stageRef.value) ro.observe(stageRef.value)
  }
  if (typeof IntersectionObserver !== 'undefined' && heroRef.value) {
    io = new IntersectionObserver(
      (entries) => {
        visible = entries[0] ? entries[0].isIntersecting : true
      },
      { threshold: 0.02 }
    )
    io.observe(heroRef.value)
  }
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', sizeCanvas)
  onScroll()
  raf = requestAnimationFrame(tick)
})

onUnmounted(() => {
  cancelAnimationFrame(raf)
  cancelAnimationFrame(pRaf)
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', sizeCanvas)
  if (ro) ro.disconnect()
  if (io) io.disconnect()
})
</script>

<template>
  <section ref="heroRef" class="hero" :class="{ 'is-reduced': reduced }" data-hero @keydown="onKey">
    <!-- Plane 0 — the real-photo studio backdrop -->
    <div class="hero__bg" data-plane="0" aria-hidden="true">
      <img :src="HERO.bg" alt="" decoding="async" fetchpriority="high" data-hero-bg />
    </div>
    <div class="hero__veil" aria-hidden="true"></div>

    <!-- Plane 1 — the 3D cloth-wave mesh -->
    <canvas ref="waveRef" class="hero__wave" data-plane="1" aria-hidden="true" data-cloth-wave></canvas>

    <div class="hero__in">
      <div class="hero__topline">
        <span>Poster &amp; textile print studio — Hudson, New York</span>
        <span class="hero__topline-r">Est. 2019 · Eight sheets on the barrel</span>
      </div>

      <!-- Plane 3 — oversized SABLE · 26 display type -->
      <h1 class="hero__title" data-plane="3" aria-label="Sable and Cloth · 26">
        <span class="hero__sable">SABLE</span><span class="hero__dot" aria-hidden="true">·</span><span class="hero__yr" aria-hidden="true">26</span>
      </h1>

      <!-- Plane 2 — the full-width curved barrel filmstrip -->
      <div class="hero__strip" data-plane="2" data-hero-strip>
        <div
          ref="stageRef"
          class="film-stage"
          :class="{ 'is-dragging': dragging }"
          role="group"
          aria-label="Curved barrel filmstrip of eight 2026 print editions — drag or use arrow keys to spin"
          tabindex="0"
          @pointerdown="onDragStart"
          @pointermove="onDragMove"
          @pointerup="onDragEnd"
          @pointercancel="onDragEnd"
        >
          <div v-if="!reduced" class="film-3d">
            <div ref="cylRef" class="film-cyl" data-film-cyl>
              <figure
                v-for="(p, i) in films"
                :key="p.id"
                class="film-item"
                :style="{ '--i': i }"
                data-film-item
              >
                <img :src="p.src" :alt="p.alt" loading="eager" decoding="async" draggable="false" />
                <figcaption>
                  <span class="film-no">SC–{{ p.no }}</span>
                  <span class="film-name">{{ p.title }}</span>
                </figcaption>
              </figure>
            </div>
          </div>
          <ul v-else class="film-flat" aria-label="Four of the 2026 print editions">
            <li v-for="p in films.slice(0, 4)" :key="p.id" class="film-item">
              <img :src="p.src" :alt="p.alt" loading="eager" decoding="async" draggable="false" />
              <span class="film-cap">
                <span class="film-no">SC–{{ p.no }}</span>
                <span class="film-name">{{ p.title }}</span>
              </span>
            </li>
          </ul>
          <span v-if="!reduced" class="film-grab" aria-hidden="true">drag to spin</span>
        </div>
      </div>

      <div class="hero__actions">
        <p class="hero__line">
          Screen-printed posters and batch-dyed cloth, pulled by hand in editions of twelve to sixty.
        </p>
        <div class="hero__btns">
          <a class="btn btn--lime" href="#/editions" data-hero-cta>Browse the editions</a>
          <button type="button" class="btn btn--ghost" data-hero-spin @click="scrollToWall">
            Spin the poster wall <span aria-hidden="true">↓</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Plane 4 — rembg vintage-press cut-out -->
    <div class="hero__cutout" data-plane="4" data-hero-cutout>
      <img :src="pressCutout" alt="" draggable="false" decoding="async" />
    </div>

    <div class="hero__cue" aria-hidden="true">
      <span class="hero__cue-l">Scroll</span>
      <span class="hero__cue-rule"></span>
    </div>
  </section>
</template>
