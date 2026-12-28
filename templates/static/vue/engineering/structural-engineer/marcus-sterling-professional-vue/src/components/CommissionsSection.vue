<script setup>
// 03 — Selected commissions: horizontal scroll-driven gallery.
// Desktop & portrait: the section pins for one viewport height and vertical
// page scroll / pointer drag / wheel / arrow keys scrub a horizontal track.
// Reduced-motion & short landscape viewports: the same track becomes a native
// horizontal snap rail (no pinning) with drag and arrow buttons.
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { COMMISSIONS, COMMISSION_FILTERS } from '../data/practice.js'
import SplitText from './SplitText.vue'

const emit = defineEmits(['open-sheet'])

const filter = ref('all')
const pinned = ref(true)
const dragging = ref(false)
const activeIdx = ref(0)

const secEl = ref(null)
const viewportEl = ref(null)
const railEl = ref(null)
const trackEl = ref(null)
const barEl = ref(null)

const counts = computed(() => {
  const map = { all: COMMISSIONS.length }
  for (const c of COMMISSIONS) map[c.category] = (map[c.category] || 0) + 1
  return map
})
const filtered = computed(() =>
  filter.value === 'all' ? COMMISSIONS : COMMISSIONS.filter((c) => c.category === filter.value)
)

const pad2 = (n) => String(n).padStart(2, '0')

// non-reactive hot state
const metrics = { maxX: 0, secTop: 0, railMax: 0 }
let pinnedMq = null
let raf = 0
let ro = null
let drag = null
let suppressClick = false
let lastX = 0

function prefersReduced() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function setActive(idx) {
  const n = filtered.value.length
  const v = n <= 1 ? 0 : Math.max(0, Math.min(n - 1, idx))
  if (v !== activeIdx.value) activeIdx.value = v
}

function paintBar(p) {
  if (barEl.value) barEl.value.style.width = (Math.max(0, Math.min(1, p)) * 100).toFixed(1) + '%'
}

function measure() {
  const sec = secEl.value
  const track = trackEl.value
  const rail = railEl.value
  if (!sec || !track || !rail) return
  if (pinned.value) {
    metrics.secTop = sec.getBoundingClientRect().top + window.scrollY
    metrics.maxX = Math.max(0, track.scrollWidth - rail.clientWidth)
    sec.style.height = metrics.maxX > 0 ? `${Math.round(window.innerHeight + metrics.maxX)}px` : ''
    metrics.secTop = sec.getBoundingClientRect().top + window.scrollY
  } else {
    sec.style.height = ''
    metrics.maxX = 0
    metrics.railMax = Math.max(0, rail.scrollWidth - rail.clientWidth)
  }
}

function syncFromScroll() {
  if (!pinned.value || !trackEl.value) return
  const maxX = metrics.maxX
  if (maxX <= 0) {
    trackEl.value.style.transform = 'translate3d(0px, 0, 0)'
    paintBar(0)
    setActive(0)
    return
  }
  const y = window.scrollY || window.pageYOffset || 0
  const p = Math.max(0, Math.min(1, (y - metrics.secTop) / maxX))
  trackEl.value.style.transform = `translate3d(${(-p * maxX).toFixed(2)}px, 0, 0)`
  paintBar(p)
  const n = filtered.value.length
  setActive(Math.floor(p * (n - 1) + 0.05))
}

function activeFromRail() {
  const rail = railEl.value
  const track = trackEl.value
  if (!rail || !track) return 0
  const items = track.children
  if (!items.length) return 0
  const max = Math.max(0, rail.scrollWidth - rail.clientWidth)
  if (rail.scrollLeft <= 2) return 0
  if (max > 0 && rail.scrollLeft >= max - 2) return items.length - 1
  const mid = rail.scrollLeft + rail.clientWidth / 2
  let best = 0
  let bd = Infinity
  for (let i = 0; i < items.length; i++) {
    const c = items[i].offsetLeft + items[i].offsetWidth / 2
    const d = Math.abs(c - mid)
    if (d < bd) {
      bd = d
      best = i
    }
  }
  return best
}

function syncFromRail() {
  const rail = railEl.value
  if (!rail) return
  const max = Math.max(0, rail.scrollWidth - rail.clientWidth)
  const p = max > 0 ? Math.max(0, Math.min(1, rail.scrollLeft / max)) : 0
  paintBar(p)
  setActive(activeFromRail())
}

function onWindowScroll() {
  if (raf) return
  raf = requestAnimationFrame(() => {
    raf = 0
    if (pinned.value) syncFromScroll()
  })
}

function onRailScroll() {
  if (!pinned.value) syncFromRail()
}

function onWheel(e) {
  // horizontal trackpad / shift-wheel gestures scrub the pinned gallery
  if (!pinned.value) return
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 0) {
    e.preventDefault()
    window.scrollBy(0, e.deltaX)
  }
}

