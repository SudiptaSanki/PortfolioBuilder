<template>
  <section id="practice" class="section practice" aria-labelledby="practice-title">
    <div class="container">
      <header class="section-head">
        <div class="section-head__text">
          <h2 id="practice-title" class="section-title">Practice</h2>
          <p class="section-lede">
            Six people who draw, model and code in the same room. Most projects start as a
            physical prototype and end as a shipping interface, or the other way round.
          </p>
        </div>
      </header>

      <div class="pillars">
        <article v-for="pillar in PRACTICE_PILLARS" :key="pillar.title" class="pillar">
          <span class="pillar__icon" aria-hidden="true">
            <component :is="icons[pillar.icon]" :size="24" :stroke-width="1.6" />
          </span>
          <h3 class="pillar__title">{{ pillar.title }}</h3>
          <p class="pillar__body">{{ pillar.body }}</p>
          <ul class="pillar__points">
            <li v-for="pt in pillar.points" :key="pt">
              <span class="pillar__dot" aria-hidden="true"></span>
              <span>{{ pt }}</span>
            </li>
          </ul>
        </article>
      </div>

      <div class="roster">
        <div class="roster__head">
          <h3 class="roster__title">The six</h3>
          <p class="roster__note">
            Core team, plus a bench of twelve collaborators across optics, acoustics and
            fabrication.
          </p>
        </div>
        <ul class="roster__list">
          <li v-for="person in ROSTER" :key="person.name" class="roster__row">
            <span class="roster__initials" aria-hidden="true">{{ person.initials }}</span>
            <span class="roster__who">
              <span class="roster__name">{{ person.name }}</span>
              <span class="roster__role">{{ person.role }}</span>
            </span>
            <span class="roster__base">{{ person.base }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Orbit, Box, PenTool } from 'lucide-vue-next'
import { PRACTICE_PILLARS, ROSTER } from '../data/projects.js'

const icons = { orbit: Orbit, box: Box, pen: PenTool }
</script>
