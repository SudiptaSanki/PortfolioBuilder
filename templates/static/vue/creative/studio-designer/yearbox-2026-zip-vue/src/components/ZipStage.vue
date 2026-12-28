<script setup>
// ZipStage — the sticky "unzip the year" scene.
//
// One physical metaphor drives the whole scroll:
//   0.00 → 0.28  the metal zipper pull travels the track; teeth split behind it
//   0.24 → 0.47  the frosted-glass lid hinges open in 3D (rotateX, perspective)
//   0.36 → 0.80  twelve milestone cards rise out of the folder in a staggered fan
//   0.70 → 0.98  the fan flies into the interactive 4×3 desktop grid
//   0.98 → 1.00  the grid holds, fully clickable, while the section is still pinned
//
// Positions are computed in JS as layout targets and chased by a real spring
// integrator per card (velocity + stiffness + damping), so cards overshoot,
// lag and settle instead of following the scrollbar mechanically.
import { ref, computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { MoveDown, ArrowUp, Play, Square, Sparkles } from 'lucide-vue-next'
import MilestoneCard from './MilestoneCard.vue'
import { releases, HIGHLIGHT_INDEXES } from '../data/releases'

const props = defineProps({
  reduced: { type: Boolean, default: false },
  sound: { type: Boolean, default: false },
})
const emit = defineEmits(['open', 'sound'])

const N = releases.length
const HIGHLIGHTS = HIGHLIGHT_INDEXES

const stageEl = ref(null)
const sceneEl = ref(null)
const lidEl = ref(null)
const cardDoms = []
function setCardRef(el, i) {
  cardDoms[i] = el ? el.$el || el : null
}

const layoutName = ref('desktop')
const pState = ref(0)
const unpacked = ref(0)
const tourOn = ref(false)
const tourMsg = ref('')
const activeSpot = ref(-1)
const isReady = ref(false)

// Timeline (in 0..1 scroll progress)
const ZIP_END = 0.28
const LID_START = 0.24
const LID_END = 0.47
const RISE_START = 0.36
const RISE_STAGGER = 0.02
const RISE_DUR = 0.22
const GRID_START = 0.70
const GRID_STAGGER = 0.01
const GRID_DUR = 0.17
const HOLD_RATIO = 0.85 // viewport heights of pinned "all 12" hold at p = 1

// Spring (per 60 fps frame; sub-stepped so slow frames stay stable)
const STIFF = 0.14
const DAMP = 0.81

const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v)
const lerp = (a, b, t) => a + (b - a) * t
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

let top = 0
let travel = 1
let L = null
let pRaw = 0
let cur = []
let vel = []
let vis = new Uint8Array(N)
let rafId = 0
let lastT = 0
let tween = null
let tourTimers = []
let lastZipSound = 0
let prevP = 0
let resizeTimer = 0

// ------------------------------------------------------------------ layout

function pickVariant(vw, vh) {
  if (vw <= 560) return 'mobile'
  if (vh <= 500) return 'landscape'
  if (vw < 1040) return 'tablet'
  return 'desktop'
}

