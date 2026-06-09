import { error } from "@sveltejs/kit";
import autores from "../../../constants/autores";

export function load(dados: any) {
  const autorId = dados.params.id;

  for (let autor of autores) {
    if (autor.id == autorId) {
      return { autor };
    }
  }
  error(404, "Autot não encontrado");
}
