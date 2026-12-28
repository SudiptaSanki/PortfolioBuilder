<script setup>
// 04 · Wholesale & Stockists — three plain tiers, stockist cities, slim ticker.
import { WHOLESALE, STOCKISTS, TICKER } from '../data/merch.js'
const emit = defineEmits(['open-inquiry'])

const PREFILL = {
  '01': { type: 'stockist', message: 'Hi Kicks & Crate — I want a sample pack. My shop: ' },
  '02': { type: 'stockist', message: 'Hi Kicks & Crate — I want to open a stock order. My shop: ' },
  '03': { type: 'host', message: 'Hi Kicks & Crate — I want to host a drop. The space: ' },
}
const CTA = {
  '01': 'REQUEST SAMPLE PACK →',
  '02': 'OPEN STOCKIST ORDER →',
  '03': 'BOOK A POP-UP →',
}
</script>

<template>
  <section id="wholesale" class="sec sec--wholesale" aria-labelledby="wholesale-title">
    <div class="sec__wrap">
      <header class="sec__head sec__head--row" v-reveal>
        <div>
          <p class="eyebrow"><span>04</span> WHOLESALE &amp; STOCKISTS</p>
          <h2 id="wholesale-title" class="sec__title">STOCK IT.<br /><em>OR HOST IT.</em></h2>
        </div>
        <div class="wholesale__intro">
          <p class="sec__lede sec__lede--narrow">
            Fifty-one shops and counting carry the crate. If yours has a door and a table, we can fill both.
          </p>
          <button type="button" class="btn btn--acid" @click="emit('open-inquiry', { type: 'stockist' })">OPEN A STOCKIST INQUIRY →</button>
        </div>
      </header>

      <div class="tiers" v-reveal>
        <article v-for="t in WHOLESALE" :key="t.step" class="tier">
          <span class="tier__step">{{ t.step }}</span>
          <h3 class="tier__name">{{ t.name }}</h3>
          <p class="tier__price">{{ t.price }}</p>
          <p class="tier__line">{{ t.line }}</p>
          <button type="button" class="btn tier__btn" :class="t.step === '03' ? 'btn--acid' : 'btn--outline'" @click="emit('open-inquiry', PREFILL[t.step])">
            {{ CTA[t.step] }}
          </button>
        </article>
      </div>

      <div class="stockists" aria-label="Stockists" v-reveal>
        <p class="stockists__label">STOCKED IN 8 CITIES · 51 SHOPS</p>
        <ul class="stockists__list">
          <li v-for="s in STOCKISTS" :key="s.city" class="stockist">
            <span class="stockist__city">{{ s.city }}</span>
            <span class="stockist__shop">{{ s.shop }}</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="ticker" aria-hidden="true">
      <div class="ticker__track">
        <template v-for="n in 2" :key="n">
          <span v-for="(t, i) in TICKER" :key="n + '-' + i" class="ticker__item">
            {{ t }} <i>✦</i>
          </span>
        </template>
      </div>
    </div>
  </section>
</template>
