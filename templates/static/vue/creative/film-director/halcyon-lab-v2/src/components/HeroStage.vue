<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import SiteHeader from './SiteHeader.vue'
import { plates, cutout, heroCopy, studio } from '../data/archive.js'
import { useReducedMotion } from '../composables/useReducedMotion.js'

const heroEl = ref(null)
const dirEl = ref(null)
const selected = ref(0)
const preview = ref(null)
const reduced = useReducedMotion()

const activeIndex = computed(() => (preview.value === null ? selected.value : preview.value))
const active = computed(() => plates[activeIndex.value] || plates[0])

// --- cursor-driven 3D parallax (fine pointers, desktop only) --------------
let raf = 0
let lastT = 0
let targetX = 0
let targetY = 0
let curX = 0
let curY = 0
const clamp = (v) => Math.max(-1, Math.min(1, v))

function applyXY() {
  const el = heroEl.value
  if (!el) return
  el.style.setProperty('--mx', curX.toFixed(4))
  el.style.setProperty('--my', curY.toFixed(4))
}

function tick(now) {
  const dt = lastT ? Math.min(0.08, Math.max(0, (now - lastT) / 1000)) : 0.016
  lastT = now
  // Time-based exponential easing: converges in ~450 ms regardless of frame rate.
  const k = 1 - Math.exp(-dt * 11)
  curX += (targetX - curX) * k
  curY += (targetY - curY) * k
  applyXY()
  if (Math.abs(targetX - curX) > 0.002 || Math.abs(targetY - curY) > 0.002) {
    raf = requestAnimationFrame(tick)
  } else {
    curX = targetX
    curY = targetY
    applyXY()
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

// --- scroll parallax: one --sy number (px at scale 1) drives every plane ---
let scrollRaf = 0
function writeScroll() {
  scrollRaf = 0
  const el = heroEl.value
  if (!el || reduced.value) return
  const r = el.getBoundingClientRect()
  const p = clamp(-r.top / Math.max(r.height, 1))
  el.style.setProperty('--sy', (p * 44).toFixed(2))
}
function onScroll() {
  if (reduced.value) return
  if (!scrollRaf) scrollRaf = requestAnimationFrame(writeScroll)
}

// --- index-first directory interactions -----------------------------------
function select(i) {
  selected.value = i
  preview.value = null
}
function onRowEnter(i) {
  preview.value = i
}
function onRowLeave() {
  preview.value = null
}
function move(i, dir) {
  const n = plates.length
  const next = (i + dir + n) % n
  select(next)
  const rows = dirEl.value ? dirEl.value.querySelectorAll('.dir-row') : []
  if (rows[next]) rows[next].focus({ preventScroll: true })
}

onMounted(() => {
  const el = heroEl.value
  if (el) {
    el.style.setProperty('--mx', '0')
    el.style.setProperty('--my', '0')
    el.style.setProperty('--sy', '0')
  }
  if (!reduced.value) {
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onBlur)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    writeScroll()
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onMove)
  document.documentElement.removeEventListener('pointerleave', onLeave)
  window.removeEventListener('blur', onBlur)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (raf) cancelAnimationFrame(raf)
  if (scrollRaf) cancelAnimationFrame(scrollRaf)
})
</script>

<template>
  <section ref="heroEl" class="hero" aria-labelledby="hero-title">
    <SiteHeader />

    <!-- Four-plane depth stage: L1 photo stack · L2 atmosphere · L3 copy · L4 cutout -->
    <div class="hero-stage">
      <div class="hero-photos" aria-hidden="true">
        <figure
          v-for="(p, i) in plates"
          :key="p.slug"
          class="hero-photo"
          :class="{ 'is-active': i === activeIndex }"
        >
          <img
            :src="p.img"
            alt=""
            :width="p.width"
            :height="p.height"
            :style="{ objectPosition: p.pos }"
            draggable="false"
            :fetchpriority="i === 0 ? 'high' : 'low'"
            decoding="async"
          />
        </figure>
      </div>

      <div class="hero-atmos" aria-hidden="true">
        <span class="atmos-glow"></span>
        <span class="atmos-grid"></span>
        <svg class="atmos-reticle" viewBox="0 0 560 560" fill="none" focusable="false">
          <circle cx="280" cy="280" r="86" stroke="currentColor" stroke-width="1" opacity="0.55" />
          <circle cx="280" cy="280" r="168" stroke="currentColor" stroke-width="1" stroke-dasharray="2 7" opacity="0.5" />
          <circle cx="280" cy="280" r="252" stroke="currentColor" stroke-width="1" opacity="0.28" />
          <path d="M280 8v64M280 488v64M8 280h64M488 280h64" stroke="currentColor" stroke-width="1.2" opacity="0.6" />
          <path d="M280 262v36M262 280h36" stroke="currentColor" stroke-width="1.2" opacity="0.8" />
          <path d="M62 62l22 22M498 62l-22 22M62 498l22-22M498 498l-22-22" stroke="currentColor" stroke-width="1.4" opacity="0.45" />
        </svg>
      </div>

      <div class="hero-copy-plane">
        <p class="hero-kicker">
          <span class="kicker-rule" aria-hidden="true"></span>
          {{ heroCopy.kicker }}
        </p>
        <h1 id="hero-title" class="hero-title">
          <span class="sr-only">Halcyon Lab — Amber-Gold &amp; Obsidian Optical Lab</span>
          <span class="hero-word" aria-hidden="true">HALCYON<span class="hero-word-tag">LAB</span></span>
        </h1>
        <p class="hero-accent">
          <em>{{ heroCopy.accentEm }}</em> {{ heroCopy.accentPlain }}
        </p>
        <p class="hero-sub">{{ heroCopy.sub }}</p>
      </div>

      <figure class="hero-cutout">
        <span class="cutout-halo" aria-hidden="true"></span>
        <img
          :src="cutout.src"
          :alt="cutout.alt"
          :width="cutout.width"
          :height="cutout.height"
          draggable="false"
          fetchpriority="high"
          decoding="async"
        />
        <figcaption class="cutout-tag">{{ cutout.tag }}</figcaption>
      </figure>
    </div>

    <!-- Index-first directory: 01–06 over the stage -->
    <div class="hero-directory">
      <div class="dir-wrap">
        <div class="dir-main">
          <div class="dir-head">
            <p class="dir-eyebrow">
              <span class="eyebrow-rule" aria-hidden="true"></span>
              The Index — Plates 01–06
            </p>
            <p class="dir-hint">Hover to preview · Click to select</p>
          </div>

          <ol ref="dirEl" class="dir" aria-label="Optical plate index">
            <li v-for="(p, i) in plates" :key="p.slug">
              <button
                type="button"
                class="dir-row"
                :class="{ 'is-selected': selected === i, 'is-preview': preview === i }"
                :aria-pressed="selected === i"
                :aria-label="`Plate ${p.id}: ${p.title} — ${p.tag}, ${p.year}`"
                @click="select(i)"
                @mouseenter="onRowEnter(i)"
                @mouseleave="onRowLeave"
                @focus="onRowEnter(i)"
                @blur="onRowLeave"
                @keydown.down.prevent="move(i, 1)"
                @keydown.up.prevent="move(i, -1)"
              >
                <span class="dir-num">{{ p.id }}</span>
                <span class="dir-name">{{ p.title }}</span>
                <span class="dir-tag">{{ p.tag }}</span>
                <span class="dir-plate">PL. {{ p.id }}</span>
                <span class="dir-arrow" aria-hidden="true">↗</span>
              </button>
            </li>
          </ol>

          <p class="dir-readout" aria-live="polite">
            Plate {{ active.id }} — {{ active.title
            }}<span class="readout-datum"> · {{ active.datum }}</span>
          </p>
        </div>

        <div class="hero-actions">
          <p class="actions-label">{{ studio.volume }} · {{ studio.years }}</p>
          <div class="actions-row">
            <a class="btn btn--amber" href="#plates">
              {{ heroCopy.cta }} <span class="btn-ico" aria-hidden="true">↓</span>
            </a>
            <a class="btn btn--ghost" :href="`mailto:${studio.email}`">{{ heroCopy.ctaGhost }}</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
