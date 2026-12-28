<script setup>
// #services — Commissions & process: four service tiers (Editorial Still Life,
// Architectural Monograph, Campaign Art Direction, Print Editions) and the
// three-step working process, set on whitespace and a single hairline.
import { SERVICES, CONTACT } from '../data/site.js'
</script>

<template>
  <section id="services" class="section services-section" data-section="services" aria-labelledby="services-title">
    <div class="section-inner">
      <header class="section-head" data-reveal>
        <h2 id="services-title" class="section-title">{{ SERVICES.heading }}</h2>
        <p class="section-sub">{{ SERVICES.intro }}</p>
      </header>

      <ul class="tier-list">
        <li v-for="(t, i) in SERVICES.tiers" :key="t.title" class="tier" :style="{ '--i': i }" data-reveal>
          <h3 class="tier-title">{{ t.title }}</h3>
          <div class="tier-body">
            <p>{{ t.body }}</p>
            <p class="tier-scope">{{ t.scope }}</p>
          </div>
        </li>
      </ul>

      <div class="process-block" data-reveal>
        <h3 class="about-h3 process-h3">How a commission runs</h3>
        <ol class="process-list">
          <li v-for="(step, i) in SERVICES.process" :key="step.title" class="process-step" :style="{ '--i': i }">
            <h4 class="process-title">{{ step.title }}</h4>
            <p class="process-body">{{ step.body }}</p>
            <p class="process-time">{{ step.timing }}</p>
          </li>
        </ol>
      </div>

      <div class="services-cta" data-reveal>
        <p class="services-cta-line">
          Tell us the subject, the deadline and how the images will be used. That is enough to start.
        </p>
        <a class="btn-primary" href="#contact">Start an inquiry</a>
        <p class="services-cta-note">{{ CONTACT.preferences }}</p>
      </div>
    </div>
  </section>
</template>