function buildLayout() {
  const scene = sceneEl.value
  if (!scene) return
  const vw = window.innerWidth
  const vh = window.innerHeight
  const variant = pickVariant(vw, vh)
  layoutName.value = variant
  const W = scene.clientWidth || vw
  let H = props.reduced ? 2000 : scene.clientHeight || vh * 0.7
  let cols = 4
  let rows = 3
  let gapX = 20
  let gapY = 16
  let padX = 24
  let cw = 236
  let ch = 160
  let fan = { R: 620, A: 44, yc: -74, scale: 0.95 }
  let foldDy = 24
  let gridDy = -2

  if (variant === 'mobile') {
    cols = 2
    rows = 6
    gapX = 10
    gapY = 9
    padX = 6
    cw = Math.floor((W - padX * 2 - gapX) / 2)
    ch = clamp(Math.floor((H - 8 - gapY * (rows - 1)) / rows), 64, 92)
    fan = { mode: 'ribbon', R: 0, A: 10, yc: 0, scale: 0.95 }
    foldDy = 0
    gridDy = 0
  } else if (variant === 'landscape') {
    cols = 4
    rows = 3
    gapX = 10
    gapY = 8
    padX = 8
    cw = Math.floor((W - padX * 2 - gapX * 3) / 4)
    ch = clamp(Math.floor((H - 8 - gapY * (rows - 1)) / rows), 62, 92)
    fan = { R: Math.min(470, Math.max(330, H * 1.3)), A: 36, yc: -12, scale: 0.86 }
    foldDy = 0
    gridDy = 0
  } else if (variant === 'tablet') {
    cols = 3
    rows = 4
    gapX = 14
    gapY = 12
    padX = 20
    cw = Math.min(236, Math.floor((W - padX * 2 - gapX * 2) / 3))
    ch = clamp(Math.min(Math.round(cw * 0.68), Math.floor((H - 16 - gapY * 3) / 4)), 104, 170)
    fan = { R: Math.min(560, H * 0.86), A: 42, yc: -44, scale: 0.92 }
    foldDy = 16
    gridDy = -4
  } else {
    cols = 4
    rows = 3
    gapX = 20
    gapY = 16
    padX = 24
    cw = Math.min(236, Math.floor((W - padX * 2 - gapX * 3) / 4))
    ch = Math.min(Math.round(cw * 0.68), Math.floor((H - 16 - gapY * 2) / 3))
    fan = { R: Math.min(640, H * 0.86), A: 44, yc: -74, scale: 0.95 }
    foldDy = 24
    gridDy = -2
  }

  const gridH = rows * ch + (rows - 1) * gapY
  if (props.reduced) {
    // Static layout: the scene grows to exactly fit the grid.
    H = Math.round(gridH + 12)
    scene.style.height = H + 'px'
  }

  L = { variant, cols, rows, gapX, gapY, cw, ch, fan, foldDy, gridDy, gridH, W, H }

  const st = stageEl.value.style
  st.setProperty('--cw', cw + 'px')
  st.setProperty('--ch', ch + 'px')
  st.setProperty('--fold-dy', foldDy + 'px')
}

function measure() {
  const el = stageEl.value
  if (!el) return
  top = el.getBoundingClientRect().top + window.scrollY
  const vh = window.innerHeight
  const hold = vh * HOLD_RATIO
  travel = Math.max(1, el.offsetHeight - vh - hold)
}

// ------------------------------------------------------------------ targets

function targetsFor(pp) {
  const out = new Array(N)
  const fanScale = L ? L.fan.scale : 0.95
  for (let i = 0; i < N; i += 1) {
    const k = (i - (N - 1) / 2) / ((N - 1) / 2)
    let fx
    let fy
    let fr
    if (L.fan.mode === 'ribbon') {
      // Narrow screens: a diagonal cascade dealt up out of the folder
      fx = k * L.W * 0.115 + (i % 2 ? 12 : -12)
      fy = -k * L.H * 0.34
      fr = k * L.fan.A
    } else {
      const th = k * L.fan.A * (Math.PI / 180)
      fx = L.fan.R * Math.sin(th)
      fy = L.fan.R * (1 - Math.cos(th)) + L.fan.yc
      fr = k * L.fan.A * 0.84
    }

    // Pile: tucked inside the folder, nearly edge-on
    const px = (i - (N - 1) / 2) * 2.4
    const py = L.foldDy - 6 + k * 1.2
    const pr = k * 0.8
    const ps = 0.42

    const ts = RISE_START + i * RISE_STAGGER
    const t = clamp((pp - ts) / RISE_DUR)
    const e = easeOutCubic(t)
    let x = lerp(px, fx, e)
    let y = lerp(py, fy, e)
    let r = lerp(pr, fr, e)
    let s = lerp(ps, fanScale, e)

    const gs = GRID_START + i * GRID_STAGGER
    const g = easeInOutCubic(clamp((pp - gs) / GRID_DUR))
    const col = i % L.cols
    const row = Math.floor(i / L.cols)
    const gx = (col - (L.cols - 1) / 2) * (L.cw + L.gapX)
    const gy = (row - (L.rows - 1) / 2) * (L.ch + L.gapY) + L.gridDy
    x = lerp(x, gx, g)
    y = lerp(y, gy, g)
    r = lerp(r, 0, g)
    s = lerp(s, 1, g)

    out[i] = { x, y, r, s, o: t <= 0 ? 0 : clamp(t * 2.6), t }
  }
  return out
}

