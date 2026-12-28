<script setup>
import { SlidersHorizontal } from 'lucide-vue-next'
import { EFFECTS } from '../data/showroom'

defineProps({ effects: { type: Object, required: true } })
defineEmits(['open'])
</script>

<template>
  <section id="effects" class="section" aria-labelledby="effects-title">
    <div class="wrap">
      <div class="section__head">
        <p class="kicker">Rendering</p>
        <h2 id="effects-title">Seven layers of light.</h2>
        <p class="lede">
          Each layer is a real Three.js implementation running on the GT-9 above — not a filter. Open any row to jump to
          its switch in the FX panel and watch the car respond.
        </p>
      </div>
      <ol class="fx-rows">
        <li v-for="(fx, i) in EFFECTS" :key="fx.key">
          <button type="button" class="fx-row" @click="$emit('open', fx.key)">
            <span class="fx-row__num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="fx-row__body">
              <span class="fx-row__name">{{ fx.name }}</span>
              <span class="fx-row__desc">{{ fx.desc }}</span>
            </span>
            <span class="fx-row__state" :class="{ 'is-off': !effects[fx.key] }">
              <i class="dot" aria-hidden="true"></i>{{ effects[fx.key] ? 'Live' : 'Off' }}
              <SlidersHorizontal :size="14" :stroke-width="1.8" aria-hidden="true" />
            </span>
          </button>
        </li>
      </ol>
    </div>
  </section>
</template>
