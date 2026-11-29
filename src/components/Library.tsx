"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Book } from "@/data/types";
import { BookCard } from "./BookCard";

const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function Library({ books, categories }: { books: Book[]; categories: string[] }) {
  const [q, setQ] = useState(useSearchParams().get("q") ?? "");
  const [cat, setCat] = useState("");
  const [lang, setLang] = useState("");
  const [sort, setSort] = useState("az");

  const list = useMemo(() => {
    const nq = norm(q);
    const out = books.filter((b) =>
      (!cat || b.category === cat) && (!lang || b.language === lang) &&
      (!nq || norm(`${b.title} ${b.author} ${b.category}`).includes(nq)));
    return sort === "az" ? [...out].sort((a, b) => a.title.localeCompare(b.title, "pt")) : out;
  }, [books, q, cat, lang, sort]);

  const field = "rounded-full border border-white/25 bg-card px-4 py-3";
  return (
    <section aria-labelledby="lib-h" className="mx-auto max-w-[1500px] px-5 pb-10 pt-28">
      <h1 id="lib-h" className="font-serif text-5xl font-bold tracking-tight md:text-8xl">Todas as obras</h1>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="mt-4 grid gap-3 sm:grid-cols-4">
        <label className="sm:col-span-4"><span className="sr-only">Buscar por título, autor ou categoria</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por título, autor ou categoria" className={`${field} w-full`} /></label>
        <label><span className="sr-only">Categoria</span>
          <select value={cat} onChange={(e) => setCat(e.target.value)} className={`${field} w-full`}>
            <option value="">Todas as categorias</option>{categories.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label><span className="sr-only">Idioma</span>
          <select value={lang} onChange={(e) => setLang(e.target.value)} className={`${field} w-full`}>
            <option value="">Todos os idiomas</option><option value="pt-BR">Português (BR)</option><option value="pt-PT">Português (PT)</option><option value="en">Inglês</option></select></label>
        <label><span className="sr-only">Ordenação</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className={`${field} w-full`}>
            <option value="az">A–Z</option><option value="cat">Ordem do catálogo</option></select></label>
      </form>
      <p className="mt-3 text-sm text-muted" aria-live="polite">{list.length} obra(s)</p>
      {list.length === 0 ? (
        <p className="mt-10 text-center text-muted">Nenhum clássico encontrado. Tente outro nome ou limpe os filtros.</p>
      ) : (
        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          {list.map((b) => <li key={b.id}><BookCard book={b} /></li>)}
        </ul>
      )}
    </section>
  );
}
