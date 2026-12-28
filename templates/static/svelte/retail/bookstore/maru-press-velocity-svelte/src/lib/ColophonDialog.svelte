<script>
  import { X } from 'lucide-svelte';
  import { PHOTOS } from '../data/photos.js';
  import { lockScroll, unlockScroll } from './motion.js';

  // Native <dialog> colophon sheet. Receives the selected book (or null) and
  // opens / closes in step with it. Escape, backdrop click and both buttons all
  // funnel through close(); "Order inquiry" hands the title to the inquiry form.
  let { book = null, onclose, onorder } = $props();

  let dialogEl = $state();
  let shown = $state(null);
  let locked = false;

  $effect(() => {
    if (book) shown = book;
  });

  $effect(() => {
    const el = dialogEl;
    if (!el) return;
    if (book) {
      if (!el.open) {
        el.showModal();
        el.scrollTop = 0;
        if (!locked) {
          lockScroll();
          locked = true;
        }
      }
    } else if (el.open) {
      el.close();
    }
  });

  $effect(() => () => release());

  function release() {
    if (locked) {
      unlockScroll();
      locked = false;
    }
  }

  function close() {
    release();
    onclose?.();
  }

  function order() {
    const b = shown;
    if (!b) return;
    release();
    onclose?.();
    onorder?.(b);
  }

  function onCancel(e) {
    e.preventDefault();
    close();
  }

  function onBackdrop(e) {
    if (e.target === dialogEl) close();
  }

  function onDialogClose() {
    release();
  }
</script>

<dialog
  bind:this={dialogEl}
  class="colophon"
  aria-labelledby="colophon-title"
  oncancel={onCancel}
  onclick={onBackdrop}
  onclose={onDialogClose}
>
  {#if shown}
    <div class="colophon__inner">
      <button type="button" class="icon-btn colophon__x" onclick={close} aria-label="Close colophon sheet">
        <X size={20} strokeWidth={1.5} />
      </button>

      <figure class="colophon__cover">
        <span class="imgwrap">
          <img
            src={PHOTOS[shown.photo].src}
            width={PHOTOS[shown.photo].width}
            height={PHOTOS[shown.photo].height}
            alt={shown.alt}
            draggable="false"
          />
        </span>
        <figcaption class="mono">{shown.category}, {shown.year}</figcaption>
      </figure>

      <div class="colophon__body">
        <p class="colophon__kicker mono">Colophon sheet</p>
        <h2 id="colophon-title" class="colophon__title">{shown.title}</h2>
        <p class="colophon__author">{shown.author}</p>
        <p class="colophon__blurb">{shown.blurb}</p>

        <dl class="colophon__specs">
          <div><dt>ISBN</dt><dd class="mono">{shown.isbn}</dd></div>
          <div><dt>Pages</dt><dd class="mono">{shown.pages}</dd></div>
          <div><dt>Format</dt><dd>{shown.format}</dd></div>
          <div><dt>Paper stock</dt><dd>{shown.paper}</dd></div>
          <div><dt>Binding</dt><dd>{shown.binding}</dd></div>
          <div><dt>Print run</dt><dd>{shown.run}</dd></div>
          <div><dt>Edition</dt><dd>{shown.edition}</dd></div>
          <div><dt>Price</dt><dd class="mono">{shown.price}</dd></div>
        </dl>

        <div class="colophon__actions">
          <button type="button" class="btn btn--solid" onclick={order}>Order inquiry</button>
          <button type="button" class="btn btn--ghost" onclick={close}>Back to catalog</button>
        </div>
      </div>
    </div>
  {/if}
</dialog>