function applyCard(i, st) {
  const el = cardDoms[i]
  if (!el) return
  el.style.transform =
    `translate(-50%, -50%) translate3d(${st.x.toFixed(2)}px, calc(${st.y.toFixed(2)}px - var(--lift, 0px)), 0) ` +
    `perspective(820px) rotateY(var(--ry, 0deg)) rotateX(var(--rx, 0deg)) ` +
    `rotate(${st.r.toFixed(2)}deg) scale(calc(${st.s.toFixed(4)} * var(--press, 1)))`
  el.style.opacity = st.o.toFixed(3)
  const show = st.o > 0.02
  if (show !== !!vis[i]) {
    vis[i] = show ? 1 : 0
    el.style.visibility = show ? 'visible' : 'hidden'
    el.style.pointerEvents = show ? '' : 'none'
    el.tabIndex = show ? 0 : -1
  }
}

function snapTo(p) {
  const targets = targetsFor(p)
  for (let i = 0; i < N; i += 1) {
    cur[i] = { ...targets[i] }
    vel[i] = { x: 0, y: 0, r: 0, s: 0 }
    applyCard(i, cur[i])
  }
}

// ------------------------------------------------------------------ scroll → progress

function scrollForP(pp) {
  return Math.round(top + clamp(pp) * travel)
}

function setProgress(raw) {
  pRaw = clamp(raw)
  const st = stageEl.value.style
  st.setProperty('--p', pRaw.toFixed(4))

  // Zipper pull + teeth split
  const zp = easeInOutCubic(clamp(pRaw / ZIP_END))
  st.setProperty('--zp', zp.toFixed(4))
  // Pull tab swings a little while the pull is travelling
  st.setProperty('--tab', (Math.sin(zp * Math.PI * 2.2) * (1 - zp * 0.55) * 16).toFixed(2) + 'deg')

  // Lid hinge + inner glow
  const loRaw = clamp((pRaw - LID_START) / (LID_END - LID_START))
  const lo = easeInOutCubic(loRaw)
  st.setProperty('--lo', lo.toFixed(4))
  st.setProperty('--inner', clamp((loRaw - 0.1) / 0.5).toFixed(3))
  if (lidEl.value) lidEl.value.style.zIndex = lo > 0.34 ? '1' : '8'

  // Hero copy steps out of the way, folder recedes behind the landing grid
  st.setProperty('--copyfade', smoothstep(0.015, 0.2, pRaw).toFixed(4))
  st.setProperty('--ff', easeInOutCubic(clamp((pRaw - 0.62) / 0.3)).toFixed(4))

  let count = 0
  for (let i = 0; i < N; i += 1) {
    const ts = RISE_START + i * RISE_STAGGER
    if ((pRaw - ts) / RISE_DUR >= 0.92) count += 1
  }
  if (count !== unpacked.value) unpacked.value = count
  pState.value = Math.round(pRaw * 1000) / 1000
  const ready = pRaw >= 0.955
  if (ready !== isReady.value) isReady.value = ready

  // Sound cues (only ever audible when the visitor switched sound on)
  if (props.sound && !props.reduced) {
    if (prevP < LID_START && pRaw >= LID_START) emit('sound', 'pop')
    const now = performance.now()
    if (Math.abs(pRaw - prevP) > 0.01 && now - lastZipSound > 110) {
      lastZipSound = now
      emit('sound', 'zip')
    }
  }
  prevP = pRaw
}

function readScroll() {
  if (props.reduced) return
  const raw = travel > 0 ? (window.scrollY - top) / travel : 0
  setProgress(raw)
}

// ------------------------------------------------------------------ rAF: tween + spring

