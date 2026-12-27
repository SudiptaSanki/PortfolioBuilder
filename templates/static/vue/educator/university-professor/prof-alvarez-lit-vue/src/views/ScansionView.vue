<script setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue'
import ScansionSheet from '../components/ScansionSheet.vue'
import {
  LINES,
  scanLine,
  tensionAt,
  tensionBand,
  LIGHTING_PRESETS,
} from '../data/scansion'
import { PHOTOS } from '../data/photos'
import { requestSeminar } from '../composables/useSeminarsState'
import { useAudio } from '../composables/useAudio'

const { playKey, playReturn, playPage } = useAudio()

const TABS = {
  son18: 'Shakespeare · Sonnet 18',
  son130: 'Shakespeare · Sonnet 130',
  son116: 'Shakespeare · Sonnet 116',
  browning43: 'E. B. Browning · Sonnet 43',
  frostWoods: 'Frost · Stopping by Woods',
  blakeTyger: 'Blake · The Tyger',
  dickinsonDeath: 'Dickinson · Because I could not stop',
}

const lineId = ref(LINES[0].id)
const line = computed(() => LINES.find((l) => l.id === lineId.value) || LINES[0])
const scan = computed(() => scanLine(line.value))
const n = computed(() => line.value.syllables.length)

const caesura = ref(line.value.naturalGap)
const tempo = ref(96)
const playing = ref(false)
const activeSyl = ref(-1)
let timer = null
let logSeq = 1

const tension = computed(() => tensionAt(line.value, caesura.value))
const band = computed(() => tensionBand(tension.value))
const breakStrength = computed(() => {
  const g = line.value.gaps[caesura.value - 1]
  return g ? g.b : 0.5
})
const msPerSyl = computed(() => 30000 / tempo.value)
const seconds = computed(() => (n.value * msPerSyl.value) / 1000)

function stopPlayback() {
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
  playing.value = false
  activeSyl.value = -1
}

function step(i) {
  if (!playing.value) return
  if (i >= n.value) {
    stopPlayback()
    return
  }
  activeSyl.value = i
  playKey(line.value.syllables[i].s === 1 ? 1 : 0.62)
  timer = setTimeout(() => step(i + 1), msPerSyl.value)
}

function togglePlay() {
  if (playing.value) {
    stopPlayback()
    return
  }
  playing.value = true
  step(0)
}

function selectLine(id) {
  if (id === lineId.value) return
  stopPlayback()
  lineId.value = id
  const next = LINES.find((l) => l.id === id)
  caesura.value = next ? next.naturalGap : 1
  playKey(0.7)
}

function setCaesura(g) {
  const v = Math.max(1, Math.min(n.value - 1, Number(g) || 1))
  if (v !== caesura.value) playKey(0.55)
  caesura.value = v
}

function onCaesuraInput(e) {
  setCaesura(Number(e.target.value))
}

function naturalBreak() {
  setCaesura(line.value.naturalGap)
}

watch(tempo, () => {
  if (playing.value) stopPlayback()
})

// Lighting presets
const presetId = ref('lamp')
const preset = computed(() => LIGHTING_PRESETS.find((p) => p.id === presetId.value) || LIGHTING_PRESETS[0])

function choosePreset(id) {
  presetId.value = id
  playKey(0.6)
}

// Bench log
const log = ref([])

function record() {
  const entry = {
    id: logSeq++,
    lineId: line.value.id,
    lineShort: line.value.short,
    author: line.value.author,
    work: line.value.work,
    seminarId: line.value.seminarId,
    seminarCode: line.value.seminarCode,
    caesura: caesura.value,
    tension: tension.value,
    band: band.value.label,
    tempo: tempo.value,
    presetName: preset.value.name,
    seconds: seconds.value.toFixed(1),
  }
  log.value = [entry, ...log.value].slice(0, 6)
  playReturn()
}

function clearLog() {
  log.value = []
  playKey(0.5)
}

function openSeminar(id, category = 'Poetics') {
  playPage()
  requestSeminar(id, category)
}

onBeforeUnmount(stopPlayback)
</script>

