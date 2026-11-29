import type { Book } from "@/data/types";

export function BookCover({ book, large = false }: { book: Book; large?: boolean }) {
  return (
    <div
      role="img"
      aria-label={`Capa tipográfica de ${book.title}, de ${book.author}`}
      style={{ backgroundColor: book.coverColor }}
      className={`relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-sm p-4 text-white shadow-2xl ${large ? "w-64" : "w-full"}`}
    >
      <span className="pointer-events-none absolute inset-3 border border-accent/70" aria-hidden />
      <span className="relative z-10 text-[10px] uppercase tracking-[.25em] text-accent">{book.category}</span>
      <span className={`relative z-10 font-serif font-bold leading-[.95] tracking-tight ${large ? "text-4xl" : "text-xl"}`}>{book.coverText}</span>
      <span className="relative z-10 text-xs italic opacity-90">{book.author}</span>
    </div>
  );
}