function kick() {
  if (props.reduced) return
  if (!rafId) rafId = requestAnimationFrame(tick)
}

function startTween(toY, dur, done = null, isTour = false) {
  tween = { from: window.scrollY, to: toY, start: performance.now(), dur, done, tour: isTour }
  kick()
}

function stepTween(now) {
  if (!tween) return false
  const k = clamp((now - tween.start) / tween.dur)
  const e = easeInOutCubic(k)
  const y = tween.from + (tween.to - tween.from) * e
  window.scrollTo({ top: y, left: 0, behavior: 'instant' })
  readScroll()
  if (k >= 1) {
    const done = tween.done
    tween = null
    if (done) done()
    return false
  }
  return true
}

function tick(now) {
  rafId = 0
  const dtf = lastT ? Math.min(2.6, Math.max(0.4, (now - lastT) / 16.667)) : 1
  lastT = now
  let busy = false
  if (tween) busy = stepTween(now)

  if (L) {
    const targets = targetsFor(pRaw)
    let moving = false
    const steps = Math.max(1, Math.ceil(dtf))
    const sd = dtf / steps
    const dSub = Math.pow(DAMP, sd)
    for (let i = 0; i < N; i += 1) {
      const t = targets[i]
      let c = cur[i]
      if (!c) {
        c = { ...t }
        cur[i] = c
        vel[i] = { x: 0, y: 0, r: 0, s: 0 }
      }
      const v = vel[i]
      for (let a = 0; a < 4; a += 1) {
        const key = a === 0 ? 'x' : a === 1 ? 'y' : a === 2 ? 'r' : 's'
        for (let s = 0; s < steps; s += 1) {
          v[key] += (t[key] - c[key]) * STIFF * sd
          v[key] *= dSub
          c[key] += v[key] * sd
        }
        if (Math.abs(t[key] - c[key]) > 0.03 || Math.abs(v[key]) > 0.03) moving = true
      }
      applyCard(i, { x: c.x, y: c.y, r: c.r, s: c.s, o: t.o })
    }
    busy = busy || moving
  }

  if (busy) kick()
  else lastT = 0
}

function onScroll() {
  if (props.reduced) return
  readScroll()
  kick()
}

// ------------------------------------------------------------------ controls

function clearTourTimers() {
  tourTimers.forEach((t) => clearTimeout(t))
  tourTimers = []
}

function stopTourSilent() {
  clearTourTimers()
  if (tween && tween.tour) tween = null
  tourOn.value = false
  tourMsg.value = ''
  activeSpot.value = -1
}

function startTour() {
  if (props.reduced) return
  stopTourSilent()
  tourOn.value = true
  emit('sound', 'click')
  const run = () => {
    let k = 0
    const step = () => {
      if (!tourOn.value) return
      const idx = HIGHLIGHTS[k]
      activeSpot.value = idx
      tourMsg.value = `${k + 1} of ${HIGHLIGHTS.length} · ${releases[idx].month} — ${releases[idx].title}`
      emit('sound', 'tick')
      k += 1
      if (k < HIGHLIGHTS.length) tourTimers.push(setTimeout(step, 1900))
      else
        tourTimers.push(
          setTimeout(() => {
            stopTourSilent()
            emit('sound', 'click')
          }, 2100)
        )
    }
    step()
  }
  if (pRaw < 0.985) startTween(scrollForP(1), 2300, run, true)
  else run()
}

function stopTour() {
  if (!tourOn.value) return
  stopTourSilent()
  emit('sound', 'click')
}

function toggleTour() {
  if (tourOn.value) stopTour()
  else startTour()
}

function advance() {
  if (props.reduced) return
  stopTourSilent()
  emit('sound', 'click')
  if (pRaw > 0.5) startTween(scrollForP(0), 950)
  else startTween(scrollForP(1), 1150)
}

function jumpTo(i) {
  if (props.reduced) return
  stopTourSilent()
  emit('sound', i)
  const target = clamp(RISE_START + i * RISE_STAGGER + RISE_DUR - 0.012)
  startTween(scrollForP(target), 560)
}

