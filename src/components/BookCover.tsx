import type { Book } from "@/data/types";

export function BookCover({ book, large = false }: { book: Book; large?: boolean }) {
  return (
    <div
      role="img"
      aria-label={`Capa tipográfica de ${book.title}, de ${book.author}`}
      style={{ background: `linear-gradient(160deg, ${book.coverColor} 0%, #0c0e0d 130%)` }}
      className={`relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-md p-4 text-white shadow-2xl ring-1 ring-white/10 ${large ? "w-64" : "w-full"}`}
    >
      <span className="pointer-events-none absolute inset-3 border border-accent/70" aria-hidden />
      <span className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full border border-white/15" aria-hidden />
      <span className="relative z-10 flex items-center justify-between gap-2 text-[10px] uppercase tracking-[.25em] text-accent">
        <span>{book.category}</span><span className="text-white/70 normal-case tracking-normal">{book.origin}</span>
      </span>
      <span className={`relative z-10 font-serif font-bold leading-[.95] tracking-tight ${large ? "text-4xl" : "text-xl"}`}>{book.coverText}</span>
      <span className="relative z-10 flex items-end justify-between gap-2">
        <span className="text-xs italic opacity-90">{book.author}</span>
        <span className="shrink-0 text-[10px] uppercase tracking-widest opacity-70">{book.originalYear}</span>
      </span>
    </div>
  );
}
