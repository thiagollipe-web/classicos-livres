import type { Book } from "@/data/types";
import { coverImage } from "./cover";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const NS = 'xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="pt-BR" lang="pt-BR"';
const page = (title: string, body: string, extra = "") =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE html>\n<html ${NS}><head><meta charset="utf-8"/><title>${esc(title)}</title><link rel="stylesheet" type="text/css" href="style.css"/></head><body${extra}>${body}</body></html>`;

const CSS = `body{font-family:Georgia,serif;line-height:1.6;margin:5%}h1,h2{font-family:Georgia,serif;line-height:1.2}
h1{font-size:1.8em}h2{font-size:1.35em;margin-top:1.5em}p{text-align:justify;margin:.8em 0}
.key{border-left:4px solid #F5C518;padding-left:.8em;font-weight:bold}.meta{color:#555;font-style:italic}
.cover{text-align:center;margin:0;padding:0}.cover img{max-width:100%;height:auto}`;

/** EPUB 3 com capa (JPEG), sumário navegável (nav + NCX), um capítulo por bloco e página de fonte/licença. */
export async function buildEpub(b: Book): Promise<Blob> {
  const { default: JSZip } = await import("jszip");
  const zip = new JSZip();
  const id = `urn:classicos-livres:${b.slug}`;
  zip.file("mimetype", "application/epub+zip", { compression: "STORE" }); // precisa ser o primeiro e sem compressão
  zip.file("META-INF/container.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>`);
  const o = zip.folder("OEBPS")!;
  o.file("style.css", CSS);
  o.file("cover.jpg", await coverImage(b));

  o.file("cover.xhtml", page("Capa", `<div class="cover"><img src="cover.jpg" alt="Capa de ${esc(b.title)}"/></div>`, ' epub:type="cover"'));
  o.file("titulo.xhtml", page(b.title, `<h1>${esc(b.title)}</h1><p class="meta">${esc(b.author)} · ${esc(b.originalYear)} · ${esc(b.category)}</p><p>${esc(b.description)}</p><p class="meta">Resumo original em português do projeto Clássicos Livres. Obra em domínio público.</p>`));
  const chapters = b.summary.map((s, i) => ({
    file: `cap${i + 1}.xhtml`, title: `${i + 1}. ${s.title}`,
    html: page(s.title, `<h2>${i + 1}. ${esc(s.title)}</h2><p>${esc(s.text)}</p><p class="key">Ideia-chave: ${esc(s.keyIdea)}</p>`),
  }));
  chapters.forEach((c) => o.file(c.file, c.html));
  o.file("fonte.xhtml", page("Fonte e licença", `<h2>Fonte e licença</h2><p>Autor: ${esc(b.author)}${b.authorDeathYear ? ` (falecido em ${b.authorDeathYear})` : ""}.</p><p>${esc(b.publicDomainNote)}</p><p>Fonte da obra integral: ${esc(b.sourceName)} — ${esc(b.sourceUrl)}</p><p>O resumo foi escrito originalmente para este projeto.</p>`));

  const toc = [{ file: "titulo.xhtml", title: "Apresentação" }, ...chapters.map(({ file, title }) => ({ file, title })), { file: "fonte.xhtml", title: "Fonte e licença" }];
  o.file("nav.xhtml", page("Sumário", `<nav epub:type="toc" id="toc"><h1>Sumário</h1><ol>${toc.map((t) => `<li><a href="${t.file}">${esc(t.title)}</a></li>`).join("")}</ol></nav>`));
  o.file("toc.ncx", `<?xml version="1.0" encoding="UTF-8"?>\n<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="${id}"/><meta name="dtb:depth" content="1"/><meta name="dtb:totalPageCount" content="0"/><meta name="dtb:maxPageNumber" content="0"/></head><docTitle><text>${esc(b.title)}</text></docTitle><navMap>${toc.map((t, i) => `<navPoint id="n${i + 1}" playOrder="${i + 1}"><navLabel><text>${esc(t.title)}</text></navLabel><content src="${t.file}"/></navPoint>`).join("")}</navMap></ncx>`);

  const items = ["titulo", ...chapters.map((_, i) => `cap${i + 1}`), "fonte"];
  o.file("content.opf", `<?xml version="1.0" encoding="UTF-8"?>\n<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid" xml:lang="pt-BR"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="uid">${id}</dc:identifier><dc:title>${esc(b.title)}</dc:title><dc:creator>${esc(b.author)}</dc:creator><dc:language>pt-BR</dc:language><dc:publisher>Clássicos Livres</dc:publisher><dc:rights>Resumo original; obra em domínio público</dc:rights><meta property="dcterms:modified">${new Date().toISOString().replace(/\.\d+Z$/, "Z")}</meta><meta name="cover" content="cover-img"/></metadata><manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/><item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/><item id="css" href="style.css" media-type="text/css"/><item id="cover-img" href="cover.jpg" media-type="image/jpeg" properties="cover-image"/><item id="cover" href="cover.xhtml" media-type="application/xhtml+xml"/>${items.map((i) => `<item id="${i}" href="${i}.xhtml" media-type="application/xhtml+xml"/>`).join("")}</manifest><spine toc="ncx"><itemref idref="cover"/><itemref idref="nav"/>${items.map((i) => `<itemref idref="${i}"/>`).join("")}</spine><guide><reference type="cover" title="Capa" href="cover.xhtml"/><reference type="toc" title="Sumário" href="nav.xhtml"/></guide></package>`);
  return zip.generateAsync({ type: "blob", mimeType: "application/epub+zip" });
}
