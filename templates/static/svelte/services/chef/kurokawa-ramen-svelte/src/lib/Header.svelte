<script>
  import { onMount } from 'svelte';
  import { Menu as MenuIcon, X, ArrowRight, MapPin } from 'lucide-svelte';
  import { BRAND, NAV } from '../data/site.js';
  import { openReserve } from './ui.svelte.js';

  let scrolled = $state(false);
  let drawerEl = $state(null);
  let drawerOpen = $state(false);

  onMount(() => {
    const onScroll = () => {
      scrolled = window.scrollY > 32;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  });

  function toggleDrawer() {
    if (!drawerEl) return;
    if (drawerEl.open) {
      drawerEl.close();
    } else {
      drawerEl.showModal();
      drawerOpen = true;
    }
  }

  function onDrawerClose() {
    drawerOpen = false;
  }

  function closeDrawer() {
    if (drawerEl && drawerEl.open) drawerEl.close();
  }

  function reserveFromDrawer() {
    closeDrawer();
    openReserve();
  }
</script>

<header class={['site-header', scrolled && 'is-solid']}>
  <div class="site-header__inner">
    <a class="brand" href="#top" aria-label="Kurokawa Noodle House — back to top">
      <span class="brand__name">{BRAND.name}</span>
      <span class="brand__jp" lang="ja">{BRAND.jp}</span>
    </a>

    <nav class="nav" aria-label="Primary">
      {#each NAV as item}
        <a class="nav__link" href={item.href}>{item.label}</a>
      {/each}
    </nav>

    <button
      class="menu-btn"
      type="button"
      aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
      aria-haspopup="dialog"
      aria-expanded={drawerOpen}
      onclick={toggleDrawer}
    >
      {#if drawerOpen}
        <X size={22} strokeWidth={1.75} />
      {:else}
        <MenuIcon size={22} strokeWidth={1.75} />
      {/if}
    </button>
  </div>
</header>

<dialog class="drawer" bind:this={drawerEl} aria-label="Site menu" onclose={onDrawerClose}>
  <div class="drawer__inner">
    <div class="drawer__top">
      <span class="brand brand--drawer">
        <span class="brand__name">{BRAND.name}</span>
        <span class="brand__jp" lang="ja">{BRAND.jp}</span>
      </span>
      <button class="icon-btn" type="button" aria-label="Close menu" onclick={closeDrawer}>
        <X size={22} strokeWidth={1.75} />
      </button>
    </div>

    <nav class="drawer__nav" aria-label="Mobile">
      {#each NAV as item, i}
        <a class="drawer__link" href={item.href} style={`--i:${i}`} onclick={closeDrawer}>
          <span class="drawer__link-jp" lang="ja">{['献立', '技', '物語', '席'][i]}</span>
          <span>{item.label}</span>
          <ArrowRight size={20} strokeWidth={1.75} />
        </a>
      {/each}
    </nav>

    <div class="drawer__foot">
      <button class="btn btn--shu btn--wide" type="button" onclick={reserveFromDrawer}>
        Reserve a seat
        <ArrowRight size={16} strokeWidth={1.75} />
      </button>
      <p class="drawer__addr">
        <MapPin size={15} strokeWidth={1.75} />
        <span>{BRAND.address[0]}, {BRAND.address[1]}</span>
      </p>
    </div>
  </div>
</dialog>
