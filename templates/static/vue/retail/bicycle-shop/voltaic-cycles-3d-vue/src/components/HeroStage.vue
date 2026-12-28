<script setup>
// Hero — real interactive Three.js V—01 electric bike configurator.
// Full-bleed WebGL stage behind an oversized top-band wordmark; the copy sits
// bottom-left and the configurator deck bottom-right. No photos, no cut-outs.
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { FINISHES, ASSISTS, HERO_STATS, BRAND } from '../data/platform.js'
import { createVoltaicHero } from '../three/voltaic.js'

const heroEl = ref(null)
const stageEl = ref(null)
const canvasEl = ref(null)
const readoutEl = ref(null)

const finish = ref('titanium')
const assist = ref('urban')
const aero = ref(false)
const webglOk = ref(true)
const glInfo = ref(null)

const finishObj = computed(() => FINISHES.find((f) => f.id === finish.value) || FINISHES[0])
const assistObj = computed(() => ASSISTS.find((a) => a.id === assist.value) || ASSISTS[1])

let engine = null
let track = null
let initTimer = 0

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function goTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' })
}

function onReadout(r) {
  if (!readoutEl.value) return
  const yaw = String(r.yaw).padStart(3, '0')
  const sign = r.pitch >= 0 ? '+' : '−'
  readoutEl.value.textContent = `YAW ${yaw}° · PITCH ${sign}${Math.abs(r.pitch).toFixed(1)}°`
}

function setFinish(id) {
  if (finish.value === id && engine) return
  finish.value = id
  engine?.setFinish(id)
}

function setAssist(id) {
  if (assist.value === id && engine) return
  assist.value = id
  engine?.setAssist(id)
}

function toggleAero() {
  aero.value = !aero.value
  engine?.setAero(aero.value)
}

function resetView() {
  engine?.resetView()
}

function onScroll() {
  if (!engine || !heroEl.value) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    engine.setScrollProgress(0)
    return
  }
  const h = heroEl.value.offsetHeight || window.innerHeight
  const y = window.scrollY || window.pageYOffset || 0
  engine.setScrollProgress(Math.max(0, Math.min(1, y / h)))
}

