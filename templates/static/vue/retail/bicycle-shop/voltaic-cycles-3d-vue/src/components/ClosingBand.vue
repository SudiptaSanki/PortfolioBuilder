<script setup>
// Closing band — Test-ride & dealer inquiry call to action.
import { BRAND } from '../data/platform.js'

const emit = defineEmits(['inquiry'])

const HUBS = [
  { code: 'RTM', city: 'Rotterdam', note: 'Dokhaven 14 · Frame Lab (demo)' },
  { code: 'CPH', city: 'Copenhagen', note: 'Strandgade 9 · partner hub' },
  { code: 'BER', city: 'Berlin', note: 'Weserstraße 42 · partner hub' },
  { code: 'LIS', city: 'Lisbon', note: 'Rua da Boavista 21 · partner hub' },
]
</script>

<template>
  <section id="contact" class="closing" aria-labelledby="closing-title">
    <div class="closing__bg" aria-hidden="true"></div>
    <div class="wrap closing__inner">
      <div class="closing__copy" v-reveal>
        <p class="kicker mono"><span class="kicker__num">06</span> Test ride &amp; dealer inquiry</p>
        <h2 id="closing-title" class="closing__title">Ride it before <em>you order it.</em></h2>
        <p class="closing__lede">
          Book a 20-minute test ride in Rotterdam, or ask about dealer stock, fleet pilots and studio programmes. We
          reply within one working day.
        </p>
        <div class="closing__ctas">
          <button class="btn btn--volt" type="button" data-ctl="open-inquiry" @click="emit('inquiry', { type: 'test-ride' })">
            Book a test ride <span class="btn__arr" aria-hidden="true">→</span>
          </button>
          <button class="btn btn--ghost" type="button" data-ctl="open-dealer" @click="emit('inquiry', { type: 'dealer' })">
            Dealer &amp; fleet inquiry
          </button>
        </div>
        <p class="closing__mail mono">
          OR WRITE TO <a :href="`mailto:${BRAND.email}`">{{ BRAND.email }}</a>
        </p>
      </div>

      <div class="closing__panel" v-reveal="120">
        <div class="closing__panel-head mono">
          <span>TEST-RIDE HUBS</span>
          <span>2026 · DEMO</span>
        </div>
        <ul class="hubs">
          <li v-for="h in HUBS" :key="h.code" class="hub">
            <span class="hub__code mono">{{ h.code }}</span>
            <strong class="hub__city">{{ h.city }}</strong>
            <span class="hub__note">{{ h.note }}</span>
          </li>
        </ul>
        <div class="closing__panel-foot mono">
          <span>20 MIN RIDE</span>
          <span>HELMET PROVIDED</span>
          <span>NO DEPOSIT</span>
        </div>
      </div>
    </div>
  </section>
</template>
