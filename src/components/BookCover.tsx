import type { Book } from "@/data/types";

/** Iniciais do autor para o medalhão da capa (ex.: Machado de Assis → MA). */
function initials(author: string): string {
  const parts = author.replace(/\(.*?\)/g, "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "✦";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Capa elaborada: lombada, moldura dupla, medalhão com as iniciais do autor,
 * ornamento, título em serifa e faixa de autoria sobre véu escuro para legibilidade.
 */
export function BookCover({ book, large = false }: { book: Book; large?: boolean }) {
  return (
    <div
      role="img"
      aria-label={`Capa de ${book.title}, de ${book.author}`}
      style={{ background: `radial-gradient(120% 90% at 20% 0%, rgba(255,255,255,.28), transparent 55%), linear-gradient(165deg, ${book.coverColor} 0%, ${book.coverColor} 55%, rgba(0,0,0,.38) 130%)` }}
      className={`relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-md p-4 text-white shadow-xl ring-1 ring-black/10 ${large ? "w-64" : "w-full"}`}
    >
      {/* lombada */}
      <span className="pointer-events-none absolute inset-y-0 left-0 w-2 bg-black/25" aria-hidden />
      <span className="pointer-events-none absolute inset-y-0 left-2 w-px bg-white/25" aria-hidden />
      {/* moldura dupla */}
      <span className="pointer-events-none absolute inset-2.5 border border-white/70" aria-hidden />
      <span className="pointer-events-none absolute inset-4 border border-white/25" aria-hidden />

      <span className="relative z-10 flex items-center justify-between gap-2">
        <span className="rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[.2em]">{book.category}</span>
        <span className="rounded-full bg-black/35 px-2 py-1 text-[10px] uppercase tracking-widest text-white/85">{book.origin}</span>
      </span>

      <span className="relative z-10 flex flex-col items-center gap-3 px-1 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/80 font-serif text-lg font-bold tracking-wide" aria-hidden>
          {initials(book.author)}
        </span>
        <span className="text-[11px] tracking-[.35em] text-white/70" aria-hidden>✦</span>
        <span className={`font-serif font-bold leading-[1.02] tracking-tight [text-shadow:0_1px_8px_rgba(0,0,0,.45)] ${large ? "text-4xl" : "text-xl"}`}>{book.coverText}</span>
      </span>

      <span className="relative z-10 flex items-end justify-between gap-2 rounded-md bg-black/40 px-2.5 py-2">
        <span className="text-xs italic leading-tight">{book.author}</span>
        <span className="shrink-0 text-[10px] uppercase tracking-widest text-white/80">{book.originalYear}</span>
      </span>
    </div>
  );
}
