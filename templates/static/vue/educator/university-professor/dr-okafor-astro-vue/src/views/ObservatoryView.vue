<script setup>
import HeroStage from '../components/HeroStage.vue'
import SpectrumCompare from '../components/SpectrumCompare.vue'
import TelescopeLedger from '../components/TelescopeLedger.vue'
import { PHOTOS } from '../data/photos'

const TICKER = [
  'TRANSIT 4,312 WORLDS IN THE ARCHIVE',
  'HZ CANDIDATES · 68 · 1.02–1.90 EARTH RADII',
  'H2O 1.4 µm · 42% DEPTH · 9 TRANSITS',
  'CO2 4.3 µm · 4.1σ · IRIS-3',
  'CH4 3.3 µm · 17% DEPTH · PENDING',
  'O3 9.6 µm · NOT DETECTED',
  'DARK NIGHTS 312 / YR',
  'DISH ARS-26 · 26 m · 1.42 GHz',
  'SPECTROGRAPH IRIS-3 · 0.35–5.2 µm',
]

const FACTS = [
  ['Chair', 'Astrobiology & Exoplanet Science, since 1964'],
  ['Group', 'Ridge Astrobiology Group — 11 researchers'],
  ['Transits logged', '1,120 light curves, 1961–1968'],
  ['Instruments', 'ARS-26 · IRIS-3 · CORONA-2 · WET-1'],
  ['Observatory', 'Room 2-04, Ridge House · 2,920 m'],
  ['Teaching', 'AB-101 · EX-204 · EX-315 · PS-240'],
  ['Council', 'Atacama Dark-Sky Council'],
  ['Desk', 'a.okafor@aurelia-ridge.example'],
]
</script>