<template>
  <div class="view scansion-view">
    <!-- Header band -->
    <header class="page-head scansion-head">
      <div class="wrap">
        <p class="kicker">03 · Prosody workbench</p>
        <h1 class="page-title">The Scansion <em>Lab</em></h1>
        <p class="lead page-lead">
          Seven scored lines, from Shakespeare’s pentameter to Blake’s falling trochees. Play the
          cadence, place the caesura, change the lamp — then ask what the room does to the line.
        </p>
        <ul class="head-meta">
          <li><b>07</b> scored lines</li>
          <li><b>04</b> lighting presets</li>
          <li><b>00</b> guesses — every foot is hand-scored</li>
        </ul>
      </div>
    </header>

    <section class="section lab-main" aria-label="Scansion workbench">
      <div class="wrap lab-grid">
        <!-- MAIN COLUMN -->
        <div class="lab-col-main">
          <!-- Line picker -->
          <div class="line-picker" role="group" aria-label="Choose a line">
            <p class="lab-label">Choose a line</p>
            <div class="line-chips">
              <button
                v-for="l in LINES"
                :key="l.id"
                type="button"
                class="line-chip"
                :class="{ active: lineId === l.id }"
                :aria-pressed="lineId === l.id"
                :data-line="l.id"
                @click="selectLine(l.id)"
              >
                {{ TABS[l.id] }}
              </button>
            </div>
          </div>

          <!-- Scansion sheet card -->
          <div class="lab-card sheet-card">
            <div class="sheet-head">
              <div>
                <p class="sheet-kicker">{{ line.author }} <i>·</i> {{ line.work }}</p>
                <p class="sheet-text serif">“{{ line.text }}”</p>
              </div>
              <span class="sheet-meter">{{ line.meter }}</span>
            </div>

            <ScansionSheet
              :line="line"
              :scan="scan"
              :active-syl="activeSyl"
              :caesura="caesura"
              :playing="playing"
            />

            <p class="sheet-gloss">{{ line.gloss }}</p>

            <!-- Cadence controls -->
            <div class="cad-controls">
              <button
                type="button"
                class="btn btn-primary cad-play"
                :aria-pressed="playing"
                data-play
                @click="togglePlay"
              >
                <span class="play-icon" aria-hidden="true">{{ playing ? '■' : '▶' }}</span>
                {{ playing ? 'Stop cadence' : 'Play cadence' }}
              </button>
              <label class="tempo-box">
                <span class="tempo-label">Tempo</span>
                <input
                  v-model.number="tempo"
                  type="range"
                  min="60"
                  max="180"
                  step="2"
                  class="tempo-range"
                  aria-label="Reading tempo in beats per minute"
                  data-tempo
                />
                <span class="tempo-val">{{ tempo }} <small>bpm</small></span>
              </label>
            </div>

            <!-- Readouts -->
            <dl class="scan-readouts" aria-label="Scansion readouts">
              <div>
                <dt>Syllables</dt>
                <dd>{{ n }}</dd>
              </div>
              <div>
                <dt>Feet</dt>
                <dd>{{ scan.feet.length }}</dd>
              </div>
              <div>
                <dt>Stresses</dt>
                <dd>{{ scan.stresses }}</dd>
              </div>
              <div>
                <dt>Substitutions</dt>
                <dd>{{ scan.substitutions }}</dd>
              </div>
              <div>
                <dt>Cadence</dt>
                <dd>{{ seconds.toFixed(1) }} <small>s</small></dd>
              </div>
              <div>
                <dt>Taught in</dt>
                <dd class="as-link">
                  <button type="button" class="inline-link" data-sheet-seminar @click="openSeminar(line.seminarId)">
                    {{ line.seminarCode }} <span aria-hidden="true">→</span>
                  </button>
                </dd>
              </div>
            </dl>
          </div>

          <!-- Caesura tension -->
          <div class="lab-card cae-card" data-caesura-card>
            <div class="card-head">
              <div>
                <p class="kicker cobalt">Caesura tension</p>
                <h2 class="card-title">Where does the line actually pause?</h2>
              </div>
              <p class="cae-big" aria-live="polite" data-tension>
                <b>{{ tension }}</b><small>/100</small>
                <span class="cae-band" :data-band="band.key">{{ band.label }}</span>
              </p>
            </div>

            <div class="cae-track" role="presentation" aria-hidden="true">
              <span class="seg s1"></span><span class="seg s2"></span><span class="seg s3"></span><span class="seg s4"></span>
              <i class="cae-thumb" :style="{ left: tension + '%' }"></i>
            </div>
            <div class="cae-scale" aria-hidden="true">
              <span>0 restful</span><span>25</span><span>50 leaning</span><span>75 strained</span><span>100</span>
            </div>

            <div class="cae-sub">
              <p>
                Pause after syllable <b>{{ caesura }}</b> of {{ n }} — <b>{{ caesura }} + {{ n - caesura }}</b> syllables.
                Syntactic break strength <b>{{ Math.round(breakStrength * 100) }}%</b>.
              </p>
              <button type="button" class="cae-natural" data-natural @click="naturalBreak">
                Natural break
              </button>
            </div>

            <div class="cae-controls">
              <label class="cae-range-label" for="cae-range">Drag the pause</label>
              <input
                id="cae-range"
                type="range"
                :min="1"
                :max="n - 1"
                step="1"
                :value="caesura"
                class="cae-range"
                aria-label="Caesura position after syllable"
                data-caesura-range
                @input="onCaesuraInput"
              />
              <span class="cae-val">after {{ caesura }}</span>
            </div>

            <div class="cae-gaps" role="group" aria-label="Set caesura after syllable">
              <button
                v-for="g in n - 1"
                :key="g"
                type="button"
                class="cae-gap"
                :class="{ active: caesura === g, natural: line.naturalGap === g }"
                :aria-pressed="caesura === g"
                :aria-label="`Set caesura after syllable ${g}`"
                :data-gap="g"
                @click="setCaesura(g)"
              >
                {{ g }}<i>|</i>
              </button>
            </div>

            <p class="cae-note">{{ band.note }}</p>

            <div class="cae-compare">
              <span>Foot pattern:</span>
              <b
                v-for="f in scan.feet"
                :key="f.index"
                :class="{ sub: f.complete && f.pattern !== line.basePattern }"
              >{{ f.name }}</b>
            </div>
          </div>
        </div>

        <!-- SIDE COLUMN -->
        <aside class="lab-col-side">
          <!-- Lighting studio -->
          <div class="lab-card light-card" data-lighting-card>
            <p class="kicker cobalt">Reading-room lighting</p>
            <h2 class="card-title">Four lamps, one page.</h2>
            <p class="card-sub">The same line reads differently under every light. Choose a room.</p>

            <div class="light-preview" :data-lighting="preset.id">
              <img
                :src="PHOTOS.readingRoom"
                alt="Open antique manuscript page seen under the selected reading-room light"
                width="1200"
                height="1800"
                :style="{ filter: preset.filter }"
                decoding="async"
              />
              <span class="lp-overlay" :style="{ background: preset.overlay }"></span>
              <span class="lp-shade" :style="{ background: preset.shade }"></span>
              <span class="lp-tag"><b>{{ preset.name }}</b> · {{ preset.clock }}</span>
              <span class="lp-kv">{{ preset.kelvin }} K · {{ preset.lux }} lx</span>
            </div>

            <div class="light-presets" role="group" aria-label="Reading-room lighting presets">
              <button
                v-for="p in LIGHTING_PRESETS"
                :key="p.id"
                type="button"
                class="lp-btn"
                :class="{ active: presetId === p.id }"
                :aria-pressed="presetId === p.id"
                :data-preset="p.id"
                @click="choosePreset(p.id)"
              >
                <span class="lp-name">{{ p.name }}</span>
                <span class="lp-clock">{{ p.clock }}</span>
              </button>
            </div>

            <dl class="light-stats">
              <div>
                <dt>Colour temp</dt>
                <dd>{{ preset.kelvin }} <small>K</small></dd>
              </div>
              <div>
                <dt>Illuminance</dt>
                <dd>{{ preset.lux }} <small>lx</small></dd>
              </div>
              <div>
                <dt>Colour rendering</dt>
                <dd>CRI {{ preset.cri }}</dd>
              </div>
            </dl>
            <p class="light-note" data-light-note>{{ preset.note }}</p>
          </div>

          <!-- Bench log -->
          <div class="lab-card log-card" data-log-card>
            <div class="card-head row">
              <div>
                <p class="kicker">Bench log</p>
                <h2 class="card-title">Reading record</h2>
              </div>
              <button type="button" class="log-clear" :disabled="!log.length" data-clear-log @click="clearLog">
                Clear
              </button>
            </div>
            <button type="button" class="btn btn-ghost log-record" data-record @click="record">
              Record this reading <span class="arr" aria-hidden="true">+</span>
            </button>

            <p v-if="!log.length" class="log-empty" data-log-empty>
              No readings recorded yet. Set a caesura, choose a light, then record the reading — up
              to six entries are kept on the bench.
            </p>
            <ol v-else class="log-list" data-log-list>
              <li v-for="e in log" :key="e.id" class="log-item">
                <div class="log-top">
                  <span class="log-id">№ {{ e.id }}</span>
                  <span class="log-line">{{ e.lineShort }} — {{ e.author }}</span>
                </div>
                <p class="log-meta">
                  Caesura after {{ e.caesura }} · {{ e.band }} {{ e.tension }}/100 · {{ e.tempo }} bpm ·
                  {{ e.presetName }} · {{ e.seconds }} s
                </p>
                <button type="button" class="inline-link log-sem" @click="openSeminar(e.seminarId)">
                  {{ e.seminarCode }} seminar card <span aria-hidden="true">→</span>
                </button>
              </li>
            </ol>
          </div>

          <div class="lab-note">
            <p class="folio">How the bench works</p>
            <p>
              Stress marks are <b>/</b> for stressed and <b>˘</b> for unstressed syllables. Feet are
              bracketed in pairs (or a single catalectic syllable). Caesura tension rises with
              distance from the midline and with the lack of a syntactic break.
            </p>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>
