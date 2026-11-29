import type { Book } from "@/data/types";
import { coverImage } from "./cover";

export const fileName = (slug: string, kind: string, ext: string) => `classicos-livres-${slug}-${kind}.${ext}`;

export function summaryText(b: Book): string {
  const head = `${b.title} — ${b.author}\nResumo original do projeto Clássicos Livres\n\n`;
  return head + b.summary.map((s, i) => `${i + 1}. ${s.title}\n${s.text}\nIdeia-chave: ${s.keyIdea}\n`).join("\n");
}

export function saveBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement("a"), { href: url, download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

const M = 20, TEXT_W = 170, BOTTOM = 275;

/** PDF A4: capa, sumário com links e números de página, blocos, fonte/licença, favoritos (outline) e rodapé numerado. */
export async function summaryPdf(b: Book): Promise<Blob> {
  const { jsPDF } = await import("jspdf");
  const cover = await coverImage(b);
  const dataUrl = await new Promise<string>((res) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.readAsDataURL(cover); });
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  doc.setProperties({ title: b.title, author: b.author, subject: "Resumo — Clássicos Livres" });
  doc.setFillColor(b.coverColor); doc.rect(0, 0, 210, 297, "F"); // sem faixa branca sob a capa
  doc.addImage(dataUrl, "JPEG", 0, 8.5, 210, 280);        // página 1: capa
  doc.addPage();                                           // página 2: sumário (preenchida no fim)
  doc.addPage();
  let y = M;
  const write = (txt: string, size: number, bold = false, gap = 2) => {
    doc.setFont("times", bold ? "bold" : "normal"); doc.setFontSize(size);
    for (const line of doc.splitTextToSize(txt, TEXT_W) as string[]) {
      if (y > BOTTOM) { doc.addPage(); y = M; }
      doc.text(line, M, y);
      y += size > 14 ? 9 : 6;
    }
    y += gap;
  };
  const entries: { title: string; page: number }[] = [];
  const mark = (title: string) => { entries.push({ title, page: doc.getNumberOfPages() }); doc.outline.add(null, title, { pageNumber: doc.getNumberOfPages() }); };

  mark("Apresentação");
  write(b.title, 22, true);
  write(`${b.author} · ${b.originalYear} · ${b.category}`, 11);
  write(b.description, 12, false, 4);
  write("Resumo original do projeto Clássicos Livres. Obra em domínio público.", 10, false, 6);
  b.summary.forEach((s, i) => {
    if (y > 230) { doc.addPage(); y = M; }
    mark(`${i + 1}. ${s.title}`);
    write(`${i + 1}. ${s.title}`, 14, true);
    write(s.text, 11);
    write(`Ideia-chave: ${s.keyIdea}`, 11, true, 6);
  });
  doc.addPage(); y = M; mark("Fonte e licença");
  write("Fonte e licença", 14, true);
  write(`Autor: ${b.author}${b.authorDeathYear ? ` (falecido em ${b.authorDeathYear})` : ""}.`, 11);
  write(b.publicDomainNote, 11);
  write(`Fonte da obra integral: ${b.sourceName} — ${b.sourceUrl}`, 11);
  write("O resumo foi escrito originalmente para este projeto.", 11);

  // sumário (página 2) com link e número de página
  doc.setPage(2);
  doc.setFont("times", "bold"); doc.setFontSize(20); doc.text("Sumário", M, M + 4);
  doc.setFont("times", "normal"); doc.setFontSize(12);
  entries.forEach((e, i) => {
    const ty = M + 20 + i * 9;
    doc.text(e.title, M, ty); doc.text(String(e.page), 190, ty, { align: "right" });
    doc.link(M, ty - 5, TEXT_W, 8, { pageNumber: e.page });
  });
  // rodapé
  const total = doc.getNumberOfPages();
  for (let p = 2; p <= total; p++) { doc.setPage(p); doc.setFont("times", "normal"); doc.setFontSize(9); doc.text(`${b.title} · ${p}`, 105, 290, { align: "center" }); }
  return doc.output("blob");
}
