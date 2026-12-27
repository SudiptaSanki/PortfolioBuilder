<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { PHOTOS } from '../data/photos'
import { useAudio } from '../composables/useAudio'

const { playBlip } = useAudio()

/* ---------- model constants (teaching parameterisation) ---------- */
const MMM = 29.3 // maximum monthly mean SST, °C
const THRESHOLD = 30.3 // MMM + 1 °C bleaching threshold
const DEEP_T = 9.0 // deep-water temperature below the thermocline

const sst = ref(28.4)
const ph = ref(8.08)
const depth = ref(18)
const preset = ref('sunlit')

const PRESETS = [
  {
    id: 'sunlit',
    label: 'Sunlit shallows',
    tag: '0–12 m',
    swatch: '#22D3EE',
    note: 'Clear noon light, reef flat',
    surface: 1.0,
    k: 0.045,
  },
  {
    id: 'blue',
    label: 'Blue mid-water',
    tag: '12–30 m',
    swatch: '#38BDF8',
    note: 'Blue-shifted slope water',
    surface: 0.62,
    k: 0.066,
  },
  {
    id: 'twilight',
    label: 'Twilight mesophotic',
    tag: '30–90 m',
    swatch: '#A5B4FC',
    note: 'Low light, violet-tinged',
    surface: 0.26,
    k: 0.088,
  },
  {
    id: 'night',
    label: 'Abyssal night',
    tag: '90 m+',
    swatch: '#E0F2FE',
    note: 'Dark with bioluminescence',
    surface: 0.08,
    k: 0.11,
  },
]

const PALETTES = {
  sunlit: { accent: '#22D3EE', light: '#7FE7F8', band: 'rgba(34, 211, 238, 0.13)' },
  blue: { accent: '#38BDF8', light: '#7DD3FC', band: 'rgba(56, 189, 248, 0.15)' },
  twilight: { accent: '#A5B4FC', light: '#C4B5FD', band: 'rgba(129, 140, 248, 0.17)' },
  night: { accent: '#E0F2FE', light: '#BAE6FD', band: 'rgba(224, 242, 254, 0.09)' },
}

const SCENARIOS = [
  { id: 'baseline', label: 'Baseline', sst: 28.4, ph: 8.08, depth: 18, preset: 'sunlit' },
  { id: 'heatwave', label: '2025 Heatwave', sst: 32.1, ph: 8.02, depth: 8, preset: 'blue' },
  { id: 'acidified', label: 'Acidified future', sst: 29.6, ph: 7.72, depth: 22, preset: 'twilight' },
  { id: 'reset', label: 'Reset / Restore', sst: 28.4, ph: 8.08, depth: 18, preset: 'sunlit' },
]

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))

const currentPreset = computed(() => PRESETS.find((p) => p.id === preset.value) || PRESETS[0])
const currentPalette = computed(() => PALETTES[preset.value] || PALETTES.sunlit)

/* ---------- physical-ish model ---------- */
const mixedDepth = computed(() => clamp(14 - (sst.value - 28.4) * 1.8, 4, 28))
const thermoEnd = computed(() => Math.min(60, mixedDepth.value + 14))

function tempAt(z) {
  const md = mixedDepth.value
  if (z <= md) return sst.value
  const frac = 1 / (1 + Math.exp((z - (md + 6)) / 2.8))
  return DEEP_T + (sst.value - DEEP_T) * frac
}

function lightAt(z) {
  return currentPreset.value.surface * 100 * Math.exp(-currentPreset.value.k * z)
}

const tempAtDepth = computed(() => tempAt(depth.value))
const lightAtDepth = computed(() => lightAt(depth.value))

const dhw = computed(() => Math.max(0, sst.value - THRESHOLD) * 4)
const anomaly = computed(() => sst.value - MMM)
const omega = computed(() => 3.2 * Math.exp((ph.value - 8.1) * 2.2))

