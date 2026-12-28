<script setup>
// Corrugated graffiti shutter intro.
// A fixed storefront shutter covers the live drop floor. The wall is masked by
// a jagged torn peekhole that reveals the physics playground behind it.
// Ways up: drag to tear the hole wider · scroll wheel / ArrowDown / swipe up ·
// tap the hole · or press the ROLL UP button. Nothing traps the user.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  rolling: { type: Boolean, default: false },
  reduced: { type: Boolean, default: false },
})
const emit = defineEmits(['roll-up'])

// Jagged tear outline — 30 fixed vertices, normalized to a 100 × 100 box.
const RADII = [
  48, 41, 47, 43, 49, 42, 46, 44, 48, 40, 45, 43, 50, 42, 47, 44, 48, 41, 46, 43, 49, 42, 45, 44,
  48, 41, 47, 42, 49, 43,
]
const N = RADII.length
const pt = (r, i) => {
  const a = -Math.PI / 2 + (i / N) * Math.PI * 2
  return [50 + r * Math.cos(a), 50 + r * Math.sin(a)]
}
const ptsAttr = (fn) =>
  RADII.map((r, i) => {
    const [x, y] = pt(fn(r, i), i)
    return `${x.toFixed(2)},${y.toFixed(2)}`
  }).join(' ')

// 1 · alpha mask: solid black polygon -> excluded from the shutter wall
const maskPoints = ptsAttr((r) => r)
const maskUri =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="${maskPoints}" fill="black"/></svg>`
  )

// 2 · metallic torn-edge frame: ring between inner (r - 1.4) and outer (r + 7.5)
const ringOuter = RADII.map((r, i) => pt(Math.min(r + 7.5, 52), i))
const ringInner = RADII.map((r, i) => pt(r - 1.4, i))
const ringPath =
  'M' +
  ringOuter.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' L') +
  ' Z M' +
  ringInner
    .slice()
    .reverse()
    .map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`)
    .join(' L') +
  ' Z'

// bent-metal petals folded inward from four tear points
const FLAPS = [3, 10, 17, 24].map((i) => {
  const [ax, ay] = ringOuter[i]
  const [bx, by] = ringInner[(i + 25) % N]
  const [cx, cy] = ringInner[(i + 1) % N]
  const mx = 50 + (bx + cx - 100) * 0.7
  const my = 50 + (by + cy - 100) * 0.7
  return `M${ax.toFixed(1)} ${ay.toFixed(1)} L${bx.toFixed(1)} ${by.toFixed(1)} L${mx.toFixed(1)} ${my.toFixed(1)} L${cx.toFixed(1)} ${cy.toFixed(1)} Z`
})

const vw = ref(1440)
const vh = ref(900)
const hx = ref(720)
const hy = ref(414)
const hs = ref(260)
const tearCount = ref(0)
const root = ref(null)

const minHs = computed(() => Math.round(Math.min(168, Math.min(vw.value, vh.value) * 0.46)))
const maxHs = computed(() => Math.round(Math.min(vw.value, vh.value) * 0.9))

function initHole() {
  vw.value = window.innerWidth
  vh.value = window.innerHeight
  hs.value = Math.round(Math.max(172, Math.min(292, Math.min(vw.value, vh.value) * 0.34)))
  hx.value = Math.round(vw.value * 0.5)
  // Sit a little below centre — right over the merch pile resting on the floor.
  hy.value = Math.round(vh.value * 0.63)
}
initHole()

const shade = computed(() => (hs.value - minHs.value) / Math.max(1, maxHs.value - minHs.value))

const rootStyle = computed(() => ({
  '--hx': hx.value + 'px',
  '--hy': hy.value + 'px',
  '--hs': hs.value + 'px',
  '--hole-mask': `url("${maskUri}")`,
  '--hole-shade': Math.min(1, Math.max(0, shade.value)).toFixed(2),
}))

let dragState = null

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))

