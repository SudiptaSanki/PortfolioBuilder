<script setup>
import { computed } from 'vue';
import { DRUMS } from '../data/riso.js';

const props = defineProps({
  layers: { type: Object, required: true },
  misreg: { type: Number, default: 2 },
  light: { type: String, default: 'day' },
  coarse: { type: Boolean, default: false },
});
const emit = defineEmits(['layer', 'misreg']);

const mm = computed(() => (props.misreg * 0.35).toFixed(1));
const stateWord = computed(() => (props.misreg <= 0.01 ? 'registered' : props.misreg >= 9 ? 'far off-register' : 'drifting'));

function onRange(e) {
  emit('misreg', Number(e.target.value));
}
</script>

<template>
  <div class="ink-dock" data-ink-dock role="group" aria-label="Ink drums and misregistration drift">
    <div class="dock-drums" role="group" aria-label="Ink drum layers">
      <button
        v-for="(d, i) in DRUMS"
        :key="d.key"
        type="button"
        class="dock-drum"
        :class="{ 'is-off': !layers[d.key] }"
        :style="{ '--ink': d.hex }"
        :aria-pressed="!!layers[d.key]"
        :aria-label="`${d.label} drum, ${layers[d.key] ? 'on' : 'off'}. Toggle to ${layers[d.key] ? 'lift it out' : 'put it back'}.`"
        :data-drum-toggle="d.key"
        @click="emit('layer', i)"
      >
        <span class="dock-drum-dot" aria-hidden="true" />
        {{ d.short }}
      </button>
    </div>
    <label class="dock-reg">
      <span class="dock-reg-top">
        <span class="dock-reg-label">Drift</span>
        <output class="dock-reg-val" data-misreg-out>{{ mm }} mm</output>
      </span>
      <input
        class="dock-range"
        type="range"
        min="0"
        max="10"
        step="0.5"
        :value="misreg"
        :aria-valuetext="`${mm} millimetres misregistration, ${stateWord}`"
        aria-label="Misregistration drift"
        data-misreg
        @input="onRange"
      />
    </label>
  </div>
</template>
