"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { catalog } from "@/data/catalog";
import { fmtBytes, streakDays } from "@/lib/format";
import { allProgress, getFavorites, getListened, listDownloads, removeDownload, type Download } from "@/lib/store";
import { usePlayer } from "@/components/PlayerProvider";

export default function Page() {
  const { play } = usePlayer();
  const [dls, setDls] = useState<Download[]>([]);
  const [favs, setFavs] = useState<string[]>([]);
  const [stats, setStats] = useState({ min: 0, done: 0, streak: 0 });

  const load = async () => {
    setDls(await listDownloads());
    setFavs(await getFavorites());
    const [l, p] = [await getListened(), await allProgress()];
    setStats({ min: Math.round(Object.values(l).reduce((a, b) => a + b, 0) / 60), done: Object.values(p).filter((x) => x.done).length, streak: streakDays(l) });
  };
  useEffect(() => {
    let alive = true;
    (async () => {
      const dls = await listDownloads();
      const favs = await getFavorites();
      const [l, p] = [await getListened(), await allProgress()];
      if (!alive) return;
      setDls(dls);
      setFavs(favs);
      setStats({ min: Math.round(Object.values(l).reduce((a, b) => a + b, 0) / 60), done: Object.values(p).filter((x) => x.done).length, streak: streakDays(l) });
    })();
    return () => {
      alive = false;
    };
  }, []);

  const book = (slug: string) => catalog.find((b) => b.slug === slug)!;
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-5 pb-10 pt-28">
      <h1 className="font-serif text-5xl font-bold">Meus downloads e progresso</h1>
      <section aria-label="Estatísticas" className="grid grid-cols-3 gap-3 text-center">
        <p className="rounded-xl bg-card p-3"><strong className="block text-2xl">{stats.min}</strong>min ouvidos</p>
        <p className="rounded-xl bg-card p-3"><strong className="block text-2xl">{stats.done}</strong>obras concluídas</p>
        <p className="rounded-xl bg-card p-3"><strong className="block text-2xl">{stats.streak}</strong>dias seguidos</p>
      </section>
      <section aria-labelledby="dl-h">
        <h2 id="dl-h" className="font-serif text-xl font-bold">Disponíveis offline</h2>
        {dls.length === 0 ? <p className="mt-2 text-muted">Nada baixado ainda. Abra uma obra e toque em “Baixar para offline”.</p> : (
          <ul className="mt-2 space-y-2">
            {dls.map((d) => (
              <li key={d.slug} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-card p-3">
                <Link href={`/obra/${d.slug}`} className="font-medium underline">{d.title}</Link>
                <span className="text-sm text-muted">{d.bytes ? fmtBytes(d.bytes) : "só texto"}</span>
                <span className="flex gap-2">
                  {book(d.slug).audio.summaryMp3Url && (
                    <button className="rounded border border-brand px-3 py-1 text-sm" onClick={() => play(book(d.slug))}>Ouvir</button>
                  )}
                  <button className="rounded border border-brand px-3 py-1 text-sm" onClick={async () => { await removeDownload(d.slug); load(); }}>Excluir</button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section aria-labelledby="fav-h">
        <h2 id="fav-h" className="font-serif text-xl font-bold">Favoritos</h2>
        {favs.length === 0 ? <p className="mt-2 text-muted">Toque no coração de uma obra para favoritar.</p> : (
          <ul className="mt-2 list-disc pl-6">{favs.map((s) => <li key={s}><Link className="underline" href={`/obra/${s}`}>{book(s).title}</Link></li>)}</ul>
        )}
      </section>
    </div>
  );
}
