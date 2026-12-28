<script setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { X, Check } from 'lucide-vue-next'
import { EFFECTS, PAINTS, LOOKS } from '../data/showroom'

const props = defineProps({
  open: { type: Boolean, default: false },
  effects: { type: Object, required: true },
  paint: { type: String, default: 'titanium' },
  look: { type: String, default: 'showroom' },
  headlights: { type: Boolean, default: true },
  wind: { type: Boolean, default: false },
  focusKey: { type: String, default: null },
})
const emit = defineEmits(['close', 'effect', 'paint', 'look', 'headlights', 'wind'])

const panel = ref(null)

function mix(hex, target, t) {
  const n = parseInt(hex.slice(1), 16)
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  const tr = (target >> 16) & 255, tg = (target >> 8) & 255, tb = target & 255
  return '#' + [r + (tr - r) * t, g + (tg - g) * t, b + (tb - b) * t].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')
}
function dotStyle(hex, satin = false) {
  const hi = mix(hex, 0xffffff, satin ? 0.26 : 0.42)
  const lo = mix(hex, 0x000000, satin ? 0.5 : 0.62)
  return { background: `radial-gradient(circle at 32% 28%, ${hi} 0%, ${hex} 46%, ${lo} 100%)` }
}

watch(() => props.open, (isOpen) => {
  if (!isOpen) return
  nextTick(() => {
    const root = panel.value
    if (!root) return
    const target = props.focusKey
      ? root.querySelector(`[data-fxkey="${props.focusKey}"]`)
      : root.querySelector('.fx__close')
    if (target) target.focus({ preventScroll: true })
  })
})

function onKeydown(e) {
  if (!props.open) return
  if (e.key === 'Escape') {
    e.stopPropagation()
    emit('close')
  }
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Transition name="drawer">
    <aside
      v-show="open"
      id="fx-drawer"
      ref="panel"
      class="fx"
      role="dialog"
      aria-modal="false"
      aria-label="Effects inspector"
      :inert="!open"
      :aria-hidden="!open"
    >
      <div class="fx__head">
        <div>
          <p class="fx__title">Effects</p>
          <p class="fx__sub">Seven live layers on the GT-9</p>
        </div>
        <button type="button" class="fx__close" aria-label="Close effects inspector" @click="emit('close')">
          <X :size="18" :stroke-width="1.8" aria-hidden="true" />
        </button>
      </div>

      <section class="fx__group" aria-label="Render layers">
        <p class="fx__label">Render layers</p>
        <ul class="fx__list">
          <li v-for="fx in EFFECTS" :key="fx.key">
            <button
              type="button"
              class="fx-switch"
              role="switch"
              :aria-checked="!!effects[fx.key]"
              :data-fxkey="fx.key"
              @click="emit('effect', fx.key, !effects[fx.key])"
            >
              <span class="fx-switch__txt">
                <span class="fx-switch__name">{{ fx.name }}</span>
                <span class="fx-switch__desc">{{ fx.desc }}</span>
              </span>
              <span class="fx-switch__track" aria-hidden="true"><span class="fx-switch__thumb"></span></span>
            </button>
          </li>
        </ul>
      </section>

      <section class="fx__group" aria-label="Paint finish">
        <p class="fx__label">Paint finish</p>
        <div class="fx__paints">
          <button
            v-for="p in PAINTS"
            :key="p.id"
            type="button"
            class="fx-paint"
            :class="{ 'is-on': paint === p.id }"
            :aria-pressed="paint === p.id"
            :aria-label="`${p.name} — ${p.caliperName} calipers`"
            @click="emit('paint', p.id)"
          >
            <span class="fx-paint__dot" :style="dotStyle(p.hex, p.satin)" aria-hidden="true"></span>
            <span class="fx-paint__name">{{ p.name }}</span>
            <Check v-if="paint === p.id" :size="13" :stroke-width="2.2" class="fx-paint__check" aria-hidden="true" />
          </button>
        </div>
      </section>

      <section class="fx__group" aria-label="Look preset">
        <p class="fx__label">Look preset</p>
        <div class="fx__looks">
          <button
            v-for="l in LOOKS"
            :key="l.id"
            type="button"
            class="fx-look"
            :class="{ 'is-on': look === l.id }"
            :aria-pressed="look === l.id"
            @click="emit('look', l.id)"
          >
            <span class="fx-look__tint" :style="{ background: `linear-gradient(135deg, ${l.swatch[0]} 0%, ${l.swatch[1]} 100%)` }" aria-hidden="true"></span>
            <span class="fx-look__name">{{ l.name }}</span>
            <span class="fx-look__line">{{ l.line }}</span>
          </button>
        </div>
      </section>

      <section class="fx__group" aria-label="Light and motion">
        <p class="fx__label">Light &amp; motion</p>
        <ul class="fx__list">
          <li>
            <button type="button" class="fx-switch" role="switch" :aria-checked="headlights" data-fxkey="headlights" @click="emit('headlights')">
              <span class="fx-switch__txt">
                <span class="fx-switch__name">Headlights</span>
                <span class="fx-switch__desc">LED blades, crimson tail glow and beam cones</span>
              </span>
              <span class="fx-switch__track" aria-hidden="true"><span class="fx-switch__thumb"></span></span>
            </button>
          </li>
          <li>
            <button type="button" class="fx-switch" role="switch" :aria-checked="wind" data-fxkey="wind" @click="emit('wind')">
              <span class="fx-switch__txt">
                <span class="fx-switch__name">Rolling · Wind tunnel</span>
                <span class="fx-switch__desc">Spinning wheels and airflow streamlines</span>
              </span>
              <span class="fx-switch__track" aria-hidden="true"><span class="fx-switch__thumb"></span></span>
            </button>
          </li>
        </ul>
      </section>

    </aside>
  </Transition>
</template>