function onDown(e) {
  if (props.rolling) return
  if (e.target && e.target.closest && e.target.closest('button, a')) return
  if (e.pointerType === 'mouse' && e.button !== 0) return
  e.preventDefault()
  try {
    root.value?.setPointerCapture(e.pointerId)
  } catch (_) {}
  dragState = {
    id: e.pointerId,
    sx: e.clientX,
    sy: e.clientY,
    hx0: hx.value,
    hy0: hy.value,
    hs0: hs.value,
    moved: false,
    touch: e.pointerType !== 'mouse',
    wasInHole: Math.hypot(e.clientX - hx.value, e.clientY - hy.value) < hs.value * 0.55,
  }
}

function onMove(e) {
  if (!dragState || e.pointerId !== dragState.id) return
  const dx = e.clientX - dragState.sx
  const dy = e.clientY - dragState.sy
  const dist = Math.hypot(dx, dy)
  // touch: swipe up to roll the shutter
  if (dragState.touch && dy < -44 && Math.abs(dx) < 80) {
    dragState = null
    emit('roll-up')
    return
  }
  if (dist > 6) dragState.moved = true
  if (!dragState.moved) return
  const grow = Math.min(dist, Math.max(vw.value, vh.value)) * 0.62
  hs.value = Math.round(clamp(dragState.hs0 + grow, minHs.value, maxHs.value))
  hx.value = Math.round(clamp(dragState.hx0 + dx, 36, vw.value - 36))
  hy.value = Math.round(clamp(dragState.hy0 + dy, 36, vh.value - 36))
}

function onUp(e) {
  if (!dragState || e.pointerId !== dragState.id) return
  const d = dragState
  dragState = null
  try {
    root.value?.releasePointerCapture(e.pointerId)
  } catch (_) {}
  if (d.moved) {
    tearCount.value++
  } else if (d.wasInHole) {
    emit('roll-up')
  }
}

function onWheel(e) {
  if (props.rolling) return
  if (e.deltaY > 6) {
    e.preventDefault()
    emit('roll-up')
  } else if (e.deltaY < -6) {
    e.preventDefault()
  }
}

function onKey(e) {
  if (props.rolling) return
  const tag = (e.target && e.target.tagName) || ''
  if (/INPUT|TEXTAREA|SELECT/.test(tag)) return
  if (e.key === 'ArrowDown' || e.key === 'PageDown') {
    e.preventDefault()
    emit('roll-up')
  }
}

function onResize() {
  vw.value = window.innerWidth
  vh.value = window.innerHeight
  hs.value = clamp(hs.value, minHs.value, maxHs.value)
  hx.value = clamp(hx.value, 36, vw.value - 36)
  hy.value = clamp(hy.value, 36, vh.value - 36)
}

onMounted(() => {
  window.addEventListener('wheel', onWheel, { passive: false })
  window.addEventListener('keydown', onKey)
  window.addEventListener('resize', onResize)
})
onBeforeUnmount(() => {
  window.removeEventListener('wheel', onWheel)
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', onResize)
})

defineExpose({
  getState: () => ({
    hx: hx.value,
    hy: hy.value,
    hs: hs.value,
    minHs: minHs.value,
    maxHs: maxHs.value,
    tearCount: tearCount.value,
    vw: vw.value,
    vh: vh.value,
    rolling: props.rolling,
  }),
  grow(n = 60) {
    hs.value = clamp(hs.value + n, minHs.value, maxHs.value)
    tearCount.value++
  },
})
</script>

