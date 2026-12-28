<script setup>
import { SPECS } from '../data/showroom'
</script>

<template>
  <section id="design" class="section" aria-labelledby="design-title">
    <div class="wrap">
      <div class="section__head">
        <p class="kicker">The car</p>
        <h2 id="design-title">A quiet electric grand tourer, drawn in one clean line.</h2>
      </div>
      <div class="design__grid">
        <div class="design__copy">
          <p class="lede">
            The GT-9 is Veloce Automobili’s idea of a grand tourer for the electric age: a low, cab-rearward coupe with a
            long hood, a short deck and a fastback roof that falls into a carbon ducktail.
          </p>
          <p>
            Two motors drive all four wheels from a 108 kWh pack laid flat under the cabin, keeping the centre of gravity
            low and the footprint planted. There is a single gear, a 580 kW combined output, and enough range to cross
            a country between long lunches.
          </p>
          <p>
            Nothing about it is loud. The nose is one smooth surface broken only by a slim LED blade and a low intake.
            The tail carries a continuous crimson light strip and an engraved GT-9 badge. Twenty-one-inch turbine alloys
            sit in flared arches, with satin carbon on the splitter, skirts and diffuser.
          </p>
          <p>
            Everything on this page is generated live in your browser — a sculpted procedural body, a studio built from
            light strips, and seven layers of real-time rendering you can switch on and off in the FX panel.
          </p>
        </div>
        <dl class="specs" aria-label="Key specifications">
          <div v-for="s in SPECS" :key="s.k" class="spec">
            <dt>{{ s.k }}</dt>
            <dd><span class="spec__v">{{ s.v }}</span><span class="spec__u">{{ s.u }}</span></dd>
          </div>
        </dl>
      </div>
      <p class="fine">Veloce Automobili is a fictional marque built for this template. All figures are illustrative.</p>
    </div>
  </section>
</template>
