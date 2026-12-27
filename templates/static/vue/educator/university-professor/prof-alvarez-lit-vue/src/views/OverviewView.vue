<script setup>
import HeroStage from '../components/HeroStage.vue'
import VoronoiCompare from '../components/VoronoiCompare.vue'
import ReadingLedger from '../components/ReadingLedger.vue'
import { PHOTOS } from '../data/photos'
import { useAudio } from '../composables/useAudio'

const { playPage } = useAudio()
</script>

<template>
  <div class="view overview">
    <HeroStage />

    <!-- Deckbar: term card, live counts, catalogue link -->
    <div class="deckbar" aria-label="Term at a glance">
      <div class="wrap deckbar-in">
        <div class="deck-term">
          <p class="kicker">Spring Term 2027</p>
          <p class="deck-dates">Semester II · 12 Jan – 7 May · Old Library Court</p>
        </div>
        <ul class="deck-chips">
          <li><b>12</b> seminars</li>
          <li><b>07</b> scored lines</li>
          <li><b>03</b> advising formats</li>
        </ul>
        <a class="text-link" href="#/seminars" @click="playPage">
          Full seminar catalogue <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>

    <!-- 01 · The Chair's note -->
    <section class="section is-mist chair" id="chair" aria-labelledby="chair-title">
      <div class="wrap chair-grid">
        <figure class="chair-plate">
          <span class="pl-tag">PL. 02 — Room 14</span>
          <div class="plate-img">
            <img
              :src="PHOTOS.chairPlate"
              alt="Candles, a magnifying glass and a stack of old leather books on a desk"
              width="1000"
              height="1500"
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>
            <span>Desk, Room 14</span> — candle, mortar and a 1911 lexicon: the tools of slow reading.
          </figcaption>
        </figure>

        <div class="chair-body">
          <p class="kicker">01 · From the Chair</p>
          <h2 id="chair-title" class="h-sec">Reading is a <em>slow</em> argument with a page.</h2>

          <div class="chair-prose">
            <p class="chair-lead">
              Comparative literature and philosophy are, for me, one question wearing two coats:
              how does a sentence hold a world together — and where does it let the world fall?
            </p>
            <p>
              My chair sits at the seam between the two disciplines. The library is my field station
              and the margin is where criticism actually happens. I came to Calderbridge in 2021
              after a decade between Valparaíso, Lisbon and a very cold reading room in Freiburg — a
              route that still shows up in what I read: exile, translation, the essay, and the
              two-thousand-year argument about how a line should keep time.
            </p>
            <p>
              Semesters here run on twelve small seminars, never more than fourteen readers, and one
              rule: bring the sentence you are afraid of. Every argument about power, faith or form
              begins as somebody’s difficulty with a page.
            </p>
          </div>

          <blockquote class="chair-quote">
            <p>
              “A sentence is a small architecture for attention. Read it aloud and you can hear
              where it leans.”
            </p>
            <cite>— M. Alvarez, <i>The Margin and the Machine</i> (Calderbridge Press, 2024)</cite>
          </blockquote>

          <dl class="chair-facts">
            <div>
              <dt>Chair since</dt>
              <dd>2021</dd>
            </div>
            <div>
              <dt>Room</dt>
              <dd>14, Old Library Court</dd>
            </div>
            <div>
              <dt>Office hours</dt>
              <dd>Tue 14:00–16:30<br />Thu 10:00–12:00</dd>
            </div>
            <div>
              <dt>Seminars</dt>
              <dd>12 a term · capped at 14</dd>
            </div>
          </dl>

          <p class="chair-sign">
            Mateo Alvarez <span>Chair · Comparative Literature &amp; Philosophy</span>
          </p>
        </div>
      </div>
    </section>

    <!-- 02 · Voronoi crack-seam manuscript-vs-print compare -->
    <section class="section seam" id="seam" aria-labelledby="seam-title">
      <div class="wrap">
        <div class="sec-head split">
          <div>
            <p class="kicker">02 · Manuscript vs print</p>
            <h2 id="seam-title" class="h-sec">The seam between <em>draft</em> and print.</h2>
          </div>
          <p class="lead">
            A draft thinks in the margin; a page pretends it was always this way. Move the crack
            seam across forty Voronoi cells and watch one sentence change its costume.
          </p>
        </div>

        <div class="seam-grid">
          <VoronoiCompare />
          <aside class="seam-side" aria-label="What the seam measures">
            <div class="seam-note">
              <span class="sn-num">A</span>
              <h3>What the draft keeps</h3>
              <p>
                Hesitation: a repeated adjective, a question in the margin, the wrong word crossed
                out but still legible. Print would tidy it away; the manuscript lets you watch the
                thought arrive.
              </p>
            </div>
            <div class="seam-note">
              <span class="sn-num">B</span>
              <h3>What print fixes</h3>
              <p>
                The page decides where the line breaks and which pause becomes punctuation. One
                reading position for every copy — and the illusion that the sentence was always
                meant to land there.
              </p>
            </div>
            <div class="seam-note">
              <span class="sn-num">C</span>
              <h3>What the seam measures</h3>
              <p>
                Each Voronoi cell left of the crack resolves to the red-ink manuscript plate
                (Pexels 7333503); each cell right of it, to the printed folio (Pexels 954198). Forty
                cells, ninety-five shared edges, one moving seam.
              </p>
            </div>
            <ul class="seam-legend" aria-label="Legend">
              <li><span class="swatch ms" aria-hidden="true"></span>Manuscript · MS. Alvarez 14v</li>
              <li><span class="swatch pr" aria-hidden="true"></span>Print · Folio 26</li>
            </ul>
          </aside>
        </div>
      </div>
    </section>

    <!-- 03 · Semester reading ledger -->
    <section class="section is-mist ledger" id="ledger" aria-labelledby="ledger-title">
      <div class="wrap">
        <div class="sec-head split">
          <div>
            <p class="kicker">03 · Semester reading ledger</p>
            <h2 id="ledger-title" class="h-sec">Six weeks, <em>six</em> arguments.</h2>
          </div>
          <p class="lead">
            Spring Term 2027 begins 12 January. Open any row for the week’s question and edition
            notes — and step straight into its seminar card.
          </p>
        </div>
        <ReadingLedger />
      </div>
    </section>

    <!-- 04 · Selected monographs & essays -->
    <section class="section books" id="books" aria-labelledby="books-title">
      <div class="wrap">
        <div class="sec-head split">
          <div>
            <p class="kicker">04 · Selected books</p>
            <h2 id="books-title" class="h-sec">Margins, machines and the <em>sentence</em>.</h2>
          </div>
          <p class="lead">
            Three books from the chair: one on print and the voice, one on exile, and a short shelf
            of essays on the footnote as a form of conscience.
          </p>
        </div>

        <div class="books-grid">
          <article class="book">
            <div class="book-cover c1" aria-hidden="true">
              <span class="bk-imprint"><span>Calderbridge Press</span><span>01</span></span>
              <span class="bk-title">The Margin<br />and the Machine</span>
              <span class="bk-sub">Orality, print, and the sentence in the long modernity</span>
              <span class="bk-year">2024 · Monograph</span>
            </div>
            <div class="book-meta">
              <p class="folio">Monograph · 2024</p>
              <h3>The Margin and the Machine</h3>
              <p>
                From wax tablets to the cursor: how every new surface for writing redraws what a
                sentence is allowed to mean.
              </p>
            </div>
          </article>

          <article class="book">
            <div class="book-cover c2" aria-hidden="true">
              <span class="bk-imprint"><span>Calderbridge Press</span><span>02</span></span>
              <span class="bk-title">Sentences<br />of Exile</span>
              <span class="bk-sub">Ovid to Said — nine readings from the far side of the border</span>
              <span class="bk-year">2021 · Critical study</span>
            </div>
            <div class="book-meta">
              <p class="folio">Critical study · 2021</p>
              <h3>Sentences of Exile</h3>
              <p>
                Nine writers who kept writing after the homeland became a language — and what exile
                did to their syntax.
              </p>
            </div>
          </article>

          <article class="book">
            <div class="book-cover c3" aria-hidden="true">
              <span class="bk-imprint"><span>Old Library Court</span><span>03</span></span>
              <span class="bk-title">How to Read<br />a Footnote</span>
              <span class="bk-sub">Twelve essays on attention, hesitation and the scholarly margin</span>
              <span class="bk-year">2018 · Essays</span>
            </div>
            <div class="book-meta">
              <p class="folio">Essays · 2018</p>
              <h3>How to Read a Footnote</h3>
              <p>
                Twelve essays on the small print where scholarship keeps its doubts — and where the
                best reading tends to start.
              </p>
            </div>
          </article>
        </div>

        <figure class="press-band">
          <blockquote>
            <p>
              “Alvarez writes about reading the way other critics write about power: with patience,
              wit, and an ear for the room.”
            </p>
          </blockquote>
          <figcaption>— <i>The Calderbridge Review</i> (fictional), on <i>Sentences of Exile</i></figcaption>
        </figure>
      </div>
    </section>

    <!-- 05 · Working plates -->
    <section class="section is-mist plates" id="plates" aria-labelledby="plates-title">
      <div class="wrap">
        <div class="sec-head split">
          <div>
            <p class="kicker">05 · Working plates</p>
            <h2 id="plates-title" class="h-sec">Three <em>rooms</em> reading happens in.</h2>
          </div>
          <p class="lead">
            A window table, a commonplace book, a seminar at hour two. Photographs from the working
            life of the chair.
          </p>
        </div>

        <div class="plates-grid">
          <figure class="plate p1">
            <img
              :src="PHOTOS.plateTea"
              alt="Cup of tea and eyeglasses resting on a stack of books beside a rainy window"
              width="900"
              height="1350"
              loading="lazy"
              decoding="async"
            />
            <figcaption><span>Plate 03</span> Window table, Room 14 — tea, spectacles, a third draft.</figcaption>
          </figure>
          <figure class="plate p2">
            <img
              :src="PHOTOS.plateManuscript"
              alt="Close-up of an illuminated manuscript page with red and black calligraphy"
              width="900"
              height="900"
              loading="lazy"
              decoding="async"
            />
            <figcaption><span>Plate 04</span> Manuscript leaf — copying out what you hope to remember.</figcaption>
          </figure>
          <figure class="plate p3">
            <img
              :src="PHOTOS.plateSeminar"
              alt="University seminar group in conversation around wooden tables in a bright room"
              width="1400"
              height="933"
              loading="lazy"
              decoding="async"
            />
            <figcaption><span>Plate 05</span> Hour two of LIT 204: twelve readers, one page.</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- Closing CTA -->
    <section class="cta-band" aria-labelledby="cta-title">
      <figure class="cta-bg" aria-hidden="true">
        <img
          :src="PHOTOS.ctaHall"
          alt=""
          width="1600"
          height="1067"
          loading="lazy"
          decoding="async"
        />
      </figure>
      <span class="cta-veil" aria-hidden="true"></span>
      <div class="wrap cta-in">
        <p class="kicker">Office hours · Room 14, Old Library Court</p>
        <h2 id="cta-title" class="cta-title">Bring a page.<br /><em>Leave with a question.</em></h2>
        <p class="cta-text">
          Tuesdays 14:00–16:30 and Thursdays 10:00–12:00. Drop in, or book a slot so the desk is
          yours — and bring the paragraph that will not open.
        </p>
        <div class="cta-actions">
          <a class="btn btn-primary" href="#/office-hours" @click="playPage">
            Book office hours <span class="arr" aria-hidden="true">→</span>
          </a>
          <a class="btn btn-ghost" href="#/seminars" @click="playPage">Browse the seminars</a>
        </div>
      </div>
    </section>
  </div>
</template>