async function setFilter(id) {
  if (filter.value === id) return
  filter.value = id
  await nextTick()
  const sec = secEl.value
  if (sec) {
    sec.querySelectorAll('.reveal, .curtain').forEach((el) => el.classList.add('is-in'))
    if (pinned.value) {
      const top = sec.getBoundingClientRect().top + window.scrollY
      window.scrollTo({ top, behavior: 'instant' })
    }
  }
  if (railEl.value) railEl.value.scrollLeft = 0
  activeIdx.value = 0
  measure()
  if (pinned.value) syncFromScroll()
  else syncFromRail()
}

function step(dir) {
  const n = filtered.value.length
  if (n <= 1) return
  const target = Math.max(0, Math.min(n - 1, activeIdx.value + dir))
  if (pinned.value && metrics.maxX > 0) {
    measure()
    const y = metrics.secTop + (target / (n - 1)) * metrics.maxX
    window.scrollTo({ top: y, behavior: prefersReduced() ? 'auto' : 'smooth' })
  } else if (railEl.value && trackEl.value) {
    const items = trackEl.value.children
    const idx = Math.max(0, Math.min(items.length - 1, target))
    const it = items[idx]
    if (it) {
      const max = Math.max(0, railEl.value.scrollWidth - railEl.value.clientWidth)
      const center = it.offsetLeft + it.offsetWidth / 2 - railEl.value.clientWidth / 2
      railEl.value.scrollTo({ left: Math.max(0, Math.min(max, center)), behavior: 'auto' })
      syncFromRail()
    }
  }
}

function onKeydown(e) {
  if (e.defaultPrevented) return
  const tag = (e.target?.tagName || '').toLowerCase()
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    step(1)
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    step(-1)
  }
}

// ---- pointer drag -----------------------------------------------------------
function onDragStart(e) {
  if (e.pointerType === 'mouse' && e.button !== 0) return
  if (!pinned.value && e.pointerType === 'touch') return // native touch scrolling in rail mode
  if (e.target?.closest?.('button, a')) return
  drag = {
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    scrollY: window.scrollY || 0,
    scrollLeft: railEl.value?.scrollLeft || 0,
    active: false,
    ptrType: e.pointerType,
  }
  lastX = e.clientX
}

function onDragMove(e) {
  if (!drag || e.pointerId !== drag.id) return
  const dx = e.clientX - drag.x
  const dy = e.clientY - drag.y
  if (!drag.active) {
    if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) {
      drag.active = true
      dragging.value = true
      try {
        railEl.value?.setPointerCapture?.(e.pointerId)
      } catch (_) {}
    } else if (Math.abs(dy) > 8) {
      drag = null
      return
    } else {
      return
    }
  }
  lastX = e.clientX
  if (pinned.value && metrics.maxX > 0) {
    const lo = metrics.secTop
    const hi = metrics.secTop + metrics.maxX
    window.scrollTo(0, Math.min(hi, Math.max(lo, drag.scrollY - dx)))
  } else if (railEl.value) {
    railEl.value.scrollLeft = drag.scrollLeft - dx
  }
  suppressClick = true
  if (e.cancelable && drag.ptrType === 'touch') e.preventDefault()
}

function onDragEnd(e) {
  if (!drag || (e && e.pointerId !== drag.id)) return
  const was = drag.active
  drag = null
  if (was) {
    dragging.value = false
    window.setTimeout(() => {
      suppressClick = false
    }, 40)
  }
}

function onRailClick(e) {
  if (suppressClick) {
    e.preventDefault()
    e.stopPropagation()
  }
}

function openCard(id, e) {
  if (suppressClick) {
    e?.preventDefault?.()
    return
  }
  emit('open-sheet', id)
}

// ---- lifecycle -----------------------------------------------------------------
function onMqChange(e) {
  setPinned(e.matches)
}

async function setPinned(v) {
  pinned.value = v
  if (trackEl.value) trackEl.value.style.transform = ''
  if (railEl.value) railEl.value.scrollLeft = 0
  if (secEl.value) secEl.value.style.height = ''
  activeIdx.value = 0
  await nextTick()
  measure()
  paintBar(0)
  if (pinned.value) syncFromScroll()
  else syncFromRail()
}

function onResize() {
  measure()
  if (pinned.value) syncFromScroll()
  else syncFromRail()
}

let roRaf = 0
function scheduleMeasure() {
  if (roRaf) return
  roRaf = requestAnimationFrame(() => {
    roRaf = 0
    onResize()
  })
}

onMounted(() => {
  pinnedMq = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 561px)')
  pinned.value = pinnedMq.matches
  pinnedMq.addEventListener?.('change', onMqChange)
  window.addEventListener('scroll', onWindowScroll, { passive: true })
  window.addEventListener('resize', scheduleMeasure, { passive: true })
  railEl.value?.addEventListener('wheel', onWheel, { passive: false })
  railEl.value?.addEventListener('scroll', onRailScroll, { passive: true })
  // measure synchronously before the first paint so the pinned section height
  // is already reserved (Zero-CLS)
  measure()
  if (pinned.value) syncFromScroll()
  else syncFromRail()
  nextTick(() => {
    measure()
    if (pinned.value) syncFromScroll()
    else syncFromRail()
  })
  document.fonts?.ready?.then(scheduleMeasure).catch(() => {})
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(scheduleMeasure)
    if (railEl.value) ro.observe(railEl.value)
    if (trackEl.value) ro.observe(trackEl.value)
  }
})