const risk = computed(() => {
  const d = dhw.value
  if (d < 0.1) return { level: 0, label: 'No thermal stress', tone: 'ok' }
  if (d < 4) return { level: 1, label: 'Bleaching watch', tone: 'watch' }
  if (d < 8) return { level: 2, label: 'Bleaching warning', tone: 'warn' }
  if (d < 12) return { level: 3, label: 'Alert Level 1', tone: 'warn' }
  return { level: 4, label: 'Alert Level 2', tone: 'alert' }
})

const aragNote = computed(() => {
  if (omega.value >= 3) return 'Supersaturated — calcification favoured'
  if (omega.value >= 1) return 'Marginal — calcification slows'
  return 'Undersaturated — skeletons begin to dissolve'
})

const status = computed(() => {
  if (risk.value.level >= 4)
    return {
      tone: 'alert',
      title: 'Alert Level 2 · Severe bleaching',
      text: 'Heat has been accumulating for many weeks. Coral tissue is losing its symbionts from the surface down to the mixed layer — mortality is likely above the thermocline.',
    }
  if (risk.value.level === 3)
    return {
      tone: 'warn',
      title: 'Alert Level 1 · Bleaching likely',
      text: 'Degree heating weeks are well past the warning band. Shallow colonies are paling; only water below the thermocline is holding its colour.',
    }
  if (risk.value.level === 2)
    return {
      tone: 'warn',
      title: 'Bleaching warning',
      text: 'Heat is building week after week. A cool swell or a deeper mixed layer in the next fortnight still makes the difference between paling and recovery.',
    }
  if (risk.value.level === 1)
    return {
      tone: 'watch',
      title: 'Bleaching watch',
      text: 'Sea surface temperature has crossed the 30.3 °C threshold. Symbionts are beginning to feel the stress — watch the forecast and the mixed-layer depth.',
    }
  return {
    tone: 'ok',
    title: 'No thermal stress',
    text: 'Sea surface temperature sits below the 30.3 °C bleaching threshold. The symbiosis is stable across the profile and recovery is not being tested.',
  }
})

const chartAlt = computed(
  () =>
    `Depth profile chart, 0 to 60 metres. Sea surface temperature ${sst.value.toFixed(1)} degrees, falling through the thermocline at ${mixedDepth.value} metres to ${DEEP_T} degrees at depth. At ${depth.value} metres the water is ${tempAtDepth.value.toFixed(1)} degrees with ${Math.round(lightAtDepth.value)} percent of surface light. Degree heating weeks ${dhw.value.toFixed(1)}.`
)

function applyScenario(s) {
  sst.value = s.sst
  ph.value = s.ph
  depth.value = s.depth
  preset.value = s.preset
  playBlip(720, 0.6)
}

function setPreset(id) {
  preset.value = id
  playBlip(640, 0.6)
}

/* ---------- canvas chart ---------- */
const chart = ref(null)
let W = 0
let H = 0
let dpr = 1
let ro = null

const PAD = { l: 54, r: 56, t: 32, b: 44 }

