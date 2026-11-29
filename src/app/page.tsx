import Link from "next/link";
import { catalog } from "@/data/catalog";
import { sections, sectionBooks } from "@/data/sections";
import { BookCover } from "@/components/BookCover";
import { ContinueReading } from "@/components/ContinueReading";
import { InstallPWAButton } from "@/components/InstallPWAButton";
import { Reveal } from "@/components/Reveal";

export default function Home() {
  const marquee = [...catalog, ...catalog];
  const destaques = catalog.slice(0, 12);
  const heroBooks = [catalog[0], catalog.find((b) => b.slug === "a-republica") ?? catalog[1], catalog.find((b) => b.slug === "manifesto-comunista") ?? catalog[2]];
  const authors = new Set(catalog.map((b) => b.author)).size;
  const genres = new Set(catalog.map((b) => b.category)).size;
  return (
    <>
      <section className="hero px-5 pb-16 pt-28 md:pt-32">
        <div className="mx-auto grid max-w-[1500px] items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="eyebrow">Resumos em 15 minutos · grátis, para sempre</p>
            <h1 className="display mt-5">
              As grandes ideias,<br />em <em className="text-accent">15 minutos.</em>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted">
              Os clássicos da literatura, da filosofia e das ciências sociais, resumidos em português para ler, ouvir e levar no bolso. Sem cadastro, sem anúncios.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/biblioteca" className="rounded-full bg-accent px-7 py-4 font-semibold text-white transition hover:scale-105">Começar a ler</Link>
              <InstallPWAButton />
            </div>
            <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              <span><strong className="font-serif text-xl text-foreground">{catalog.length}</strong> obras resumidas</span>
              <span><strong className="font-serif text-xl text-foreground">{authors}</strong> autores</span>
              <span><strong className="font-serif text-xl text-foreground">{genres}</strong> gêneros</span>
            </p>
          </div>
          <div className="relative mx-auto flex items-end justify-center gap-4 py-6" aria-hidden>
            <div className="w-36 -rotate-6 md:w-44"><BookCover book={heroBooks[0]} /></div>
            <div className="z-10 w-44 -translate-y-4 md:w-56"><BookCover book={heroBooks[1]} /></div>
            <div className="w-36 rotate-6 md:w-44"><BookCover book={heroBooks[2]} /></div>
          </div>
        </div>
      </section>

      <section aria-labelledby="interesses" className="mx-auto max-w-[1500px] px-5 py-14">
        <h2 id="interesses" className="font-serif text-3xl font-bold tracking-tight md:text-4xl">O que você quer aprender hoje?</h2>
        <p className="mt-2 text-muted">Escolha um tema e comece por ele.</p>
        <nav aria-label="Interesses" className="mt-6 flex flex-wrap gap-2">
          {sections.map((s) => (
            <Link key={s.id} href={s.href} className="chip">{s.title} · {sectionBooks(s).length}</Link>
          ))}
        </nav>
      </section>

      <ContinueReading />

      <div className="mt-16 overflow-hidden border-y border-line py-5" aria-hidden>
        <div className="marquee font-serif text-3xl italic text-muted">
          {marquee.map((b, i) => <span key={i} className="px-6">{b.title} <span className="text-accent">✦</span></span>)}
        </div>
      </div>

      <section className="mx-auto max-w-[1500px] px-5 py-20">
        <Reveal><p className="eyebrow">Manifesto</p></Reveal>
        <Reveal delay={100}><p className="mt-6 max-w-5xl font-serif text-4xl leading-[1.1] tracking-tight md:text-6xl">
          O que sobrevive a séculos merece ser <em className="text-brand">fácil de ler</em>. Resumos originais, fontes à vista, nenhuma obra com direitos vigentes.</p></Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="stat"><p className="font-serif text-5xl font-bold text-brand">{catalog.length}</p><p className="mt-1 text-sm text-muted">obras resumidas</p></div>
          <div className="stat"><p className="font-serif text-5xl font-bold text-brand">{authors}</p><p className="mt-1 text-sm text-muted">autores em domínio público</p></div>
          <div className="stat"><p className="font-serif text-5xl font-bold text-brand">{genres}</p><p className="mt-1 text-sm text-muted">gêneros, do terror à filosofia</p></div>
        </div>
      </section>

      <section aria-labelledby="destaques" className="py-10">
        <div className="mx-auto flex max-w-[1500px] items-end justify-between px-5">
          <h2 id="destaques" className="font-serif text-4xl font-bold tracking-tight md:text-6xl">Para começar</h2>
          <Link href="/biblioteca" className="eyebrow hover:text-brand">ver todas →</Link>
        </div>
        <ul className="shelf mt-10 flex gap-6 overflow-x-auto px-5 pb-10">
          {destaques.map((b) => (
            <li key={b.id} className="w-56 shrink-0 md:w-64">
              <Link href={`/obra/${b.slug}`} className="tilt block" aria-label={`${b.title}, ${b.author}`}><BookCover book={b} /></Link>
            </li>
          ))}
        </ul>
      </section>

      {sections.map((s) => {
        const books = sectionBooks(s);
        if (books.length === 0) return null;
        return (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="mx-auto max-w-[1500px] scroll-mt-24 px-5 py-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 id={`${s.id}-h`} className="font-serif text-4xl font-bold tracking-tight md:text-5xl">{s.title}</h2>
                <p className="mt-3 max-w-2xl text-muted">{s.subtitle}</p>
              </div>
              <Link href={s.href} className="chip">Ver as {books.length} →</Link>
            </div>
            <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
              {books.slice(0, 6).map((b) => (
                <li key={b.id}>
                  <Link href={`/obra/${b.slug}`} className="tilt group block">
                    <BookCover book={b} />
                    <h3 className="mt-4 font-serif text-xl font-semibold leading-snug">{b.title}</h3>
                    <p className="text-sm text-muted">{b.author} · {b.originalYear}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <section aria-labelledby="indice" className="mx-auto max-w-[1500px] px-5 py-24">
        <h2 id="indice" className="eyebrow mb-6">Índice completo · {catalog.length} obras</h2>
        <ol className="border-t border-line">
          {catalog.map((b, i) => (
            <li key={b.id} className="border-b border-line">
              <Link href={`/obra/${b.slug}`} style={{ "--rowc": b.coverColor } as React.CSSProperties} className="row flex items-baseline gap-4 px-2 py-5 md:gap-8">
                <span className="w-8 text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 font-serif text-2xl font-semibold tracking-tight md:text-5xl">{b.title}</span>
                <span className="hidden text-sm md:block">{b.author}</span>
                <span className="hidden w-24 text-right text-sm text-muted md:block">{b.originalYear}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="dl" className="bg-dark py-24 text-[#faf6ee]">
        <div className="mx-auto grid max-w-[1500px] gap-12 px-5 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.22em] text-white/70">Leve com você</p>
            <h2 id="dl" className="mt-4 font-serif text-5xl font-bold leading-[.95] tracking-tight md:text-7xl">PDF e EPUB com capa e sumário.</h2>
            <p className="mt-6 max-w-md text-lg text-white/80">Cada resumo vira um livro de verdade: capa, sumário navegável, capítulos e página de fonte e licença. Abra no Kindle, Apple Books, Kobo ou imprima.</p>
            <Link href="/biblioteca" className="mt-8 inline-block rounded-full bg-accent px-7 py-4 font-semibold text-white transition hover:scale-105">Escolher uma obra</Link>
          </div>
          <Reveal className="flex items-center justify-center gap-6">
            <div className="w-40 -rotate-6 md:w-52"><BookCover book={catalog[0]} /></div>
            <div className="w-40 rotate-3 rounded-sm bg-white p-4 text-xs text-foreground shadow-2xl md:w-52" aria-hidden>
              <p className="font-serif text-base font-bold">Sumário</p>
              {catalog[0].summary.map((s, i) => <p key={s.id} className="mt-2 flex justify-between border-b border-black/20 pb-1"><span className="truncate pr-2">{i + 1}. {s.title}</span><span>{i + 3}</span></p>)}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
