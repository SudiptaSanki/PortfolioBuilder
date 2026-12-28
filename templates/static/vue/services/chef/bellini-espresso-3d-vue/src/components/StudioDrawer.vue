<script setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { X } from 'lucide-vue-next'
import { EFFECTS, LOOKS, CAMERA_VIEWS } from '../data/espresso'

const props = defineProps({
  open: { type: Boolean, default: false },
  effects: { type: Object, required: true },
  look: { type: String, default: 'studio' },
  camera: { type: String, default: null },
  needles: { type: Boolean, default: true },
  workLight: { type: Boolean, default: true },
  focusKey: { type: String, default: null },
})
const emit = defineEmits(['close', 'effect', 'look', 'camera', 'needles', 'work-light'])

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
          <p class="studio__sub">Lighting, camera and the seven live rendering layers</p>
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
            :data-look="l.id"
            @click="emit('look', l.id)"
          >
            <span class="studio-look__tint" :style="{ background: `linear-gradient(135deg, ${l.swatch[0]} 0%, ${l.swatch[1]} 100%)` }" aria-hidden="true"></span>
            <span class="studio-look__name">{{ l.name }}</span>
            <span class="studio-look__line">{{ l.line }}</span>
          </button>
        </div>
      </section>

      <section class="studio__group" aria-label="Camera view">
        <p class="studio__label">Camera view</p>
        <div class="studio__views" role="group" aria-label="Camera view">
          <button
            v-for="c in CAMERA_VIEWS"
            :key="c.id"
            type="button"
            class="studio-view"
            :class="{ 'is-on': camera === c.id }"
            :aria-pressed="camera === c.id"
            :aria-label="c.aria"
            :data-view="c.id"
            @click="emit('camera', c.id)"
          >{{ c.label }}</button>
        </div>
      </section>

      <section class="studio__group" aria-label="Light and motion">
        <p class="studio__label">Light and motion</p>
        <ul class="studio__list">
          <li>
            <button type="button" class="studio-switch" role="switch" :aria-checked="needles" data-fxkey="needles" @click="emit('needles')">
              <span class="studio-switch__txt">
                <span class="studio-switch__name">Gauge needles</span>
                <span class="studio-switch__desc">Live brew and steam pressure needles</span>
              </span>
              <span class="studio-switch__track" aria-hidden="true"><span class="studio-switch__thumb"></span></span>
            </button>
          </li>
          <li>
            <button type="button" class="studio-switch" role="switch" :aria-checked="workLight" data-fxkey="workLight" @click="emit('work-light')">
              <span class="studio-switch__txt">
                <span class="studio-switch__name">Brew light</span>
                <span class="studio-switch__desc">Warm LED bar and pool on the drip tray</span>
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

      <p class="studio__foot">These switches only change how the stage is drawn. The machine is built from geometry and shaders, with no model or bitmap files.</p>
    </aside>
  </Transition>
</template>
