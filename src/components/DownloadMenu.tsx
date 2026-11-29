"use client";
import { useEffect, useState } from "react";
import { Download, FileText, Headphones, WifiOff, Trash2 } from "lucide-react";
import type { Book } from "@/data/types";
import { buildEpub } from "@/lib/epub";
import { fileName, saveBlob, summaryPdf, summaryText } from "@/lib/export";
import { fmtBytes } from "@/lib/format";
import { getDownload, removeDownload, saveDownload } from "@/lib/store";
import { withBase } from "@/lib/site";
import { useAuth } from "./AuthProvider";

const btn = "flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-sm font-medium transition hover:border-accent hover:text-accent";

export function DownloadMenu({ book }: { book: Book }) {
  const { user, openAuth } = useAuth();
  const [size, setSize] = useState<number | null>(null);
  const [offline, setOffline] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const mp3 = book.audio.summaryMp3Url;

  // Downloads (PDF, EPUB, TXT e offline) pedem a conta gratuita; a leitura e o áudio continuam abertos.
  function requireAuth(fn: () => void | Promise<void>) {
    return () => {
      if (!user) {
        setMsg("Entre com sua conta gratuita para baixar.");
        openAuth();
        return;
      }
      void fn();
    };
  }

  useEffect(() => {
    getDownload(book.slug).then((d) => setOffline(!!d));
    if (mp3) fetch(mp3, { method: "HEAD" }).then((r) => setSize(Number(r.headers.get("content-length")) || null)).catch(() => {});
  }, [book.slug, mp3]);

  async function saveOffline() {
    setBusy(true); setMsg("");
    try {
      let blob: Blob | undefined;
      if (mp3) {
        const r = await fetch(mp3);
        if (!r.ok) throw new Error("falha ao baixar o áudio");
        blob = await r.blob();
      }
      // páginas entram no cache do service worker ao serem buscadas
      await Promise.all([withBase(`/obra/${book.slug}`), withBase(`/obra/${book.slug}/ler`)].map((u) => fetch(u)));
      await saveDownload({ slug: book.slug, title: book.title, mp3: blob, bytes: blob?.size ?? 0 });
      setOffline(true); setMsg("Disponível offline.");
    } catch (e) {
      setMsg(`Não foi possível baixar: ${e instanceof Error ? e.message : "erro"}`);
    } finally { setBusy(false); }
  }
  async function removeOffline() { await removeDownload(book.slug); setOffline(false); setMsg("Download removido."); }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {mp3 && <a href={mp3} download={fileName(book.slug, "resumo", "mp3")} className={btn}><Headphones size={16} aria-hidden />MP3{size ? ` (${fmtBytes(size)})` : ""}</a>}
        <button className={btn} onClick={requireAuth(async () => saveBlob(await summaryPdf(book), fileName(book.slug, "resumo", "pdf")))}><FileText size={16} aria-hidden />Resumo em PDF</button>
        <button className={btn} onClick={requireAuth(async () => saveBlob(await buildEpub(book), fileName(book.slug, "resumo", "epub")))}><FileText size={16} aria-hidden />Resumo em EPUB</button>
        <button className={btn} onClick={requireAuth(() => saveBlob(new Blob([summaryText(book)], { type: "text/plain;charset=utf-8" }), fileName(book.slug, "resumo", "txt")))}><Download size={16} aria-hidden />Resumo em TXT</button>
        {book.fullTextUrl && <a className={btn} href={book.fullTextUrl} target="_blank" rel="noopener noreferrer">Obra integral (fonte)</a>}
        {offline
          ? <button className={btn} onClick={removeOffline}><Trash2 size={16} aria-hidden />Remover offline</button>
          : <button className={btn} disabled={busy} onClick={requireAuth(saveOffline)}><WifiOff size={16} aria-hidden />{busy ? "Baixando…" : "Baixar para offline"}</button>}
      </div>
      <p className="text-sm" role="status">{offline && !msg ? "Disponível offline." : msg}</p>
      {!user && <p className="text-sm text-muted">Os downloads em PDF, EPUB e TXT e o modo offline são liberados para quem tem a conta gratuita.</p>}
    </div>
  );
}
