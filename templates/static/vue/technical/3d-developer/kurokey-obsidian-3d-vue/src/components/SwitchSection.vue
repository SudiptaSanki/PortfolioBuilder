<script setup>
import { ref, computed } from 'vue'
import { Play } from 'lucide-vue-next'
import { SWITCHES, SWITCH_BY_ID } from '../data/catalog.js'

const props = defineProps({
  sound: { type: Boolean, default: false },
})
const emit = defineEmits(['play-switch'])

const activeId = ref(SWITCHES[0].id)
const active = computed(() => SWITCH_BY_ID[activeId.value])
const tabRefs = ref([])

// ---- plot geometry -------------------------------------------------------
const W = 560
const H = 340
const M = { l: 58, r: 26, t: 26, b: 48 }
const X_MAX = 4.2
const Y_MAX = 84

const px = (mm) => M.l + (mm / X_MAX) * (W - M.l - M.r)
const py = (gf) => H - M.b - (gf / Y_MAX) * (H - M.t - M.b)

function smoothPath(pts) {
  if (!pts.length) return ''
  let d = `M ${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)}`
  for (let i = 0; i < pts.length - 1; i += 1) {
    const p0 = pts[i - 1] || pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] || p2
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`
  }
  return d
}

const geometry = computed(() => {
  const sw = active.value
  const mapped = sw.curve.map(([mm, gf]) => [px(mm), py(gf)])
  const line = smoothPath(mapped)
  const first = mapped[0]
  const last = mapped[mapped.length - 1]
  const baseY = H - M.b
  const area = `${line} L ${last[0].toFixed(2)} ${baseY} L ${first[0].toFixed(2)} ${baseY} Z`
  const actX = px(sw.actuationAt)
  const actY = py(sw.actuationForce)
  return {
    line,
    area,
    actX,
    actY,
    endX: last[0],
    endY: last[1],
    xTicks: [0, 1, 2, 3, 4].map((v) => ({ v, x: px(v) })),
    yTicks: [0, 20, 40, 60, 80].map((v) => ({ v, y: py(v) })),
    labelX: actX > W * 0.62 ? actX - 12 : actX + 12,
    labelAnchor: actX > W * 0.62 ? 'end' : 'start',
    labelY: Math.max(M.t + 12, actY - 24),
  }
})

function select(id) {
  activeId.value = id
}

function onTabKey(e, index) {
  let next = index
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (index + 1) % SWITCHES.length
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (index - 1 + SWITCHES.length) % SWITCHES.length
  else if (e.key === 'Home') next = 0
  else if (e.key === 'End') next = SWITCHES.length - 1
  else return
  e.preventDefault()
  const id = SWITCHES[next].id
  activeId.value = id
  const el = tabRefs.value[next]
  if (el) el.focus()
}
</script>

<template>
  <section id="switches" class="section section--rule switches" aria-labelledby="switches-title">
    <div class="wrap">
      <header class="section-head reveal">
        <h2 id="switches-title" class="section-title">Three switches,<br /><em>one honest curve.</em></h2>
        <p class="section-lede">
          Force against travel for each switch we fit, sampled on our own tester rather than copied from a datasheet. Pick a type and watch the actuation point move.
        </p>
      </header>

      <div class="switch-panel reveal">
        <div class="switch-tabs" role="tablist" aria-label="Switch types">
          <button
            v-for="(s, i) in SWITCHES"
            :key="s.id"
            :ref="(el) => (tabRefs[i] = el)"
            type="button"
            role="tab"
            class="switch-tab"
            :class="{ 'is-active': activeId === s.id }"
            :id="`tab-${s.id}`"
            :aria-selected="activeId === s.id"
            :aria-controls="`panel-${s.id}`"
            :tabindex="activeId === s.id ? 0 : -1"
            @click="select(s.id)"
            @keydown="onTabKey($event, i)"
          >
            <span class="switch-tab__name">{{ s.name }}</span>
            <span class="switch-tab__type">{{ s.type }}</span>
          </button>
        </div>

        <div
          :id="`panel-${active.id}`"
          class="switch-body"
          role="tabpanel"
          :aria-labelledby="`tab-${active.id}`"
        >
          <div class="switch-chart">
            <svg class="curve-svg" :viewBox="`0 0 ${W} ${H}`" role="img" :aria-label="`${active.name} force versus travel curve: ${active.actuationForce} gram-force to actuate at ${active.actuationAt.toFixed(1)} millimetres, ${active.totalTravel.toFixed(1)} millimetres total travel`">
              <defs>
                <linearGradient id="curve-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.34" />
                  <stop offset="100%" stop-color="#38bdf8" stop-opacity="0" />
                </linearGradient>
              </defs>

              <!-- horizontal grid + y labels -->
              <g class="curve-grid">
                <template v-for="t in geometry.yTicks" :key="'y' + t.v">
                  <line :x1="M.l" :x2="W - M.r" :y1="t.y" :y2="t.y" />
                  <text :x="M.l - 12" :y="t.y + 4" text-anchor="end" class="curve-tick">{{ t.v }}</text>
                </template>
                <template v-for="t in geometry.xTicks" :key="'x' + t.v">
                  <line :x1="t.x" :x2="t.x" :y1="M.t" :y2="H - M.b" />
                  <text :x="t.x" :y="H - M.b + 22" text-anchor="middle" class="curve-tick">{{ t.v }}</text>
                </template>
              </g>

              <!-- axes -->
              <line :x1="M.l" :x2="M.l" :y1="M.t" :y2="H - M.b" class="curve-axis" />
              <line :x1="M.l" :x2="W - M.r" :y1="H - M.b" :y2="H - M.b" class="curve-axis" />
              <text :x="M.l - 12" :y="M.t - 8" text-anchor="end" class="curve-axis-label">gf</text>
              <text :x="W - M.r" :y="H - 8" text-anchor="end" class="curve-axis-label">travel, mm</text>

              <!-- curve + area -->
              <path :d="geometry.area" fill="url(#curve-fill)" class="curve-area" />
              <path
                :key="active.id"
                :d="geometry.line"
                class="curve-line"
                pathLength="1"
                fill="none"
              />

              <!-- actuation guides + marker -->
              <line :x1="M.l" :x2="geometry.actX" :y1="geometry.actY" :y2="geometry.actY" class="curve-guide" />
              <line :x1="geometry.actX" :x2="geometry.actX" :y1="geometry.actY" :y2="H - M.b" class="curve-guide" />
              <circle :cx="geometry.actX" :cy="geometry.actY" r="13" class="curve-pulse" />
              <circle :cx="geometry.actX" :cy="geometry.actY" r="5.5" class="curve-dot" />
              <text :x="geometry.labelX" :y="geometry.labelY" :text-anchor="geometry.labelAnchor" class="curve-callout">
                {{ active.actuationForce }} gf at {{ active.actuationAt.toFixed(1) }} mm
              </text>
            </svg>
            <p class="switch-chart__legend">
              <span class="legend-dot" aria-hidden="true"></span>
              Actuation point
              <span class="switch-chart__hint">Force rises as the key travels; the dot marks where the switch registers.</span>
            </p>
          </div>

          <div class="switch-info">
            <div class="switch-info__head">
              <h3 class="switch-info__name">{{ active.name }}</h3>
              <span class="switch-info__type mono">{{ active.type }}</span>
            </div>
            <p class="switch-info__tagline">{{ active.tagline }}</p>
            <p class="switch-info__blurb">{{ active.blurb }}</p>

            <dl class="switch-specs">
              <div>
                <dt>Actuation force</dt>
                <dd class="mono">{{ active.actuationForce }} gf</dd>
              </div>
              <div>
                <dt>Pre-travel</dt>
                <dd class="mono">{{ active.preTravel.toFixed(1) }} mm</dd>
              </div>
              <div>
                <dt>Actuates at</dt>
                <dd class="mono">{{ active.actuationAt.toFixed(1) }} mm</dd>
              </div>
              <div>
                <dt>Total travel</dt>
                <dd class="mono">{{ active.totalTravel.toFixed(1) }} mm</dd>
              </div>
              <div>
                <dt>Bottom-out</dt>
                <dd class="mono">{{ active.bottomOut }} gf</dd>
              </div>
              <div>
                <dt>Sound</dt>
                <dd>{{ active.sound }}</dd>
              </div>
            </dl>
            <p class="switch-info__best"><span>Best for</span> {{ active.bestFor }}</p>

            <button type="button" class="btn btn--ghost switch-play" @click="emit('play-switch', active.id)">
              <Play :size="16" :stroke-width="1.9" aria-hidden="true" />
              Play this switch
              <span class="switch-play__state" :class="{ 'is-on': sound }">{{ sound ? 'sound on' : 'turns sound on' }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
