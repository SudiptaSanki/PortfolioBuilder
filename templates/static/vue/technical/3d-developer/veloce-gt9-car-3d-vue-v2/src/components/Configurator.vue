<script setup>
import { computed, ref, onBeforeUnmount } from 'vue'
import { Check, Copy } from 'lucide-vue-next'
import {
  BRAND, PAINTS, WHEELS, CALIPERS, INTERIORS,
  buildList, buildTotal, buildSpecText, fmtUsd, signedUsd,
} from '../data/showroom'

const props = defineProps({ build: { type: Object, required: true } })
const emit = defineEmits(['paint', 'wheel', 'caliper', 'interior'])

const sel = computed(() => buildList(props.build))
const total = computed(() => buildTotal(props.build))
const optionsTotal = computed(() => total.value - BRAND.basePrice)
const options = computed(() => {
  const b = sel.value
  const list = []
  if (b.paint.price) list.push({ label: `${b.paint.name} paint`, price: b.paint.price })
  if (b.wheel.price) list.push({ label: `${b.wheel.name} ${b.wheel.size} wheels`, price: b.wheel.price })
  if (b.caliper.price) list.push({ label: `${b.caliper.name} calipers`, price: b.caliper.price })
  if (b.interior.price) list.push({ label: b.interior.name, price: b.interior.price })
  return list
})

function mix(hex, target, t) {
  const n = parseInt(hex.slice(1), 16)
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  const tr = (target >> 16) & 255, tg = (target >> 8) & 255, tb = target & 255
  return '#' + [r + (tr - r) * t, g + (tg - g) * t, b + (tb - b) * t].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')
}
function dotStyle(hex, satin = false) {
  const hi = mix(hex, 0xffffff, satin ? 0.26 : 0.44)
  const lo = mix(hex, 0x000000, satin ? 0.5 : 0.62)
  return { background: `radial-gradient(circle at 32% 28%, ${hi} 0%, ${hex} 46%, ${lo} 100%)` }
}
function isLight(hex) {
  const n = parseInt(hex.slice(1), 16)
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.55
}
function interiorStyle(t) {
  return { background: `linear-gradient(135deg, ${t.seat} 0%, ${t.seat} 48%, ${t.insert} 52%, ${t.insert} 100%)` }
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
    ? `Build specification copied. Estimated MSRP ${fmtUsd(total.value)}.`
    : `Copy failed. Estimated MSRP ${fmtUsd(total.value)}, ${sel.value.paint.name} paint, ${sel.value.wheel.name} wheels.`
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => { copied.value = false }, 2400)
}
onBeforeUnmount(() => { if (timer) clearTimeout(timer) })
</script>

