import Link from "next/link";
import { Clock, Headphones } from "lucide-react";
import type { Book } from "@/data/types";
import { BookCover } from "./BookCover";

export function BookCard({ book }: { book: Book }) {
  return (
    <Link href={`/obra/${book.slug}`} className="tilt group block">
      <BookCover book={book} />
      <h3 className="mt-4 font-serif text-xl font-semibold leading-snug">{book.title}</h3>
      <p className="text-sm text-muted">{book.author} · {book.origin} · {book.originalYear}</p>
      <p className="mt-2 flex items-center gap-4 text-xs text-muted">
        <span className="flex items-center gap-1"><Clock size={13} aria-hidden /> {book.readingTimeMinutes} min</span>
        <span className="flex items-center gap-1"><Headphones size={13} aria-hidden /> {book.listeningTimeMinutes} min</span>
      </p>
    </Link>
  );
}
