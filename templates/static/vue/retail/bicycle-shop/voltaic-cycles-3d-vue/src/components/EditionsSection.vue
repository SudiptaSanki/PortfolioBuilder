<script setup>
// Three V—01 editions in a scroll-driven sticky horizontal showcase.
// On narrow / short / reduced-motion viewports it becomes a native snap rail.
import { ref, onMounted, onBeforeUnmount, computed, nextTick } from 'vue'
import { EDITIONS } from '../data/platform.js'
import EditionDrawing from './EditionDrawing.vue'
import EditionDialog from './EditionDialog.vue'

const emit = defineEmits(['test-ride'])

const rootEl = ref(null)
const viewportEl = ref(null)
const trackEl = ref(null)

const railMode = ref(false)
const active = ref(0)
const pinX = ref(0)
const progress = ref(0)
const sheetOpen = ref(false)
const sheetIndex = ref(0)

let ticking = false
let pinLock = false
let pinUnlockTimer = 0
let railLock = false
let railLockTimer = 0
let resizeObs = null
let mqNarrow = null
let mqShort = null
let mqReduce = null

const pad2 = (n) => String(n).padStart(2, '0')

const trackStyle = computed(() => (railMode.value ? {} : { transform: `translate3d(${-pinX.value}px, 0, 0)` }))
const progressWidth = computed(() => {
  if (railMode.value) return `${((active.value + 1) / EDITIONS.length) * 100}%`
  return `${Math.round(progress.value * 100)}%`
})

function setActive(i) {
  active.value = Math.max(0, Math.min(EDITIONS.length - 1, i))
}

function onScroll() {
  if (ticking || railMode.value || !rootEl.value) return
  ticking = true
  requestAnimationFrame(() => {
    ticking = false
    const el = rootEl.value
    const vp = viewportEl.value
    const track = trackEl.value
    if (!el || !vp || !track) return
    const total = el.offsetHeight - window.innerHeight
    const rect = el.getBoundingClientRect()
    const p = total > 0 ? Math.max(0, Math.min(1, -rect.top / total)) : 0
    progress.value = p
    const maxX = Math.max(0, track.scrollWidth - vp.clientWidth)
    pinX.value = p * maxX
    if (!pinLock) setActive(Math.round(p * (EDITIONS.length - 1)))
  })
}

function onRailScroll() {
  if (railLock) return
  const vp = viewportEl.value
  if (!vp || !railMode.value) return
  const panels = trackEl.value?.querySelectorAll('.edition')
  if (!panels || !panels.length) return
  const w = panels[0].offsetWidth + 24
  const i = Math.max(0, Math.min(EDITIONS.length - 1, Math.round(vp.scrollLeft / w)))
  setActive(i)
  progress.value = i / (EDITIONS.length - 1)
}

function go(dir) {
  const max = EDITIONS.length - 1
  const target = Math.max(0, Math.min(max, active.value + dir))
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (railMode.value) {
    const vp = viewportEl.value
    const panels = trackEl.value?.querySelectorAll('.edition')
    if (!vp || !panels?.length) return
    const w = panels[0].offsetWidth + 24
    railLock = true
    clearTimeout(railLockTimer)
    railLockTimer = setTimeout(() => {
      railLock = false
    }, reduced ? 90 : 900)
    vp.scrollTo({ left: target * w, behavior: reduced ? 'auto' : 'smooth' })
    setActive(target)
  } else {
    const el = rootEl.value
    if (!el) return
    const total = el.offsetHeight - window.innerHeight
    const top = el.offsetTop + (target / max) * total
    pinLock = true
    clearTimeout(pinUnlockTimer)
    pinUnlockTimer = setTimeout(releasePinLock, reduced ? 80 : 4500)
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
    setActive(target)
  }
}

function releasePinLock() {
  if (!pinLock) return
  pinLock = false
  clearTimeout(pinUnlockTimer)
  onScroll()
}

function onScrollEnd() {
  if (pinLock) releasePinLock()
}

function evalMode() {
  const reduced = !!mqReduce?.matches
  railMode.value = reduced || !!mqNarrow?.matches || !!mqShort?.matches
  if (railMode.value) {
    pinX.value = 0
    nextTick(onRailScroll)
  } else {
    nextTick(onScroll)
  }
}

function openSheet(i) {
  sheetIndex.value = i
  sheetOpen.value = true
}

function onTestRide(payload) {
  sheetOpen.value = false
  emit('test-ride', payload)
}

function onKeydown(e) {
  if (sheetOpen.value) return
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
  if (railMode.value) return
  const tag = (e.target?.tagName || '').toLowerCase()
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return
  const rect = rootEl.value?.getBoundingClientRect()
  if (!rect || rect.bottom < 80 || rect.top > window.innerHeight - 80) return
  e.preventDefault()
  go(e.key === 'ArrowRight' ? 1 : -1)
}

