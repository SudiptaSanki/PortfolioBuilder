<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'
import { EDITION_BY_ID, POSTER_IDS } from '../data/editions'
import { openInquiry } from '../composables/useInquiry'
import { useReducedMotion } from '../composables/useReducedMotion'
import { playPull, playTick } from '../composables/useAudio'
import OpticsBar from './OpticsBar.vue'
import PosterSheet from './PosterSheet.vue'

const posters = POSTER_IDS.map((id) => EDITION_BY_ID[id])
const N = posters.length
const STEP = 360 / N

const { reduced } = useReducedMotion()

const sectionRef = ref(null)
const stageRef = ref(null)
const barrelRef = ref(null)
const detailRef = ref(null)
const posterBtns = ref([])
const flatBtns = ref([])

const activeId = ref(null)
const activeEdition = computed(() => (activeId.value ? EDITION_BY_ID[activeId.value] : null))
const frontIdx = ref(0)
const hovering = ref(false)

let angle = 0
let target = null
let dragging = false
let dragged = false
let dragStartX = 0
let dragStartAngle = 0
let pauseUntil = 0
let raf = 0
let last = 0
let visible = true
let io = null
let ro = null

function radiusPx() {
  const b = barrelRef.value ? barrelRef.value.querySelector('.barrel-item') : null
  const w = b ? b.getBoundingClientRect().width : 260
  return w / 2 / Math.tan(Math.PI / N)
}

function applyBarrel() {
  const barrel = barrelRef.value
  const stage = stageRef.value
  if (!barrel || !stage) return
  stage.style.setProperty('--radius', radiusPx().toFixed(1) + 'px')
  barrel.style.transform = `translateZ(calc(var(--radius) * -1)) rotateY(${angle.toFixed(2)}deg)`
  const idx = ((Math.round(-angle / STEP) % N) + N) % N
  if (idx !== frontIdx.value) frontIdx.value = idx
}

function tick(now) {
  raf = requestAnimationFrame(tick)
  if (reduced.value || activeId.value) return
  const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016)
  last = now
  if (!visible || document.hidden) return
  if (target !== null) {
    const diff = target - angle
    if (Math.abs(diff) < 0.2) {
      angle = target
      target = null
    } else {
      angle += diff * Math.min(1, dt * 10)
    }
  } else if (!dragging && !hovering.value && now > pauseUntil) {
    angle -= 6.2 * dt
  }
  applyBarrel()
}

function onEnter() {
  hovering.value = true
}

function onLeave() {
  hovering.value = false
}

function onFocusOut(e) {
  if (!e.currentTarget || !e.currentTarget.contains(e.relatedTarget)) hovering.value = false
}

function spin(dir) {
  playTick(0.6)
  const snapped = Math.round(angle / STEP) * STEP
  target = snapped + dir * STEP
  pauseUntil = performance.now() + 3800
}

// ---- Drag to spin (window listeners so poster clicks still fire) -----------
function onWinMove(e) {
  if (!dragging && Math.abs(e.clientX - dragStartX) < 5) return
  if (!dragging) {
    dragging = true
    target = null
    if (stageRef.value) stageRef.value.classList.add('is-dragging')
  }
  dragged = true
  angle = dragStartAngle + (e.clientX - dragStartX) * 0.3
  applyBarrel()
}

function onWinUp() {
  window.removeEventListener('pointermove', onWinMove)
  window.removeEventListener('pointerup', onWinUp)
  window.removeEventListener('pointercancel', onWinUp)
  if (dragging) {
    dragging = false
    if (stageRef.value) stageRef.value.classList.remove('is-dragging')
  }
  pauseUntil = performance.now() + 2400
}

function onStageDown(e) {
  if (reduced.value) return
  if (e.target && e.target.closest && e.target.closest('.barrel-ctrl')) return
  dragged = false
  dragStartX = e.clientX
  dragStartAngle = angle
  window.addEventListener('pointermove', onWinMove, { passive: true })
  window.addEventListener('pointerup', onWinUp)
  window.addEventListener('pointercancel', onWinUp)
}

function onStageKey(e) {
  if (e.key === 'ArrowLeft') {
    e.preventDefault()
    spin(1)
  } else if (e.key === 'ArrowRight') {
    e.preventDefault()
    spin(-1)
  }
}

function openDetail(e) {
  if (dragged) {
    dragged = false
    return
  }
  playPull(0.4)
  activeId.value = e.id
  nextTick(() => {
    const sec = sectionRef.value
    if (sec) {
      const r = sec.getBoundingClientRect()
      if (r.top < -40 || r.top > 140) {
        sec.scrollIntoView({ behavior: reduced.value ? 'auto' : 'smooth', block: 'start' })
      }
    }
    if (detailRef.value) detailRef.value.focus({ preventScroll: true })
  })
}

function closeDetail() {
  const id = activeId.value
  activeId.value = null
  nextTick(() => {
    applyBarrel()
    const i = POSTER_IDS.indexOf(id)
    const btn = posterBtns.value[i] || flatBtns.value[i]
    if (btn && btn.focus) {
      btn.scrollIntoView({ block: 'nearest' })
      btn.focus({ preventScroll: true })
    }
  })
}

function onDetailKey(e) {
  if (e.key === 'Escape' && activeId.value) {
    e.preventDefault()
    closeDetail()
  }
}

watch(reduced, (r) => {
  if (!r) {
    nextTick(() => applyBarrel())
  }
})

onMounted(() => {
  applyBarrel()
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(() => applyBarrel())
    if (stageRef.value) ro.observe(stageRef.value)
  }
  if (typeof IntersectionObserver !== 'undefined' && sectionRef.value) {
    io = new IntersectionObserver(
      (entries) => {
        visible = entries[0] ? entries[0].isIntersecting : true
      },
      { threshold: 0.05 }
    )
    io.observe(sectionRef.value)
  }
  raf = requestAnimationFrame(tick)
})

