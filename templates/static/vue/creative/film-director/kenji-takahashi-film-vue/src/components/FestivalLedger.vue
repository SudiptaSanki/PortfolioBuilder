<script setup>
import { festivals } from '../data/content.js'
import LaurelMark from './LaurelMark.vue'
</script>

<template>
  <section id="festivals" class="section festivals" aria-labelledby="festivals-title">
    <LaurelMark class="festivals__laurel" :size="168" />
    <header class="sec-head" v-reveal>
      <div>
        <p class="kicker"><span class="kicker__n">02</span> Festivals</p>
        <h2 id="festivals-title" class="sec-title">Laurels, <em>year by year</em></h2>
      </div>
      <p class="sec-head__note">Seventeen selections since 2018, from Yamagata to Oberhausen. Two came home with an award.</p>
    </header>

    <ol class="ledger">
      <li v-for="(f, i) in festivals" :key="`${f.year}-${f.name}-${f.film}`" class="ledger__row" v-reveal="Math.min(i, 5) * 45">
        <span class="ledger__year">{{ f.year }}</span>
        <span class="ledger__festival">
          <span class="ledger__name">{{ f.name }}</span>
          <span class="ledger__city">{{ f.city }}</span>
        </span>
        <span class="ledger__film">{{ f.film }}</span>
        <span class="ledger__section">{{ f.section }}</span>
        <span v-if="f.award" class="ledger__award">
          <LaurelMark :size="17" />
          <span>{{ f.award }}</span>
        </span>
        <span v-else class="ledger__award ledger__award--empty" aria-hidden="true">Official selection</span>
      </li>
    </ol>
  </section>
</template>
