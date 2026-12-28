<script setup>
// Hero — real-time Three.js diagrid facade model as the stage.
// No background photo, no cut-out, no card grid: the editorial copy sits on a
// navy blueprint surface beside a live WebGL structural model that orbits with
// pointer drag, turns with page scroll, and switches between three views.
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { PROFILE, HERO_STATS, HERO_MODEL, MODEL_MODES } from '../data/practice.js'
import { createDiagridHero } from '../three/diagrid.js'

const emit = defineEmits(['book'])

const heroEl = ref(null)
const stageEl = ref(null)
const canvasEl = ref(null)
const readoutEl = ref(null)
const mode = ref('wireframe')
const peak = ref(null)
const webglOk = ref(true)
const glInfo = ref(null)

let engine = null
let track = null

function prefersReduced() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function setMode(id) {
  if (mode.value === id) return
  mode.value = id
  engine?.setMode(id)
}

function onScroll() {
  if (!engine || !heroEl.value) return
  const h = heroEl.value.offsetHeight || window.innerHeight
  const y = window.scrollY || window.pageYOffset || 0
  engine.setScrollProgress(y / h)
}

function onReadout(r) {
  if (!readoutEl.value) return
  const yaw = String(r.yaw).padStart(3, '0')
  const sign = r.pitch >= 0 ? '+' : '−'
  readoutEl.value.textContent = `YAW ${yaw}° · PITCH ${sign}${Math.abs(r.pitch).toFixed(1)}°`
}

function onPeak(p) {
  peak.value = p
}

function goTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' })
}

