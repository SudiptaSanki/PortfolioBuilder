<script setup>
import HeroStage from '../components/HeroStage.vue'
import ReefCompare from '../components/ReefCompare.vue'
import ExpeditionLedger from '../components/ExpeditionLedger.vue'
import { PHOTOS } from '../data/photos'

const TICKER = [
  'Sea surface +1.42 °C above the 1991–2020 mean',
  'Fourth global bleaching event — in progress',
  '84 % of surveyed reefs under heat stress',
  'Mesophotic zone 30–150 m',
  'Hydrophone array · 38 kHz',
  'DHW 12.0 °C-weeks at Onna',
  '1,240 dives logged since 2003',
  '42 transect sites across the Ryukyu Arc',
]

const FACTS = [
  ['Chair', 'Marine Biology & Coral Reef Ecology, since 2014'],
  ['Group', 'Coral Reef Ecology Lab — 14 researchers'],
  ['Dives', '1,240 logged since 2003'],
  ['Reef sites', '42 across the Ryukyu Arc'],
  ['Field station', 'Room 2-14, Onna Reef Station'],
  ['Teaching', 'MB-201 · CE-301 · CE-318 · AC-310'],
  ['Board', 'Sekisei Lagoon Recovery Panel'],
  ['Desk', 'k.sato@kios-ocean.example'],
]
</script>

<template>
  <div class="view-stage">
    <HeroStage />

    <!-- coral ticker band -->
    <div class="ticker" aria-hidden="true">
      <div class="ticker-track">
        <div v-for="n in 2" :key="n" class="ticker-group">
          <span v-for="t in TICKER" :key="n + t">{{ t }}</span>
        </div>
      </div>
    </div>

    <!-- 01 · Chair's note (Seafoam Mist light band) -->
    <section class="section section--light on-light note" aria-labelledby="note-title">
      <div class="shell note-grid">
        <div class="note-lead">
          <p class="eyebrow">01 · From the observation deck</p>
          <h2 id="note-title" class="section-title">
            Holding my breath <em>since 2003.</em>
          </h2>
        </div>

        <div class="note-body">
          <p class="note-p note-p--first">
            I grew up on the Seto Inland Sea, counting tide-pool shrimp in a jam jar — and came to
            Okinawa in 2003 to count them again on the reef crest. Twenty-three field seasons later
            the questions have only got sharper: which corals hold on through a heatwave, what a
            reef sounds like when it is under stress, and how deep the refuge of mesophotic water
            really goes.
          </p>
          <p class="note-p">
            I run the Coral Reef Ecology group at KIOS — eleven divers, two acousticians and one
            very patient ROV pilot. We swim transects from the reef flat to 120 metres, log what
            lives there, and carry the numbers back to the students who will teach the next
            generation. My job is mostly to ask better questions in the boat, and to make myself
            unnecessary in the water.
          </p>
          <dl class="note-facts">
            <div v-for="[k, v] in FACTS" :key="k" class="fact">
              <dt class="mono">{{ k }}</dt>
              <dd>{{ v }}</dd>
            </div>
          </dl>
        </div>

        <figure class="note-plate">
          <img
            :src="PHOTOS.chairPlate"
            alt="A scuba diver gliding above a coral reef through turquoise light rays"
            width="1200"
            height="900"
            loading="lazy"
            decoding="async"
          />
          <figcaption class="mono">
            Plate 02 — Diver above the reef crest · Onna transect · Pexels 30620493
          </figcaption>
        </figure>

        <blockquote class="note-quote">
          <p class="serif-quote">
            “A reef does not die quietly. First the colour goes — then the sound.”
          </p>
          <cite class="mono">— PROF. KENJI SATO · REEF NOTES, 2025</cite>
        </blockquote>
      </div>
    </section>

    <!-- 02 · Voronoi crack-seam healthy vs bleached compare -->
    <section class="section section--mid compare-sec" aria-labelledby="compare-title">
      <div class="shell">
        <div class="section-head">
          <div>
            <p class="eyebrow">02 · Bleaching compare</p>
            <h2 id="compare-title" class="section-title">
              One reef. <em>Twelve weeks of heat.</em>
            </h2>
          </div>
          <p class="section-lede">
            A Voronoi mosaic splits one reef frame along its crack seams. Drag the seam to move
            between a healthy coral garden and the same frame after twelve degree-heating weeks —
            the readouts follow your hand.
          </p>
        </div>
        <ReefCompare />
      </div>
    </section>

    <!-- 03 · Expedition ledger -->
    <section class="section section--light on-light ledger-sec" aria-labelledby="ledger-title">
      <div class="shell">
        <div class="section-head">
          <div>
            <p class="eyebrow">03 · Expedition ledger</p>
            <h2 id="ledger-title" class="section-title">
              Eight seasons, <em>one long transect.</em>
            </h2>
          </div>
          <p class="section-lede">
            Every cruise logged from 2019 to 2026. Open a row for the findings, the depth range and
            the vessel that carried them across the Ryukyu Arc.
          </p>
        </div>
        <ExpeditionLedger />
      </div>
    </section>

    <!-- 04 · Closing photo CTA band -->
    <section class="cta-band" aria-labelledby="cta-title">
      <img
        class="cta-bg"
        :src="PHOTOS.ctaDiver"
        alt=""
        width="1800"
        height="800"
        loading="lazy"
        decoding="async"
      />
      <span class="cta-veil" aria-hidden="true"></span>
      <div class="shell cta-inner">
        <p class="eyebrow">04 · Dive in</p>
        <h2 id="cta-title" class="cta-title display">Come down to<br />the waterline.</h2>
        <p class="cta-lede">
          Twelve field modules, a berth on the R/V Kuroshio Dawn and an open chair on the quay.
          Bring a question and a logbook.
        </p>
        <div class="cta-actions">
          <a class="btn btn-coral" href="#/vessel">Book student advising <span class="arr" aria-hidden="true">→</span></a>
          <a class="btn btn-ghost" href="#/courses">Browse field courses</a>
        </div>
      </div>
    </section>
  </div>
</template>