onUnmounted(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('pointermove', onWinMove)
  window.removeEventListener('pointerup', onWinUp)
  window.removeEventListener('pointercancel', onWinUp)
  if (ro) ro.disconnect()
  if (io) io.disconnect()
})
</script>

<template>
  <section id="gallery-wall" ref="sectionRef" class="wall" data-gallery aria-labelledby="wall-title" @keydown="onDetailKey">
    <div class="wall-in">
      <div class="wall-head">
        <div class="wall-head-l">
          <p class="wall-kicker">The poster wall · 2026</p>
          <h2 id="wall-title" class="wall-title">Spin the barrel, pick a sheet</h2>
          <p class="wall-lede">
            Eight sheets from this year’s run sit on one curved barrel. Drag it, use the arrows, or open a poster to read the run notes without leaving the wall.
          </p>
        </div>
        <OpticsBar />
      </div>

      <!-- In-place detail view -->
      <div v-if="activeEdition" ref="detailRef" class="pdetail" tabindex="-1" data-poster-detail>
        <div class="pdetail-art">
          <PosterSheet :edition="activeEdition" size="detail" loading="eager" />
        </div>
        <div class="pdetail-info">
          <p class="pdetail-kicker">SC–{{ activeEdition.no }} · {{ activeEdition.kindLabel }} · 2026</p>
          <h3 class="pdetail-title">{{ activeEdition.title }}</h3>
          <p class="pdetail-story">{{ activeEdition.story }}</p>

          <dl class="pdetail-facts">
            <div><dt>Medium</dt><dd>{{ activeEdition.medium }}</dd></div>
            <div><dt>Sheet</dt><dd>{{ activeEdition.sheet }}</dd></div>
            <div><dt>Ground</dt><dd>{{ activeEdition.ground }}</dd></div>
            <div><dt>Edition</dt><dd>Edition of {{ activeEdition.editionSize }}</dd></div>
            <div>
              <dt>Inks</dt>
              <dd class="pdetail-inks">
                <span v-for="ink in activeEdition.inks" :key="ink" class="ink-chip">{{ ink }}</span>
              </dd>
            </div>
            <div><dt>Price</dt><dd class="pdetail-price">${{ activeEdition.price }}</dd></div>
          </dl>

          <div class="pdetail-btns">
            <button type="button" class="btn btn--lime" data-detail-inquire @click="openInquiry(activeEdition.id)">
              Inquire about SC–{{ activeEdition.no }}
            </button>
            <button type="button" class="btn btn--ghost" data-detail-back @click="closeDetail">
              <span aria-hidden="true">←</span> Back to the barrel
            </button>
          </div>
          <a class="pdetail-all" href="#/editions">See all twelve editions <span aria-hidden="true">→</span></a>
        </div>
      </div>

      <!-- Curved 3D barrel (normal motion) -->
      <div
        v-else-if="!reduced"
        class="barrel-wrap"
        @pointerenter="onEnter"
        @pointerleave="onLeave"
        @focusin="onEnter"
        @focusout="onFocusOut"
      >
        <div
          ref="stageRef"
          class="barrel-stage"
          role="group"
          tabindex="0"
          aria-label="Curved barrel of eight 2026 posters. Drag or use the left and right arrow keys to spin; press a poster to open it."
          data-barrel-stage
          @pointerdown="onStageDown"
          @keydown="onStageKey"
        >
          <div ref="barrelRef" class="barrel" data-barrel>
            <button
              v-for="(e, i) in posters"
              :key="e.id"
              :ref="(el) => (posterBtns[i] = el)"
              type="button"
              class="barrel-item"
              :class="{ 'is-front': frontIdx === i }"
              :style="{ '--i': i }"
              :aria-label="`Open ${e.title}, edition ${e.no}`"
              :tabindex="frontIdx === i ? 0 : -1"
              data-poster-btn
              @click="openDetail(e)"
            >
              <PosterSheet :edition="e" />
            </button>
          </div>
          <span class="barrel-drag-hint" aria-hidden="true">drag to spin</span>
        </div>

        <div class="barrel-ctrl">
          <button type="button" class="barrel-arrow" aria-label="Previous sheet" data-barrel-prev @click="spin(1)">←</button>
          <div class="barrel-now" aria-live="polite">
            <span class="barrel-now-no">SC–{{ posters[frontIdx].no }}</span>
            <span class="barrel-now-title">{{ posters[frontIdx].title }}</span>
            <span class="barrel-now-count">{{ frontIdx + 1 }} / {{ N }}</span>
          </div>
          <button type="button" class="barrel-arrow" aria-label="Next sheet" data-barrel-next @click="spin(-1)">→</button>
        </div>
      </div>

      <!-- Flat wall (prefers-reduced-motion) -->
      <div v-else class="barrel-flat" data-barrel-flat>
        <ul class="barrel-flat-list">
          <li v-for="(e, i) in posters" :key="e.id">
            <button
              :ref="(el) => (flatBtns[i] = el)"
              type="button"
              class="barrel-flat-btn"
              :aria-label="`Open ${e.title}, edition ${e.no}`"
              @click="openDetail(e)"
            >
              <PosterSheet :edition="e" />
              <span class="barrel-flat-cap"><b>SC–{{ e.no }}</b> {{ e.title }}</span>
            </button>
          </li>
        </ul>
        <p class="barrel-flat-note">Reduced motion is on, so the barrel is laid flat as a wall of eight.</p>
      </div>
    </div>
  </section>
</template>