onMounted(() => {
  const reduced = prefersReduced()
  try {
    const created = createDiagridHero({
      canvas: canvasEl.value,
      stage: stageEl.value,
      reducedMotion: reduced,
      onReadout,
      onPeak,
    })
    engine = created.api
    track = created
    glInfo.value = engine.info
    peak.value = engine.peak
    // Small inspection hook used by the Playwright harness to prove the live
    // WebGL scene is rendering, orbiting and reacting to scroll.
    window.__sterling3d = {
      info: engine.info,
      peak: engine.peak,
      sample: () => engine.sample(),
      get mode() {
        return engine.state.mode
      },
      get yaw() {
        return engine.state.yaw + engine.state.yawUser + engine.state.scrollP * 1.25
      },
      get yawUser() {
        return engine.state.yawUser
      },
      get pitch() {
        return engine.state.pitch
      },
      get scrollP() {
        return engine.state.scrollP
      },
      get frames() {
        return engine.state.frames
      },
      get drags() {
        return engine.state.drags
      },
      get glassMix() {
        return engine.state.glassMix
      },
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
  } catch (err) {
    webglOk.value = false
    // keep the page usable without WebGL — the static blueprint elevation shows instead
    console.warn('WebGL unavailable, using static blueprint fallback:', err?.message || err)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  if (engine) delete window.__sterling3d
  track?.dispose()
})
</script>

<template>
  <section
    id="top"
    ref="heroEl"
    class="hero theme-dark"
    data-zone="dark"
    :data-webgl="webglOk ? 'on' : 'off'"
    aria-labelledby="hero-title"
  >
    <!-- blueprint backdrop -->
    <div class="hero__bg" aria-hidden="true">
      <div class="hero__grid"></div>
      <div class="hero__glow hero__glow--amber"></div>
      <div class="hero__glow hero__glow--cool"></div>
      <div class="hero__sheet"></div>
    </div>

    <!-- 3D stage — full-bleed on desktop, lower band on phones -->
    <div ref="stageEl" class="hero__stage">
      <canvas
        ref="canvasEl"
        class="hero__canvas"
        role="img"
        aria-label="Interactive 3D structural model of a 16-column, 12-storey diagrid facade tower. Drag to orbit the model, or scroll to rotate it while the page moves."
      ></canvas>

      <div v-if="!webglOk" class="hero__fallback" aria-hidden="true">
        <svg viewBox="0 0 420 520" fill="none">
          <path d="M110 500 L130 40 H290 L310 500" stroke="#F8FAFC" stroke-width="1.6" />
          <path d="M112 500 L308 500" stroke="#F59E0B" stroke-width="2" />
          <g stroke="#F59E0B" stroke-width="1.2" opacity="0.9">
            <path d="M130 40 L270 92 L134 144 L282 196 L138 248 L288 300 L142 352 L294 404 L146 456 L300 460" />
            <path d="M290 40 L150 92 L286 144 L138 196 L282 248 L132 300 L278 352 L126 404 L274 456 L120 460" />
          </g>
          <g stroke="#64748B" stroke-width="0.8" opacity="0.7">
            <path d="M126 92 H294 M134 144 H286 M138 196 H282 M142 248 H278 M146 300 H274 M146 352 H270 M146 404 H266 M146 456 H262" />
          </g>
        </svg>
        <p class="mono">STATIC BLUEPRINT — WEBGL UNAVAILABLE IN THIS BROWSER</p>
      </div>

      <div class="hero__stage-veil" aria-hidden="true"></div>
    </div>

    <!-- sheet meta strip -->
    <div class="hero__top mono" aria-hidden="true">
      <span>SHEET {{ HERO_MODEL.sheet }} — {{ HERO_MODEL.title }}</span>
      <span class="hero__top-mid">{{ HERO_MODEL.specLine }}</span>
      <span>{{ HERO_MODEL.placeLine }}</span>
    </div>

    <!-- editorial copy + model deck -->
    <div class="hero__ui">
      <div class="hero__copy">
        <p class="hero__kicker kicker"><span class="kicker__num">—</span> Practice note · 2026 / 27</p>
        <h1 id="hero-title" class="hero__title">
          <span class="hero__title-row"><span class="hero__title-i">DR. MARCUS</span></span>
          <span class="hero__title-row"><span class="hero__title-i hero__title-i--2">STERLING<i aria-hidden="true">.</i></span></span>
        </h1>
        <p class="hero__role">Principal <em>Facade &amp; Structural</em> Consultant</p>
        <p class="hero__cred mono">{{ PROFILE.credentialsLine }} · {{ PROFILE.cities }}</p>
        <p class="hero__lede">
          Independent counsel on the envelope and structure of tall, long-span and historic buildings. I review what
          others have drawn, find what will fail at the joint, and testify plainly when it does.
        </p>
        <div class="hero__ctas">
          <a class="btn btn--amber" href="#services" @click.prevent="goTo('services')">
            Advisory Services <span class="btn__arr" aria-hidden="true">→</span>
          </a>
          <button class="btn btn--ghost" type="button" @click="emit('book', 'General enquiry')">Book Consultation</button>
        </div>
        <p class="hero__avail">
          <span class="hero__dot" aria-hidden="true"></span>
          {{ PROFILE.availability }} · Response within two working days
        </p>
      </div>

      <!-- live 3D control deck -->
      <div class="hero__deck">
        <div class="hero__deck-head">
          <span class="mono">MODEL VIEW</span>
          <span ref="readoutEl" class="hero__readout mono" aria-hidden="true">YAW 032° · PITCH +3.4°</span>
        </div>
        <div class="hero__modes" role="group" aria-label="3D structural model view mode">
          <button
            v-for="m in MODEL_MODES"
            :key="m.id"
            class="hmode"
            :class="{ 'is-on': mode === m.id }"
            :aria-pressed="mode === m.id"
            :aria-label="m.aria"
            type="button"
            @click="setMode(m.id)"
          >
            <span class="hmode__num mono" aria-hidden="true">{{ m.num }}</span>
            <span class="hmode__text" aria-hidden="true">
              <span class="hmode__label">{{ m.label }}</span>
              <span class="hmode__sub">{{ m.sub }}</span>
            </span>
          </button>
        </div>

        <div v-if="mode === 'stress' && peak" class="hero__legend">
          <div class="hero__legend-bar" aria-hidden="true"></div>
          <div class="hero__legend-scale mono"><span>0.00</span><span>UTILISATION · G+W</span><span>1.00</span></div>
          <p class="hero__legend-peak mono">PEAK {{ peak.util.toFixed(2) }} · {{ peak.id }} · {{ peak.floorLabel }} WINDWARD</p>
        </div>
        <p v-else class="hero__deck-hint mono">DRAG MODEL TO ORBIT · SCROLL TO ROTATE</p>
      </div>
    </div>

    <!-- bottom drawing-sheet HUD -->
    <div class="hero__floor mono">
      <span class="hero__orbit"><i aria-hidden="true"></i> ORBIT VIEW · {{ glInfo ? glInfo.members : 400 }} MEMBERS</span>
      <dl class="hero__stats">
        <div v-for="s in HERO_STATS" :key="s.label" class="hero__stat">
          <dt>
            {{ s.value }}<small v-if="s.unit">{{ s.unit }}</small>
          </dt>
          <dd>{{ s.label }}</dd>
        </div>
      </dl>
      <a class="hero__scroll" href="#credentials" @click.prevent="goTo('credentials')">
        <span>Scroll</span>
        <svg width="13" height="20" viewBox="0 0 13 20" fill="none" aria-hidden="true">
          <path d="M6.5 1v17M1 13l5.5 5.5L12 13" stroke="currentColor" stroke-width="1.5" />
        </svg>
      </a>
    </div>
  </section>
</template>
