<script>
  import {
    IconBooks,
    IconBrandFacebook,
    IconBrandInstagram,
    IconBrandYoutube,
    IconFriends,
    IconHome,
    IconRss,
    IconSquare1,
    IconSquare2,
    IconSquare3,
    IconUsers,
  } from "@tabler/icons-svelte";
  import Menu from "./Menu.svelte";
  import MenuItem from "./MenuItem.svelte";
</script>

<aside class="flex flex-col self-start border border-zinc-800 p-5 rounded-md w-64 gap-3">
  <Menu titulo="Navegação">
    <MenuItem texto="Início" link="/">
      <IconHome size={20} />
    </MenuItem>
    <MenuItem texto="Personagens" link="/">
      <IconFriends size={20} />
    </MenuItem>
    <MenuItem texto="Autores" link="/autores">
      <IconUsers size={20} />
    </MenuItem>
    <MenuItem texto="Séries" link="/">
      <IconBooks size={20} />
    </MenuItem>
  </Menu>

  <Menu titulo="Principais Autores">
    <MenuItem texto="George R.R Martin" link="/autores/george-r-r-martin">
      <IconSquare1 size={20} />
    </MenuItem>
    <MenuItem texto="J.K. Rowling" link="/autores/j-k-rowling">
      <IconSquare2 size={20} />
    </MenuItem>
    <MenuItem texto="J.R.R Tolkien" link="/autores/j-r-r-tolkien">
      <IconSquare3 size={20} />
    </MenuItem>
  </Menu>

  <Menu titulo="Outras Categorias">
    <MenuItem texto="Últimas Noticias" link="/">
      <IconRss size={20} />
    </MenuItem>
    <MenuItem texto="Séries Populares" link="/">
      <IconBooks size={20} />
    </MenuItem>
    <MenuItem texto="Facebook" link="/autores">
      <IconBrandFacebook size={20} />
    </MenuItem>
    <MenuItem texto="Instagram" link="/">
      <IconBrandInstagram size={20} />
    </MenuItem>
    <MenuItem texto="Youtube" link="/">
      <IconBrandYoutube size={20} />
    </MenuItem>
  </Menu>
</aside>