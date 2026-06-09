<script>
  let { texto = "", link = "", children } = $props();
</script>

<li>
  <a
    href={link}
    class="flex items-center gap-2 cursor-pointer px-4 py-1 text-zinc-300 hover:underline hover:text-white hover:bg-white/10 hover:rounded-md"
  >
    {@render children?.()}
    <span>{texto}</span>
  </a>
</li>