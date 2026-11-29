import Link from "next/link";
import { catalog, origins, categories } from "@/data/catalog";
import { sections, sectionBooks } from "@/data/sections";

export const metadata = { title: "Sobre" };
export default function Page() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-5 pb-10 pt-28 text-lg">
      <h1 className="font-serif text-5xl font-bold">Sobre o Clássicos Livres</h1>
      <p>O Clássicos Livres é uma biblioteca gratuita com resumos originais de {catalog.length} clássicos em domínio público, em português do Brasil. Sem cadastro, sem paywall, sem anúncios.</p>
      <p>Cada obra pode ser lida no site, ouvida em áudio e baixada em PDF ou EPUB, com capa e sumário. Os dados ficam no seu aparelho — progresso, favoritos e downloads não saem daqui.</p>
      <h2 className="font-serif text-3xl font-bold">As seções</h2>
      <ul className="space-y-3">
        {sections.map((s) => (
          <li key={s.id} className="stat">
            <Link href={s.href} className="font-serif text-2xl font-semibold hover:text-accent">{s.title} · {sectionBooks(s).length} obras</Link>
            <p className="mt-1 text-base text-muted">{s.subtitle}</p>
          </li>
        ))}
      </ul>
      <h2 className="font-serif text-3xl font-bold">Domínio público, com critério</h2>
      <p>Cada obra mostra autor, ano de falecimento e fonte. Só entram obras de autores falecidos há mais de 70 anos. Quando o texto integral depende de tradução, conferimos a licença na página da fonte antes de afirmar que é livre — o resumo, aqui, é sempre original deste projeto.</p>
      <p className="text-base text-muted">Origens: {origins.join(" · ")} · Gêneros: {categories.join(", ")}.</p>
      <p><Link href="/biblioteca" className="rounded-full bg-accent px-7 py-4 font-semibold text-black transition hover:scale-105 inline-block">Explorar as {catalog.length} obras</Link></p>
    </article>
  );
}
