<script setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { X } from 'lucide-vue-next'
import { EFFECTS, LOOKS } from '../data/showroom'

const props = defineProps({
  open: { type: Boolean, default: false },
  effects: { type: Object, required: true },
  look: { type: String, default: 'showroom' },
  headlights: { type: Boolean, default: true },
  wind: { type: Boolean, default: false },
  focusKey: { type: String, default: null },
})
const emit = defineEmits(['close', 'effect', 'look', 'headlights', 'wind'])

const panel = ref(null)

watch(() => props.open, (isOpen) => {
  if (!isOpen) return
  nextTick(() => {
    const root = panel.value
    if (!root) return
    const target = props.focusKey
      ? root.querySelector(`[data-fxkey="${props.focusKey}"]`)
      : root.querySelector('.studio__close')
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
      id="studio-drawer"
      ref="panel"
      class="studio"
      role="dialog"
      aria-modal="false"
      aria-label="Studio display settings"
      :inert="!open"
      :aria-hidden="!open"
    >
      <div class="studio__head">
        <div>
          <p class="studio__title">Studio</p>
          <p class="studio__sub">Lighting and the seven live rendering layers</p>
        </div>
        <button type="button" class="studio__close" aria-label="Close studio panel" @click="emit('close')">
          <X :size="18" :stroke-width="1.8" aria-hidden="true" />
        </button>
      </div>

      <section class="studio__group" aria-label="Lighting look">
        <p class="studio__label">Lighting look</p>
        <div class="studio__looks">
          <button
            v-for="l in LOOKS"
            :key="l.id"
            type="button"
            class="studio-look"
            :class="{ 'is-on': look === l.id }"
            :aria-pressed="look === l.id"
            @click="emit('look', l.id)"
          >
            <span class="studio-look__tint" :style="{ background: `linear-gradient(135deg, ${l.swatch[0]} 0%, ${l.swatch[1]} 100%)` }" aria-hidden="true"></span>
            <span class="studio-look__name">{{ l.name }}</span>
            <span class="studio-look__line">{{ l.line }}</span>
          </button>
        </div>
      </section>

      <section class="studio__group" aria-label="Light and motion">
        <p class="studio__label">Light and motion</p>
        <ul class="studio__list">
          <li>
            <button type="button" class="studio-switch" role="switch" :aria-checked="headlights" data-fxkey="headlights" @click="emit('headlights')">
              <span class="studio-switch__txt">
                <span class="studio-switch__name">Headlights</span>
                <span class="studio-switch__desc">LED blades, crimson tail glow and beam cones</span>
              </span>
              <span class="studio-switch__track" aria-hidden="true"><span class="studio-switch__thumb"></span></span>
            </button>
          </li>
          <li>
            <button type="button" class="studio-switch" role="switch" :aria-checked="wind" data-fxkey="wind" @click="emit('wind')">
              <span class="studio-switch__txt">
                <span class="studio-switch__name">Rolling, wind tunnel</span>
                <span class="studio-switch__desc">Spinning wheels and airflow streamlines</span>
              </span>
              <span class="studio-switch__track" aria-hidden="true"><span class="studio-switch__thumb"></span></span>
            </button>
          </li>
        </ul>
      </section>

      <section class="studio__group" aria-label="Render layers">
        <p class="studio__label">Render layers</p>
        <ul class="studio__list">
          <li v-for="fx in EFFECTS" :key="fx.key">
            <button
              type="button"
              class="studio-switch"
              role="switch"
              :aria-checked="!!effects[fx.key]"
              :data-fxkey="fx.key"
              @click="emit('effect', fx.key, !effects[fx.key])"
            >
              <span class="studio-switch__txt">
                <span class="studio-switch__name">{{ fx.name }}</span>
                <span class="studio-switch__desc">{{ fx.desc }}</span>
              </span>
              <span class="studio-switch__track" aria-hidden="true"><span class="studio-switch__thumb"></span></span>
            </button>
          </li>
        </ul>
      </section>

      <p class="studio__foot">These switches only change how the showroom is drawn. The car is built from geometry and shaders, with no bitmap files.</p>
    </aside>
  </Transition>
</template>