function initEngine() {
  const reduced = prefersReduced()
  try {
    const created = createVoltaicHero({
      canvas: canvasEl.value,
      stage: stageEl.value,
      reducedMotion: reduced,
      onReadout,
    })
    engine = created.api
    track = created
    glInfo.value = engine.info
    // Inspection hook for the Playwright harness (and a documented remix hook).
    window.__voltaic = {
      info: engine.info,
      sample: () => engine.sample(),
      snapshot: () => engine.snapshot(),
      setFinish: (id) => engine.setFinish(id),
      setAssist: (id) => engine.setAssist(id),
      setAero: (on) => engine.setAero(on),
      get state() {
        return engine.state
      },
      get finish() {
        return engine.state.finish
      },
      get assist() {
        return engine.state.assist
      },
      get aero() {
        return engine.state.aero
      },
      get yaw() {
        return engine.state.yaw
      },
      get yawUser() {
        return engine.state.yawUser
      },
      get pitch() {
        return engine.state.pitchUser
      },
      get frames() {
        return engine.state.frames
      },
      get drags() {
        return engine.state.drags
      },
      get aeroMix() {
        return engine.state.aeroMix
      },
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
  } catch (err) {
    webglOk.value = false
    console.warn('WebGL unavailable, using static elevation fallback:', err?.message || err)
  }
}

onMounted(async () => {
  await nextTick()
  // Let the speedometer telemetry preloader take its first frames before the
  // synchronous WebGL / environment build. Under reduced motion (no preloader)
  // the scene is created immediately.
  if (prefersReduced()) initEngine()
  else initTimer = window.setTimeout(initEngine, 150)
})

onBeforeUnmount(() => {
  clearTimeout(initTimer)
  window.removeEventListener('scroll', onScroll)
  if (typeof window !== 'undefined' && window.__voltaic) delete window.__voltaic
  track?.dispose()
})
</script>

<template>
  <section
    id="top"
    ref="heroEl"
    class="hero"
    :data-finish="finish"
    :data-aero="aero ? 'on' : 'off'"
    :data-webgl="webglOk ? 'on' : 'off'"
    aria-labelledby="hero-title"
  >
    <!-- carbon backdrop: grid, glows, corner ticks -->
    <div class="hero__bg" aria-hidden="true">
      <div class="hero__grid"></div>
      <div class="hero__glow hero__glow--blue"></div>
      <div class="hero__glow hero__glow--volt"></div>
      <div class="hero__beam"></div>
      <i class="hero__corner hero__corner--tl"></i>
      <i class="hero__corner hero__corner--tr"></i>
      <i class="hero__corner hero__corner--bl"></i>
      <i class="hero__corner hero__corner--br"></i>
    </div>

    <!-- live 3D stage -->
    <div ref="stageEl" class="hero__stage">
      <canvas
        ref="canvasEl"
        class="hero__canvas"
        role="img"
        aria-label="Interactive 3D model of the Voltaic V—01 electric bike: a hydroformed frame with an integrated battery spine, hub-motor rear wheel and belt drive. Drag to orbit. Use the configurator to change frame finish, assist mode and wind-tunnel airflow."
      ></canvas>

      <div v-if="!webglOk" class="hero__fallback" aria-hidden="true">
        <svg viewBox="0 0 560 300" fill="none">
          <circle cx="150" cy="200" r="66" stroke="#F8FAFC" stroke-width="2" />
          <circle cx="410" cy="200" r="66" stroke="#F8FAFC" stroke-width="2" />
          <path d="M150 200 244 210 198 110 356 104 372 138 410 200" stroke="#C6FF3D" stroke-width="4" stroke-linejoin="round" />
          <path d="M244 210 198 110M356 104 244 210" stroke="#3B82F6" stroke-width="5" stroke-linecap="round" />
          <path d="M112 132c40-40 76-40 76-40" stroke="#F8FAFC" stroke-width="2" />
        </svg>
        <p class="mono">STATIC ELEVATION — WEBGL UNAVAILABLE IN THIS BROWSER</p>
      </div>

      <div class="hero__stage-fade" aria-hidden="true"></div>
      <div class="hero__draghint mono" aria-hidden="true">
        <span class="hero__draghint-line"></span> DRAG TO ORBIT
      </div>
    </div>

    <!-- oversized top-band wordmark -->
    <div class="hero__top">
      <p class="hero__kicker mono">
        <span class="hero__kicker-dot" aria-hidden="true"></span>
        PLATFORM V—01 · 2026 · ROTTERDAM / TAICHUNG
      </p>
      <h1
        id="hero-title"
        class="hero__wordmark"
        aria-label="Voltaic Cycles — Electric Urban Mobility and Industrial Design Studio"
      >
        <span class="hero__word" aria-hidden="true">VOLTAIC</span>
        <span class="hero__word-sub mono" aria-hidden="true">
          CYCLES<i>®</i>&nbsp;&nbsp;—&nbsp;&nbsp;ELECTRIC URBAN MOBILITY &amp; INDUSTRIAL DESIGN STUDIO
        </span>
      </h1>
    </div>

    <!-- bottom band: editorial copy + live configurator deck -->
    <div class="hero__bottom">
      <div class="hero__copy">
        <p class="hero__eyebrow">
          <span class="mono">01</span>
          <span>V—01 platform</span>
        </p>
        <p class="hero__lede">
          One hydroformed spine holds the battery, the motor sits in the rear hub, and the airflow was shaped in the
          tunnel. Configure the <strong>V—01</strong> in real time.
        </p>
        <div class="hero__ctas">
          <a class="btn btn--volt" href="#editions" @click.prevent="goTo('editions')">
            Explore the editions <span class="btn__arr" aria-hidden="true">→</span>
          </a>
          <a class="btn btn--ghost" href="#range" @click.prevent="goTo('range')">Estimate your range</a>
        </div>
        <p class="hero__avail mono"><i aria-hidden="true"></i> {{ BRAND.availability }}</p>
      </div>

      <div class="hero__deck" role="group" aria-label="V—01 3D configurator">
        <div class="deck__head">
          <span class="mono deck__title">CONFIGURATOR · V—01</span>
          <span ref="readoutEl" class="mono deck__readout" aria-hidden="true">YAW 035° · PITCH +6.0°</span>
        </div>

        <!-- frame finishes -->
        <div class="deck__block">
          <div class="deck__label mono">
            <span>FRAME FINISH</span>
            <span>{{ finishObj.code }}/04 · {{ finishObj.name.toUpperCase() }}</span>
          </div>
          <div class="deck__finishes" role="group" aria-label="Frame finish">
            <button
              v-for="f in FINISHES"
              :key="f.id"
              class="finish"
              :class="{ 'is-on': finish === f.id }"
              :aria-pressed="finish === f.id"
              :aria-label="`${f.name} frame finish`"
              :data-finish="f.id"
              type="button"
              @click="setFinish(f.id)"
            >
              <span class="finish__disc" :style="{ background: f.swatch }" aria-hidden="true"></span>
              <span class="finish__name">{{ f.name }}</span>
            </button>
          </div>
          <p class="deck__note">{{ finishObj.note }}</p>
        </div>

        <!-- assist mode -->
        <div class="deck__block">
          <div class="deck__label mono">
            <span>ASSIST MODE</span>
            <span>{{ assistObj.range }} KM · {{ assistObj.torque }} NM</span>
          </div>
          <div class="deck__assists" role="group" aria-label="Assist mode">
            <button
              v-for="a in ASSISTS"
              :key="a.id"
              class="assist"
              :class="{ 'is-on': assist === a.id }"
              :aria-pressed="assist === a.id"
              :data-assist="a.id"
              type="button"
              @click="setAssist(a.id)"
            >
              <span class="assist__label">{{ a.label }}</span>
              <span class="assist__chip mono">{{ a.chip }}</span>
            </button>
          </div>
          <dl class="deck__telemetry">
            <div>
              <dt class="mono">RANGE</dt>
              <dd>{{ assistObj.range }}<small>km</small></dd>
            </div>
            <div>
              <dt class="mono">TORQUE</dt>
              <dd>{{ assistObj.torque }}<small>Nm</small></dd>
            </div>
            <div>
              <dt class="mono">TOP SPEED</dt>
              <dd>{{ assistObj.topSpeed }}<small>km/h</small></dd>
            </div>
          </dl>
        </div>

        <!-- wind tunnel -->
        <div class="deck__block deck__block--aero">
          <button
            class="aeroToggle"
            :class="{ 'is-on': aero }"
            :aria-pressed="aero"
            type="button"
            @click="toggleAero"
          >
            <span class="aeroToggle__switch" aria-hidden="true"><i></i></span>
            <span class="aeroToggle__text">
              <strong>Wind-tunnel aero streamlines</strong>
              <small class="mono">{{ aero ? 'ON · 45 KM/H · CdA 0.28 m²' : 'OFF · QUIET AIR' }}</small>
            </span>
          </button>
          <button class="deck__reset mono" type="button" @click="resetView">RESET VIEW ↺</button>
        </div>

        <p class="deck__foot mono">
          <span>SPIN {{ Math.round(assistObj.support) }}% SUPPORT</span>
          <span>{{ assistObj.note }}</span>
        </p>
      </div>
    </div>

    <!-- bottom telemetry strip -->
    <div class="hero__hud">
      <div class="hero__hud-left mono" aria-hidden="true">
        <span>V—01</span>
        <span>540 WH SPINE</span>
        <span>95 NM HUB</span>
        <span>INTERACTIVE 3D</span>
      </div>
      <dl class="hero__stats">
        <div v-for="s in HERO_STATS" :key="s.label" class="hero__stat">
          <dt>{{ s.value }}<small>{{ s.unit }}</small></dt>
          <dd class="mono">{{ s.label }}</dd>
        </div>
      </dl>
      <a class="hero__scroll mono" href="#editions" @click.prevent="goTo('editions')">
        SCROLL
        <svg width="11" height="16" viewBox="0 0 11 16" fill="none" aria-hidden="true">
          <path d="M5.5 1v13M1 9.5 5.5 14 10 9.5" stroke="currentColor" stroke-width="1.4" />
        </svg>
      </a>
    </div>
  </section>
</template>
