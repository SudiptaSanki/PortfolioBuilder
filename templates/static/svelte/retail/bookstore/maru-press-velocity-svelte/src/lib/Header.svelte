<script>
  import { onMount } from 'svelte';
  import { Menu, X } from 'lucide-svelte';
  import { NAV, SITE } from '../data/site.js';
  import { lockScroll, unlockScroll } from './motion.js';

  let stuck = $state(false);
  let active = $state('');
  let menuOpen = $state(false);
  let menuEl = $state();
  let menuBtn = $state();
  let locked = false;

  onMount(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        stuck = window.scrollY > 18;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    let io;
    if ('IntersectionObserver' in window) {
      const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) active = entry.target.id;
          }
        },
        { rootMargin: '-42% 0px -52% 0px', threshold: 0 }
      );
      sections.forEach((s) => io.observe(s));
    }
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (io) io.disconnect();
    };
  });

  function openMenu() {
    if (!menuEl || menuEl.open) return;
    menuEl.showModal();
    menuOpen = true;
    lockScroll();
    locked = true;
  }

  // Releases the scroll lock synchronously so the anchor jump that follows a
  // nav click is never swallowed by `html.is-locked`.
  function release() {
    if (locked) {
      unlockScroll();
      locked = false;
    }
  }

  function closeMenu() {
    release();
    menuOpen = false;
    if (menuEl && menuEl.open) menuEl.close();
  }

  function onDialogClose() {
    release();
    menuOpen = false;
    if (menuBtn) menuBtn.focus({ preventScroll: true });
  }

  function onCancel(e) {
    e.preventDefault();
    closeMenu();
  }

  function onBackdrop(e) {
    if (e.target === menuEl) closeMenu();
  }
</script>

<header class={["site-header", stuck && "is-stuck"]}>
  <div class="site-header__inner">
    <a class="brand" href="#top" aria-label="Maru Press, back to top">
      <span class="brand__mark" aria-hidden="true"></span>
      <span class="brand__word">Maru Press</span>
    </a>

    <nav class="site-nav" aria-label="Primary">
      {#each NAV as item (item.id)}
        <a
          href={`#${item.id}`}
          class={active === item.id ? "is-active" : undefined}
          aria-current={active === item.id ? 'location' : undefined}
        >{item.label}</a>
      {/each}
    </nav>

    <button
      class="icon-btn site-header__menu"
      type="button"
      aria-label="Open menu"
      aria-haspopup="dialog"
      aria-expanded={menuOpen}
      onclick={openMenu}
      bind:this={menuBtn}
    >
      <Menu size={22} strokeWidth={1.5} />
    </button>
  </div>
</header>

<dialog
  bind:this={menuEl}
  class="menu-sheet"
  aria-label="Site menu"
  oncancel={onCancel}
  onclose={onDialogClose}
  onclick={onBackdrop}
>
  <div class="menu-sheet__inner">
    <div class="menu-sheet__top">
      <span class="brand" aria-hidden="true">
        <span class="brand__mark"></span>
        <span class="brand__word">Maru Press</span>
      </span>
      <button class="icon-btn menu-sheet__x" type="button" onclick={closeMenu} aria-label="Close menu">
        <X size={22} strokeWidth={1.5} />
      </button>
    </div>
    <nav class="menu-sheet__nav" aria-label="Menu">
      {#each NAV as item (item.id)}
        <a href={`#${item.id}`} class={active === item.id ? "is-active" : undefined} onclick={closeMenu}>{item.label}</a>
      {/each}
    </nav>
    <div class="menu-sheet__foot">
      <p>{SITE.tagline}</p>
      <p class="mono">{SITE.email}</p>
    </div>
  </div>
</dialog>
