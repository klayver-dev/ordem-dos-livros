<script>
  let { children, titulo = "" } = $props();
</script>
<div class="flex flex-col gap-3">
  <span class="text-sm font-bold text-white/30">{titulo}</span>
  <ul class="flex flex-col">
    {@render children?.()}
  </ul>
</div>