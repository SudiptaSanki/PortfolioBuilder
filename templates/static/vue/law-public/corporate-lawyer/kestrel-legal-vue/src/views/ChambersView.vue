<script setup>
import HeroStage from '../components/HeroStage.vue'
import VoronoiCompare from '../components/VoronoiCompare.vue'
import DocketLedger from '../components/DocketLedger.vue'
import { PHOTOS } from '../data/photos'
import { BENCHES } from '../data/benches'
import { PRECEDENTS } from '../data/precedents'
import { DOCKET } from '../data/docket'
import { usePrecedentsState } from '../composables/usePrecedentsState'
import { useAudio } from '../composables/useAudio'

const { setCategory } = usePrecedentsState()
const { playTick, playGavel } = useAudio()

function precedentCount(id) {
  return PRECEDENTS.filter((p) => p.category === id).length
}
function docketCount(id) {
  return DOCKET.filter((d) => d.category === id).length
}
function onBench(b) {
  setCategory(b.id)
  playTick(0.6)
}
</script>

<template>
  <div class="view view-chambers">
    <HeroStage />

    <!-- 01 · Bench register -->
    <section class="section bench-band" aria-labelledby="benches-title">
      <div class="wrap">
        <header class="sec-head">
          <p class="eyebrow mono">01 · The benches</p>
          <h2 id="benches-title" class="sec-title">Four benches, one chamber.</h2>
          <p class="sec-lead">
            Every matter is argued by the bench that lives in it. Choose a bench to see its briefs —
            or read the whole register below.
          </p>
        </header>

        <div class="bench-list" data-benches>
          <a
            v-for="b in BENCHES"
            :key="b.id"
            class="bench-row"
            href="#/precedents"
            :data-bench="b.id"
            @click="onBench(b)"
          >
            <span class="bench-no mono">{{ b.no }}</span>
            <span class="bench-main">
              <span class="bench-name">{{ b.name }}</span>
              <span class="bench-blurb">{{ b.blurb }}</span>
            </span>
            <span class="bench-thumb">
              <img :src="PHOTOS[b.photo]" alt="" width="160" height="106" />
            </span>
            <span class="bench-side">
              <span class="bench-count mono">{{ precedentCount(b.id) }} briefs · {{ docketCount(b.id) }} live</span>
              <span class="bench-arrow" aria-hidden="true">→</span>
            </span>
          </a>
        </div>
      </div>
    </section>

    <!-- 02 · The chamber's view (Archival Mist paper band) -->
    <section class="section band-paper note-band" aria-labelledby="note-title">
      <div class="wrap note-grid">
        <div class="note-copy">
          <p class="eyebrow mono">02 · The chamber’s view</p>
          <h2 id="note-title" class="sec-title ink">Rights are argued in the details.</h2>
          <p class="note-lead dropcap">
            A good licence is a map of what happens next. Who may copy the work, in which territory,
            for how long, and for how much — the answers live in the clauses nobody reads at the
            launch party. Our work is to make those clauses say what you meant them to say.
          </p>
          <p class="note-body">
            Kestrel Legal is a boutique chambers of nine counsel across four benches. We take the
            matters where the right and the technology are still finding each other: a fabric print
            copied by hand, a training corpus scraped from an archive, a voice lifted out of a
            broadcast, a standard patent that every loom in the market needs to use.
          </p>
          <p class="note-body">
            We draft the deal before the dispute arrives, and we argue the dispute as if the deal
            were still in front of us. Whoever sits across the table should leave knowing exactly
            where the line is drawn.
          </p>
          <div class="note-sign">
            <span class="note-sig">Eleanor Kestrel</span>
            <span class="note-sig-sub mono">Eleanor Kestrel KC · Head of Chambers</span>
          </div>
        </div>

        <aside class="note-aside">
          <figure class="note-figure">
            <img
              :src="PHOTOS.chamberPlate"
              alt="The ornate chambers study: a carved ceiling, panelled walnut bookcases, a grand desk and armchairs"
              width="1200"
              height="800"
            />
            <figcaption class="mono">The long study · 14 Verulam Row · Pexels 31488463</figcaption>
          </figure>
          <dl class="glance">
            <div>
              <dt>Founded</dt>
              <dd>2012</dd>
            </div>
            <div>
              <dt>Benches</dt>
              <dd>4</dd>
            </div>
            <div>
              <dt>Counsel</dt>
              <dd>9</dd>
            </div>
            <div>
              <dt>Reach</dt>
              <dd>28 territories</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>

    <!-- 03 · Voronoi crack-seam licence compare -->
    <section class="section compare-band" aria-labelledby="compare-title">
      <div class="wrap">
        <header class="sec-head">
          <p class="eyebrow mono">03 · Licence structure</p>
          <h2 id="compare-title" class="sec-title">One work, two licences.</h2>
          <p class="sec-lead">
            The same copyright can be held open to everyone or ring-fenced by contract. Drag the seam
            through the Voronoi crack cells to see how the balance shifts — every crack follows a
            real cell edge, not a straight line.
          </p>
        </header>

        <div class="compare-card">
          <VoronoiCompare />
        </div>

        <div class="cmp-table" role="table" aria-label="Open licence compared with exclusive grant">
          <div class="cmp-tr cmp-th" role="row">
            <span role="columnheader">What changes</span>
            <span role="columnheader" class="th-open">Open licence</span>
            <span role="columnheader" class="th-excl">Exclusive grant</span>
          </div>
          <div class="cmp-tr" role="row">
            <span role="rowheader" class="cmp-row-h">Who may use it</span>
            <span role="cell">Anyone who accepts the terms — a commons, a public licence, a shared repository.</span>
            <span role="cell">One licensee, named in the deed, usually with a field-of-use limit.</span>
          </div>
          <div class="cmp-tr" role="row">
            <span role="rowheader" class="cmp-row-h">Derivatives</span>
            <span role="cell">Shared alike: improvements flow back under the same terms.</span>
            <span role="cell">Controlled by the grant: sublicensing and adaptations need permission.</span>
          </div>
          <div class="cmp-tr" role="row">
            <span role="rowheader" class="cmp-row-h">Revenue</span>
            <span role="cell">Often none — attribution, citation or a commons pledge.</span>
            <span role="cell">A royalty or fee, tiered by territory, term and exclusivity band.</span>
          </div>
          <div class="cmp-tr" role="row">
            <span role="rowheader" class="cmp-row-h">Exit</span>
            <span role="cell">The licence survives for as long as its conditions are met.</span>
            <span role="cell">Term and territory end it — and the rights return to the licensor.</span>
          </div>
        </div>

        <p class="cmp-note">
          <span class="mono">Where we draw the line —</span> we draft the licence that keeps the rights
          you meant to keep, then price the exclusivity you are actually giving away.
        </p>
      </div>
    </section>

    <!-- 04 · Active docket ledger -->
    <section class="section docket-band" aria-labelledby="docket-title">
      <div class="wrap">
        <header class="sec-head sec-head-row">
          <div>
            <p class="eyebrow mono"><span class="live-dot" aria-hidden="true"></span>04 · Live docket</p>
            <h2 id="docket-title" class="sec-title">Active docket.</h2>
            <p class="sec-lead">
              Seven matters currently before the benches. Filter by bench and open a row for the
              procedural stage, counsel and next listing.
            </p>
          </div>
          <p class="docket-stamp mono" aria-hidden="true">
            CHAMBERS FILE<br />2026 / TERM IV
          </p>
        </header>

        <DocketLedger />
      </div>
    </section>

    <!-- 05 · Closing CTA over a real-photo band -->
    <section class="cta-band" aria-labelledby="cta-title">
      <img
        class="cta-photo"
        :src="PHOTOS.ctaHall"
        alt=""
        aria-hidden="true"
        width="1600"
        height="1064"
      />
      <div class="cta-wash" aria-hidden="true"></div>
      <div class="wrap cta-in">
        <p class="eyebrow mono">Before the argument hardens</p>
        <h2 id="cta-title" class="cta-title">A seat at the table, while the deal is still a draft.</h2>
        <p class="cta-lead">
          Run the numbers in the Royalty Lab, then bring the term sheet to chambers. First
          consultations are read by the counsel who would run the matter.
        </p>
        <div class="cta-actions">
          <a class="btn btn-crimson" href="#/royalty-lab" @click="playGavel(0.6)">Open the Royalty Lab <span class="btn-arrow" aria-hidden="true">→</span></a>
          <a class="btn btn-ghost" href="#/consult" @click="playGavel(0.6)">Book a consultation</a>
        </div>
      </div>
    </section>
  </div>
</template>
