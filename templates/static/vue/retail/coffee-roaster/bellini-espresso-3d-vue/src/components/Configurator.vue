<script setup>
import { computed, ref, onBeforeUnmount } from 'vue'
import { Check, Copy } from 'lucide-vue-next'
import {
  BRAND, FINISHES, WOODS, TRIMS, SUPPLIES,
  buildList, buildTotal, buildSpecText, fmtUsd, signedUsd,
} from '../data/espresso'

const props = defineProps({ build: { type: Object, required: true } })
const emit = defineEmits(['finish', 'wood', 'trim', 'supply'])

const sel = computed(() => buildList(props.build))
const total = computed(() => buildTotal(props.build))
const optionsTotal = computed(() => total.value - BRAND.basePrice)
const options = computed(() => {
  const b = sel.value
  const list = []
  if (b.finish.price) list.push({ label: b.finish.name, price: b.finish.price })
  if (b.wood.price) list.push({ label: `${b.wood.name} wood`, price: b.wood.price })
  if (b.trim.price) list.push({ label: `${b.trim.name} trim`, price: b.trim.price })
  return list
})

function mix(hex, target, t) {
  const n = parseInt(hex.slice(1), 16)
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  const tr = (target >> 16) & 255, tg = (target >> 8) & 255, tb = target & 255
  return '#' + [r + (tr - r) * t, g + (tg - g) * t, b + (tb - b) * t].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')
}
function dotStyle(hex, lighten = 0.34, darken = 0.55) {
  const hi = mix(hex, 0xffffff, lighten)
  const lo = mix(hex, 0x0c0f13, darken)
  return { background: `radial-gradient(circle at 32% 28%, ${hi} 0%, ${hex} 48%, ${lo} 100%)` }
}
function isLight(hex) {
  const n = parseInt(hex.slice(1), 16)
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.56
}
function woodStyle(w) {
  return {
    background: `repeating-linear-gradient(96deg, ${w.dark} 0 2px, transparent 2px 9px), linear-gradient(90deg, ${w.dark} 0%, ${w.base} 35%, ${w.light} 52%, ${w.base} 72%, ${w.dark} 100%)`,
  }
}

const copied = ref(false)
const liveMsg = ref('')
let timer = null
async function copySpec() {
  const text = buildSpecText(props.build)
  let ok = false
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text)
      ok = true
    }
  } catch (e) { /* fall through to the textarea path */ }
  if (!ok) {
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      ok = document.execCommand('copy')
      document.body.removeChild(ta)
    } catch (e) { ok = false }
  }
  copied.value = ok
  liveMsg.value = ok
    ? `Build specification copied. Estimated price ${fmtUsd(total.value)}.`
    : `Copy failed. Estimated price ${fmtUsd(total.value)}, ${sel.value.finish.name}, ${sel.value.wood.name} wood, ${sel.value.trim.name} trim.`
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => { copied.value = false }, 2400)
}
onBeforeUnmount(() => { if (timer) clearTimeout(timer) })
</script>

