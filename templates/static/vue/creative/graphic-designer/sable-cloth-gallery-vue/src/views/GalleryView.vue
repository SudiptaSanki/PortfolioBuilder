<script setup>
import HeroStage from '../components/HeroStage.vue'
import BarrelGallery from '../components/BarrelGallery.vue'
import TelemetryStrip from '../components/TelemetryStrip.vue'
import { MEDIUMS } from '../data/site'
import { px, PX } from '../data/photos'
import { openInquiry } from '../composables/useInquiry'

const closingSrc = px(PX.closingStudio, 1500)
</script>

<template>
  <div class="view view--gallery">
    <HeroStage />

    <BarrelGallery />

    <TelemetryStrip />

    <section class="mediums" aria-labelledby="mediums-title">
      <div class="mediums-in">
        <div class="mediums-head">
          <p class="eyebrow">What leaves the studio</p>
          <h2 id="mediums-title" class="mediums-title">Three kinds of work, one bench</h2>
        </div>
        <ul class="mediums-list">
          <li v-for="m in MEDIUMS" :key="m.title" class="medium-item">
            <h3 class="medium-title">{{ m.title }}</h3>
            <p class="medium-line">{{ m.line }}</p>
            <p class="medium-detail">{{ m.detail }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="cta-band" aria-labelledby="cta-title">
      <div class="cta-bg" aria-hidden="true">
        <img :src="closingSrc" alt="" loading="lazy" decoding="async" />
      </div>
      <div class="cta-in">
        <p class="eyebrow eyebrow--light">The 2026 run</p>
        <h2 id="cta-title" class="cta-title">Come see the ink still wet</h2>
        <p class="cta-line">
          Twelve editions are on the wall this season — seven posters and five cloth pieces, each numbered, signed and pulled in a batch of twelve to sixty.
        </p>
        <div class="cta-btns">
          <a class="btn btn--lime" href="#/editions">Browse all 12 editions</a>
          <button type="button" class="btn btn--ghost" data-cta-inquire @click="openInquiry('general')">Start an inquiry</button>
        </div>
      </div>
    </section>
  </div>
</template>
