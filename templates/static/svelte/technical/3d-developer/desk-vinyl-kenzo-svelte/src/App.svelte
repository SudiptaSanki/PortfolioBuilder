<script>
  import DeskApp from './components/DeskApp.svelte';
  import FallbackPortfolio from './components/FallbackPortfolio.svelte';

  let failed = $state(false);
</script>

{#if failed}
  <FallbackPortfolio />
{:else}
  <DeskApp onFail={() => (failed = true)} />
{/if}
