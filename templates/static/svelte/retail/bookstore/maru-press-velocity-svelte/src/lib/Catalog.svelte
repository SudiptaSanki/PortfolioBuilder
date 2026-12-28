<script>
  import { BOOKS, CATEGORIES } from '../data/books.js';
  import { PHOTOS } from '../data/photos.js';
  import { wipeIn, reveal, finePointer, prefersReduced } from './motion.js';
  import ColophonDialog from './ColophonDialog.svelte';

  let { onorder } = $props();

  let filter = $state('All');
  let selectedId = $state(null);
  let selected = $derived(selectedId ? BOOKS.find((b) => b.id === selectedId) || null : null);
  let visible = $derived(filter === 'All' ? BOOKS : BOOKS.filter((b) => b.category === filter));

  const countOf = (cat) => (cat === 'All' ? BOOKS.length : BOOKS.filter((b) => b.category === cat).length);

  function setFilter(cat) {
    if (filter === cat) return;
    filter = cat;
  }

  function openBook(book) {
    selectedId = book.id;
  }

  function closeDialog() {
    selectedId = null;
  }

  // Subtle pointer tilt on fine pointers (CSS vars, no state).
  function tilt(e) {
    if (!finePointer() || prefersReduced()) return;
    const card = e.currentTarget.closest('.book');
    if (!card) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    card.style.setProperty('--ry', `${(px * 4).toFixed(2)}deg`);
    card.style.setProperty('--rx', `${(-py * 3).toFixed(2)}deg`);
  }

  function untilt(e) {
    const card = e.currentTarget.closest('.book');
    if (!card) return;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  }
</script>

<section class="section catalog" id="catalog" aria-labelledby="catalog-title">
  <div class="wrap">
    <header class="sec-head">
      <h2 id="catalog-title" class="sec-title" {@attach wipeIn()}>Catalog</h2>
      <p class="sec-intro" {@attach reveal({ delay: 70 })}>
        Six monographs in print. Each copy is numbered, sewn and cased by hand in our Tokyo workshop.
        Open any cover for its colophon sheet.
      </p>
    </header>

    <div class="catalog__bar">
      <div class="chips" role="group" aria-label="Filter the catalog by subject">
        {#each CATEGORIES as cat (cat)}
          <button
            type="button"
            class={["chip", filter === cat && "is-active"]}
            aria-pressed={filter === cat}
            onclick={() => setFilter(cat)}
          >
            {cat}<span class="chip__n" aria-hidden="true">{countOf(cat)}</span>
          </button>
        {/each}
      </div>
      <p class="catalog__count mono" aria-live="polite">{filter === 'All' ? `${visible.length} titles` : `${visible.length} of ${BOOKS.length} titles`}</p>
    </div>

    {#key filter}
      <ul class="books" role="list">
        {#each visible as book, i (book.id)}
          <li class="book" style={`--i:${i}`}>
            <button
              type="button"
              class="book__open"
              aria-haspopup="dialog"
              aria-label={`Open colophon for ${book.title} by ${book.author}`}
              onclick={() => openBook(book)}
              onpointermove={tilt}
              onpointerleave={untilt}
            >
              <span class="book__cover">
                <img
                  src={PHOTOS[book.photo].src}
                  width={PHOTOS[book.photo].width}
                  height={PHOTOS[book.photo].height}
                  alt=""
                  draggable="false"
                />
                <span class="book__slip" aria-hidden="true">
                  <span class="book__slip-top">{book.edition}</span>
                  <span class="book__slip-row">{book.run}</span>
                  <span class="book__slip-row">{book.binding}</span>
                  <span class="book__slip-price">{book.price}</span>
                </span>
              </span>
              <span class="book__meta">
                <span class="book__cat">{book.category}</span>
                <span class="book__title">{book.title}</span>
                <span class="book__by">{book.author}, {book.year}</span>
              </span>
            </button>
          </li>
        {/each}
      </ul>
    {/key}
  </div>
</section>

<ColophonDialog book={selected} onclose={closeDialog} {onorder} />
