import type { Book } from "@/data/types";

export const COVER_W = 1200;
export const COVER_H = 1600;

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const w of text.split(" ")) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t;
  }
  return line ? [...lines, line] : lines;
}

function initials(author: string): string {
  const parts = author.replace(/\(.*?\)/g, "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "✦";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/** Capa elaborada original (sem arte protegida), desenhada em canvas. Usada no PDF e no EPUB. */
export async function coverImage(b: Book, type: "image/jpeg" | "image/png" = "image/jpeg"): Promise<Blob> {
  const c = Object.assign(document.createElement("canvas"), { width: COVER_W, height: COVER_H });
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = b.coverColor; ctx.fillRect(0, 0, COVER_W, COVER_H);
  const g = ctx.createLinearGradient(0, 0, 0, COVER_H);
  g.addColorStop(0, "rgba(255,255,255,0.14)"); g.addColorStop(0.55, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.45)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, COVER_W, COVER_H);
  // lombada
  ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(0, 0, 28, COVER_H);
  ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.fillRect(28, 0, 3, COVER_H);
  // moldura dupla
  ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 5; ctx.strokeRect(70, 70, COVER_W - 140, COVER_H - 140);
  ctx.strokeStyle = "rgba(255,255,255,0.3)"; ctx.lineWidth = 2; ctx.strokeRect(95, 95, COVER_W - 190, COVER_H - 190);
  // categoria sobre véu escuro
  ctx.fillStyle = "rgba(0,0,0,0.45)";
  const cat = b.category.toUpperCase();
  ctx.font = "600 44px Georgia, serif";
  const catW = ctx.measureText(cat).width;
  ctx.beginPath(); ctx.roundRect(130, 130, catW + 60, 72, 36); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.textBaseline = "alphabetic";
  ctx.fillText(cat, 160, 180);
  // medalhão com as iniciais do autor
  ctx.beginPath(); ctx.arc(COVER_W / 2, 560, 110, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = "#fff"; ctx.font = "700 84px Georgia, serif"; ctx.textAlign = "center";
  ctx.fillText(initials(b.author), COVER_W / 2, 588);
  ctx.font = "44px Georgia, serif"; ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.fillText("✦", COVER_W / 2, 740);
  // título
  ctx.textAlign = "left"; ctx.fillStyle = "#fff"; ctx.font = "700 130px Georgia, serif";
  const lines = wrap(ctx, b.title, COVER_W - 260);
  lines.forEach((l, i) => ctx.fillText(l, 130, 900 + i * 150));
  ctx.font = "italic 56px Georgia, serif";
  ctx.fillText(b.author, 130, 900 + lines.length * 150 + 40);
  ctx.font = "34px Georgia, serif"; ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.fillText("Resumo em português · Clássicos Livres", 130, COVER_H - 150);
  ctx.fillText("Obra em domínio público", 130, COVER_H - 100);
  return new Promise((res, rej) => c.toBlob((bl) => (bl ? res(bl) : rej(new Error("capa"))), type, 0.9));
}
