<script>
  import { onMount } from 'svelte';
  import { Menu as MenuIcon, X, MapPin } from 'lucide-svelte';
  import { BRAND, NAV } from '../data/site.js';
  import { openReserve } from './ui.svelte.js';
  import { magnetic } from './magnetic.js';
  import { registerDebug } from './debug.js';

  let scrolled = $state(false);
  let drawerEl = $state(null);
  let drawerOpen = $state(false);
  let activeSection = $state(null);

  onMount(() => {
    // Look the sections up on each paint: onMount can fire before the sibling
    // <main> sections are queryable in the document.
    const ids = NAV.map((n) => n.href.slice(1));
    let raf = 0;

    const paint = () => {
      raf = 0;
      scrolled = window.scrollY > 32;
      const line = window.innerHeight * 0.42;
      let current = null;
      for (const id of ids) {
        const s = document.getElementById(id);
        if (!s) continue;
        const r = s.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) {
          current = id;
          break;
        }
      }
      activeSection = current;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    const unreg = registerDebug('nav', () => ({ activeSection, scrolled }));

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      unreg();
    };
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

  const isActive = (item) => activeSection === item.href.slice(1);
</script>

<header class={['site-header', scrolled && 'is-solid']}>
  <div class="site-header__inner">
    <a class="brand" href="#top" aria-label="Kurokawa Noodle House, back to top">
      <span class="brand__name">{BRAND.name}</span>
      <span class="brand__jp" lang="ja">{BRAND.jp}</span>
    </a>

    <nav class="nav" aria-label="Primary">
      {#each NAV as item}
        <a
          class={['nav__link', isActive(item) && 'is-active']}
          href={item.href}
          aria-current={isActive(item) ? 'true' : undefined}
          {@attach magnetic(0.16, 3)}
        >{item.label}</a>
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
        </a>
      {/each}
    </nav>

    <div class="drawer__foot">
      <button class="btn btn--shu btn--wide" type="button" onclick={reserveFromDrawer}>
        Reserve a seat
      </button>
      <p class="drawer__addr">
        <MapPin size={15} strokeWidth={1.75} />
        <span>{BRAND.address[0]}, {BRAND.address[1]}</span>
      </p>
    </div>
  </div>
</dialog>
