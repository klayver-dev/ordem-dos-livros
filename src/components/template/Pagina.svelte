<script>
  import AreaLateral from "./AreaLateral.svelte";
  import Cabecalho from "./Cabecalho.svelte";
  import Footer from "./Footer.svelte";

  const { children } = $props();
</script>

<div class="flex flex-col min-h-screen bg-black text-white">
  <Cabecalho />
  <div class="flex-1 flex gap-5 max-w-6xl mx-auto w-full p-4">
    <main class="flex-1">
      {@render children?.()}
    </main>
    <AreaLateral />
  </div>
  <Footer />
</div>