onBeforeUnmount(() => {
  pinnedMq?.removeEventListener?.('change', onMqChange)
  window.removeEventListener('scroll', onWindowScroll)
  window.removeEventListener('resize', scheduleMeasure)
  railEl.value?.removeEventListener('wheel', onWheel)
  railEl.value?.removeEventListener('scroll', onRailScroll)
  ro?.disconnect()
  if (raf) cancelAnimationFrame(raf)
  if (roRaf) cancelAnimationFrame(roRaf)
})
</script>

<template>
  <section
    id="commissions"
    ref="secEl"
    class="comm theme-dark"
    :class="{ 'comm--rail': !pinned, 'is-dragging': dragging }"
    data-zone="dark"
    aria-labelledby="comm-title"
    @keydown="onKeydown"
  >
    <div class="comm__pin">
      <div ref="viewportEl" class="comm__viewport">
        <header class="comm__head">
          <div class="comm__head-left">
            <p class="kicker"><span class="kicker__num">03</span> Selected commissions</p>
            <SplitText
              id="comm-title"
              class="sec-title comm__title"
              :parts="[{ t: 'Six buildings that ' }, { t: 'had to hold.', em: true }]"
            />
          </div>
          <div class="comm__head-right">
            <p class="sec-lede">
              Each card opens a technical sheet — client sector, span and load, the governing code standard and what
              actually happened on site.
            </p>
            <div class="comm__bar">
              <div class="comm__filters" role="group" aria-label="Filter commissions by discipline">
                <button
                  v-for="f in COMMISSION_FILTERS"
                  :key="f.id"
                  class="comm__chip"
                  :class="{ 'is-on': filter === f.id }"
                  :aria-pressed="filter === f.id"
                  type="button"
                  @click="setFilter(f.id)"
                >
                  {{ f.label }}
                  <span class="comm__chip-n">{{ counts[f.id] || 0 }}</span>
                </button>
              </div>
              <p class="comm__count mono" aria-live="polite">Showing {{ filtered.length }} of {{ COMMISSIONS.length }}</p>
            </div>
          </div>
        </header>

        <div
          ref="railEl"
          class="comm__rail"
          role="region"
          aria-label="Commission gallery — scroll, drag or use the arrow keys"
          @pointerdown="onDragStart"
          @pointermove="onDragMove"
          @pointerup="onDragEnd"
          @pointercancel="onDragEnd"
          @dragstart.prevent
          @click="onRailClick"
        >
          <ul ref="trackEl" class="comm__track">
            <li v-for="(c, i) in filtered" :key="c.id" class="comm__item">
              <article class="case" :class="{ 'is-active': activeIdx === i }">
                <figure class="case__media curtain" :class="{ 'curtain--r': i % 2 === 1 }">
                  <img :src="c.image" width="1100" height="733" :alt="c.imageAlt" loading="lazy" decoding="async" />
                  <span class="case__cat mono">{{ c.categoryLabel }}</span>
                  <span class="case__ref mono">{{ c.ref }}</span>
                  <figcaption class="case__cap mono">{{ c.place }} · {{ c.year }}</figcaption>
                </figure>

                <div class="case__body">
                  <div class="case__top">
                    <p class="case__sector mono">{{ c.sector }}</p>
                    <span class="case__idx mono" aria-hidden="true">{{ pad2(i + 1) }} / {{ pad2(filtered.length) }}</span>
                  </div>
                  <h3 class="case__title">{{ c.title }}</h3>
                  <p class="case__blurb">{{ c.blurb }}</p>

                  <dl class="case__metrics">
                    <div v-for="m in c.metrics" :key="m.label" class="case__metric">
                      <dt>{{ m.label }}</dt>
                      <dd>{{ m.value }}</dd>
                    </div>
                  </dl>

                  <button
                    class="case__hit"
                    type="button"
                    :aria-label="`Open technical sheet for ${c.title}`"
                    @click="openCard(c.id, $event)"
                  >
                    <span>Open technical sheet</span>
                    <span class="case__arr" aria-hidden="true">↗</span>
                  </button>
                </div>
              </article>
            </li>
          </ul>
        </div>

        <footer class="comm__foot">
          <div class="comm__prog" aria-hidden="true"><i ref="barEl"></i></div>
          <p class="comm__pos mono" aria-live="polite">
            <strong>{{ pad2(activeIdx + 1) }}</strong> / {{ pad2(filtered.length) }}
            <span class="comm__pos-title">— {{ filtered[activeIdx]?.title }}</span>
          </p>
          <div class="comm__nav">
            <span class="comm__hint mono" aria-hidden="true">SCROLL · DRAG · ← →</span>
            <button
              class="comm__btn"
              type="button"
              aria-label="Previous commission"
              :disabled="activeIdx === 0"
              @click="step(-1)"
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              class="comm__btn"
              type="button"
              aria-label="Next commission"
              :disabled="activeIdx === filtered.length - 1"
              @click="step(1)"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </footer>
      </div>
    </div>
  </section>
</template>
