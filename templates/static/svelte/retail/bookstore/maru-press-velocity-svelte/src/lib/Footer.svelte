<script>
  import { ArrowUp } from 'lucide-svelte';
  import { NAV, SITE } from '../data/site.js';
</script>

<footer class="site-footer">
  <div class="wrap">
    <div class="footer__grid">
      <div class="footer__brand">
        <span class="brand">
          <span class="brand__mark" aria-hidden="true"></span>
          <span class="brand__word">Maru Press</span>
        </span>
        <p class="footer__tag">{SITE.line}</p>
      </div>

      <div class="footer__col">
        <h3>Contents</h3>
        <ul role="list">
          {#each NAV as item (item.id)}
            <li><a href={`#${item.id}`}>{item.label}</a></li>
          {/each}
        </ul>
      </div>

      <div class="footer__col">
        <h3>Contact</h3>
        <ul role="list">
          <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
          <li><p>{SITE.address[0]}</p></li>
          <li><p>{SITE.address[1]}</p></li>
        </ul>
      </div>
    </div>

    <div class="footer__bottom">
      <p>© {SITE.year} Maru Press. A fictional publisher, built as a template.</p>
      <a class="totop" href="#top">
        <ArrowUp size={16} strokeWidth={1.5} />
        Back to top
      </a>
    </div>
  </div>
</footer>