function onCardOpen(i) {
  stopTourSilent()
  emit('open', i)
}

function onUserInterrupt() {
  if (tween) tween = null
  if (tourOn.value) stopTourSilent()
}

// ------------------------------------------------------------------ lifecycle

function init() {
  buildLayout()
  measure()
  if (props.reduced) {
    pRaw = 1
    setProgress(1)
    unpacked.value = N
    // keep the static grid visible regardless of scroll
    snapTo(1)
    isReady.value = true
    unpacked.value = N
  } else {
    readScroll()
    snapTo(pRaw)
    kick()
  }
}

function onResize() {
  clearTimeout(resizeTimer)
  resizeTimer = setTimeout(() => {
    const wasReady = isReady.value
    buildLayout()
    measure()
    if (props.reduced) {
      pRaw = 1
      setProgress(1)
      unpacked.value = N
      snapTo(1)
    } else {
      readScroll()
      snapTo(pRaw)
      isReady.value = wasReady && pRaw >= 0.955
      kick()
    }
  }, 120)
}

watch(
  () => props.reduced,
  () => {
    nextTick(() => {
      if (stageEl.value) {
        stageEl.value.style.removeProperty('--p')
      }
      init()
    })
  }
)

onMounted(() => {
  init()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
  window.addEventListener('orientationchange', onResize)
  window.addEventListener('wheel', onUserInterrupt, { passive: true })
  window.addEventListener('touchstart', onUserInterrupt, { passive: true })
  // fonts can settle the rail height a frame later
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(onResize).catch(() => {})
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('orientationchange', onResize)
  window.removeEventListener('wheel', onUserInterrupt)
  window.removeEventListener('touchstart', onUserInterrupt)
  if (rafId) cancelAnimationFrame(rafId)
  clearTimeout(resizeTimer)
  clearTourTimers()
})

const pad = (n) => String(n).padStart(2, '0')
const isUnzipped = computed(() => unpacked.value >= N)

defineExpose({
  getState: () => ({
    p: pRaw,
    unpacked: unpacked.value,
    layout: layoutName.value,
    ready: isReady.value,
    touring: tourOn.value,
    spot: activeSpot.value,
    tourMsg: tourMsg.value,
    reduced: props.reduced,
    travel,
    top,
    spec: L
      ? {
          cols: L.cols,
          rows: L.rows,
          cw: L.cw,
          ch: L.ch,
          gapX: L.gapX,
          gapY: L.gapY,
          gridDy: L.gridDy,
          gridH: L.gridH,
          fan: L.fan,
        }
      : null,
    cards: cardDoms.map((el) => (el ? { x: el.style.transform, o: el.style.opacity } : null)),
  }),
  scrollForP,
  scrollToP: (v, snap = true) => {
    if (props.reduced) return
    window.scrollTo({ top: scrollForP(v), left: 0, behavior: 'instant' })
    if (snap) {
      readScroll()
      kick()
    }
  },
  advance,
  startTour,
  stopTour,
})
</script>

