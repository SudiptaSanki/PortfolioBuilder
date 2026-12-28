<script>
  import Header from './lib/Header.svelte';
  import Hero from './lib/Hero.svelte';
  import MonographStrip from './lib/MonographStrip.svelte';
  import Catalog from './lib/Catalog.svelte';
  import PressNotes from './lib/PressNotes.svelte';
  import Bookshops from './lib/Bookshops.svelte';
  import Inquiry from './lib/Inquiry.svelte';
  import Footer from './lib/Footer.svelte';
  import { prefersReduced } from './lib/motion.js';

  let preset = $state({ nonce: 0, bookId: '', kind: '' });

  // "Order inquiry" in a colophon sheet: close the dialog, preset the form and
  // scroll to it.
  function handleOrder(book) {
    preset = { nonce: preset.nonce + 1, bookId: book.id, kind: 'Trade order' };
    requestAnimationFrame(() => {
      const el = document.getElementById('inquire');
      if (el) el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' });
      setTimeout(
        () => document.getElementById('inq-name')?.focus({ preventScroll: true }),
        prefersReduced() ? 60 : 620
      );
    });
  }
</script>

<span id="top" aria-hidden="true"></span>
<a class="skip-link" href="#main">Skip to content</a>
<Header />

<main id="main" tabindex="-1">
  <Hero />
  <MonographStrip />
  <Catalog onorder={handleOrder} />
  <PressNotes />
  <Bookshops />
  <Inquiry {preset} />
</main>

<Footer />
