"use client";
import { useEffect, useState } from "react";
import { Heart, Headphones } from "lucide-react";
import type { Book } from "@/data/types";
import { getFavorites, toggleFavorite } from "@/lib/store";
import { usePlayer } from "./PlayerProvider";

export function ActionButtons({ book }: { book: Book }) {
  const { play } = usePlayer();
  const [fav, setFav] = useState(false);
  useEffect(() => { getFavorites().then((f) => setFav(f.includes(book.slug))); }, [book.slug]);
  return (
    <div className="flex flex-wrap items-center gap-2">
      {book.audio.summaryMp3Url ? (
        <button onClick={() => play(book)} className="flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-black">
          <Headphones size={18} aria-hidden /> Ouvir agora
        </button>
      ) : (
        <button disabled title="A narração natural desta obra ainda está sendo preparada" className="flex cursor-not-allowed items-center gap-2 rounded-full bg-white/20 px-6 py-3 font-semibold text-white/70">
          <Headphones size={18} aria-hidden /> Áudio natural em breve
        </button>
      )}
      <button onClick={async () => setFav((await toggleFavorite(book.slug)).includes(book.slug))} aria-pressed={fav} aria-label={fav ? "Remover dos favoritos" : "Favoritar"} className="rounded-full border border-white p-3 text-white">
        <Heart size={18} fill={fav ? "currentColor" : "none"} />
      </button>
    </div>
  );
}
