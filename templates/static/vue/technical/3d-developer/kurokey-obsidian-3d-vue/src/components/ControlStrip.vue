<script setup>
import { Volume2, VolumeX } from 'lucide-vue-next'
import { BACKLIGHT_MODES } from '../data/catalog.js'

defineProps({
  mode: { type: String, default: 'ice' },
  sound: { type: Boolean, default: false },
})
const emit = defineEmits(['update:mode', 'update:sound'])
</script>

<template>
  <section class="controls" id="controls" aria-label="Keyboard preview controls">
    <div class="wrap controls__grid">
      <div class="controls__cell controls__cell--info">
        <p class="controls__kicker">Try it</p>
        <p class="controls__text">
          Click any cap, or type on your own keyboard. The 65% frame is gasket-mounted in machined 6063 aluminum and weighs 1.18 kg.
        </p>
      </div>

      <div class="controls__cell">
        <p class="controls__kicker" id="backlight-label">Backlight</p>
        <div class="seg" role="group" aria-labelledby="backlight-label">
          <button
            v-for="m in BACKLIGHT_MODES"
            :key="m.id"
            type="button"
            class="seg__btn"
            :class="{ 'is-on': mode === m.id }"
            :aria-pressed="mode === m.id"
            :data-mode="m.id"
            @click="emit('update:mode', m.id)"
          >
            <span class="seg__dot" :style="{ background: m.id === 'off' ? 'transparent' : m.hex, borderColor: m.hex }" aria-hidden="true"></span>
            {{ m.label }}
          </button>
        </div>
      </div>

      <div class="controls__cell">
        <p class="controls__kicker">Sound</p>
        <button
          type="button"
          class="sound-btn"
          :class="{ 'is-on': sound }"
          :aria-pressed="sound"
          @click="emit('update:sound', !sound)"
        >
          <Volume2 v-if="sound" :size="18" :stroke-width="1.75" aria-hidden="true" />
          <VolumeX v-else :size="18" :stroke-width="1.75" aria-hidden="true" />
          <span>{{ sound ? 'Sound on' : 'Sound off' }}</span>
        </button>
      </div>
    </div>
  </section>
</template>
