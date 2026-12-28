<script setup>
// -----------------------------------------------------------------------------
// Maison Varel v2 — Tilted 3D Perspective Plate Carousel (zero scroll trap)
//
// Real CSS 3D: each plate sits on a concave depth arc around the viewer
//   x = R·sin(θ)   z = −R·(1 − cos θ)   rotateY(−θ)   θ = d·step
// so the centre plate faces you flat while its neighbours recede and turn
// inward, like prints hung on a curved gallery wall.
//
// Inputs:  horizontal wheel / trackpad swipe or Shift + wheel (one plate per
//          gesture) · drag / touch swipe with velocity projection and spring
//          snap · ← → arrow keys while the hero is on screen · prev/next
//          buttons · click or Enter on any visible plate opens its case study.
//          A plain vertical wheel is NEVER intercepted: the page scrolls.
// Hover:   the hovered plate gently flattens (44% of its rotation), lifts 30px
//          toward the camera and deepens its shadow. Disabled for reduced motion.
// Wrap:    infinite ring via shortest signed distance; ±2 positions fade out.
// Echoes:  two offset mini plates peek from behind each side plate.
// -----------------------------------------------------------------------------
import { ref, reactive, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'

const props = defineProps({
  plates: { type: Array, required: true },
  reduced: { type: Boolean, default: false },
  ready: { type: Boolean, default: false },
  active: { type: Boolean, default: false },
})
const emit = defineEmits(['change', 'open', 'interact'])

const N = props.plates.length
const viewportRef = ref(null)
const plateEls = ref([])
const position = ref(0)
const target = ref(0)
const activeIndex = ref(0)
const hovered = ref(-1)
const dragging = ref(false)

const metrics = reactive({
  vw: 1440,
  vh: 900,
  H: 400,
  R: 900,
  step: 42,
  persp: 1750,
  stepPx: 260,
})

const hoverAmt = new Array(N).fill(0)
let alive = true
let raf = 0
let lastT = 0
let reducedNow = props.reduced

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const mod = (n, m) => ((n % m) + m) % m

const PAD = String(N).padStart(2, '0')

function computeMetrics() {
  const vw = window.innerWidth || 1440
  const vh = window.innerHeight || 900
  const narrow = vw < 640
  const short = vh < 520 && vw >= 640
  let H, step, R, persp, stepPx
  if (narrow) {
    H = clamp(vw * 0.54, 180, 320)
    step = 40
    R = vw * 0.85
    persp = 1100
    stepPx = Math.max(130, vw * 0.42)
  } else if (short) {
    H = clamp(vh * 0.37, 128, 240)
    step = 42
    R = clamp(vw * 0.52, 360, 720)
    persp = 1150
    stepPx = 200
  } else {
    // Hero is 100svh minus the sticky header (~78px), so keep a little headroom
    H = clamp(Math.min(vh * 0.36, vw * 0.25), 230, 360)
    step = 50
    R = clamp(H * 2.0, 460, 740)
    persp = 1700
    stepPx = 240
  }
  metrics.vw = vw
  metrics.vh = vh
  metrics.H = Math.round(H)
  metrics.R = Math.round(R)
  metrics.step = step
  metrics.persp = persp
  metrics.stepPx = stepPx
}

function signDist(i, center) {
  return mod(i - center + N / 2, N) - N / 2
}

function isFar(i) {
  return Math.abs(signDist(i, Math.round(target.value))) > 1.15
}

function markInteract() {
  emit('interact')
}

function updateCards(dt) {
  const { R, step } = metrics
  const stepRad = (step * Math.PI) / 180
  const ease = reducedNow ? 1 : 1 - Math.exp(-dt * 13)
  const els = plateEls.value
  for (let i = 0; i < N; i++) {
    const el = els[i]
    if (!el) continue
    const d = signDist(i, position.value)
    const ad = Math.abs(d)
    const theta = d * stepRad
    const x = R * Math.sin(theta)
    const z = -R * (1 - Math.cos(theta))
    const rot = (-theta * 180) / Math.PI

    const hv = !reducedNow && hovered.value === i && !dragging.value && ad < 1.5 ? 1 : 0
    if (reducedNow) hoverAmt[i] = 0
    else {
      hoverAmt[i] += (hv - hoverAmt[i]) * ease
      if (Math.abs(hoverAmt[i] - hv) < 0.002) hoverAmt[i] = hv
    }
    const h = hoverAmt[i]

    const rotEff = rot * (1 - 0.44 * h)
    const lift = h * 30
    const scale = (1 - 0.07 * Math.min(1, ad)) * (1 + 0.02 * h)
    const visible = ad < 1.66
    const fade = visible ? (ad <= 1 ? 1 : clamp(1 - (ad - 1) * 1.55, 0, 1)) : 0
    const veil = clamp(ad * 0.26, 0, 0.45) * (1 - 0.9 * h)
    const echo =
      clamp((ad - 0.12) * 6, 0, 1) * clamp((1.5 - ad) * 2.2, 0, 1) * (1 - 0.45 * h)
    const near = Math.abs(signDist(i, Math.round(target.value))) < 0.5

    el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), -50%, ${(z + lift).toFixed(2)}px) rotateY(${rotEff.toFixed(2)}deg) scale(${scale.toFixed(4)})`
    el.style.opacity = fade.toFixed(3)
    el.style.visibility = visible ? 'visible' : 'hidden'
    el.style.zIndex = String(Math.round(2000 - ad * 200))
    el.style.setProperty('--veil', veil.toFixed(3))
    el.style.setProperty('--echo', echo.toFixed(3))
    el.style.setProperty('--lift', h.toFixed(3))
    el.dataset.side = d < 0 ? 'left' : 'right'
    el.classList.toggle('is-hover', hv === 1 || (h > 0.4 && !reducedNow))
    el.classList.toggle('is-nearest', near)
  }
}

function updateActive() {
  const idx = mod(Math.round(target.value), N)
  if (idx !== activeIndex.value) {
    activeIndex.value = idx
    emit('change', idx)
  }
}

function frame(now) {
  if (!alive) return
  raf = requestAnimationFrame(frame)
  if (!lastT) lastT = now
  const dt = Math.min(0.08, (now - lastT) / 1000)
  lastT = now
  if (reducedNow) {
    position.value = target.value
  } else {
    const k = 1 - Math.exp(-dt * (dragging.value ? 20 : 12.5))
    position.value += (target.value - position.value) * k
    if (Math.abs(target.value - position.value) < 0.001) position.value = target.value
  }
  updateCards(dt)
  updateActive()
}

// ---- programmatic navigation ------------------------------------------------
function stepBy(dir) {
  if (!props.ready) return
  const base = Math.round(target.value)
  target.value = base + dir
  if (reducedNow) position.value = target.value
  markInteract()
}

function goTo(i) {
  if (!props.ready) return
  const cur = Math.round(target.value)
  const delta = signDist(i, cur)
  if (delta === 0) return
  target.value = cur + delta
  if (reducedNow) position.value = target.value
  markInteract()
}

function goDirect(i) {
  // verification / deep-link helper: jump without animation bookkeeping
  target.value = i
  if (reducedNow) position.value = i
}

// ---- pointer drag with momentum --------------------------------------------
let pointerId = null
let pointerType = ''
let startX = 0
let startY = 0
let startTarget = 0
let lastX = 0
let lastTp = 0
let velocity = 0
let moved = false
let suppressClick = false
let suppressTimer = 0

function detachPointer() {
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)
}

function onPointerDown(e) {
  if (!props.ready) return
  if (e.pointerType === 'mouse' && e.button !== 0) return
  pointerId = e.pointerId
  pointerType = e.pointerType || 'mouse'
  startX = lastX = e.clientX
  startY = e.clientY
  startTarget = target.value
  lastTp = performance.now()
  velocity = 0
  moved = false
  window.addEventListener('pointermove', onPointerMove, { passive: false })
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerUp)
}

function onPointerMove(e) {
  if (pointerId === null || e.pointerId !== pointerId) return
  const now = performance.now()
  const dtms = Math.max(1, now - lastTp)
  const x = e.clientX
  const y = e.clientY
  const dxTotal = x - startX

  // Touch: a mostly-vertical gesture belongs to the page scroll, not the ring.
  // (CSS touch-action: pan-y also lets the browser claim it natively.)
  if (!moved && pointerType !== 'mouse') {
    const dyTotal = y - startY
    if (Math.abs(dyTotal) > 8 && Math.abs(dyTotal) > Math.abs(dxTotal)) {
      pointerId = null
      detachPointer()
      return
    }
  }

  if (!moved && Math.abs(dxTotal) > 6) {
    moved = true
    dragging.value = true
    suppressClick = true
    markInteract()
  }
  if (dragging.value) {
    if (e.cancelable) e.preventDefault()
    target.value = startTarget - dxTotal / metrics.stepPx
    const inst = -(x - lastX) / dtms / metrics.stepPx
    velocity = velocity * 0.72 + inst * 0.28
  }
  lastX = x
  lastTp = now
}

function endDrag(e) {
  if (pointerId === null) return
  if (e && e.pointerId !== undefined && e.pointerId !== pointerId) return
  detachPointer()
  if (dragging.value) {
    const stale = performance.now() - lastTp > 90
    const v = stale ? 0 : clamp(velocity, -0.0045, 0.0045) // plates per ms, capped
    const base = Math.round(target.value)
    const projected = clamp(target.value + v * 90, base - 2, base + 2)
    target.value = Math.round(projected)
    dragging.value = false
  }
  if (moved) {
    window.clearTimeout(suppressTimer)
    suppressTimer = window.setTimeout(() => {
      suppressClick = false
    }, 70)
  } else {
    suppressClick = false
  }
  pointerId = null
  moved = false
}

function onPointerUp(e) {
  endDrag(e)
}

// ---- wheel: horizontal / Shift + wheel turns; vertical scroll is free -------
let wheelAcc = 0
let wheelArmed = true
let lastWheelT = 0

function onWheel(e) {
  if (!props.active || !props.ready) return
  const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY)
  const wantsTurn = e.shiftKey || horiz
  // Plain vertical wheel: do nothing at all. The page scrolls normally.
  if (!wantsTurn) return
  // Horizontal intent only turns the ring while the hero is on screen.
  if (!props.active) return
  e.preventDefault()
  let delta = horiz ? e.deltaX : e.deltaY
  if (e.deltaMode === 1) delta *= 18
  else if (e.deltaMode === 2) delta *= 320
  const now = performance.now()
  if (now - lastWheelT > 220) {
    wheelArmed = true
    wheelAcc = 0
  }
  lastWheelT = now
  if (!wheelArmed) return
  wheelAcc += delta
  if (Math.abs(wheelAcc) >= 24) {
    const dir = Math.sign(wheelAcc)
    stepBy(dir)
    wheelArmed = false
    wheelAcc = 0
  }
}

// ---- keyboard ---------------------------------------------------------------
function onKeydown(e) {
  if (!props.active || !props.ready) return
  if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return
  const t = e.target
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    stepBy(1)
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    stepBy(-1)
  }
}

// ---- plate events -----------------------------------------------------------
function onPlateClick(i) {
  if (suppressClick) return
  emit('open', props.plates[i].slug)
}

function onPlateFocus(i) {
  const cur = mod(Math.round(target.value), N)
  if (i !== cur) {
    goTo(i)
    window.setTimeout(() => {
      const el = plateEls.value[i]
      if (el && document.activeElement !== el) el.focus({ preventScroll: true })
    }, 0)
  }
}

function onPlateEnter(i, e) {
  if (e && e.pointerType === 'touch') return
  hovered.value = i
}

function onPlateLeave(i) {
  if (hovered.value === i) hovered.value = -1
}

watch(
  () => props.reduced,
  (v) => {
    reducedNow = v
    if (v) hoverAmt.fill(0)
  }
)

function onResize() {
  computeMetrics()
}

onMounted(() => {
  computeMetrics()
  window.addEventListener('resize', onResize)
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('wheel', onWheel, { passive: false })
  alive = true
  raf = requestAnimationFrame(frame)
  nextTick(() => {
    updateCards(0.016)
    updateActive()
  })
})

onBeforeUnmount(() => {
  alive = false
  cancelAnimationFrame(raf)
  window.clearTimeout(suppressTimer)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('wheel', onWheel)
  detachPointer()
})

defineExpose({
  stepBy,
  goTo,
  goDirect,
  debug() {
    return {
      getState: () => ({
        position: +position.value.toFixed(4),
        target: +target.value.toFixed(4),
        activeIndex: activeIndex.value,
        dragging: dragging.value,
        hovered: hovered.value,
        metrics: { ...metrics },
        transforms: plateEls.value.map((el) => (el ? el.style.transform : '')),
        opacities: plateEls.value.map((el) => (el ? el.style.opacity : '')),
        veils: plateEls.value.map((el) => (el ? el.style.getPropertyValue('--veil') : '')),
        echoes: plateEls.value.map((el) => (el ? el.style.getPropertyValue('--echo') : '')),
        count: N,
      }),
      stepBy,
      goTo,
      goDirect,
    }
  },
})
</script>

<template>
  <div
    ref="viewportRef"
    class="carousel-viewport"
    :class="{ 'is-ready': ready, 'is-dragging': dragging, 'is-reduced': reduced }"
    :style="{ '--persp': metrics.persp + 'px', '--ph': metrics.H + 'px' }"
    role="region"
    aria-roledescription="carousel"
    aria-label="Selected photographic plates"
    @pointerdown="onPointerDown"
  >
    <div class="carousel-ring">
      <button
        v-for="(p, i) in plates"
        :key="p.slug"
        :ref="(el) => (plateEls[i] = el)"
        type="button"
        class="plate"
        :class="[`is-${p.format}`, { 'is-active': activeIndex === i }]"
        :style="{ '--ar': p.aspect, '--ratio': p.widthRatio, '--i': i, aspectRatio: p.aspect }"
        :aria-label="`Open case study: ${p.title}, plate ${p.no} of ${PAD}`"
        :aria-hidden="isFar(i) ? 'true' : undefined"
        :tabindex="isFar(i) ? -1 : 0"
        :data-slug="p.slug"
        @click="onPlateClick(i)"
        @focus="onPlateFocus(i)"
        @pointerenter="onPlateEnter(i, $event)"
        @pointerleave="onPlateLeave(i)"
      >
        <span class="plate-echo echo-a" aria-hidden="true">
          <img :src="plates[(i + 3) % N].image" alt="" draggable="false" />
        </span>
        <span class="plate-echo echo-b" aria-hidden="true">
          <img :src="plates[(i + 5) % N].image" alt="" draggable="false" />
        </span>
        <span class="plate-inner">
          <span class="plate-frame" :style="{ aspectRatio: p.aspect }">
            <img
              class="plate-img"
              :src="p.image"
              :alt="p.alt"
              :style="{ objectPosition: p.cardPosition }"
              draggable="false"
              decoding="async"
            />
            <span class="plate-veil" aria-hidden="true"></span>
          </span>
        </span>
      </button>
    </div>
  </div>
</template>
