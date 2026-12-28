<script setup>
import { computed, ref } from 'vue'
import { Check, MapPin } from 'lucide-vue-next'
import { PACKS, PACK_BY_ID, STOCKISTS, FLAVOR_BY_ID } from '../data/catalog.js'

const props = defineProps({
  flavor: { type: String, default: 'raw' },
})
defineEmits(['order'])

const packId = ref('twelve')
const selected = computed(() => PACK_BY_ID[packId.value] || PACKS[1])
const activeFlavor = computed(() => FLAVOR_BY_ID[props.flavor] || FLAVOR_BY_ID.raw)
</script>

<template>
  <section id="pack" class="section pack" aria-labelledby="pack-title">
    <div class="wrap">
      <header class="section-head reveal">
        <div>
          <h2 id="pack-title" class="section-title">Pick your pack.</h2>
          <p class="section-lede">
            Every pack ships cold in a recyclable liner, usually within a day of pressing. Choose the size that fits
            your week.
          </p>
        </div>
      </header>

      <div class="pack__builder reveal">
        <fieldset class="pack__options">
          <legend class="visually-hidden">Pack size</legend>
          <label
            v-for="p in PACKS"
            :key="p.id"
            class="pack-option"
            :class="{ 'is-selected': packId === p.id }"
          >
            <input
              v-model="packId"
              type="radio"
              name="pack-size"
              class="visually-hidden"
              :value="p.id"
              :data-pack="p.id"
            />
            <span class="pack-option__top">
              <span class="pack-option__name">{{ p.name }}</span>
              <span class="pack-option__check" aria-hidden="true">
                <Check v-if="packId === p.id" :size="15" :stroke-width="2.6" />
              </span>
            </span>
            <span class="pack-option__cans">{{ p.cans }} cans, 330 ml each</span>
            <span class="pack-option__price">${{ p.price }}</span>
            <span class="pack-option__meta">${{ p.perCan }} a can</span>
            <span class="pack-option__note">{{ p.note }}</span>
            <span class="pack-option__ship">{{ p.shipping }}</span>
          </label>
        </fieldset>

        <aside class="pack__summary" aria-label="Selected pack">
          <p class="pack__summary-label">Your pack</p>
          <p class="pack__summary-name" aria-live="polite">
            {{ selected.name }}
            <span class="pack__summary-cans">{{ selected.cans }} cans</span>
          </p>
          <p class="pack__summary-price">${{ selected.price }}</p>
          <dl class="pack__summary-rows">
            <div>
              <dt>Per can</dt>
              <dd>${{ selected.perCan }}</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>{{ selected.cans >= 12 ? 'Free, chilled' : '$4, chilled' }}</dd>
            </div>
            <div>
              <dt>Flavor</dt>
              <dd>{{ activeFlavor.name }}</dd>
            </div>
          </dl>
          <button type="button" class="btn btn--primary pack__cta" @click="$emit('order', packId)">
            Order this pack
          </button>
          <p class="pack__summary-note">Takes you to the order form with this pack already chosen.</p>
        </aside>
      </div>

      <div class="stockists reveal">
        <div class="stockists__head">
          <h3 class="stockists__title">Where to drink one cold</h3>
          <p class="stockists__lede">
            Stockists are illustrative for this template — five shops and cafés that would keep us on the chill shelf.
          </p>
        </div>
        <ul class="stockists__list">
          <li v-for="s in STOCKISTS" :key="s.shop + s.city" class="stockist">
            <span class="stockist__shop">{{ s.shop }}</span>
            <span class="stockist__area">
              <MapPin :size="15" :stroke-width="1.8" aria-hidden="true" />
              {{ s.area }}
            </span>
            <span class="stockist__city">{{ s.city }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
