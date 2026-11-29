/** Marca própria do Clássicos Livres: livro aberto com marcador. SVG original. */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect width="48" height="48" rx="12" fill="#0E5A4A" />
      <path d="M24 13c-4.2-3-9.5-3-13.5-1v23c4-2 9.3-2 13.5 1 4.2-3 9.5-3 13.5-1V12c-4-2-9.3-2-13.5 1z" fill="none" stroke="#FAF6EE" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M24 13v23" stroke="#FAF6EE" strokeWidth="2.4" />
      <path d="M33.5 8.5l3.2 8.5-3.2 3.5-3.2-3.5z" fill="#C2410C" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="whitespace-nowrap font-serif text-lg font-bold tracking-tight md:text-xl">
        Clássicos <span className="text-brand">Livres</span>
      </span>
    </span>
  );
}