<template>
  <aside id="configure" class="sheet config" aria-labelledby="configure-title">
    <header class="config__head">
      <p class="config__kicker">Configure</p>
      <h2 id="configure-title">Build your Bellini.</h2>
      <p class="config__lede">Each choice updates the machine on the stage and the estimate at the bottom.</p>
    </header>

    <fieldset class="opt">
      <legend class="opt__legend">
        <span class="opt__title">Body finish</span>
        <span class="opt__val">{{ sel.finish.name }} <em>{{ signedUsd(sel.finish.price) }}</em></span>
      </legend>
      <div class="swatches" role="group" aria-label="Body finish">
        <button
          v-for="f in FINISHES"
          :key="f.id"
          type="button"
          class="swatch"
          :class="{ 'is-on': build.finish === f.id }"
          :aria-pressed="build.finish === f.id"
          :aria-label="`${f.name} body finish, ${signedUsd(f.price)}`"
          :data-finish="f.id"
          @click="emit('finish', f.id)"
        >
          <span class="swatch__dot" :style="dotStyle(f.hex, f.metalness > 0.9 ? 0.44 : 0.26, f.metalness > 0.9 ? 0.56 : 0.46)" aria-hidden="true"></span>
          <span v-if="build.finish === f.id" class="swatch__mark" :class="{ 'swatch__mark--dark': isLight(f.hex) }" aria-hidden="true">
            <Check :size="14" :stroke-width="2.8" />
          </span>
        </button>
      </div>
      <p class="opt__note" data-finish-note><span class="opt__sub">{{ sel.finish.finish }}.</span> {{ sel.finish.line }}</p>
    </fieldset>

    <fieldset class="opt">
      <legend class="opt__legend">
        <span class="opt__title">Wood</span>
        <span class="opt__val">{{ sel.wood.name }} <em>{{ signedUsd(sel.wood.price) }}</em></span>
      </legend>
      <div class="woods" role="group" aria-label="Portafilter and paddle wood">
        <button
          v-for="w in WOODS"
          :key="w.id"
          type="button"
          class="wood-opt"
          :class="{ 'is-on': build.wood === w.id }"
          :aria-pressed="build.wood === w.id"
          :aria-label="`${w.name} wood, ${signedUsd(w.price)}`"
          :data-wood="w.id"
          @click="emit('wood', w.id)"
        >
          <span class="wood-opt__chip" :style="woodStyle(w)" aria-hidden="true"></span>
          <span class="wood-opt__name">{{ w.name }}</span>
          <span class="wood-opt__price">{{ signedUsd(w.price) }}</span>
        </button>
      </div>
      <p class="opt__note" data-wood-note><span class="opt__sub">{{ sel.wood.finish }}.</span> {{ sel.wood.line }}</p>
    </fieldset>

    <fieldset class="opt">
      <legend class="opt__legend">
        <span class="opt__title">Gauge trim</span>
        <span class="opt__val">{{ sel.trim.name }} <em>{{ signedUsd(sel.trim.price) }}</em></span>
      </legend>
      <div class="swatches" role="group" aria-label="Gauge and knob trim">
        <button
          v-for="t in TRIMS"
          :key="t.id"
          type="button"
          class="swatch swatch--trim"
          :class="{ 'is-on': build.trim === t.id }"
          :aria-pressed="build.trim === t.id"
          :aria-label="`${t.name} gauge trim, ${signedUsd(t.price)}`"
          :data-trim="t.id"
          @click="emit('trim', t.id)"
        >
          <span class="swatch__dot swatch__dot--trim" :style="dotStyle(t.hex, 0.5, 0.42)" aria-hidden="true"></span>
          <span v-if="build.trim === t.id" class="swatch__mark" :class="{ 'swatch__mark--dark': isLight(t.hex) }" aria-hidden="true">
            <Check :size="13" :stroke-width="2.8" />
          </span>
        </button>
      </div>
      <p class="opt__note" data-trim-note><span class="opt__sub">{{ sel.trim.finish }}.</span> {{ sel.trim.line }}</p>
    </fieldset>

    <fieldset class="opt">
      <legend class="opt__legend">
        <span class="opt__title">Power supply</span>
        <span class="opt__val">{{ sel.supply.name }} <em>Included</em></span>
      </legend>
      <div class="seg" role="group" aria-label="Power supply">
        <button
          v-for="s in SUPPLIES"
          :key="s.id"
          type="button"
          class="seg__btn"
          :class="{ 'is-on': build.supply === s.id }"
          :aria-pressed="build.supply === s.id"
          :aria-label="`${s.name} power supply`"
          :data-supply="s.id"
          @click="emit('supply', s.id)"
        >{{ s.name }}</button>
      </div>
      <p class="opt__note" data-supply-note><span class="opt__sub">{{ sel.supply.power }} W element, {{ sel.supply.warmup }} min warm-up.</span> {{ sel.supply.line }}</p>
    </fieldset>

    <div class="build">
      <dl class="build__rows">
        <div class="build__row">
          <dt>{{ BRAND.baseLabel }}</dt>
          <dd>{{ fmtUsd(BRAND.basePrice) }}</dd>
        </div>
        <div v-for="o in options" :key="o.label" class="build__row">
          <dt>{{ o.label }}</dt>
          <dd>{{ fmtUsd(o.price) }}</dd>
        </div>
        <div class="build__row build__row--total">
          <dt>
            Est. price
            <small v-if="optionsTotal">incl. {{ fmtUsd(optionsTotal) }} in options</small>
          </dt>
          <dd data-total aria-live="polite" aria-atomic="true">{{ fmtUsd(total) }}</dd>
        </div>
      </dl>
      <div class="build__actions">
        <a class="btn btn--brass" href="#dealer" data-cta="dealer">Book a bench demo</a>
        <button type="button" class="btn btn--ghost" data-copy-spec @click="copySpec">
          <component :is="copied ? Check : Copy" :size="16" :stroke-width="1.9" aria-hidden="true" />
          {{ copied ? 'Copied' : 'Copy build spec' }}
        </button>
      </div>
      <p class="build__fine">Estimate in USD, before tax and delivery. Bellini Brass is a fictional workshop.</p>
      <p class="sr-only" role="status" aria-live="polite">{{ liveMsg }}</p>
    </div>
  </aside>
</template>
