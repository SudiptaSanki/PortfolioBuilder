<script>
  import { onMount } from 'svelte';
  import { Soup, Droplets, Wheat, RotateCw } from 'lucide-svelte';
  import { PILLARS } from '../data/site.js';
  import { registerDebug } from './debug.js';
  import { reveal } from './reveal.js';

  const ICONS = { soup: Soup, droplets: Droplets, wheat: Wheat };
  const ITEMS = PILLARS.map((p) => ({ ...p, Icon: ICONS[p.icon] }));

  let flipped = $state([false, false, false]);

  onMount(() => {
    return registerDebug('craft', () => ({
      craftFlipped: flipped.map(Boolean),
    }));
  });

  function toggle(i) {
    flipped[i] = !flipped[i];
  }
</script>

<section id="craft" class="section craft" aria-labelledby="craft-title">
  <div class="wrap">
    <header class="section__head" {@attach reveal()}>
      <h2 id="craft-title" class="section__title">Three things we refuse to rush.</h2>
      <p class="section__lede">
        Broth, tare, noodles — the whole bowl hangs on them. Flip a card to see how each one is made.
      </p>
    </header>

    <ul class="craft__grid">
      {#each ITEMS as p, i}
        <li class="craft__cell" {@attach reveal({ delay: 70 + i * 110 })}>
          <div class={['flip', flipped[i] && 'is-flipped']} data-pillar={p.id}>
            <button class="flip__btn" type="button" aria-pressed={flipped[i]} onclick={() => toggle(i)}>
              <span class="sr-only">{p.title} — flip card for the method</span>
            </button>
            <div class="flip__inner">
              <div class="flip__face flip__front" aria-hidden={flipped[i]}>
                <span class="flip__ghost" lang="ja" aria-hidden="true">{p.jp}</span>
                <span class="flip__icon"><p.Icon size={24} strokeWidth={1.75} /></span>
                <div class="flip__front-copy">
                  <span class="flip__jp" lang="ja">{p.jp}</span>
                  <h3 class="flip__title">{p.title}</h3>
                  <p class="flip__lead">{p.lead}</p>
                </div>
                <span class="flip__cue">
                  Flip for the method
                  <RotateCw size={14} strokeWidth={1.75} />
                </span>
              </div>
              <div class="flip__face flip__back" aria-hidden={!flipped[i]}>
                <img
                  class="flip__img"
                  src={p.photo}
                  alt={p.alt}
                  width="900"
                  height="506"
                  decoding="async"
                />
                <div class="flip__back-shade" aria-hidden="true"></div>
                <div class="flip__back-copy">
                  <span class="flip__back-jp" lang="ja">{p.jp}</span>
                  <p class="flip__body">{p.body}</p>
                  <dl class="flip__specs">
                    {#each p.specs as [k, v]}
                      <div>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    {/each}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </li>
      {/each}
    </ul>
  </div>
</section>
