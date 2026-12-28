<script>
  import { BRAND, NAV } from '../data/site.js';
</script>

<footer class="site-footer">
  <div class="wrap site-footer__inner">
    <div class="site-footer__brand">
      <span class="site-footer__name">{BRAND.name}</span>
      <span class="site-footer__jp" lang="ja">{BRAND.jp}</span>
      <p class="site-footer__tag">
        <span class="site-footer__tag-jp" lang="ja">{BRAND.tagline}</span>
        <span class="site-footer__tag-en">{BRAND.taglineEn}</span>
      </p>
    </div>

    <nav class="site-footer__nav" aria-label="Footer">
      {#each NAV as item}
        <a href={item.href}>{item.label}</a>
      {/each}
    </nav>

    <p class="site-footer__fine">
      Kurokawa Noodle House is a fictional restaurant and demo template built with Svelte 5. Address, hours and
      bookings are illustrative.
    </p>
  </div>
</footer>