<template>
  <div class="view-observatory">
    <HeroStage />

    <!-- telemetry ticker band -->
    <div class="ticker" aria-hidden="true">
      <div class="ticker-track">
        <div v-for="n in 2" :key="n" class="ticker-group">
          <span v-for="t in TICKER" :key="n + t">{{ t }}</span>
        </div>
      </div>
    </div>

    <!-- 01 · From the chair (Starlight Ice light band) -->
    <section id="note" class="section section--light on-light note" aria-labelledby="note-title">
      <div class="shell">
        <div class="note-top">
          <div>
            <p class="eyebrow">01 · From the chair</p>
            <h2 id="note-title" class="section-title">
              Reading air <em>from forty light-years.</em>
            </h2>
          </div>
          <p class="note-kicker mono">AURELIA RIDGE · FIELD NOTE 04 · TERM 1968–69</p>
        </div>

        <div class="note-grid">
          <div class="note-body">
            <p class="note-p note-p--first">
              I arrived at Aurelia Ridge in 1964 with a chemistry degree, a hand-me-down theodolite
              and one stubborn question: if life can start on a wet rock beneath a young sun, would
              the air above it eventually give the game away? Four years later IRIS-3 has just come
              off the bench, and the answer is no longer a thought experiment — it is a spectrum with
              a watermark on it.
            </p>
            <p class="note-p">
              The Ridge Astrobiology Group is eleven people: spectroscopists, a geochemist, two
              wet-bench chemists and a field team that spends seven nights a year in the salt pans
              of Salar-2. We read light that has crossed forty light-years to reach the 26-metre
              dish, and we spend just as long teaching students how to doubt what they see. My job
              is to keep the questions honest and the error bars larger than the claim.
            </p>

            <dl class="note-facts">
              <div v-for="[k, v] in FACTS" :key="k" class="fact">
                <dt class="mono">{{ k }}</dt>
                <dd>{{ v }}</dd>
              </div>
            </dl>
          </div>

          <figure class="note-plate">
            <div class="note-img-wrap">
              <img
                :src="PHOTOS.chairLab"
                alt="A researcher in a white lab coat examining a flask at the wet bench"
                width="1400"
                height="934"
                loading="lazy"
                decoding="async"
              />
              <svg class="note-stamp" viewBox="0 0 140 140" aria-hidden="true">
                <defs>
                  <path
                    id="okafor-stamp-arc"
                    d="M 70,70 m -52,0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
                  />
                </defs>
                <circle cx="70" cy="70" r="66" fill="none" stroke="currentColor" stroke-width="1.5" />
                <circle cx="70" cy="70" r="44" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" />
                <text class="stamp-text">
                  <textPath href="#okafor-stamp-arc" startOffset="0">
                    AURELIA RIDGE OBSERVATORY · EST. 1961 · OKAFOR · EXO ·
                  </textPath>
                </text>
                <circle cx="70" cy="70" r="7" fill="currentColor" />
                <circle cx="104" cy="70" r="3.4" fill="var(--coral)" />
                <path d="M 70,36 L 70,52 M 70,88 L 70,104 M 36,70 L 52,70 M 88,70 L 104,70" stroke="currentColor" stroke-width="1.4" />
              </svg>
            </div>
            <figcaption class="mono">
              Plate 02 — Wet bench WET-1 · sample check · Pexels 3825434
            </figcaption>
          </figure>

          <blockquote class="note-quote">
            <p class="note-quote-text">
              “A biosignature is not a gas. It is a gas that has no business being there.”
            </p>
            <cite class="mono">— DR. AMARA OKAFOR · RIDGE NOTES, 1968</cite>
          </blockquote>
        </div>
      </div>
    </section>

    <!-- 02 · Voronoi crack-seam optical vs infrared compare -->
    <section id="spectrum" class="section section--mid compare-sec" aria-labelledby="compare-title">
      <div class="shell">
        <div class="section-head">
          <div>
            <p class="eyebrow">02 · Optical vs infrared</p>
            <h2 id="compare-title" class="section-title">
              One light. <em>Two windows.</em>
            </h2>
          </div>
          <p class="section-lede">
            A Voronoi mosaic splits one sky along its crack seams. Pull the seam between the optical
            and the infrared — the two windows our spectrograph IRIS-3 reads together — and the
            molecular bands follow your hand.
          </p>
        </div>
        <SpectrumCompare />
      </div>
    </section>

    <!-- 03 · Telescope & Seminar Ledger (7 rows) -->
    <section id="ledger" class="section section--light on-light ledger-sec" aria-labelledby="ledger-title">
      <div class="shell">
        <div class="section-head">
          <div>
            <p class="eyebrow">03 · Telescope &amp; seminar ledger</p>
            <h2 id="ledger-title" class="section-title">
              Seven instruments, <em>seven seminar rooms.</em>
            </h2>
          </div>
          <p class="section-lede">
            Every instrument on the ridge, from the 26-metre dish to the mass bench, logged from
            1961 to 1968. Open a row for the reading, the site and the numbers behind the seminar
            that grew out of it.
          </p>
        </div>
        <TelescopeLedger />
      </div>
    </section>

    <!-- 04 · Closing photo CTA band -->
    <section class="cta-band" aria-labelledby="cta-title">
      <img
        class="cta-bg"
        :src="PHOTOS.closingSil"
        alt=""
        width="1800"
        height="1202"
        loading="lazy"
        decoding="async"
      />
      <span class="cta-veil" aria-hidden="true"></span>
      <div class="shell cta-inner">
        <p class="eyebrow">04 · Climb the ridge</p>
        <h2 id="cta-title" class="cta-title display">Bring a question<br />to the ridge.</h2>
        <p class="cta-lede">
          Twelve seminars, a 26-metre dish and an office door on the second floor of Ridge House
          that stays open on Tuesday afternoons. Bring a question and a notebook.
        </p>
        <div class="cta-actions">
          <a class="btn btn-coral" href="#/office-hours">
            Book office hours <span class="arr" aria-hidden="true">→</span>
          </a>
          <a class="btn btn-ghost" href="#/seminars">Browse the seminars</a>
        </div>
      </div>
    </section>
  </div>
</template>
