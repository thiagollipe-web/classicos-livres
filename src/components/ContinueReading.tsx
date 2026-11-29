"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { catalog } from "@/data/catalog";
import { allProgress, type Progress } from "@/lib/store";
import { BookCover } from "./BookCover";

/** "Continue de onde parou": últimas obras com leitura ou áudio em andamento (IndexedDB). */
export function ContinueReading() {
  const [items, setItems] = useState<{ slug: string; pct: number; updatedAt: number }[]>([]);
  useEffect(() => {
    allProgress().then((all: Record<string, Progress>) => {
      const list = Object.entries(all)
        .map(([slug, p]) => {
          const b = catalog.find((x) => x.slug === slug);
          if (!b) return null;
          const total = b.summary.length || 1;
          const pct = p.done ? 100 : Math.round(((p.readBlocks.length || 0) / total) * 100);
          if (pct <= 0 && p.audioPos <= 0) return null;
          return { slug, pct: p.done ? 100 : pct, updatedAt: p.updatedAt };
        })
        .filter((x): x is { slug: string; pct: number; updatedAt: number } => x !== null)
        .sort((a, b) => b.updatedAt - a.updatedAt)
        .slice(0, 4);
      setItems(list);
    }).catch(() => setItems([]));
  }, []);
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="continue-h" className="mx-auto max-w-[1500px] px-5 pt-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="continue-h" className="font-serif text-3xl font-bold tracking-tight md:text-4xl">Continue de onde parou</h2>
          <p className="mt-2 text-muted">Seu progresso fica salvo neste aparelho, mesmo offline.</p>
        </div>
        <Link href="/offline" className="chip">Meus downloads e progresso →</Link>
      </div>
      <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ slug, pct }) => {
          const b = catalog.find((x) => x.slug === slug)!;
          return (
            <li key={slug}>
              <Link href={`/obra/${slug}/ler`} className="tilt group block">
                <BookCover book={b} />
                <h3 className="mt-4 font-serif text-xl font-semibold leading-snug">{b.title}</h3>
                <p className="text-sm text-muted">{b.author}</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden>
                  <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
                </div>
                <p className="mt-1 text-xs text-muted">{pct}% lido</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
