import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import { PlayerProvider } from "@/components/PlayerProvider";
import { PlayerBar } from "@/components/PlayerBar";
import { SWRegister } from "@/components/SWRegister";
import { Logo } from "@/components/Logo";
import { AuthProvider } from "@/components/AuthProvider";
import { AuthButton } from "@/components/AuthButton";
import { catalog } from "@/data/catalog";

export const metadata: Metadata = {
  title: { default: "Clássicos Livres", template: "%s · Clássicos Livres" },
  description: "As grandes ideias em 15 minutos: resumos dos clássicos da literatura, da filosofia e das ciências sociais em domínio público, para ler, ouvir e baixar em PDF ou EPUB. Grátis, para sempre.",
};
export const viewport: Viewport = { themeColor: "#FAF6EE" };

const nav = [
  { href: "/biblioteca", label: "Obras" },
  { href: "/biblioteca?origem=Brasil", label: "Brasileira" },
  { href: "/biblioteca?origem=Rússia", label: "Russa" },
  { href: "/biblioteca?secao=filosofia", label: "Filosofia" },
  { href: "/biblioteca?secao=ciencias-sociais", label: "Ciências sociais" },
  { href: "/sobre", label: "Sobre" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen pb-40 md:pb-24">
        <PlayerProvider>
          <AuthProvider>
            <SWRegister />
            <header className="absolute inset-x-0 top-0 z-20">
              <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-5 py-4">
                <Link href="/" aria-label="Clássicos Livres — página inicial"><Logo /></Link>
                <nav aria-label="Principal" className="flex items-center gap-4 overflow-x-auto whitespace-nowrap text-sm [scrollbar-width:none] md:gap-6">
                  {nav.map((n) => <Link key={n.href} href={n.href} className="py-2 underline-offset-8 hover:text-brand hover:underline">{n.label}</Link>)}
                </nav>
                <AuthButton />
              </div>
            </header>
            <main>{children}</main>
            <footer className="bg-dark text-[#faf6ee]">
              <div className="mx-auto max-w-[1500px] px-5 py-16 text-sm">
                <p>Resumos originais · {catalog.length} obras em domínio público · literatura brasileira, russa e internacional, filosofia e ciências sociais · cadastro gratuito, sem anúncios.</p>
                <p className="mt-2 text-white/70">
                  <Link href="/biblioteca?origem=Brasil" className="hover:underline">Brasileira</Link> ·{" "}
                  <Link href="/biblioteca?origem=Rússia" className="hover:underline">Russa</Link> ·{" "}
                  <Link href="/biblioteca?secao=filosofia" className="hover:underline">Filosofia</Link> ·{" "}
                  <Link href="/biblioteca?secao=ciencias-sociais" className="hover:underline">Ciências sociais</Link> ·{" "}
                  <Link href="/sobre" className="hover:underline">Sobre o projeto</Link> ·{" "}
                  <Link href="/privacidade" className="hover:underline">Privacidade</Link>
                </p>
              </div>
            </footer>
            <PlayerBar />
          </AuthProvider>
        </PlayerProvider>
      </body>
    </html>
  );
}
