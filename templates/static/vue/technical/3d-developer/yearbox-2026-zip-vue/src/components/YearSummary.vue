<script setup>
import { site } from '../data/site'
</script>

<template>
  <section id="summary" class="summary section">
    <div class="wrap summary__grid">
      <header class="summary__head" v-reveal>
        <h2 class="section__h2">{{ site.summaryLead }}</h2>
        <p class="summary__intro">{{ site.summaryIntro }}</p>
        <p class="summary__sign">{{ site.summarySign }}</p>
      </header>

      <ol class="stats">
        <li v-for="(s, i) in site.summary" :key="s.label" class="stat" v-reveal="i * 70">
          <span class="stat__v">{{ s.value }}</span>
          <span class="stat__body">
            <span class="stat__l">{{ s.label }}</span>
            <span class="stat__n">{{ s.note }}</span>
          </span>
        </li>
      </ol>
    </div>

    <div class="wrap summary__strip" v-reveal>
      <div class="strip__col">
        <span class="strip__k">On the road in 2026</span>
        <ul class="strip__list">
          <li v-for="t in site.talks" :key="t.name">{{ t.name }} <i>{{ t.city }}</i></li>
        </ul>
      </div>
      <div class="strip__col">
        <span class="strip__k">Desks we worked from</span>
        <ul class="strip__list strip__list--cities">
          <li v-for="c in site.cities" :key="c">{{ c }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>