<template>
  <aside id="configure" class="config" aria-labelledby="configure-title">
    <header class="config__head">
      <p class="config__kicker">Configure</p>
      <h2 id="configure-title">Build your GT-9.</h2>
      <p class="config__lede">Each choice updates the car on screen and the estimate at the bottom.</p>
    </header>

    <fieldset class="opt">
      <legend class="opt__legend">
        <span class="opt__title">Paint</span>
        <span class="opt__val">{{ sel.paint.name }} <em>{{ signedUsd(sel.paint.price) }}</em></span>
      </legend>
      <div class="swatches" role="group" aria-label="Exterior paint">
        <button
          v-for="p in PAINTS"
          :key="p.id"
          type="button"
          class="swatch"
          :class="{ 'is-on': build.paint === p.id }"
          :aria-pressed="build.paint === p.id"
          :aria-label="`${p.name} paint, ${signedUsd(p.price)}`"
          :data-paint="p.id"
          @click="emit('paint', p.id)"
        >
          <span class="swatch__dot" :style="dotStyle(p.hex, p.satin)" aria-hidden="true"></span>
          <span v-if="build.paint === p.id" class="swatch__mark" :class="{ 'swatch__mark--dark': isLight(p.hex) }" aria-hidden="true">
            <Check :size="14" :stroke-width="2.8" />
          </span>
        </button>
      </div>
      <p class="opt__note"><span class="opt__sub">{{ sel.paint.finish }}.</span> {{ sel.paint.line }}</p>
    </fieldset>

    <fieldset class="opt">
      <legend class="opt__legend">
        <span class="opt__title">Wheels</span>
        <span class="opt__val">{{ sel.wheel.name }} {{ sel.wheel.size }} <em>{{ signedUsd(sel.wheel.price) }}</em></span>
      </legend>
      <div class="wheels" role="group" aria-label="Wheel design">
        <button
          v-for="w in WHEELS"
          :key="w.id"
          type="button"
          class="wheel-opt"
          :class="{ 'is-on': build.wheel === w.id }"
          :aria-pressed="build.wheel === w.id"
          :aria-label="`${w.name} ${w.size} wheels, ${signedUsd(w.price)}`"
          :data-wheel="w.id"
          @click="emit('wheel', w.id)"
        >
          <svg class="wheel-glyph" viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.5" />
            <template v-if="w.id === 'aero'">
              <circle cx="20" cy="20" r="12" fill="currentColor" opacity="0.16" />
              <circle cx="20" cy="20" r="8.2" fill="none" stroke="currentColor" stroke-width="4.4" stroke-dasharray="5.15 5.16" opacity="0.92" />
              <circle cx="20" cy="20" r="2" fill="currentColor" />
            </template>
            <template v-else-if="w.id === 'forged'">
              <g v-for="k in 5" :key="k" :transform="`rotate(${(k - 1) * 72} 20 20)`">
                <line x1="20" y1="20" x2="20" y2="12.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
                <line x1="20" y1="13" x2="15.6" y2="6.6" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                <line x1="20" y1="13" x2="24.4" y2="6.6" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </g>
              <circle cx="20" cy="20" r="2.6" fill="#161a20" stroke="currentColor" stroke-width="1.4" />
            </template>
            <template v-else>
              <line
                v-for="k in 10"
                :key="k"
                x1="20" y1="20" x2="20" y2="7.4"
                stroke="currentColor" stroke-width="1.35" stroke-linecap="round"
                :transform="`rotate(${(k - 1) * 36} 20 20)`"
              />
              <circle cx="20" cy="20" r="3.2" fill="currentColor" />
            </template>
          </svg>
          <span class="wheel-opt__name">{{ w.name }} <span>{{ w.size }}</span></span>
          <span class="wheel-opt__price">{{ signedUsd(w.price) }}</span>
        </button>
      </div>
      <p class="opt__note"><span class="opt__sub">{{ sel.wheel.tag }}.</span> {{ sel.wheel.line }}</p>
    </fieldset>

    <div class="opt-pair">
      <fieldset class="opt">
        <legend class="opt__legend">
          <span class="opt__title">Calipers</span>
          <span class="opt__val">{{ sel.caliper.name }} <em>{{ signedUsd(sel.caliper.price) }}</em></span>
        </legend>
        <div class="swatches swatches--cal" role="group" aria-label="Brake caliper colour">
          <button
            v-for="c in CALIPERS"
            :key="c.id"
            type="button"
            class="swatch swatch--cal"
            :class="{ 'is-on': build.caliper === c.id }"
            :aria-pressed="build.caliper === c.id"
            :aria-label="`${c.name} calipers, ${signedUsd(c.price)}`"
            :data-caliper="c.id"
            @click="emit('caliper', c.id)"
          >
            <span class="swatch__dot swatch__dot--cal" :style="dotStyle(c.hex, false)" aria-hidden="true"></span>
            <span v-if="build.caliper === c.id" class="swatch__mark" :class="{ 'swatch__mark--dark': isLight(c.hex) }" aria-hidden="true">
              <Check :size="13" :stroke-width="2.8" />
            </span>
          </button>
        </div>
      </fieldset>

      <fieldset class="opt">
        <legend class="opt__legend">
          <span class="opt__title">Interior</span>
          <span class="opt__val">{{ sel.interior.name }} <em>{{ signedUsd(sel.interior.price) }}</em></span>
        </legend>
        <div class="swatches swatches--cal" role="group" aria-label="Interior trim">
          <button
            v-for="t in INTERIORS"
            :key="t.id"
            type="button"
            class="swatch swatch--trim"
            :class="{ 'is-on': build.interior === t.id }"
            :aria-pressed="build.interior === t.id"
            :aria-label="`${t.name}, ${signedUsd(t.price)}`"
            :data-interior="t.id"
            @click="emit('interior', t.id)"
          >
            <span class="swatch__dot swatch__dot--trim" :style="interiorStyle(t)" aria-hidden="true"></span>
            <span v-if="build.interior === t.id" class="swatch__mark" aria-hidden="true">
              <Check :size="13" :stroke-width="2.8" />
            </span>
          </button>
        </div>
      </fieldset>
    </div>
    <p class="opt__note opt__note--pair">{{ sel.interior.line }}</p>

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
            Est. MSRP
            <small v-if="optionsTotal">incl. {{ fmtUsd(optionsTotal) }} in options</small>
          </dt>
          <dd data-total aria-live="polite" aria-atomic="true">{{ fmtUsd(total) }}</dd>
        </div>
      </dl>
      <div class="build__actions">
        <a class="btn btn--solid" href="#test-drive" data-cta="test-drive">Book a test drive</a>
        <button type="button" class="btn btn--ghost" @click="copySpec">
          <component :is="copied ? Check : Copy" :size="16" :stroke-width="1.9" aria-hidden="true" />
          {{ copied ? 'Copied' : 'Copy build spec' }}
        </button>
      </div>
      <p class="build__fine">Estimate in USD, before tax and delivery. Veloce Automobili is fictional.</p>
      <p class="sr-only" role="status" aria-live="polite">{{ liveMsg }}</p>
    </div>
  </aside>
</template>
