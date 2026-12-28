<script>
  import { onDestroy } from 'svelte';
  import { Copy, Check } from 'lucide-svelte';
  import { PERSON, RELEASES, RIG, CREDITS, RATES } from '../data/portfolio.js';
  import { copyText } from '../lib/util.js';
  import GearlistDialog from './GearlistDialog.svelte';

  let copied = $state(false);
  let gearlistOpen = $state(false);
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
    <a class="fb-mark" href="#top" aria-label="Kenzo Sato — top">
      <span class="fb-mark-box">KS</span>
      <span class="fb-mark-name">Kenzo Sato</span>
    </a>
    <nav class="fb-nav" aria-label="Sections">
      <a href="#releases">Releases</a>
      <a href="#rig">Rig</a>
      <a href="#book">Book</a>
    </nav>
  </header>

  <main id="top">
    <section class="fb-hero">
      <p class="fb-kicker">Vinyl producer’s console desk — Shimokitazawa, Tokyo</p>
      <h1 class="fb-title">Kenzo<br />Sato</h1>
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
        <button type="button" class="fb-btn" data-fb-gearlist onclick={() => (gearlistOpen = true)}>Gear list</button>
      </div>
      <p class="fb-notice" role="status" aria-live="polite">{notice}</p>
      <p class="fb-note">
        The interactive 3D desk needs WebGL, which this browser or device has switched off. Everything on the desk is
        below, in plain reading order.
      </p>
    </section>

    <section id="releases" class="fb-section" aria-labelledby="fb-releases-h">
      <h2 id="fb-releases-h" class="fb-h2">Six releases in the crate</h2>
      <div class="fb-releases">
        {#each RELEASES as r (r.id)}
          <article class="fb-release">
            <div class="fb-release-disc" style="--paper:{r.tone.paper}; --ink:{r.tone.ink}; --mark:{r.tone.mark}" aria-hidden="true">
              <span class="fb-disc-title">{r.title}</span>
              <span class="fb-disc-artist">{r.artist.toUpperCase()}</span>
              <span class="fb-disc-hole"></span>
            </div>
            <p class="fb-release-n">Release {r.n} — {r.year} · {r.label} {r.cat}</p>
            <h3 class="fb-release-title">{r.title}</h3>
            <p class="fb-release-artist">{r.artist} · {r.genre}</p>
            <dl class="fb-release-meta">
              <div><dt>bpm</dt><dd>{r.bpm}</dd></div>
              <div><dt>key</dt><dd>{r.key}</dd></div>
              <div><dt>runtime</dt><dd>{r.runtime}</dd></div>
              <div><dt>format</dt><dd>{r.format}</dd></div>
              <div><dt>pressing</dt><dd>{r.pressing}</dd></div>
              <div><dt>gear chain</dt><dd>{r.gear.join(' → ')}</dd></div>
            </dl>
            <p class="fb-release-note">{r.note}</p>
          </article>
        {/each}
      </div>
    </section>

    <section id="rig" class="fb-section fb-two" aria-labelledby="fb-rig-h">
      <div>
        <h2 id="fb-rig-h" class="fb-h2">Studio rig &amp; credits</h2>
        <p class="fb-lede">{RIG.intro}</p>
        {#each RIG.machines as m (m.name)}
          <div class="fb-body">
            <h3 class="fb-h3">{m.name} <span>{m.kind}</span></h3>
            <p>{m.note}</p>
          </div>
        {/each}
        <h3 class="fb-label">signal chain</h3>
        <ol class="fb-chain">
          {#each RIG.chain as step (step)}
            <li>{step}</li>
          {/each}
        </ol>
        <h3 class="fb-label">outboard &amp; tape</h3>
        <ul class="fb-list">
          {#each RIG.outboard as o (o.name)}
            <li><strong>{o.name}</strong> — {o.note}</li>
          {/each}
        </ul>
        <h3 class="fb-label">room &amp; monitors</h3>
        <ul class="fb-list">
          {#each RIG.room as line (line)}
            <li>{line}</li>
          {/each}
        </ul>
        <p class="fb-bag">{RIG.roomNote}</p>
      </div>
      <div>
        <h3 class="fb-label">selected credits</h3>
        <ul class="fb-clients">
          {#each CREDITS as c (c.name)}
            <li>
              <span class="fb-client-name">{c.name}</span>
              <span class="fb-client-kind">{c.kind}</span>
              <span class="fb-client-years">{c.years}</span>
            </li>
          {/each}
        </ul>
      </div>
    </section>

    <section id="book" class="fb-section" aria-labelledby="fb-book-h">
      <h2 id="fb-book-h" class="fb-h2">Book a session</h2>
      <ul class="fb-rates">
        {#each RATES as r (r.name)}
          <li>
            <div class="fb-rate-top"><strong>{r.name}</strong><span>{r.price}</span></div>
            <p>{r.note}</p>
          </li>
        {/each}
      </ul>
      <p class="fb-book-line">
        {PERSON.availability} Write to
        <a href="mailto:{PERSON.email}">{PERSON.email}</a> with the session type, how many tracks and the deadline — replies come
        within two working days.
      </p>
      <div class="fb-cta">
        <a class="fb-btn fb-btn--light" href="mailto:{PERSON.email}?subject={encodeURIComponent('Session enquiry — console desk')}">Email the studio</a>
        <button type="button" class="fb-btn" onclick={() => (gearlistOpen = true)}>Gear list</button>
      </div>
    </section>
  </main>

  <footer class="fb-foot">
    <span>{PERSON.name} — {PERSON.studio}</span>
    <span>{PERSON.handle}</span>
  </footer>

  <GearlistDialog open={gearlistOpen} onClose={() => (gearlistOpen = false)} />
</div>
