<script>
  import { onDestroy } from 'svelte';
  import { Copy, Check } from 'lucide-svelte';
  import { PERSON, CALIBRES, CRAFT, LEDGER, RATES, GUIDE } from '../data/portfolio.js';
  import { copyText } from '../lib/util.js';
  import GuideDialog from './GuideDialog.svelte';

  let copied = $state(false);
  let guideOpen = $state(false);
  let notice = $state('');
  let timer = null;

  async function onCopy() {
    const ok = await copyText(PERSON.email);
    copied = ok;
    notice = ok ? `Copied ${PERSON.email}` : `Select and copy: ${PERSON.email}`;
    clearTimeout(timer);
    timer = setTimeout(() => {
      copied = false;
      notice = '';
    }, 2400);
  }

  onDestroy(() => clearTimeout(timer));
</script>

<div class="fb" data-fallback>
  <header class="fb-bar">
    <a class="fb-mark" href="#top" aria-label="Oskar Lindqvist — top">
      <span class="fb-mark-box">OL</span>
      <span class="fb-mark-name">Oskar Lindqvist</span>
    </a>
    <nav class="fb-nav" aria-label="Sections">
      <a href="#calibres">Calibres</a>
      <a href="#craft">Craft</a>
      <a href="#ledger">Ledger</a>
      <a href="#service">Service</a>
    </nav>
  </header>

  <main id="top">
    <section class="fb-hero">
      <p class="fb-kicker">Watchmaker’s bench — Bern, Switzerland</p>
      <h1 class="fb-title">Oskar<br />Lindqvist</h1>
      <p class="fb-role">{PERSON.role}</p>
      <p class="fb-bio">{PERSON.shortBio}</p>
      <p class="fb-meta">{PERSON.studio} · <a href="mailto:{PERSON.email}">{PERSON.email}</a></p>
      <p class="fb-avail">{PERSON.availability}</p>
      <div class="fb-cta">
        <button type="button" class="fb-btn fb-btn--light" data-fb-copy onclick={onCopy}>
          {#if copied}
            <Check size={15} strokeWidth={2} aria-hidden="true" />
            Copied
          {:else}
            <Copy size={15} strokeWidth={2} aria-hidden="true" />
            Copy email
          {/if}
        </button>
        <button type="button" class="fb-btn" data-fb-guide onclick={() => (guideOpen = true)}>Price &amp; service guide</button>
      </div>
      <p class="fb-notice" role="status" aria-live="polite">{notice}</p>
      <p class="fb-note">
        The interactive 3D bench needs WebGL, which this browser or device has switched off. Everything on the bench is
        below, in plain reading order.
      </p>
    </section>

    <section id="calibres" class="fb-section" aria-labelledby="fb-calibres-h">
      <h2 id="fb-calibres-h" class="fb-h2">Six calibres on the movement holder</h2>
      <div class="fb-calibres">
        {#each CALIBRES as c (c.id)}
          <article class="fb-calibre">
            <div class="fb-calibre-plate" style="--plate:{c.tone.plate}; --ink:{c.tone.ink}; --accent:{c.tone.accent}" aria-hidden="true">
              <span class="fb-cal-n">{c.n}</span>
              <span class="fb-cal-name">{c.calibre}</span>
              <span class="fb-cal-balance"></span>
            </div>
            <p class="fb-calibre-n">Calibre {c.n} — {c.year}</p>
            <h3 class="fb-calibre-title">{c.model}</h3>
            <p class="fb-calibre-type">{c.type}</p>
            <dl class="fb-calibre-meta">
              <div><dt>Jewels</dt><dd>{c.jewels}</dd></div>
              <div><dt>Beat</dt><dd>{c.beat}</dd></div>
              <div><dt>Power</dt><dd>{c.power}</dd></div>
              <div><dt>Case</dt><dd>{c.caseSize}</dd></div>
            </dl>
            <p class="fb-calibre-note">{c.note}</p>
            <p class="fb-calibre-prov">{c.provenance}</p>
          </article>
        {/each}
      </div>
    </section>

    <section id="craft" class="fb-section" aria-labelledby="fb-craft-h">
      <h2 id="fb-craft-h" class="fb-h2">Tools, finishing &amp; craft</h2>
      <p class="fb-lede">{CRAFT.intro}</p>
      <div class="fb-craft-grid">
        {#each CRAFT.sections as sec (sec.id)}
          <article class="fb-craft">
            <h3 class="fb-craft-title">{sec.title}</h3>
            <p class="fb-craft-kicker">{sec.kicker}</p>
            <p class="fb-craft-body">{sec.body}</p>
            <ul class="fb-craft-points">
              {#each sec.points as pt (pt)}
                <li>{pt}</li>
              {/each}
            </ul>
          </article>
        {/each}
      </div>
    </section>

    <section id="ledger" class="fb-section" aria-labelledby="fb-ledger-h">
      <h2 id="fb-ledger-h" class="fb-h2">The service ledger</h2>
      <p class="fb-lede">{LEDGER.log.lead}</p>
      <ol class="fb-log">
        {#each LEDGER.log.entries as e (e.piece)}
          <li class="fb-log-row">
            <span class="fb-year">{e.year}</span>
            <span class="fb-log-main">
              <strong>{e.piece}</strong>
              <span>{e.work}</span>
              <em>{e.result}</em>
            </span>
          </li>
        {/each}
      </ol>
      <div class="fb-archive">
        <div>
          <h3 class="fb-h3">Exhibitions</h3>
          <ul class="fb-plain">
            {#each LEDGER.archive.exhibitions as x (x.title)}
              <li><strong>{x.year} — {x.title}</strong> · {x.where}</li>
            {/each}
          </ul>
        </div>
        <div>
          <h3 class="fb-h3">Awards</h3>
          <ul class="fb-plain">
            {#each LEDGER.archive.awards as a (a.title)}
              <li><strong>{a.year} — {a.title}</strong> · {a.body}</li>
            {/each}
          </ul>
        </div>
      </div>
      <ul class="fb-press">
        {#each LEDGER.archive.press as p (p)}
          <li>{p}</li>
        {/each}
      </ul>
    </section>

    <section id="service" class="fb-section" aria-labelledby="fb-service-h">
      <h2 id="fb-service-h" class="fb-h2">Commission &amp; service</h2>
      <p class="fb-lede">{PERSON.availability}</p>
      <ul class="fb-rates">
        {#each RATES as r (r.name)}
          <li class="fb-rate">
            <div class="fb-rate-top"><strong>{r.name}</strong><span>{r.price}</span></div>
            <p>{r.note}</p>
          </li>
        {/each}
      </ul>
      <div class="fb-cta">
        <a class="fb-btn fb-btn--light" href="mailto:{PERSON.email}?subject=Commission%20request%20%E2%80%94%20Werkstatt%20Lindqvist">Email the bench</a>
        <button type="button" class="fb-btn" data-fb-guide onclick={() => (guideOpen = true)}>Price &amp; service guide</button>
      </div>
      <p class="fb-meta">{GUIDE.rows.map((r) => `${r[0]}: ${r[1]}`).join(' · ')}</p>
    </section>

    <footer class="fb-foot">
      <span>{PERSON.name} — {PERSON.role} · {PERSON.studio}</span>
      <a href="mailto:{PERSON.email}">{PERSON.email}</a>
    </footer>
  </main>

  <GuideDialog open={guideOpen} onClose={() => (guideOpen = false)} />
</div>
