"use client";
import { useEffect, useState } from "react";
import type { Book } from "@/data/types";
import { getProgress, patchProgress } from "@/lib/store";
import { usePlayer } from "./PlayerProvider";

const THEMES = { claro: "bg-white text-black", escuro: "bg-neutral-900 text-neutral-100", sepia: "bg-[#f4ecd8] text-[#4a3b27]" } as const;
type Theme = keyof typeof THEMES;
const SIZES = ["text-base", "text-lg", "text-xl", "text-2xl"];

export function Reader({ book }: { book: Book }) {
  const { play } = usePlayer();
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "escuro";
    const t = localStorage.getItem("reader-theme") as Theme | null;
    return t && t in THEMES ? t : "escuro";
  });
  const [size, setSize] = useState(1);
  const [read, setRead] = useState<string[]>([]);

  useEffect(() => {
    getProgress(book.slug).then((p) => setRead(p.readBlocks));
  }, [book.slug]);

  const mark = async (id: string) => {
    const next = read.includes(id) ? read.filter((r) => r !== id) : [...read, id];
    setRead(next);
    await patchProgress(book.slug, { readBlocks: next, done: next.length === book.summary.length });
  };
  const pct = Math.round((read.length / book.summary.length) * 100);
  const btn = "rounded border border-current px-3 py-1 text-sm";

  return (
    <div className={`rounded-2xl p-5 ${THEMES[theme]}`}>
      <div className="flex flex-wrap items-center gap-2" role="toolbar" aria-label="Opções de leitura">
        {(Object.keys(THEMES) as Theme[]).map((t) => (
          <button key={t} aria-pressed={theme === t} className={btn} onClick={() => { setTheme(t); localStorage.setItem("reader-theme", t); }}>{t === "sepia" ? "Sépia" : t[0].toUpperCase() + t.slice(1)}</button>
        ))}
        <button className={btn} aria-label="Diminuir fonte" onClick={() => setSize(Math.max(0, size - 1))}>A-</button>
        <button className={btn} aria-label="Aumentar fonte" onClick={() => setSize(Math.min(SIZES.length - 1, size + 1))}>A+</button>
      </div>
      <div className="mt-3" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Progresso de leitura">
        <div className="h-2 rounded bg-black/15"><div className="h-2 rounded bg-[#F5C518]" style={{ width: `${pct}%` }} /></div>
        <p className="mt-1 text-xs">{read.length} de {book.summary.length} blocos lidos{pct === 100 && " · obra concluída 🎉"}</p>
      </div>
      <div className={`mt-4 space-y-8 leading-relaxed ${SIZES[size]}`}>
        {book.summary.map((s, i) => (
          <section key={s.id} aria-labelledby={s.id}>
            <h2 id={s.id} className="font-serif text-2xl font-semibold">{i + 1}. {s.title}</h2>
            <p className="mt-2">{s.text}</p>
            <p className="mt-3 border-l-4 border-[#F5C518] bg-black/5 p-3 font-medium">Ideia-chave: {s.keyIdea}</p>
            <div className="mt-2 flex gap-2">
              {book.audio.summaryMp3Url ? (
                <button className={btn} onClick={() => play(book, { block: i })}>Ouvir este bloco</button>
              ) : (
                <button className={btn} disabled title="A narração natural desta obra ainda está sendo preparada">Áudio natural em breve</button>
              )}
              <button className={btn} aria-pressed={read.includes(s.id)} onClick={() => mark(s.id)}>{read.includes(s.id) ? "Lido ✓" : "Marcar como lido"}</button>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
