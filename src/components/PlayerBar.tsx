"use client";
import { Pause, Play, RotateCcw, RotateCw, Moon } from "lucide-react";
import { usePlayer } from "./PlayerProvider";
import { fmtTime } from "@/lib/format";

const RATES = [0.75, 1, 1.25, 1.5, 1.75, 2];
const SLEEP = [5, 10, 15, 30, 60];

export function PlayerBar() {
  const p = usePlayer();
  if (!p.book) return null;
  const { book } = p;
  const speech = p.mode === "speech";
  const sel = "rounded border border-white/40 bg-green px-1 py-1 text-xs text-white";
  return (
    <section aria-label="Player de áudio" className="fixed inset-x-0 bottom-14 z-30 bg-green px-3 py-2 text-white shadow-2xl md:bottom-0">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1 basis-40">
          <p className="truncate text-sm font-semibold">{book.title}</p>
          <p className="truncate text-xs opacity-80">
            {speech ? "Voz do seu aparelho" : `Voz Neural · ${book.audio.narrator}`}
            {p.sleepLeft !== null && ` · dorme em ${fmtTime(p.sleepLeft)}`}{p.sleepEnd && " · dorme no fim do bloco"}
          </p>
        </div>
        <button onClick={() => p.skip(-15)} aria-label={speech ? "Bloco anterior" : "Voltar 15 segundos"} className="p-2"><RotateCcw size={20} /></button>
        <button onClick={p.toggle} aria-label={p.playing ? "Pausar" : "Tocar"} className="rounded-full bg-accent p-3 text-black">{p.playing ? <Pause size={22} /> : <Play size={22} />}</button>
        <button onClick={() => p.skip(15)} aria-label={speech ? "Próximo bloco" : "Avançar 15 segundos"} className="p-2"><RotateCw size={20} /></button>
        <label className="flex flex-1 basis-48 items-center gap-2 text-xs">
          <span>{fmtTime(p.pos)}</span>
          <input type="range" min={0} max={Math.max(1, p.dur)} value={Math.min(p.pos, p.dur || 1)} onChange={(e) => p.seek(Number(e.target.value))} aria-label="Progresso do áudio" className="w-full accent-[#F5C518]" />
          <span>{fmtTime(p.dur)}</span>
        </label>
        <label className="text-xs">Velocidade <select aria-label="Velocidade" value={p.rate} onChange={(e) => p.setRate(Number(e.target.value))} className={sel}>{RATES.map((r) => <option key={r} value={r}>{r}x</option>)}</select></label>
        <label className="flex items-center gap-1 text-xs"><Moon size={14} aria-hidden />
          <select aria-label="Timer de sono" defaultValue="" onChange={(e) => p.setSleep(e.target.value === "" ? null : e.target.value === "end" ? "end" : Number(e.target.value))} className={sel}>
            <option value="">Sono: off</option>{SLEEP.map((m) => <option key={m} value={m}>{m} min</option>)}<option value="end">Fim do bloco</option>
          </select></label>
        {book.audio.summaryMp3Url && (
          <button onClick={() => p.play(book, { mode: speech ? "mp3" : "speech" })} className="rounded border border-white/40 px-2 py-1 text-xs">
            {speech ? "Usar voz neural" : "Usar voz do aparelho"}
          </button>
        )}
        {!p.playing && p.pos === 0 && p.next && <button onClick={() => p.play(p.next!)} className="text-xs underline">Próximo: {p.next.title}</button>}
      </div>
    </section>
  );
}