<template>
  <div
    ref="root"
    class="shutter"
    :class="{ 'is-rolling': rolling }"
    :style="rootStyle"
    @pointerdown="onDown"
    @pointermove="onMove"
    @pointerup="onUp"
    @pointercancel="onUp"
  >
    <!-- masked wall: concrete shutter + mural + corrugated ribs, with the torn hole cut out -->
    <div class="shutter__wall" aria-hidden="true">
      <div class="shutter__slats"></div>

      <svg class="shutter__mural" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <pattern id="sh-chk" width="28" height="28" patternUnits="userSpaceOnUse">
            <rect width="28" height="28" fill="#E5F236" />
            <rect width="14" height="14" fill="#14161A" />
            <rect x="14" y="14" width="14" height="14" fill="#14161A" />
          </pattern>
        </defs>

        <!-- ghost layer: giant old tag scrubbed into the concrete -->
        <text x="720" y="700" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="620" fill="none" stroke="#F6F6F2" stroke-width="3" opacity=".10" transform="rotate(-7 720 450)">K&amp;C</text>
        <circle cx="1210" cy="640" r="180" fill="none" stroke="#22D3EE" stroke-width="3" opacity=".14" />

        <!-- top-left stencil -->
        <text x="92" y="104" font-family="'JetBrains Mono', monospace" font-size="27" font-weight="700" letter-spacing="8" fill="#FF5722" transform="rotate(-3 92 104)">STREETWEAR &amp; POP-UP MERCH COLLECTIVE</text>
        <text x="94" y="146" font-family="'JetBrains Mono', monospace" font-size="21" font-weight="700" letter-spacing="6" fill="#F6F6F2" opacity=".8" transform="rotate(-3 94 146)">SIX STOPS · 11,580 THROUGH THE DOOR · NO FLAGSHIP</text>

        <!-- main spray lettering -->
        <g transform="rotate(-5 84 420)">
          <text x="92" y="432" font-family="Anton, Impact, sans-serif" font-size="312" letter-spacing="2" fill="#14161A" opacity=".7">KICKS</text>
          <text x="84" y="420" font-family="Anton, Impact, sans-serif" font-size="312" letter-spacing="2" fill="#F6F6F2">KICKS</text>
          <!-- drips -->
          <rect x="150" y="418" width="12" height="52" rx="6" fill="#F6F6F2" />
          <rect x="420" y="418" width="10" height="86" rx="5" fill="#F6F6F2" />
          <rect x="676" y="416" width="12" height="40" rx="6" fill="#F6F6F2" />
        </g>

        <g transform="rotate(-4 520 700)">
          <text x="528" y="706" font-family="Anton, Impact, sans-serif" font-size="286" letter-spacing="3" fill="none" stroke="#14161A" stroke-width="14" opacity=".6">&amp; CRATE</text>
          <text x="520" y="696" font-family="Anton, Impact, sans-serif" font-size="286" letter-spacing="3" fill="none" stroke="#22D3EE" stroke-width="6">&amp; CRATE</text>
        </g>

        <!-- crown over KICKS -->
        <g transform="translate(430 162) rotate(8)" stroke="#E5F236" stroke-width="11" fill="none" stroke-linejoin="round" stroke-linecap="round">
          <path d="M0 52 L10 6 L32 34 L56 0 L80 34 L102 6 L112 52 Z" fill="#E5F236" fill-opacity=".16" />
          <path d="M4 68 H108" />
          <circle cx="56" cy="42" r="6" fill="#FF5722" stroke="none" />
        </g>

        <!-- acid sticker: est. 2019 -->
        <g transform="rotate(3 1180 98)">
          <rect x="1010" y="66" width="330" height="62" rx="8" fill="#E5F236" stroke="#14161A" stroke-width="5" />
          <text x="1175" y="107" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="24" font-weight="800" letter-spacing="2" fill="#14161A">EST. 2019 · K&amp;C</text>
        </g>

        <!-- crate-face sticker, right -->
        <g transform="translate(1130 396) rotate(7)">
          <rect x="-78" y="-78" width="156" height="156" rx="12" fill="#FF5722" stroke="#14161A" stroke-width="7" />
          <path d="M-46 -40 L-16 -10 M-16 -40 L-46 -10 M16 -40 L46 -10 M46 -40 L16 -10" stroke="#14161A" stroke-width="8" stroke-linecap="round" />
          <path d="M-42 14 Q0 58 42 14" fill="none" stroke="#14161A" stroke-width="8" stroke-linecap="round" />
          <path d="M-8 42 h16 v12 h-16 z" fill="#E5F236" stroke="#14161A" stroke-width="4" />
          <text x="0" y="98" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="26" fill="#E5F236">KICKS &amp; CRATE</text>
        </g>

        <!-- doodles -->
        <g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M878 232 Q946 196 1018 246" stroke="#22D3EE" stroke-width="9" />
          <path d="M986 214 L1022 248 L978 262" stroke="#22D3EE" stroke-width="9" />
          <path d="M706 782 L742 716 L706 716 L748 648 L734 706 L772 706 Z" fill="#E5F236" stroke="#14161A" stroke-width="5" />
          <path d="M118 560 C190 512 250 560 296 520" stroke="#FF5722" stroke-width="9" />
          <path d="M262 492 L300 518 L256 540" stroke="#FF5722" stroke-width="9" />
        </g>
        <g fill="#E5F236">
          <path d="M1262 186 l9 19 l21 3 l-15 14 l4 21 l-19 -10 l-19 10 l4 -21 l-15 -14 l21 -3 z" />
          <path d="M96 690 l7 15 l17 2 l-12 11 l3 17 l-15 -8 l-15 8 l3 -17 l-12 -11 l17 -2 z" fill="#22D3EE" />
        </g>
        <g fill="#F6F6F2" opacity=".8">
          <circle cx="848" cy="540" r="7" /><circle cx="884" cy="566" r="4" /><circle cx="820" cy="574" r="3" />
          <circle cx="360" cy="250" r="5" /><circle cx="392" cy="272" r="3" />
          <circle cx="1300" cy="770" r="6" /><circle cx="1340" cy="742" r="3" />
        </g>

        <!-- ticket stamp, lower left -->
        <g transform="rotate(-6 260 780)">
          <rect x="92" y="742" width="344" height="76" rx="6" fill="none" stroke="#E5F236" stroke-width="5" />
          <text x="264" y="793" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="29" font-weight="800" letter-spacing="2" fill="#E5F236">ONE NIGHT ONLY</text>
        </g>

        <!-- lower right slogan -->
        <g transform="rotate(-3 1160 792)">
          <text x="972" y="796" font-family="Anton, Impact, sans-serif" font-size="74" fill="#F6F6F2">ROLL UP. SET UP.</text>
          <text x="974" y="868" font-family="Anton, Impact, sans-serif" font-size="74" fill="#22D3EE">SELL OUT. ROLL OUT.</text>
        </g>

        <!-- checker tape -->
        <g transform="rotate(-3 560 852)">
          <rect x="360" y="836" width="392" height="26" fill="url(#sh-chk)" stroke="#14161A" stroke-width="4" />
        </g>
      </svg>

      <div class="shutter__grain"></div>
      <div class="shutter__ribs"></div>
      <div class="shutter__streaks"></div>
    </div>

    <!-- torn-edge frame sits exactly over the mask cutout -->
    <svg class="shutter__torn" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="torn-steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#D5DAE0" />
          <stop offset=".35" stop-color="#8C939C" />
          <stop offset=".7" stop-color="#5A616B" />
          <stop offset="1" stop-color="#2B2F35" />
        </linearGradient>
      </defs>
      <path :d="ringPath" fill="url(#torn-steel)" fill-rule="evenodd" stroke="#14161A" stroke-width=".9" stroke-linejoin="round" />
      <path
        v-for="(d, i) in FLAPS"
        :key="i"
        :d="d"
        fill="#23262B"
        stroke="#14161A"
        stroke-width=".7"
        stroke-linejoin="round"
        opacity=".92"
      />
    </svg>
    <div class="shutter__hole-shadow" aria-hidden="true"></div>

    <!-- chrome: one quiet wordmark, one stop line, one way up -->
    <div class="shutter__brand" aria-hidden="true">
      <span class="shutter__brand-mark">K&amp;C</span>
      <span class="shutter__brand-text">KICKS &amp; CRATE</span>
    </div>
    <div class="shutter__stop-tag" aria-hidden="true">
      <span class="shutter__stop-dot"></span> STOP 07 — LISBON · 13 FEB
    </div>

    <div class="shutter__hint" aria-hidden="true">drag the hole · scroll · roll up</div>

    <button type="button" class="shutter__roll" @click.stop="emit('roll-up')">
      <span class="shutter__roll-icon" aria-hidden="true">↑</span>
      <span>ROLL UP</span>
    </button>

    <div class="shutter__tube" aria-hidden="true"></div>
  </div>
</template>
