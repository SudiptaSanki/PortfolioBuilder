<script setup>
import { ref, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { CREDITS } from '../data/content.js'
import ReelArt from './ReelArt.vue'

const pinEl = ref(null)
const viewportEl = ref(null)
const trackEl = ref(null)
const pinned = ref(false)
const activeIndex = ref(0)
const progress = ref(0)

let maxScroll = 0
let mqPinned = null
let mqReduce = null
let resizeRaf = 0

const clamp01 = (v) => Math.min(1, Math.max(0, v))

function applyPinned() {
  if (!pinned.value) {
    if (pinEl.value) pinEl.value.style.height = ''
    if (trackEl.value) trackEl.value.style.transform = ''
    return
  }
  const track = trackEl.value
  const pin = pinEl.value
  if (!track || !pin) return
  const rect = pin.getBoundingClientRect()
  const p = maxScroll > 0 ? clamp01(-rect.top / maxScroll) : 0
  progress.value = p
  track.style.transform = `translate3d(${(-p * maxScroll).toFixed(1)}px, 0, 0)`
  activeIndex.value = Math.min(CREDITS.length - 1, Math.round(p * (CREDITS.length - 1)))
}

function measure() {
  if (!pinned.value) return
  const track = trackEl.value
  const viewport = viewportEl.value
  const pin = pinEl.value
  if (!track || !viewport || !pin) return
  maxScroll = Math.max(0, track.scrollWidth - viewport.clientWidth)
  pin.style.height = `${window.innerHeight + maxScroll}px`
  applyPinned()
}

function onWindowScroll() {
  if (pinned.value) applyPinned()
}

function onNativeScroll() {
  if (pinned.value) return
  const vp = viewportEl.value
  if (!vp) return
  const max = vp.scrollWidth - vp.clientWidth
  const p = max > 0 ? clamp01(vp.scrollLeft / max) : 0
  progress.value = p
  activeIndex.value = Math.min(CREDITS.length - 1, Math.round(p * (CREDITS.length - 1)))
}

function goTo(i) {
  const idx = Math.max(0, Math.min(CREDITS.length - 1, i))
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const behavior = reduce ? 'auto' : 'smooth'
  if (pinned.value) {
    const pin = pinEl.value
    if (!pin) return
    const top = pin.getBoundingClientRect().top + window.scrollY
    const p = idx / Math.max(1, CREDITS.length - 1)
    window.scrollTo({ top: top + p * maxScroll + (idx === 0 ? 1 : 0), behavior })
  } else {
    const vp = viewportEl.value
    if (!vp) return
    const max = vp.scrollWidth - vp.clientWidth
    const p = idx / Math.max(1, CREDITS.length - 1)
    vp.scrollTo({ left: p * max, behavior })
  }
  activeIndex.value = idx
}

function prev() {
  goTo(activeIndex.value - 1)
}
function next() {
  goTo(activeIndex.value + 1)
}

function syncMode() {
  const nextPinned = !!(mqPinned?.matches && !mqReduce?.matches)
  if (nextPinned === pinned.value) {
    measure()
    return
  }
  pinned.value = nextPinned
  nextTick(() => {
    if (pinned.value) {
      const vp = viewportEl.value
      if (vp) vp.scrollLeft = 0
    }
    measure()
    applyPinned()
  })
}

function onResize() {
  if (resizeRaf) cancelAnimationFrame(resizeRaf)
  resizeRaf = requestAnimationFrame(() => {
    resizeRaf = 0
    measure()
    applyPinned()
  })
}

onMounted(() => {
  mqPinned = window.matchMedia('(min-width: 1024px)')
  mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)')
  mqPinned.addEventListener?.('change', syncMode)
  mqReduce.addEventListener?.('change', syncMode)
  syncMode()
  window.addEventListener('scroll', onWindowScroll, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
  // fonts / layout settle -> measure again
  window.setTimeout(measure, 350)
})

onBeforeUnmount(() => {
  mqPinned?.removeEventListener?.('change', syncMode)
  mqReduce?.removeEventListener?.('change', syncMode)
  window.removeEventListener('scroll', onWindowScroll)
  window.removeEventListener('resize', onResize)
  if (resizeRaf) cancelAnimationFrame(resizeRaf)
})
</script>

<template>
  <section id="reel" class="reel section" aria-labelledby="reel-title">
    <div ref="pinEl" class="reel__pin" :class="{ 'is-pinned': pinned }">
      <div class="reel__sticky">
        <div class="container">
          <header class="reel__head reveal">
            <div class="reel__head-left">
              <span class="eyebrow"><i class="eyebrow__no">02</i> REELS &amp; FILM CREDITS</span>
              <h2 id="reel-title" class="section-title">Work that had to hold <span class="grad">a room.</span></h2>
            </div>
            <div class="reel__head-right">
              <p>
                Six credits across features, documentary, broadcast and an adaptive game score.
                {{ pinned ? 'Keep scrolling to pull the reel sideways.' : 'Swipe or scroll the rail sideways.' }}
              </p>
              <div class="reel__controls">
                <span class="reel__count" data-testid="reel-count">
                  {{ String(activeIndex + 1).padStart(2, '0') }} <i>/</i> {{ String(CREDITS.length).padStart(2, '0') }}
                </span>
                <button
                  type="button"
                  class="reel__arrow"
                  aria-label="Previous credit"
                  data-testid="reel-prev"
                  :disabled="activeIndex === 0"
                  @click="prev"
                >
                  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5L7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
                </button>
                <button
                  type="button"
                  class="reel__arrow"
                  aria-label="Next credit"
                  data-testid="reel-next"
                  :disabled="activeIndex === CREDITS.length - 1"
                  @click="next"
                >
                  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5L13 10l-5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
                </button>
              </div>
            </div>
          </header>
        </div>

        <div
          ref="viewportEl"
          class="reel__viewport"
          :class="{ 'is-native': !pinned }"
          tabindex="0"
          role="region"
          aria-label="Film credits and reel cards"
          data-testid="reel-viewport"
          @scroll.passive="onNativeScroll"
        >
          <div ref="trackEl" class="reel__track" data-testid="reel-track">
            <article
              v-for="(c, i) in CREDITS"
              :key="c.id"
              class="reel-card"
              :class="['reel-card--' + c.accent, { 'is-current': i === activeIndex }]"
              :aria-label="`${c.title}, ${c.year}, ${c.type}`"
              :data-testid="'reel-card-' + i"
            >
              <div class="reel-card__head">
                <span class="reel-card__no">{{ c.no }}</span>
                <span class="reel-card__type">{{ c.type }}</span>
                <span class="reel-card__year">{{ c.year }}</span>
              </div>
              <ReelArt :art="c.art" :accent="c.accent" />
              <div class="reel-card__body">
                <h3 class="reel-card__title">{{ c.title }}</h3>
                <p class="reel-card__tag">{{ c.tagline }}</p>
                <p class="reel-card__blurb">{{ c.blurb }}</p>
              </div>
              <dl class="reel-card__meta">
                <div><dt>Role</dt><dd>{{ c.role }}</dd></div>
                <div><dt>Studio</dt><dd>{{ c.studio }}<template v-if="c.director !== '—'"> · dir. {{ c.director }}</template></dd></div>
                <div><dt>Format</dt><dd>{{ c.runtime }} · {{ c.format }}</dd></div>
              </dl>
              <div class="reel-card__foot">
                <span class="reel-card__award">{{ c.award }}</span>
                <div class="reel-card__tags">
                  <span v-for="t in c.tags" :key="t">{{ t }}</span>
                </div>
              </div>
            </article>
          </div>
        </div>

        <div class="container">
          <div class="reel__foot">
            <div class="reel__dots" role="group" aria-label="Jump to a credit">
              <button
                v-for="(c, i) in CREDITS"
                :key="c.id"
                type="button"
                class="reel__dot"
                :class="{ 'is-active': i === activeIndex }"
                :aria-label="`Show ${c.title}`"
                :aria-current="i === activeIndex ? 'true' : undefined"
                :data-testid="'reel-dot-' + i"
                @click="goTo(i)"
              >
                <span>{{ c.no }}</span>
              </button>
            </div>
            <div class="reel__progress" aria-hidden="true">
              <span :style="{ transform: `scaleX(${Math.max(0.045, progress)})` }"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
