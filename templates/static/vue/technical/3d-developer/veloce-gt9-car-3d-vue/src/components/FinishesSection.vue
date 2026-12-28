<script setup>
import { ArrowUpRight } from 'lucide-vue-next'
import { PAINTS } from '../data/showroom'

defineProps({ paint: { type: String, default: 'titanium' } })
defineEmits(['select'])

function mix(hex, target, t) {
  const n = parseInt(hex.slice(1), 16)
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  const tr = (target >> 16) & 255, tg = (target >> 8) & 255, tb = target & 255
  return '#' + [r + (tr - r) * t, g + (tg - g) * t, b + (tb - b) * t].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')
}
function chipStyle(p) {
  const hi = mix(p.hex, 0xffffff, p.satin ? 0.26 : 0.42)
  const mid = mix(p.hex, 0x000000, 0.08)
  const lo = mix(p.hex, 0x000000, p.satin ? 0.55 : 0.68)
  return {
    background: `radial-gradient(120% 150% at 24% 8%, ${hi} 0%, ${p.hex} 40%, ${lo} 100%), linear-gradient(180deg, transparent 55%, rgba(0,0,0,.35))`,
    boxShadow: `inset 0 1px 0 rgba(255,255,255,.35), inset 0 -14px 22px rgba(0,0,0,.35)`,
  }
}
</script>

<template>
  <section id="finishes" class="section" aria-labelledby="finishes-title">
    <div class="wrap">
      <div class="section__head">
        <p class="kicker">Finishes</p>
        <h2 id="finishes-title">Five coats, each with its own calipers.</h2>
        <p class="lede">
          Choose a finish here or in the FX panel. The body paint, the clearcoat sheen and the anodised brake calipers
          change together, live on the model above.
        </p>
      </div>
      <div class="finishes">
        <button
          v-for="p in PAINTS"
          :key="p.id"
          type="button"
          class="finish"
          :class="{ 'is-on': paint === p.id }"
          :aria-pressed="paint === p.id"
          @click="$emit('select', p.id)"
        >
          <span class="finish__chip" :style="chipStyle(p)" aria-hidden="true"></span>
          <span class="finish__name">{{ p.name }}</span>
          <span class="finish__kind">{{ p.finish }} · {{ p.caliperName }} calipers</span>
          <span class="finish__line">{{ p.line }}</span>
          <span class="finish__state">
            <template v-if="paint === p.id">Applied to the GT-9</template>
            <template v-else>Apply finish <ArrowUpRight :size="14" :stroke-width="1.8" aria-hidden="true" /></template>
          </span>
        </button>
      </div>
    </div>
  </section>
</template>
