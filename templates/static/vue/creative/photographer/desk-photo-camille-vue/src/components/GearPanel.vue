<script setup>
import { X } from 'lucide-vue-next';
import { GEAR, CLIENTS } from '../data/portfolio.js';

defineEmits(['close']);
</script>

<template>
  <aside class="panel gear-panel" role="region" aria-label="Gear and clients" data-panel="gear">
    <button type="button" class="panel-close" aria-label="Close gear and clients" @click="$emit('close')">
      <X :size="18" :stroke-width="2" aria-hidden="true" />
    </button>
    <header class="panel-head">
      <p class="panel-meta">Halden R·1 · Orvane 7 · five stocks</p>
      <h2 class="panel-title">Gear &amp; clients</h2>
      <p class="panel-lede">Two bodies, one bag, and the people who keep the darkroom stocked.</p>
    </header>

    <div class="panel-scroll">
      <section class="g-block" aria-labelledby="gear-cameras">
        <h3 id="gear-cameras" class="g-label">cameras</h3>
        <ul class="g-bodies">
          <li v-for="b in GEAR.bodies" :key="b.name" class="g-body">
            <div class="g-body-top">
              <span class="g-body-name">{{ b.name }}</span>
              <span class="g-body-kind">{{ b.kind }}</span>
            </div>
            <p class="g-body-note">{{ b.note }}</p>
          </li>
        </ul>
      </section>

      <section class="g-block" aria-labelledby="gear-film">
        <h3 id="gear-film" class="g-label">film</h3>
        <ul class="g-film">
          <li v-for="f in GEAR.film" :key="f.name">
            <span class="g-film-name">{{ f.name }}</span>
            <span class="g-film-note">{{ f.note }}</span>
          </li>
        </ul>
      </section>

      <section class="g-block" aria-labelledby="gear-kit">
        <h3 id="gear-kit" class="g-label">kit &amp; lab</h3>
        <ul class="g-kit">
          <li v-for="k in GEAR.kit" :key="k">{{ k }}</li>
        </ul>
        <p class="g-bag">{{ GEAR.bag }}</p>
      </section>

      <section class="g-block" aria-labelledby="gear-clients">
        <h3 id="gear-clients" class="g-label">selected clients</h3>
        <ul class="g-clients">
          <li v-for="c in CLIENTS" :key="c.name">
            <span class="g-client-name">{{ c.name }}</span>
            <span class="g-client-kind">{{ c.kind }}</span>
            <span class="g-client-years">{{ c.years }}</span>
          </li>
        </ul>
      </section>
    </div>
  </aside>
</template>
