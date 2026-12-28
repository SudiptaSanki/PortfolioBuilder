<script setup>
import { SITE } from '../data/content.js'

defineEmits(['book'])
</script>

<template>
  <section id="book" class="booking-band" aria-labelledby="book-title">
    <div class="booking-band__glow" aria-hidden="true"></div>
    <div class="container">
      <div class="booking-band__inner reveal">
        <div class="booking-band__copy">
          <span class="eyebrow">06 · BOOKING · {{ SITE.availability.toUpperCase() }}</span>
          <h2 id="book-title" class="booking-band__title">Have picture?<br />Let's put it <span class="grad">in a room.</span></h2>
          <p>
            Send a logline, a rough cut or just a feeling. Every serious brief gets a reply
            within two working days with a fixed quote and a schedule.
          </p>
        </div>
        <div class="booking-band__side">
          <button type="button" class="btn btn--cyan btn--lg" data-testid="band-book" @click="$emit('book')">
            Start a scoring brief
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </button>
          <a class="booking-band__mail" :href="`mailto:${SITE.email}`">{{ SITE.email }}</a>
          <span class="booking-band__meta">Tokyo / Berlin · 2 slots left for Q1 2027</span>
        </div>
      </div>
    </div>

    <div class="booking-band__marquee" aria-hidden="true">
      <div class="booking-band__track">
        <template v-for="n in 2" :key="n">
          <span>ORIGINAL SCORE</span><i></i>
          <span>SOUND DESIGN</span><i></i>
          <span>MIX</span><i></i>
          <span>MODULAR SYNTHESIS</span><i></i>
          <span>ADAPTIVE GAME AUDIO</span><i></i>
          <span>FOLEY</span><i></i>
        </template>
      </div>
    </div>
  </section>
</template>
