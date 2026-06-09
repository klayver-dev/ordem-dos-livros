<script>
  import ItemSerie from "../components/serie/ItemSerie.svelte";
  import series from "../constants/series";
</script>

<div class="flex flex-col gap-6">
  {#each series as serie}
    <ItemSerie serie={serie} />
  {/each}
</div>