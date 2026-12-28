<script>
  import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-svelte';
  import { BRAND, HOURS } from '../data/site.js';
  import { reveal } from './reveal.js';
  import { openReserve } from './ui.svelte.js';
</script>

<section id="visit" class="section visit" aria-labelledby="visit-title">
  <div class="wrap">
    <div class="visit__grid">
      <div class="visit__info" {@attach reveal()}>
        <h2 id="visit-title" class="section__title">Come sit at the counter.</h2>
        <p class="section__lede">
          Eight seats, three seatings a night. Walk-ins are welcome whenever a stool is free.
        </p>

        <div class="visit__addr">
          <span class="visit__icon"><MapPin size={20} strokeWidth={1.75} /></span>
          <div>
            <p class="visit__lines">{BRAND.address[0]}<br />{BRAND.address[1]}</p>
            <p class="visit__demo">Demo address — Kurokawa is a fictional restaurant template.</p>
          </div>
        </div>

        <figure class="visit__map">
          <svg
            viewBox="0 0 460 230"
            role="img"
            aria-label="Stylised demo map: the counter sits on Lantern Lane, Surry Hills."
          >
            <g class="map__blocks">
              <rect x="104" y="18" width="122" height="60" rx="2" />
              <rect x="250" y="18" width="104" height="60" rx="2" />
              <rect x="378" y="18" width="72" height="60" rx="2" />
              <rect x="104" y="142" width="122" height="72" rx="2" />
              <rect x="250" y="142" width="104" height="72" rx="2" />
              <rect x="378" y="142" width="72" height="72" rx="2" />
              <rect x="14" y="142" width="66" height="72" rx="2" />
              <rect x="14" y="18" width="66" height="60" rx="2" />
            </g>
            <g class="map__streets">
              <path d="M0 108 H460" class="map__lane" />
              <path d="M0 92 H460" />
              <path d="M0 126 H460" />
              <path d="M88 0 V230" />
              <path d="M238 0 V230" />
              <path d="M366 0 V230" />
            </g>
            <g class="map__pin">
              <circle cx="238" cy="108" r="19" class="map__pulse" />
              <circle cx="238" cy="108" r="9" class="map__ring" />
              <circle cx="238" cy="108" r="4.5" class="map__dot" />
            </g>
            <text x="250" y="88" class="map__label">Lantern Lane</text>
            <text x="16" y="214" class="map__label map__label--faint">Surry Hills · demo map</text>
          </svg>
          <figcaption>Two blocks from the tram stop — look for the dark cedar door.</figcaption>
        </figure>

        <dl class="visit__contact">
          <div>
            <dt><Phone size={15} strokeWidth={1.75} /> Phone</dt>
            <dd><a href="tel:0255500142">{BRAND.phone}</a></dd>
          </div>
          <div>
            <dt><Mail size={15} strokeWidth={1.75} /> Email</dt>
            <dd><a href="mailto:counter@kurokawa.example">{BRAND.email}</a></dd>
          </div>
        </dl>
      </div>

      <div class="visit__hours" {@attach reveal({ delay: 130 })}>
        <h3 class="visit__sub"><Clock size={18} strokeWidth={1.75} /> Hours</h3>
        <table class="hours">
          <caption class="sr-only">Opening hours</caption>
          <tbody>
            {#each HOURS as h}
              <tr class={h.closed ? 'is-closed' : ''}>
                <th scope="row">{h.day}</th>
                {#if h.closed}
                  <td colspan="2" class="hours__closed">Closed</td>
                {:else}
                  <td><span class="hours__label">Lunch</span><span class="hours__time">{h.lunch}</span></td>
                  <td><span class="hours__label">Dinner</span><span class="hours__time">{h.dinner}</span></td>
                {/if}
              </tr>
            {/each}
          </tbody>
        </table>

        <button class="btn btn--shu btn--wide" type="button" onclick={openReserve}>
          Reserve a seat
          <ArrowRight size={17} strokeWidth={1.75} />
        </button>
        <p class="visit__fine">
          Kitchen closes thirty minutes before the room. We hold seats for ten minutes past the booking time.
        </p>
      </div>
    </div>
  </div>
</section>
