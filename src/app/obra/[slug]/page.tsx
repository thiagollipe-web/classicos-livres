import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { catalog, getBook } from "@/data/catalog";
import { BookCover } from "@/components/BookCover";
import { ActionButtons } from "@/components/ActionButtons";
import { DownloadMenu } from "@/components/DownloadMenu";

export const generateStaticParams = () => catalog.map((b) => ({ slug: b.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = getBook((await params).slug);
  return b ? { title: b.title, description: b.description, openGraph: { title: b.title, description: b.description, locale: "pt_BR", type: "book" } } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const b = getBook((await params).slug);
  if (!b) notFound();
  const ld = {
    "@context": "https://schema.org",
    "@type": b.audio.summaryMp3Url ? ["Book", "Audiobook"] : "Book",
    name: b.title, author: { "@type": "Person", name: b.author }, inLanguage: b.language,
    datePublished: b.originalYear, description: b.description, license: b.sourceUrl,
    ...(b.audio.summaryMp3Url && { duration: `PT${Math.round(b.audio.durationSeconds / 60)}M`, readBy: { "@type": "Person", name: b.audio.narrator } }),
  };
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <header style={{ backgroundColor: b.coverColor }} className="px-5 pb-16 pt-28 text-white">
        <div className="mx-auto grid max-w-[1500px] items-end gap-10 md:grid-cols-[auto_1fr]">
          <BookCover book={b} large />
          <div>
            <p className="eyebrow text-white/80">{b.category} · {b.originalYear} · {b.language}</p>
            <h1 className="mt-3 font-serif text-5xl font-bold leading-[.92] tracking-tight md:text-8xl">{b.title}</h1>
            <p className="mt-3 text-xl italic">{b.author}</p>
            <p className="mt-4 max-w-xl text-lg text-white/90">{b.description}</p>
            <p className="mt-3 text-sm text-white/80">{b.readingTimeMinutes} min de leitura · {b.listeningTimeMinutes} min de áudio</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <ActionButtons book={b} />
              <Link href={`/obra/${b.slug}/ler`} className="rounded-full border border-white px-5 py-3 font-medium">Ler resumo</Link>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1500px] space-y-20 px-5 py-16">
        <section aria-labelledby="dl-h">
          <h2 id="dl-h" className="font-serif text-3xl font-bold md:text-5xl">Leve com você</h2>
          <p className="mb-5 mt-2 text-muted">PDF e EPUB incluem capa, sumário, capítulos e fonte/licença.</p>
          <DownloadMenu book={b} />
        </section>

        <section aria-labelledby="blocks-h">
          <h2 id="blocks-h" className="font-serif text-3xl font-bold md:text-5xl">Ideias do resumo</h2>
          <ol className="mt-8 border-t border-white/20">
            {b.summary.map((s, i) => (
              <li key={s.id} className="grid gap-2 border-b border-white/20 py-6 md:grid-cols-[6rem_1fr_1fr]">
                <span className="font-serif text-4xl text-accent">{String(i + 1).padStart(2, "0")}</span>
                <strong className="font-serif text-2xl font-semibold">{s.title}</strong>
                <em className="text-muted">{s.keyIdea}</em>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="pd-h" className="rounded-2xl bg-card p-6">
          <h2 id="pd-h" className="font-serif text-2xl font-bold">Prova de domínio público</h2>
          <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-[10rem_1fr]">
            <dt className="font-semibold">Autor</dt><dd>{b.author}</dd>
            <dt className="font-semibold">Falecimento</dt><dd>{b.authorDeathYear ?? "autoria antiga ou incerta"}</dd>
            <dt className="font-semibold">Situação</dt><dd>{b.publicDomainNote}</dd>
            <dt className="font-semibold">Fonte</dt><dd><a className="underline" href={b.sourceUrl} target="_blank" rel="noopener noreferrer">{b.sourceName}</a></dd>
          </dl>
          <p className="mt-3 text-xs text-muted">O resumo em português foi escrito originalmente para este projeto.</p>
        </section>
      </div>
    </article>
  );
}
