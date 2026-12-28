<script>
  import { SHOPS, FAIRS } from '../data/site.js';
  import { PHOTOS } from '../data/photos.js';
  import { wipeIn, reveal } from './motion.js';

  let active = $state(0);
  let current = $derived(SHOPS[active] || SHOPS[0]);
</script>

<section class="section bookshops" id="bookshops" aria-labelledby="shops-title">
  <div class="wrap">
    <header class="sec-head">
      <h2 id="shops-title" class="sec-title" {@attach wipeIn()}>Bookshops &amp; fairs</h2>
      <p class="sec-intro" {@attach reveal({ delay: 70 })}>
        Find our titles on the shelf at these shops, or at the fairs we pack for each year.
      </p>
    </header>

    <div class="shops">
      <ul class="shops__list" role="list" onmouseleave={() => (active = 0)}>
        {#each SHOPS as shop, i (shop.name)}
          <li class="shop" onmouseenter={() => (active = i)}>
            <span class="shop__thumb" aria-hidden="true">
              <img src={PHOTOS[shop.photo].src} width={PHOTOS[shop.photo].width} height={PHOTOS[shop.photo].height} alt="" draggable="false" />
            </span>
            <h3 class="shop__name">{shop.name}</h3>
            <p class="shop__where">{shop.city}, {shop.area}</p>
            <p class="shop__note">{shop.note}</p>
          </li>
        {/each}
      </ul>

      <figure class="shops__preview" aria-hidden="true">
        {#key active}
          <span class="shops__preview-in">
            <img
              src={PHOTOS[current.photo].src}
              width={PHOTOS[current.photo].width}
              height={PHOTOS[current.photo].height}
              alt=""
              draggable="false"
            />
          </span>
        {/key}
        <figcaption class="shops__preview-cap">
          <span class="shops__preview-name">{current.name}</span>
          <span class="mono">{current.area}, {current.city}</span>
        </figcaption>
      </figure>
    </div>

    <div class="fairs">
      <h3 class="fairs__title">Fairs, 2026</h3>
      <ul role="list">
        {#each FAIRS as fair (fair.name)}
          <li class="fair">
            <span class="fair__name">{fair.name}</span>
            <span class="fair__when">{fair.when}</span>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</section>
