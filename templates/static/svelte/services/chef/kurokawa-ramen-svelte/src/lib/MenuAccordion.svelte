<script>
  import { onMount } from 'svelte';
  import { ChevronDown } from 'lucide-svelte';
  import { DISHES, MENU_FOOTNOTE } from '../data/site.js';
  import { registerDebug } from './debug.js';
  import { reveal } from './reveal.js';

  let active = $state(0);
  let listEl = $state(null);
  let isDesktop = $state(true);
  let canHover = false;

  onMount(() => {
    const mq = window.matchMedia('(min-width: 880px)');
    const hq = window.matchMedia('(hover: hover)');
    const sync = () => {
      isDesktop = mq.matches;
      canHover = hq.matches;
    };
    sync();
    mq.addEventListener('change', sync);
    hq.addEventListener('change', sync);

    const unreg = registerDebug('menu', () => ({
      menuIndex: active,
      menuActive: DISHES[active]?.id ?? null,
      menuDesktop: isDesktop,
    }));

    return () => {
      mq.removeEventListener('change', sync);
      hq.removeEventListener('change', sync);
      unreg();
    };
  });

  function onHover(i) {
    // Hover expands only on hover-capable desktop pointers; touch uses tap.
    if (canHover && isDesktop) active = i;
  }

  function onPick(i) {
    if (isDesktop) {
      active = i;
    } else {
      active = active === i ? -1 : i;
    }
  }

  function onFocus(ev, i) {
    // Keyboard focus expands; mouse/touch focus does not fight with click toggling.
    try {
      if (ev.target.matches(':focus-visible')) active = i;
    } catch (err) {
      /* no-op */
    }
  }

  function onKey(ev) {
    const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
    if (!keys.includes(ev.key)) return;
    ev.preventDefault();
    const n = DISHES.length;
    let next = active < 0 ? 0 : active;
    if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') next = (next + 1) % n;
    else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') next = (next - 1 + n) % n;
    else if (ev.key === 'Home') next = 0;
    else if (ev.key === 'End') next = n - 1;
    active = next;
    const hits = listEl?.querySelectorAll('.dish__hit');
    hits?.[next]?.focus();
  }
</script>

<section id="menu" class="section menu" aria-labelledby="menu-title">
  <div class="wrap">
    <header class="section__head" {@attach reveal()}>
      <h2 id="menu-title" class="section__title">The counter menu</h2>
      <p class="section__lede">
        Five bowls and one side, made in-house each morning. The list moves when the market does.
      </p>
    </header>

    <ul class="menu__list" bind:this={listEl} {@attach reveal({ delay: 90 })}>
      {#each DISHES as dish, i}
        <li class={['dish', active === i && 'is-open']} data-dish={dish.id}>
          <div class="dish__bg">
            <img
              src={dish.photo}
              alt={dish.alt}
              width="1280"
              height="720"
              decoding="async"
            />
          </div>
          <div class="dish__shade" aria-hidden="true"></div>

          <button
            class="dish__hit"
            type="button"
            aria-expanded={active === i}
            aria-controls={`dish-${dish.id}`}
            onmouseenter={() => onHover(i)}
            onclick={() => onPick(i)}
            onkeydown={onKey}
            onfocus={(ev) => onFocus(ev, i)}
          >
            <span class="sr-only">{dish.name} — ${dish.price}. {dish.note}</span>
          </button>

          <div class="dish__head" aria-hidden="true">
            <span class="dish__head-jp" lang="ja">{dish.railJp}</span>
            <span class="dish__head-name">{dish.name}</span>
            <span class="dish__head-price">${dish.price}</span>
            <span class="dish__chev"><ChevronDown size={18} strokeWidth={1.75} /></span>
          </div>

          <div class="dish__rail" aria-hidden="true">
            <span class="dish__rail-jp" lang="ja">{dish.railJp}</span>
            <span class="dish__rail-name">{dish.name}</span>
            <span class="dish__rail-price">${dish.price}</span>
          </div>

          <div class="dish__panel" id={`dish-${dish.id}`} aria-hidden={active !== i}>
            <div class="dish__panel-inner">
              <figure class="dish__figure" aria-hidden="true">
                <img src={dish.photo} alt="" width="1280" height="720" decoding="async" />
              </figure>
              <div class="dish__body">
                <p class="dish__note">{dish.note}</p>
                <div class="dish__title-row">
                  <h3 class="dish__name">{dish.name}</h3>
                  <span class="dish__jp" lang="ja">{dish.jp}</span>
                </div>
                <p class="dish__desc">{dish.desc}</p>
                <p class="dish__tasting"><em>Tasting notes</em> — {dish.tasting}</p>
                <dl class="dish__meta">
                  {#each dish.meta as [k, v]}
                    <div>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  {/each}
                </dl>
                <p class="dish__price"><span>${dish.price}</span><small>AUD</small></p>
              </div>
            </div>
          </div>
        </li>
      {/each}
    </ul>

    <p class="menu__foot" {@attach reveal({ delay: 120 })}>{MENU_FOOTNOTE}</p>
  </div>
</section>
