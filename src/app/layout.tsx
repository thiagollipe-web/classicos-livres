import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import { PlayerProvider } from "@/components/PlayerProvider";
import { PlayerBar } from "@/components/PlayerBar";
import { SWRegister } from "@/components/SWRegister";

export const metadata: Metadata = {
  title: { default: "Clássicos Livres", template: "%s · Clássicos Livres" },
  description: "Resumos dos grandes clássicos em domínio público, para ler, ouvir e baixar em PDF ou EPUB. Grátis, para sempre.",
};
export const viewport: Viewport = { themeColor: "#0C0E0D" };

const nav = [
  { href: "/biblioteca", label: "Obras" },
  { href: "/offline", label: "Downloads" },
  { href: "/sobre", label: "Sobre" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen pb-40 md:pb-24">
        <PlayerProvider>
          <SWRegister />
          <header className="absolute inset-x-0 top-0 z-20">
            <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-5">
              <Link href="/" className="whitespace-nowrap font-serif text-base font-bold tracking-tight md:text-lg">Clássicos<span className="text-accent">.</span>Livres</Link>
              <nav aria-label="Principal" className="flex gap-4 whitespace-nowrap text-sm md:gap-6">
                {nav.map((n) => <Link key={n.href} href={n.href} className="underline-offset-8 hover:underline">{n.label}</Link>)}
              </nav>
            </div>
          </header>
          <main>{children}</main>
          <footer className="mx-auto max-w-[1500px] px-5 py-16 text-sm text-muted">
            <p>Resumos originais · obras em domínio público · sem cadastro, sem anúncios.</p>
          </footer>
          <PlayerBar />
        </PlayerProvider>
      </body>
    </html>
  );
}