onMounted(() => {
  mqNarrow = window.matchMedia('(max-width: 880px)')
  mqShort = window.matchMedia('(max-height: 560px)')
  mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)')
  evalMode()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('scrollend', onScrollEnd)
  window.addEventListener('resize', evalMode)
  mqNarrow.addEventListener?.('change', evalMode)
  mqShort.addEventListener?.('change', evalMode)
  mqReduce.addEventListener?.('change', evalMode)
  window.addEventListener('keydown', onKeydown)
  if (typeof ResizeObserver !== 'undefined') {
    resizeObs = new ResizeObserver(() => onScroll())
    if (trackEl.value) resizeObs.observe(trackEl.value)
    if (viewportEl.value) resizeObs.observe(viewportEl.value)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('scrollend', onScrollEnd)
  window.removeEventListener('resize', evalMode)
  mqNarrow?.removeEventListener?.('change', evalMode)
  mqShort?.removeEventListener?.('change', evalMode)
  mqReduce?.removeEventListener?.('change', evalMode)
  window.removeEventListener('keydown', onKeydown)
  clearTimeout(pinUnlockTimer)
  clearTimeout(railLockTimer)
  resizeObs?.disconnect()
})
</script>

<template>
  <section
    id="editions"
    ref="rootEl"
    class="editions"
    :class="railMode ? 'editions--rail' : 'editions--pin'"
    aria-labelledby="editions-title"
  >
    <div class="editions__pin">
      <div class="editions__head wrap">
        <div class="editions__head-left">
          <p class="kicker mono"><span class="kicker__num">02</span> Three editions · one platform</p>
          <h2 id="editions-title" class="editions__title">One spine.<br /><em>Three cities.</em></h2>
        </div>
        <div class="editions__head-right">
          <p class="editions__lede">
            Same 540 Wh spine and 95 Nm hub, re-drawn around three ways people actually ride. Open a geometry sheet
            for every tube, angle and component.
          </p>
          <div class="editions__controls">
            <button class="icon-btn" type="button" aria-label="Previous edition" data-ctl="prev" @click="go(-1)">
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
                <path d="M17 6H1M6 1 1 6l5 5" stroke="currentColor" stroke-width="1.6" />
              </svg>
            </button>
            <span class="mono editions__count" aria-hidden="true">{{ pad2(active + 1) }} / 03</span>
            <button class="icon-btn" type="button" aria-label="Next edition" data-ctl="next" @click="go(1)">
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
                <path d="M1 6h16M12 1l5 5-5 5" stroke="currentColor" stroke-width="1.6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div ref="viewportEl" class="editions__viewport" @scroll.passive="onRailScroll">
        <div ref="trackEl" class="editions__track" :style="trackStyle">
          <article
            v-for="(ed, i) in EDITIONS"
            :key="ed.id"
            class="edition"
            :class="{ 'is-active': active === i }"
            :data-edition="ed.id"
            :style="{ '--ed-accent': ed.accent }"
          >
            <div class="edition__info">
              <div class="edition__top mono">
                <span class="edition__index">{{ ed.index }} / 03</span>
                <span class="edition__price">{{ ed.price }}</span>
              </div>
              <h3 class="edition__name">{{ ed.name }}</h3>
              <p class="edition__tag">{{ ed.tagline }}</p>
              <p class="edition__body">{{ ed.description }}</p>

              <dl class="edition__metrics">
                <div>
                  <dt class="mono">RANGE</dt>
                  <dd>{{ ed.rangeLabel }}</dd>
                </div>
                <div>
                  <dt class="mono">MASS</dt>
                  <dd>{{ ed.weight }}</dd>
                </div>
                <div>
                  <dt class="mono">PAYLOAD</dt>
                  <dd>{{ ed.payload }}</dd>
                </div>
                <div>
                  <dt class="mono">TYRE</dt>
                  <dd>{{ ed.tyre }}</dd>
                </div>
              </dl>

              <ul class="edition__highlights">
                <li v-for="h in ed.highlights" :key="h">{{ h }}</li>
              </ul>

              <div class="edition__ctas">
                <button class="btn btn--volt" type="button" :data-sheet="ed.id" @click="openSheet(i)">
                  Geometry &amp; components <span class="btn__arr" aria-hidden="true">→</span>
                </button>
                <button class="btn btn--ghost" type="button" :data-ride="ed.id" @click="emit('test-ride', { edition: ed.id })">
                  Book a test ride
                </button>
              </div>
            </div>

            <div class="edition__drawing">
              <div class="edition__drawing-frame">
                <EditionDrawing :edition="ed" />
                <div class="edition__drawing-meta mono">
                  <span>DWG V—01-{{ ed.index }}</span>
                  <span>{{ ed.gearing.toUpperCase() }}</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>

      <div class="editions__foot wrap">
        <div class="editions__progress" aria-hidden="true"><i :style="{ width: progressWidth }"></i></div>
        <p class="editions__hint mono" aria-hidden="true">
          {{ railMode ? 'SWIPE · OR USE THE ARROWS' : 'SCROLL · ARROW KEYS · USE THE ARROWS' }}
        </p>
      </div>
    </div>

    <EditionDialog
      v-model:open="sheetOpen"
      :index="sheetIndex"
      @update:index="sheetIndex = $event"
      @test-ride="onTestRide"
    />
  </section>
</template>
