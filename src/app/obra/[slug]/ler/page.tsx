import Link from "next/link";
import { Reader } from "@/components/Reader";
import { notFound } from "next/navigation";
import { catalog, getBook } from "@/data/catalog";

export const generateStaticParams = () => catalog.map((b) => ({ slug: b.slug }));

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const b = getBook((await params).slug);
  if (!b) notFound();
  return (
    <div className="mx-auto max-w-2xl space-y-4 px-5 pb-10 pt-28">
      <Link href={`/obra/${b.slug}`} className="text-sm underline">← {b.title}</Link>
      <h1 className="font-serif text-3xl font-bold">{b.title}: resumo</h1>
      <Reader book={b} />
    </div>
  );
}
