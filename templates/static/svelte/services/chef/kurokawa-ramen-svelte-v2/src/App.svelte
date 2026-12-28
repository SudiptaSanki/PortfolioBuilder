<script>
  import ScrollRail from './lib/ScrollRail.svelte';
  import Header from './lib/Header.svelte';
  import HeroStage from './lib/HeroStage.svelte';
  import MenuAccordion from './lib/MenuAccordion.svelte';
  import CraftCards from './lib/CraftCards.svelte';
  import Story from './lib/Story.svelte';
  import Visit from './lib/Visit.svelte';
  import Footer from './lib/Footer.svelte';
  import ReserveDialog from './lib/ReserveDialog.svelte';
</script>

<a class="skip-link" href="#menu">Skip to the menu</a>

<ScrollRail />
<Header />

<main id="main">
  <HeroStage />
  <MenuAccordion />
  <CraftCards />
  <Story />
  <Visit />
</main>

<Footer />
<ReserveDialog />
