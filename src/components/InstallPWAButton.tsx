"use client";
import { useEffect, useState } from "react";

type BIP = Event & { prompt: () => Promise<void> };

export function InstallPWAButton() {
  const [evt, setEvt] = useState<BIP | null>(null);
  const [ios, setIos] = useState(false);
  const [help, setHelp] = useState(false);
  useEffect(() => {
    const h = (e: Event) => { e.preventDefault(); setEvt(e as BIP); };
    window.addEventListener("beforeinstallprompt", h);
    setIos(/iphone|ipad|ipod/i.test(navigator.userAgent) && !window.matchMedia("(display-mode: standalone)").matches);
    return () => window.removeEventListener("beforeinstallprompt", h);
  }, []);
  if (!evt && !ios) return null;
  return (
    <div>
      <button className="rounded-full border border-accent px-6 py-4 text-accent font-semibold" onClick={() => (evt ? evt.prompt() : setHelp(!help))}>Instalar o app</button>
      {help && <p className="mt-2 text-sm">No iPhone: toque em Compartilhar e depois em “Adicionar à Tela de Início”.</p>}
    </div>
  );
}
