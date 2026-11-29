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

/** Capa tipográfica original (sem arte protegida), desenhada em canvas. Usada no PDF e no EPUB. */
export async function coverImage(b: Book, type: "image/jpeg" | "image/png" = "image/jpeg"): Promise<Blob> {
  const c = Object.assign(document.createElement("canvas"), { width: COVER_W, height: COVER_H });
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = b.coverColor; ctx.fillRect(0, 0, COVER_W, COVER_H);
  const g = ctx.createLinearGradient(0, 0, 0, COVER_H);
  g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.45)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, COVER_W, COVER_H);
  ctx.strokeStyle = "#F5C518"; ctx.lineWidth = 6; ctx.strokeRect(70, 70, COVER_W - 140, COVER_H - 140);
  ctx.fillStyle = "#F5C518"; ctx.font = "600 44px Georgia, serif"; ctx.textBaseline = "alphabetic";
  ctx.fillText(b.category.toUpperCase(), 130, 190);
  ctx.fillStyle = "#fff"; ctx.font = "700 130px Georgia, serif";
  const lines = wrap(ctx, b.title, COVER_W - 260);
  lines.forEach((l, i) => ctx.fillText(l, 130, 520 + i * 150));
  ctx.font = "italic 56px Georgia, serif";
  ctx.fillText(b.author, 130, 520 + lines.length * 150 + 40);
  ctx.font = "34px Georgia, serif"; ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.fillText("Resumo em português · Clássicos Livres", 130, COVER_H - 150);
  ctx.fillText("Obra em domínio público", 130, COVER_H - 100);
  return new Promise((res, rej) => c.toBlob((bl) => (bl ? res(bl) : rej(new Error("capa"))), type, 0.9));
}
