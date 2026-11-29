"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import type { Book } from "@/data/types";
import { BookCard } from "./BookCard";
import { sections } from "@/data/sections";

const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function Library({ books, categories, origins }: { books: Book[]; categories: string[]; origins: string[] }) {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [cat, setCat] = useState(params.get("categoria") ?? "");
  const [origin, setOrigin] = useState(params.get("origem") ?? "");
  const [lang, setLang] = useState("");
  const [sort, setSort] = useState("az");
  // ?secao=<id> aplica o filtro da seção (que pode agregar várias categorias/origens),
  // então o número anunciado no link "Ver as N" é o mesmo que a biblioteca entrega.
  const secao = sections.find((s) => s.id === (params.get("secao") ?? ""));

  const list = useMemo(() => {
    const nq = norm(q);
    const out = books.filter((b) =>
      (!secao || secao.filter(b)) && (!cat || b.category === cat) && (!origin || b.origin === origin) && (!lang || b.language === lang) &&
      (!nq || norm(`${b.title} ${b.author} ${b.category} ${b.origin}`).includes(nq)));
    return sort === "az" ? [...out].sort((a, b) => a.title.localeCompare(b.title, "pt")) : out;
  }, [books, q, cat, origin, lang, sort, secao]);

  const field = "rounded-full border border-white/25 bg-card px-4 py-3";
  return (
    <section aria-labelledby="lib-h" className="mx-auto max-w-[1500px] px-5 pb-10 pt-28">
      <h1 id="lib-h" className="font-serif text-5xl font-bold tracking-tight md:text-8xl">Todas as obras</h1>
      <p className="mt-3 max-w-2xl text-muted">Literatura brasileira, russa e internacional, terror, fantasia, mistério e filosofia — {books.length} clássicos em domínio público, grátis e sem cadastro.</p>
      <nav aria-label="Seções" className="mt-6 flex flex-wrap gap-2">
        <Link href="/biblioteca" className={`chip ${!origin && !cat && !secao ? "chip-active" : ""}`}>Todas · {books.length}</Link>
        {sections.map((s) => (
          <Link key={s.id} href={s.href} className="chip">{s.title} · {books.filter(s.filter).length}</Link>
        ))}
      </nav>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <label className="lg:col-span-2"><span className="sr-only">Buscar por título, autor ou categoria</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por título, autor ou categoria" className={`${field} w-full`} /></label>
        <label><span className="sr-only">Origem</span>
          <select value={origin} onChange={(e) => setOrigin(e.target.value)} className={`${field} w-full`}>
            <option value="">Todas as origens</option>{origins.map((o) => <option key={o} value={o}>{o === "Brasil" ? "Literatura brasileira" : o === "Rússia" ? "Literatura russa" : o === "Portugal" ? "Literatura portuguesa" : "Literatura internacional"}</option>)}</select></label>
        <label><span className="sr-only">Categoria</span>
          <select value={cat} onChange={(e) => setCat(e.target.value)} className={`${field} w-full`}>
            <option value="">Todas as categorias</option>{categories.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label><span className="sr-only">Ordenação</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className={`${field} w-full`}>
            <option value="az">A–Z</option><option value="cat">Ordem do catálogo</option></select></label>
      </form>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <label className="text-sm text-muted">Idioma do original
          <select value={lang} onChange={(e) => setLang(e.target.value)} className={`${field} ml-2 py-2 text-sm`}>
            <option value="">Todos</option><option value="pt-BR">Português (BR)</option><option value="pt-PT">Português (PT)</option><option value="en">Inglês</option></select></label>
        <p className="text-sm text-muted" aria-live="polite">{list.length} obra(s)</p>
        {(q || cat || origin || lang || secao) && <Link href="/biblioteca" className="text-sm underline underline-offset-4 hover:text-accent">Limpar filtros</Link>}
      </div>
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
