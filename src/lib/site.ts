// URL pública do site (GitHub Pages) e prefixo de todas as rotas.
// O site é publicado em https://thiagollipe-web.github.io/classicos-livres,
// por isso todo caminho absoluto precisa do prefixo /classicos-livres.
export const BASE_PATH = "/classicos-livres";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://thiagollipe-web.github.io/classicos-livres";
export const withBase = (p: string) => `${BASE_PATH}${p}`;
