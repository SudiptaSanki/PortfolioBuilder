<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { PHOTOS } from '../data/photos'
import { useAudio } from '../composables/useAudio'

const { playTick, playGavel } = useAudio()

const PRESETS = [
  { id: 'midnight', label: 'Midnight Court', note: 'Charcoal room, one brass lamp — the default night desk.' },
  { id: 'brass', label: 'Brass Lamp', note: 'Warm brass wash for late reading of a term sheet.' },
  { id: 'daylight', label: 'Daylight Bench', note: 'Archival mist paper with charcoal ink — court-hours clarity.' },
  { id: 'crimson', label: 'Crimson Docket', note: 'A crimson seal over charcoal — urgency, deadlines, injunctions.' },
]

const EXCL = [
  { id: 'non-exclusive', label: 'Non-exclusive', mult: 1, blurb: 'The licensor may grant the same rights to others.' },
  { id: 'sole', label: 'Sole', mult: 1.25, blurb: 'Only this licensee is granted the rights; the licensor stays out.' },
  { id: 'exclusive', label: 'Exclusive', mult: 1.6, blurb: 'Nobody else, including the licensor, may use the rights.' },
]

const DEFAULTS = { territories: 14, excl: 'sole', gross: 600000, rate: 12, split: 70 }

const preset = ref('midnight')
const territories = ref(DEFAULTS.territories)
const excl = ref(DEFAULTS.excl)
const gross = ref(DEFAULTS.gross)
const rate = ref(DEFAULTS.rate)
const split = ref(DEFAULTS.split)

const copied = ref(false)
const copyStatus = ref('')
let copyTimer = null

const usd0 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const usd = (v) => usd0.format(Math.round(v))
const pct = (v) => `${Number(v).toFixed(1)}%`

const presetNote = computed(() => PRESETS.find((p) => p.id === preset.value)?.note || '')
const exclOpt = computed(() => EXCL.find((e) => e.id === excl.value) || EXCL[0])
const exclLabel = computed(() => exclOpt.value.label)

const adjRate = computed(() => rate.value * exclOpt.value.mult)
const pool = computed(() => (gross.value * adjRate.value) / 100)
const lead = computed(() => (pool.value * split.value) / 100)
const co = computed(() => pool.value - lead.value)
const retained = computed(() => gross.value - pool.value)
const perTerritory = computed(() => pool.value / Math.max(1, territories.value))
const advance = computed(() => pool.value)

const barLead = computed(() => (lead.value / Math.max(1, gross.value)) * 100)
const barCo = computed(() => (co.value / Math.max(1, gross.value)) * 100)
const barRet = computed(() => (retained.value / Math.max(1, gross.value)) * 100)

function setPreset(id) {
  if (preset.value === id) return
  preset.value = id
  playTick(0.6)
}

function stepTerr(d) {
  territories.value = Math.max(1, Math.min(28, territories.value + d))
  playTick(0.5)
}

function resetAll() {
  territories.value = DEFAULTS.territories
  excl.value = DEFAULTS.excl
  gross.value = DEFAULTS.gross
  rate.value = DEFAULTS.rate
  split.value = DEFAULTS.split
  preset.value = 'midnight'
  copied.value = false
  copyStatus.value = 'Lab reset to defaults.'
  playGavel(0.5)
}

function termSheetText() {
  return [
    'KESTREL LEGAL — ROYALTY LAB TERM SHEET (illustrative)',
    `Grant: ${exclLabel.value} licence across ${territories.value} ${territories.value === 1 ? 'territory' : 'territories'}`,
    `Base rate ${pct(rate.value)} × exclusivity band ${exclOpt.value.mult.toFixed(2)}× = ${pct(adjRate.value)} adjusted royalty`,
    `Gross revenue: ${usd(gross.value)}`,
    `Royalty pool: ${usd(pool.value)} · ${usd(perTerritory.value)} per territory`,
    `Lead rights holder (${split.value}%): ${usd(lead.value)} · Co-rights holder (${100 - split.value}%): ${usd(co.value)}`,
    `Licensee retained: ${usd(retained.value)} · Indicative advance ceiling: ${usd(advance.value)}`,
  ].join('\n')
}

