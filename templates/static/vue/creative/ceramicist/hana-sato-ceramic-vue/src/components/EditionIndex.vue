<script setup>
import { PIECES, formatPrice, glazeById } from '../data/pieces.js'

const emit = defineEmits(['open-piece'])
</script>

<template>
  <section id="editions" class="editions section" aria-labelledby="editions-title">
    <div class="wrap">
      <header class="section-head" v-reveal>
        <p class="eyebrow"><span class="eyebrow__rule"></span>02 — Edition Index</p>
        <h2 id="editions-title" class="section-title">Six pieces from the 2026 firing.</h2>
        <p class="section-lede">Thrown and glazed by hand in Shigaraki. Hover a piece to read its glaze note, or open the record for dimensions, firing and price.</p>
      </header>

      <div class="index-head" aria-hidden="true">
        <span></span>
        <span>Piece</span>
        <span>Glaze</span>
        <span>Year</span>
        <span style="text-align: right">Price</span>
      </div>

      <ul class="index" role="list">
        <li v-for="(p, i) in PIECES" :key="p.id" class="index__row" v-reveal="i * 45">
          <button
            class="piece"
            type="button"
            :data-piece="p.id"
            :data-glaze="p.glaze"
            @click="emit('open-piece', p.id)"
          >
            <span class="piece__num" aria-hidden="true">{{ p.numeral }}</span>
            <span class="piece__main">
              <span class="piece__name">{{ p.name }}<span class="piece__form">{{ p.form }}</span></span>
              <span class="piece__note">{{ glazeById(p.glaze).line }}</span>
              <span class="piece__meta-m" aria-hidden="true">{{ glazeById(p.glaze).name }} · {{ p.year }} · {{ p.edition }}</span>
            </span>
            <span class="piece__glaze">
              <span class="glaze-dot" :style="{ '--dot': glazeById(p.glaze).swatch }" aria-hidden="true"></span>
              {{ glazeById(p.glaze).name }}
            </span>
            <span class="piece__year">{{ p.year }}</span>
            <span class="piece__price">{{ formatPrice(p.price) }}</span>
          </button>
        </li>
      </ul>
    </div>
  </section>
</template>