function drawChart() {
  const c = chart.value
  if (!c || !W || !H) return
  const ctx = c.getContext('2d')
  if (!ctx) return
  const pal = currentPalette.value
  const plotW = W - PAD.l - PAD.r
  const plotH = H - PAD.t - PAD.b
  const x = (d) => PAD.l + (d / 60) * plotW
  const yT = (t) => PAD.t + (1 - (t - 6) / (36 - 6)) * plotH
  const yL = (l) => PAD.t + (1 - clamp(l, 0, 100) / 100) * plotH

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, W, H)

  // thermocline band
  const md = mixedDepth.value
  const te = thermoEnd.value
  ctx.fillStyle = pal.band
  ctx.fillRect(x(md), PAD.t, Math.max(1, x(te) - x(md)), plotH)

  // grid + tick labels
  ctx.font = '500 10px "IBM Plex Mono", ui-monospace, monospace'
  ctx.lineWidth = 1
  ctx.strokeStyle = 'rgba(240, 249, 255, 0.1)'
  ctx.fillStyle = 'rgba(240, 249, 255, 0.66)'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  for (let d = 0; d <= 60; d += 10) {
    ctx.beginPath()
    ctx.moveTo(x(d), PAD.t)
    ctx.lineTo(x(d), PAD.t + plotH)
    ctx.stroke()
    ctx.fillText(`${d} m`, x(d), PAD.t + plotH + 10)
  }
  ctx.textAlign = 'right'
  ctx.textBaseline = 'middle'
  for (let t = 10; t <= 35; t += 5) {
    ctx.beginPath()
    ctx.moveTo(PAD.l, yT(t))
    ctx.lineTo(PAD.l + plotW, yT(t))
    ctx.stroke()
    ctx.fillText(`${t}`, PAD.l - 8, yT(t))
  }

  // plot frame edges
  ctx.strokeStyle = 'rgba(240, 249, 255, 0.28)'
  ctx.beginPath()
  ctx.moveTo(PAD.l, PAD.t)
  ctx.lineTo(PAD.l, PAD.t + plotH)
  ctx.lineTo(PAD.l + plotW, PAD.t + plotH)
  ctx.stroke()

  // thermocline label
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  ctx.fillStyle = pal.accent
  if (x(te) - x(md) > 86) ctx.fillText('THERMOCLINE', x(md) + 6, PAD.t + 8)

  // bleaching threshold line
  ctx.save()
  ctx.setLineDash([6, 5])
  ctx.strokeStyle = 'rgba(251, 113, 133, 0.9)'
  ctx.lineWidth = 1.4
  ctx.beginPath()
  ctx.moveTo(PAD.l, yT(THRESHOLD))
  ctx.lineTo(PAD.l + plotW, yT(THRESHOLD))
  ctx.stroke()
  ctx.restore()
  ctx.fillStyle = 'rgba(251, 113, 133, 0.95)'
  ctx.textAlign = 'right'
  ctx.fillText('BLEACHING THRESHOLD · 30.3 °C', PAD.l + plotW - 4, yT(THRESHOLD) - 14)

  // temperature curve (coral, solid)
  ctx.strokeStyle = '#FB7185'
  ctx.lineWidth = 2.8
  ctx.lineJoin = 'round'
  ctx.beginPath()
  for (let z = 0; z <= 60; z += 0.5) {
    const px = x(z)
    const py = yT(tempAt(z))
    if (z === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.stroke()

  // light curve (preset accent, dashed)
  ctx.save()
  ctx.strokeStyle = pal.accent
  ctx.lineWidth = 2
  ctx.setLineDash([6, 4])
  ctx.beginPath()
  for (let z = 0; z <= 60; z += 0.5) {
    const px = x(z)
    const py = yL(lightAt(z))
    if (z === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.stroke()
  ctx.restore()

  // depth cursor
  ctx.save()
  ctx.setLineDash([4, 4])
  ctx.strokeStyle = 'rgba(240, 249, 255, 0.6)'
  ctx.lineWidth = 1.2
  ctx.beginPath()
  ctx.moveTo(x(depth.value), PAD.t)
  ctx.lineTo(x(depth.value), PAD.t + plotH)
  ctx.stroke()
  ctx.restore()

  // dots on both curves at the chosen depth
  const dT = tempAt(depth.value)
  const dL = lightAt(depth.value)
  ctx.beginPath()
  ctx.arc(x(depth.value), yT(dT), 5.5, 0, Math.PI * 2)
  ctx.fillStyle = '#FB7185'
  ctx.fill()
  ctx.lineWidth = 2
  ctx.strokeStyle = '#04151F'
  ctx.stroke()

  ctx.beginPath()
  ctx.arc(x(depth.value), yL(dL), 4.5, 0, Math.PI * 2)
  ctx.fillStyle = pal.accent
  ctx.fill()
  ctx.lineWidth = 2
  ctx.strokeStyle = '#04151F'
  ctx.stroke()

  // dot value labels — flip inside the plot when they would collide with the axes
  ctx.font = '600 11px "IBM Plex Mono", ui-monospace, monospace'
  const tx = x(depth.value)
  const nearRight = tx > PAD.l + plotW - 80
  ctx.textAlign = nearRight ? 'right' : 'left'
  const labelX = nearRight ? tx - 10 : tx + 10

  const tLabel = `${dT.toFixed(1)} °C`
  const tAbove = yT(dT) - 8 > PAD.t + 14
  ctx.fillStyle = '#F0F9FF'
  ctx.textBaseline = tAbove ? 'bottom' : 'top'
  ctx.fillText(tLabel, labelX, tAbove ? yT(dT) - 8 : yT(dT) + 14)

  const lLabel = `${Math.round(dL)}% light`
  const lAbove = yL(dL) + 20 > PAD.t + plotH
  ctx.fillStyle = pal.accent
  ctx.textBaseline = lAbove ? 'bottom' : 'top'
  ctx.fillText(lLabel, labelX, lAbove ? yL(dL) - 10 : yL(dL) + 10)

  // axis captions
  ctx.font = '600 10px "IBM Plex Mono", ui-monospace, monospace'
  ctx.fillStyle = 'rgba(240, 249, 255, 0.82)'
  ctx.textBaseline = 'top'
  ctx.textAlign = 'left'
  ctx.fillText('TEMP · °C', 8, 10)
  ctx.fillStyle = '#FB7185'
  ctx.fillRect(8, PAD.t - 4, 16, 3)
  ctx.textAlign = 'right'
  ctx.fillStyle = 'rgba(240, 249, 255, 0.82)'
  ctx.fillText('LIGHT · % OF SURFACE', W - 8, 10)
  ctx.fillStyle = pal.accent
  ctx.fillRect(W - 24, PAD.t - 4, 16, 3)
  ctx.textAlign = 'right'
  ctx.fillStyle = 'rgba(240, 249, 255, 0.62)'
  ctx.fillText('DEPTH · m', PAD.l + plotW, H - 14)
}

function resizeChart() {
  const c = chart.value
  if (!c) return
  const r = c.getBoundingClientRect()
  if (!r.width || !r.height) return
  W = Math.round(r.width)
  H = Math.round(r.height)
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  c.width = Math.round(W * dpr)
  c.height = Math.round(H * dpr)
  drawChart()
}

watch([sst, ph, depth, preset], () => {
  drawChart()
})

onMounted(() => {
  nextTick(() => resizeChart())
  if (typeof ResizeObserver !== 'undefined' && chart.value) {
    ro = new ResizeObserver(() => resizeChart())
    ro.observe(chart.value)
  }
  window.addEventListener('resize', resizeChart)
})

onUnmounted(() => {
  if (ro) ro.disconnect()
  window.removeEventListener('resize', resizeChart)
})
</script>

<template>
  <div class="lab-view" :data-preset="preset">
    <section class="lab-hero" aria-labelledby="lab-title">
      <div class="shell">
        <p class="eyebrow">03 · Reef Thermocline &amp; Bleaching Lab</p>
        <h1 id="lab-title" class="lab-title display">Reef <em>Lab</em></h1>
        <p class="lab-lede">
          A teaching model of one water column: set the sea surface temperature, the pH and the
          depth you are diving — then read the thermocline, the light and the bleaching risk that
          follow. Four underwater lighting presets show how quickly the sea goes dark with depth.
        </p>
      </div>
    </section>

    <section class="section lab-main" aria-label="Reef Lab simulator">
      <div class="shell">
        <div class="lab-grid">
          <!-- chart stage -->
          <div class="lab-stage">
            <div class="lab-stage-head">
              <p class="mono">DEPTH PROFILE · 0–60 m</p>
              <p class="mono lab-preset-name">{{ currentPreset.label }} · {{ currentPreset.tag }}</p>
            </div>
            <canvas ref="chart" class="lab-chart" role="img" :aria-label="chartAlt"></canvas>
            <p class="lab-legend mono">
              <span class="lg lg--temp"><i aria-hidden="true"></i>Temperature °C</span>
              <span class="lg lg--light"><i aria-hidden="true"></i>Light % of surface</span>
              <span class="lg lg--thresh"><i aria-hidden="true"></i>Bleaching threshold</span>
            </p>
          </div>

          <!-- controls -->
          <aside class="lab-panel" aria-label="Lab controls">
            <div class="ctrl">
              <label for="sst">
                <span>Sea surface temperature</span>
                <output id="sst-out" class="mono" for="sst">{{ sst.toFixed(1) }} °C</output>
              </label>
              <input id="sst" v-model.number="sst" type="range" min="24" max="34" step="0.1" />
              <div class="ctrl-scale mono">
                <span>24 °C</span><span>MMM 29.3</span><span>34 °C</span>
              </div>
            </div>

            <div class="ctrl">
              <label for="ph">
                <span>pH · ocean acidification</span>
                <output id="ph-out" class="mono" for="ph">{{ ph.toFixed(2) }}</output>
              </label>
              <input id="ph" v-model.number="ph" type="range" min="7.6" max="8.2" step="0.01" />
              <div class="ctrl-scale mono">
                <span>7.60</span><span>8.08 today</span><span>8.20</span>
              </div>
            </div>

            <div class="ctrl">
              <label for="depth">
                <span>Dive depth</span>
                <output id="depth-out" class="mono" for="depth">{{ depth }} m</output>
              </label>
              <input id="depth" v-model.number="depth" type="range" min="0" max="60" step="1" />
              <div class="ctrl-scale mono">
                <span>0 m</span><span>30 m</span><span>60 m</span>
              </div>
            </div>

            <div class="light-block">
              <p class="block-k mono">UNDERWATER LIGHTING PRESETS</p>
              <div class="light-grid" role="group" aria-label="Underwater lighting presets">
                <button
                  v-for="p in PRESETS"
                  :key="p.id"
                  class="light-btn"
                  :class="{ 'is-active': preset === p.id }"
                  type="button"
                  :aria-pressed="preset === p.id ? 'true' : 'false'"
                  @click="setPreset(p.id)"
                >
                  <span class="lb-dot" :style="{ background: p.swatch }" aria-hidden="true"></span>
                  <span class="lb-name">{{ p.label }}</span>
                  <span class="lb-tag mono">{{ p.tag }} · {{ p.note }}</span>
                </button>
              </div>
            </div>

            <div class="scenario-block">
              <p class="block-k mono">PRESET SCENARIOS</p>
              <div class="scenario-row">
                <button
                  v-for="s in SCENARIOS"
                  :key="s.id"
                  class="btn btn-sm btn-ghost"
                  type="button"
                  @click="applyScenario(s)"
                >
                  {{ s.label }}
                </button>
              </div>
            </div>
          </aside>
        </div>

        <!-- instrument readouts -->
        <div class="lab-readouts">
          <div class="ro-card">
            <p class="ro-k mono">DEGREE HEATING WEEKS</p>
            <p class="ro-v display">{{ dhw.toFixed(1) }}</p>
            <p class="ro-unit mono">°C-weeks · SST − 30.3 °C × 4 weeks</p>
            <p class="risk-line" :class="`tone-${risk.tone}`">
              <i aria-hidden="true"></i>{{ risk.label }}
            </p>
          </div>

          <div class="ro-card">
            <p class="ro-k mono">ARAGONITE SATURATION Ω</p>
            <p class="ro-v display">{{ omega.toFixed(2) }}</p>
            <p class="ro-unit mono">Ω = 3.2 · e^((pH − 8.1) × 2.2)</p>
            <p class="ro-note">{{ aragNote }}</p>
          </div>

          <div class="ro-card">
            <p class="ro-k mono">SST ANOMALY · VS MMM</p>
            <p class="ro-v display">{{ anomaly >= 0 ? '+' : '' }}{{ anomaly.toFixed(1) }}</p>
            <p class="ro-unit mono">°C above maximum monthly mean 29.3 °C</p>
            <p class="ro-note">Mixed layer ≈ {{ mixedDepth.toFixed(0) }} m · thermocline to {{ thermoEnd.toFixed(0) }} m</p>
          </div>

          <div class="ro-card ro-card--depth">
            <p class="ro-k mono">AT {{ depth }} M DEPTH</p>
            <p class="ro-v display">{{ tempAtDepth.toFixed(1) }}<span>°C</span></p>
            <p class="ro-unit mono">
              LIGHT {{ Math.round(lightAtDepth) }}% · pH {{ ph.toFixed(2) }} · {{ currentPreset.label }}
            </p>
            <p class="ro-note">
              {{
                lightAtDepth >= 50
                  ? 'Bright reef-flat light — corals here depend on their symbionts most.'
                  : lightAtDepth >= 10
                  ? 'Dim slope light — enough for many corals to keep their symbionts.'
                  : lightAtDepth >= 2
                  ? 'Twilight zone — only low-light specialists hold on here.'
                  : 'Dark water — heterotrophic life and filter feeders dominate.'
              }}
            </p>
          </div>
        </div>

        <!-- status banner -->
        <div class="lab-status" :class="`tone-${status.tone}`" role="status" aria-live="polite">
          <div class="status-mark" aria-hidden="true">
            <span class="mono">RISK</span>
            <strong class="display">{{ risk.level }}</strong>
          </div>
          <div>
            <h2 class="status-title display">{{ status.title }}</h2>
            <p class="status-text">{{ status.text }}</p>
            <p class="status-meta mono">
              RISK INDEX {{ risk.level }}/4 · DHW {{ dhw.toFixed(1) }} °C-WEEKS · Ω {{ omega.toFixed(2) }} · MIXED LAYER {{ mixedDepth.toFixed(0) }} m
            </p>
          </div>
        </div>

        <!-- how the lab works -->
        <div class="lab-how">
          <div class="how-step">
            <p class="how-num mono">STEP 01</p>
            <h3 class="how-h display">Set the sea surface</h3>
            <p>
              Drag SST from 24 to 34 °C. Above 30.3 °C — the maximum monthly mean plus 1 °C — heat
              begins to accumulate as degree heating weeks: the temperature above the threshold
              times four weeks of exposure.
            </p>
          </div>
          <div class="how-step">
            <p class="how-num mono">STEP 02</p>
            <h3 class="how-h display">Follow the thermocline</h3>
            <p>
              Warm surface water floats on cool deep water. The warmer the surface, the shallower
              the mixed layer — so less of the reef has cool water left to retreat into, and the
              band of the thermocline moves up the slope.
            </p>
          </div>
          <div class="how-step">
            <p class="how-num mono">STEP 03</p>
            <h3 class="how-h display">Read the risk</h3>
            <p>
              DHW, aragonite saturation (Ω) and the light at your chosen depth combine into the
              status line. Switch the lighting preset to see how fast the sea goes dark — at 60 m
              even full noon sun is a fraction of a percent.
            </p>
          </div>
        </div>

        <div class="lab-note">
          <img
            :src="PHOTOS.kelpPlate"
            alt="A kelp forest rising through clear cool water"
            width="900"
            height="1200"
            loading="lazy"
            decoding="async"
          />
          <div class="lab-note-body">
            <p class="eyebrow">From the lab notebook</p>
            <p class="lab-note-q serif-quote">
              “Light fades by ninety percent in the first thirty metres. Temperature can hold for
              another thirty — that lag is the whole story of a reef refuge.”
            </p>
            <p class="lab-note-p">
              The Reef Lab is a teaching model, not a live feed. The thermocline curve is a logistic
              approximation anchored on the 2026 Sekisei CTD casts (EXP-26-01); DHW thresholds
              follow the NOAA coral reef watch scale; Ω uses a shared carbonate-system
              approximation. Enrol in <a class="tlink" href="#/courses">CE-318</a> to work with the
              real transect datasets.
            </p>
            <a class="btn btn-coral" href="#/courses">CE-318 · Bleaching &amp; Thermal Stress <span class="arr" aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