<template>
  <section
    id="unzip"
    ref="stageEl"
    class="stage"
    :class="[`layout-${layoutName}`, { 'is-reduced': reduced, 'is-touring': tourOn, 'is-ready': isReady, 'is-unzipped': isUnzipped }]"
    aria-label="Yearbox 2026 — unzip the year"
  >
    <div class="stage__pin">
      <div class="stage__copy">
        <h1 class="stage__h1">
          A year, <span class="h1zip">zipped.
            <svg class="h1zip__line" viewBox="0 0 180 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path d="M3 8c14-6 24 4 38-2s24 4 38-2 24 4 38-2 24 4 38-2 18 3 22 0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 0" />
            </svg>
          </span>
        </h1>
        <p class="stage__sub">Twelve things Lumen Desk shipped in 2026, sealed in a folder. Scroll to open it.</p>
      </div>

      <div class="scene" ref="sceneEl">
        <!-- The frosted-glass zip folder (decorative; every label is repeated in text elsewhere) -->
        <div class="fold" aria-hidden="true">
          <span class="fold__shadow"></span>
          <div class="fold__inner"></div>
          <div class="fold__body">
            <span class="fold__foot fold__foot--l">Lumen Desk — 2026 archive</span>
            <span class="fold__foot fold__foot--r">12 items · 1 folder</span>
          </div>
          <div class="fold__lid" ref="lidEl">
            <span class="fold__tab"></span>
            <div class="fold__label">
              <span class="fold__file">2026.zip</span>
              <span class="fold__sub">Lumen Desk · Year archive</span>
            </div>
            <span class="fold__glint"></span>
          </div>
          <div class="fold__zip">
            <span class="zip__gap"></span>
            <span class="zip__rail zip__rail--top"></span>
            <span class="zip__rail zip__rail--bot"></span>
            <span class="zip__teeth zip__teeth--top"></span>
            <span class="zip__teeth zip__teeth--bot"></span>
            <span class="zip__pull">
              <span class="pull__body"></span>
              <span class="pull__tab"></span>
            </span>
          </div>
        </div>

        <div class="cards" :class="{ 'is-ready': isReady }" role="list" aria-label="Twelve 2026 releases">
          <MilestoneCard
            v-for="(r, i) in releases"
            :key="r.id"
            :ref="(el) => setCardRef(el, i)"
            :release="r"
            class="cards__item"
            :class="{ 'is-spot': activeSpot === i }"
            :style="{ zIndex: 2 + i }"
            @open="onCardOpen(i)"
          />
        </div>

        <Transition name="chip">
          <p v-if="tourOn && tourMsg" class="tour-chip" role="status" aria-live="polite">
            <Sparkles :size="14" :stroke-width="1.9" aria-hidden="true" />
            <span>{{ tourMsg }}</span>
          </p>
        </Transition>
      </div>

      <div v-if="!reduced" class="rail">
        <div class="rail__controls">
          <button class="btn pill" type="button" @click="advance">
            <component :is="pState > 0.5 ? ArrowUp : MoveDown" :size="16" :stroke-width="2.1" aria-hidden="true" />
            <span>{{ pState > 0.5 ? 'Zip it back' : 'Scroll to unzip' }}</span>
          </button>
          <button class="btn tour-btn" type="button" :aria-pressed="tourOn" @click="toggleTour">
            <component :is="tourOn ? Square : Play" :size="14" :stroke-width="2.1" aria-hidden="true" />
            <span>{{ tourOn ? 'Stop tour' : 'Auto-unzip tour' }}</span>
          </button>
        </div>

        <div class="rail__bar">
          <div class="rail__row rail__row--hl">
            <span class="rail__label">Highlights</span>
            <div class="rail__marks">
              <button
                v-for="hi in HIGHLIGHTS"
                :key="hi"
                class="mark mark--hl"
                :class="{ 'is-on': unpacked > hi }"
                type="button"
                :style="{ left: ((hi + 0.5) / N) * 100 + '%' }"
                :aria-label="`Jump to highlight: ${releases[hi].month} — ${releases[hi].title}`"
                @click="jumpTo(hi)"
              >
                <span></span>
              </button>
            </div>
          </div>
          <div class="rail__row rail__row--all">
            <span class="rail__label">All 12</span>
            <div
              class="rail__marks rail__marks--ticks"
              role="progressbar"
              aria-valuemin="0"
              aria-valuemax="12"
              :aria-valuenow="unpacked"
              aria-label="Releases unzipped"
            >
              <i class="rail__fill" aria-hidden="true"></i>
              <button
                v-for="(r, i) in releases"
                :key="r.id"
                class="tick"
                :class="{ 'is-on': unpacked > i, 'is-hl': r.highlight }"
                type="button"
                :style="{ left: ((i + 0.5) / N) * 100 + '%' }"
                :aria-label="`Unzip to ${r.month} — ${r.title}`"
                @click="jumpTo(i)"
              >
                <span></span>
              </button>
            </div>
          </div>
          <span class="rail__count" aria-hidden="true">{{ pad(unpacked) }}<i>&thinsp;/ 12</i></span>
        </div>
      </div>
    </div>
  </section>
</template>