async function copySheet() {
  const text = termSheetText()
  let ok = false
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text)
      ok = true
    }
  } catch {
    ok = false
  }
  if (!ok) {
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.top = '-1000px'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      ok = document.execCommand('copy')
      document.body.removeChild(ta)
    } catch {
      ok = false
    }
  }
  copied.value = ok
  copyStatus.value = ok
    ? 'Term sheet copied to clipboard.'
    : 'Clipboard unavailable — select the term sheet and copy it by hand.'
  playGavel(0.55)
  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copied.value = false
  }, 2600)
}

onUnmounted(() => {
  if (copyTimer) clearTimeout(copyTimer)
})
</script>

<template>
  <div class="view view-lab">
    <header class="page-head page-head-lab">
      <div class="wrap page-head-grid">
        <div>
          <p class="eyebrow mono">03 · IP licensing &amp; royalty split simulator</p>
          <h1 class="page-title">The Royalty Lab</h1>
          <p class="page-lead">
            Test the shape of a licence before you sign it. Move the territory count, the exclusivity
            band, the gross revenue and the rights-holder split — the royalty pool and every share
            update as you go.
          </p>
          <ul class="page-meta" role="list">
            <li><b>28</b> territories</li>
            <li><b>3</b> exclusivity bands</li>
            <li><b>4</b> chambers light presets</li>
          </ul>
        </div>
        <figure class="page-plate">
          <img
            :src="PHOTOS.labPlate"
            alt="A contract being signed with a fountain pen on a wooden desk"
            width="1200"
            height="800"
          />
          <figcaption class="mono">Signature page · before the term sheet · Pexels 39148380</figcaption>
        </figure>
      </div>
    </header>

    <section class="section lab-section" aria-labelledby="lab-title">
      <div class="wrap">
        <h2 id="lab-title" class="sr-only">Royalty split calculator</h2>

        <div class="lab" :data-preset="preset" data-lab>
          <div class="lab-top">
            <div class="lab-presets" role="group" aria-label="Chambers light presets">
              <span class="lab-presets-label mono">Chambers light</span>
              <button
                v-for="p in PRESETS"
                :key="p.id"
                type="button"
                class="preset-btn"
                :class="[`pb-${p.id}`, { active: preset === p.id }]"
                :aria-pressed="preset === p.id"
                :data-preset-btn="p.id"
                @click="setPreset(p.id)"
              >
                <span class="preset-dot" :class="`dot-${p.id}`" aria-hidden="true"></span>{{ p.label }}
              </button>
            </div>
            <div class="lab-top-actions">
              <button type="button" class="lab-btn" data-lab-reset @click="resetAll">Reset lab</button>
              <button type="button" class="lab-btn lab-btn-copy" data-lab-copy @click="copySheet">
                {{ copied ? 'Copied ✓' : 'Copy term sheet' }}
              </button>
            </div>
          </div>
          <p class="lab-preset-note mono" data-preset-note>{{ presetNote }}</p>

          <div class="lab-grid">
            <!-- ── Controls ─────────────────────────────── -->
            <div class="lab-controls">
              <!-- Territories -->
              <div class="ctl">
                <div class="ctl-head">
                  <label for="rl-terr">Territory count <span class="ctl-hint mono">1–28</span></label>
                  <output class="ctl-val" for="rl-terr" data-territories-val>{{ territories }}</output>
                </div>
                <div class="ctl-row">
                  <button
                    type="button"
                    class="step-btn"
                    data-territories-dec
                    aria-label="Remove one territory"
                    :disabled="territories <= 1"
                    @click="stepTerr(-1)"
                  >−</button>
                  <input
                    id="rl-terr"
                    v-model.number="territories"
                    type="range"
                    min="1"
                    max="28"
                    step="1"
                    class="lab-range"
                    data-territories
                    @input="playTick(0.3)"
                  />
                  <button
                    type="button"
                    class="step-btn"
                    data-territories-inc
                    aria-label="Add one territory"
                    :disabled="territories >= 28"
                    @click="stepTerr(1)"
                  >+</button>
                </div>
                <p class="ctl-scale mono"><span>1 · single market</span><span>28 · worldwide</span></p>
              </div>

              <!-- Exclusivity -->
              <fieldset class="ctl ctl-excl">
                <legend class="ctl-head">
                  <span>Exclusivity band</span>
                  <output class="ctl-val" data-excl-val>{{ exclOpt.mult.toFixed(2) }}×</output>
                </legend>
                <div class="excl-opts">
                  <label
                    v-for="e in EXCL"
                    :key="e.id"
                    class="excl-opt"
                    :class="{ active: excl === e.id }"
                  >
                    <input
                      v-model="excl"
                      type="radio"
                      name="exclusivity"
                      :value="e.id"
                      data-excl
                      :data-excl-opt="e.id"
                      @change="playTick(0.55)"
                    />
                    <span class="excl-top">
                      <span class="excl-name">{{ e.label }}</span>
                      <span class="excl-mult mono">{{ e.mult.toFixed(2) }}×</span>
                    </span>
                    <span class="excl-blurb">{{ e.blurb }}</span>
                  </label>
                </div>
              </fieldset>

              <!-- Gross revenue -->
              <div class="ctl">
                <div class="ctl-head">
                  <label for="rl-gross">Gross revenue <span class="ctl-hint mono">annual</span></label>
                  <output class="ctl-val" for="rl-gross" data-gross-val>{{ usd(gross) }}</output>
                </div>
                <input
                  id="rl-gross"
                  v-model.number="gross"
                  type="range"
                  min="50000"
                  max="2000000"
                  step="10000"
                  class="lab-range"
                  data-gross
                />
                <p class="ctl-scale mono"><span>$50k</span><span>$1.02M</span><span>$2M</span></p>
              </div>

              <!-- Base royalty rate -->
              <div class="ctl">
                <div class="ctl-head">
                  <label for="rl-rate">Base royalty rate <span class="ctl-hint mono">of gross</span></label>
                  <output class="ctl-val" for="rl-rate" data-rate-val>{{ pct(rate) }}</output>
                </div>
                <input
                  id="rl-rate"
                  v-model.number="rate"
                  type="range"
                  min="2"
                  max="35"
                  step="0.5"
                  class="lab-range"
                  data-rate
                />
                <p class="ctl-scale mono"><span>2%</span><span>35%</span></p>
              </div>

              <!-- Split -->
              <div class="ctl">
                <div class="ctl-head">
                  <label for="rl-split">Rights-holder split <span class="ctl-hint mono">lead / co-holder</span></label>
                  <output class="ctl-val ctl-val-sm" for="rl-split" data-split-val>{{ split }}% / {{ 100 - split }}%</output>
                </div>
                <input
                  id="rl-split"
                  v-model.number="split"
                  type="range"
                  min="50"
                  max="95"
                  step="1"
                  class="lab-range"
                  data-split
                />
                <p class="ctl-scale mono"><span>50 / 50</span><span>95 / 5</span></p>
              </div>
            </div>

            <!-- ── Readout ──────────────────────────────── -->
            <div class="lab-readout">
              <div class="pool-card">
                <p class="pool-kicker mono">Royalty pool · annual</p>
                <p class="pool-figure" data-out-pool>{{ usd(pool) }}</p>
                <p class="pool-sub">
                  <span data-out-adjrate>{{ pct(adjRate) }}</span> adjusted rate
                  <span class="sep" aria-hidden="true">·</span>
                  <span>{{ territories }}</span> {{ territories === 1 ? 'territory' : 'territories' }}
                  <span class="sep" aria-hidden="true">·</span>
                  <span data-out-excl>{{ exclLabel }}</span>
                </p>
              </div>

              <div class="pool-bar" role="img" :aria-label="`Split of gross revenue: lead rights holder ${pct(barLead)}, co-rights holder ${pct(barCo)}, licensee retained ${pct(barRet)}`">
                <span class="bar-seg bar-lead" data-bar="lead" :style="{ width: barLead.toFixed(2) + '%' }"></span>
                <span class="bar-seg bar-co" data-bar="co" :style="{ width: barCo.toFixed(2) + '%' }"></span>
                <span class="bar-seg bar-ret" data-bar="retained" :style="{ width: barRet.toFixed(2) + '%' }"></span>
              </div>
              <ul class="pool-legend" role="list">
                <li><i class="lg-lead" aria-hidden="true"></i>Lead rights holder <b>{{ pct(barLead) }}</b></li>
                <li><i class="lg-co" aria-hidden="true"></i>Co-holder <b>{{ pct(barCo) }}</b></li>
                <li><i class="lg-ret" aria-hidden="true"></i>Licensee retained <b>{{ pct(barRet) }}</b></li>
              </ul>

              <dl class="out-grid">
                <div class="out-cell">
                  <dt>Lead rights holder <span class="mono">{{ split }}%</span></dt>
                  <dd data-out-lead>{{ usd(lead) }}</dd>
                </div>
                <div class="out-cell">
                  <dt>Co-rights holder <span class="mono">{{ 100 - split }}%</span></dt>
                  <dd data-out-co>{{ usd(co) }}</dd>
                </div>
                <div class="out-cell">
                  <dt>Per territory</dt>
                  <dd data-out-perterritory>{{ usd(perTerritory) }}</dd>
                </div>
                <div class="out-cell">
                  <dt>Licensee retained <span class="mono">gross − pool</span></dt>
                  <dd data-out-retained>{{ usd(retained) }}</dd>
                </div>
                <div class="out-cell out-cell-wide">
                  <dt>Indicative advance ceiling <span class="mono">1.0× annual pool</span></dt>
                  <dd data-out-advance>{{ usd(advance) }}</dd>
                </div>
              </dl>

              <div class="term-sheet">
                <p class="term-kicker mono">Term sheet · live draft</p>
                <p class="term-line" data-out-grant>
                  <span class="term-key">Grant</span>
                  <span>{{ exclLabel }} licence across {{ territories }} {{ territories === 1 ? 'territory' : 'territories' }}</span>
                </p>
                <p class="term-line">
                  <span class="term-key">Royalty</span>
                  <span>{{ pct(rate) }} base × {{ exclOpt.mult.toFixed(2) }}× = <b>{{ pct(adjRate) }}</b> of gross</span>
                </p>
                <p class="term-line">
                  <span class="term-key">Split</span>
                  <span>{{ split }}% lead / {{ 100 - split }}% co-holder</span>
                </p>
                <p class="term-line">
                  <span class="term-key">Advance</span>
                  <span>{{ usd(advance) }} bankable ceiling, recoupable from royalties</span>
                </p>
              </div>
              <p class="copy-status mono" role="status" data-copy-status>{{ copyStatus }}</p>
            </div>
          </div>
        </div>

        <p class="lab-disclaimer mono">
          Illustrative model only — not legal, tax or financial advice. Real licences turn on
          territory-by-territory terms, minimum guarantees, deductions and leverage.
        </p>
      </div>
    </section>

    <section class="section band-paper formula-band" aria-labelledby="formula-title">
      <div class="wrap">
        <header class="sec-head">
          <p class="eyebrow mono">How the pool is built</p>
          <h2 id="formula-title" class="sec-title ink">Three moves, one number.</h2>
        </header>
        <div class="formula-grid">
          <article class="formula-card">
            <p class="formula-n mono">01</p>
            <h3 class="formula-h">Adjusted rate</h3>
            <p class="formula-eq mono">base rate × exclusivity band</p>
            <p class="formula-p">
              Exclusivity is leverage. A non-exclusive grant sits at 1.00×, sole at 1.25× and
              exclusive at 1.60× — the band scales the headline royalty before any money moves.
            </p>
          </article>
          <article class="formula-card">
            <p class="formula-n mono">02</p>
            <h3 class="formula-h">Royalty pool</h3>
            <p class="formula-eq mono">gross revenue × adjusted rate</p>
            <p class="formula-p">
              The pool is the yearly rent on the right. Divide it by the territory count to see
              what each market has to earn for the deal to make sense.
            </p>
          </article>
          <article class="formula-card">
            <p class="formula-n mono">03</p>
            <h3 class="formula-h">Rights-holder split</h3>
            <p class="formula-eq mono">pool × lead % / co-holder %</p>
            <p class="formula-p">
              Where two people own the work, the pool divides on their agreed split. The licensee
              keeps everything else — gross less the pool.
            </p>
          </article>
        </div>

        <div class="assume">
          <h3 class="assume-h mono">Bench assumptions</h3>
          <ul class="assume-list">
            <li>Gross revenue is treated as net of returns, taxes and third-party platform fees.</li>
            <li>Exclusivity multipliers (1.00× / 1.25× / 1.60×) are illustrative bands, not market benchmarks.</li>
            <li>The advance ceiling assumes a recoupable minimum equal to one year of royalties.</li>
            <li>Territories are weighted equally; real licences rarely are.</li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>
