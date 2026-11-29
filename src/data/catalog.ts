import type { Book, SummaryBlock } from "./types";
import { summaries } from "./summaries";

type Row = [
  slug: string, title: string, author: string, death: number | null, year: string,
  lang: Book["language"], category: string, color: string, desc: string, query: string, note: string,
];

const GUT = (q: string) => `https://www.gutenberg.org/ebooks/search/?query=${encodeURIComponent(q)}`;
const BR = "Domínio público no Brasil (autor falecido há mais de 70 anos).";
const US = "Domínio público no Brasil e nos EUA (obra anterior a 1929, autor falecido há mais de 70 anos).";

const rows: Row[] = [
  ["dom-casmurro","Dom Casmurro","Machado de Assis",1908,"1899","pt-BR","Romance","#1E4D3B","Bentinho jura que foi traído por Capitu. Ou será que o ciúme é o verdadeiro traidor?","Dom Casmurro Machado de Assis",BR],
  ["memorias-postumas-bras-cubas","Memórias Póstumas de Brás Cubas","Machado de Assis",1908,"1881","pt-BR","Romance","#5B3A29","Um defunto autor conta a vida com ironia e sem pudor. Marco do realismo brasileiro.","Memórias póstumas de Brás Cubas",BR],
  ["o-cortico","O Cortiço","Aluísio Azevedo",1913,"1890","pt-BR","Romance","#8A3B2E","Um cortiço do Rio como organismo vivo: ambição, miséria e desejo no naturalismo brasileiro.","O cortiço Aluísio Azevedo",BR],
  ["o-guarani","O Guarani","José de Alencar",1877,"1857","pt-BR","Romance","#2F5D50","Peri e Cecília em um mito de origem do Brasil, entre lealdade, cerco e dilúvio.","O guarani José de Alencar",BR],
  ["iracema","Iracema","José de Alencar",1877,"1865","pt-BR","Romance","#7A4E2D","A lenda do Ceará: o amor entre a índia e o português que funda um povo.","Iracema José de Alencar",BR],
  ["a-moreninha","A Moreninha","Joaquim Manuel de Macedo",1882,"1844","pt-BR","Romance","#B5547A","Uma aposta de estudantes, uma ilha e uma promessa de infância. O romance que formou leitores.","A moreninha Joaquim Manuel de Macedo",BR],
  ["o-primo-basilio","O Primo Basílio","Eça de Queirós",1900,"1878","pt-PT","Romance","#3C4F76","Adultério, chantagem e tédio na Lisboa burguesa. Realismo português em tom afiado.","O primo Basílio Eça de Queirós",BR],
  ["os-maias","Os Maias","Eça de Queirós",1900,"1888","pt-PT","Romance","#4A3B5C","Crônica de uma família e de um país em declínio, com um segredo trágico.","Os Maias Eça de Queirós",BR],
  ["o-crime-do-padre-amaro","O Crime do Padre Amaro","Eça de Queirós",1900,"1875","pt-PT","Romance","#2B2B2B","Um padre sem vocação, uma cidade de aparências e a crítica à hipocrisia religiosa.","O crime do Padre Amaro Eça de Queirós",BR],
  ["triste-fim-de-policarpo-quaresma","Triste Fim de Policarpo Quaresma","Lima Barreto",1922,"1915","pt-BR","Romance","#9A6B1F","O patriota ingênuo que queria um Brasil de livros e encontrou o Brasil real.","Triste fim de Policarpo Quaresma",BR],
  ["orgulho-e-preconceito","Orgulho e Preconceito","Jane Austen",1817,"1813","en","Romance","#C06C84","Elizabeth, Darcy e o aprendizado de enxergar o outro sem máscaras.","Pride and Prejudice Jane Austen",US],
  ["alice-no-pais-das-maravilhas","Alice no País das Maravilhas","Lewis Carroll",1898,"1865","en","Fantasia","#2E86AB","Uma queda na toca do coelho e um mundo onde a lógica vira jogo.","Alice's Adventures in Wonderland",US],
  ["frankenstein","Frankenstein","Mary Shelley",1851,"1818","en","Terror","#3A4A3F","O cientista que abandona sua criatura e a vingança que nasce da solidão.","Frankenstein Mary Shelley",US],
  ["dracula","Drácula","Bram Stoker",1912,"1897","en","Terror","#6E1423","Diários, cartas e um conde da Transilvânia que invade a Londres moderna.","Dracula Bram Stoker",US],
  ["moby-dick","Moby Dick","Herman Melville",1891,"1851","en","Aventura","#1D3557","A obsessão do capitão Ahab pela baleia branca e o mistério do mar.","Moby Dick Herman Melville",US],
  ["sherlock-holmes","As Aventuras de Sherlock Holmes","Arthur Conan Doyle",1930,"1892","en","Mistério","#4B3F2F","Doze casos, um detetive e o método que moldou a ficção policial.","Adventures of Sherlock Holmes",BR + " Nos EUA, obra de 1892."],
  ["o-retrato-de-dorian-gray","O Retrato de Dorian Gray","Oscar Wilde",1900,"1890","en","Romance","#5C2A4D","Um pacto de juventude eterna e o retrato que guarda a consciência.","The Picture of Dorian Gray",US],
  ["crime-e-castigo","Crime e Castigo","Fiódor Dostoiévski",1881,"1866","en","Romance","#33415C","Raskólnikov, o machado e a teoria que desaba diante da culpa.","Crime and Punishment Dostoyevsky",US + " Atenção: o texto integral depende da tradução; confira a licença na fonte."],
  ["a-metamorfose","A Metamorfose","Franz Kafka",1924,"1915","en","Romance","#4F4A45","Gregor acorda inseto e descobre quanto vale para a família.","Metamorphosis Kafka",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte."],
  ["o-principe","O Príncipe","Nicolau Maquiavel",1527,"1532","en","Filosofia","#7B2D26","O manual de poder que descreve a política como ela é.","The Prince Machiavelli",US + " Atenção: o texto integral depende da tradução; confira a licença na fonte."],
  ["meditacoes","Meditações","Marco Aurélio",180,"séc. II","en","Filosofia","#566246","Anotações de um imperador estoico para governar a si mesmo.","Meditations Marcus Aurelius",US + " Atenção: o texto integral depende da tradução; confira a licença na fonte."],
  ["a-arte-da-guerra","A Arte da Guerra","Sun Tzu",null,"séc. V a.C.","en","Estratégia","#8C2F39","Treze capítulos sobre vencer sem lutar, informação e flexibilidade.","The Art of War Sun Tzu",US + " Autoria antiga e debatida; a tradução precisa ser conferida na fonte."],
  ["iliada","Ilíada","Homero",null,"séc. VIII a.C.","en","Épico","#9C6644","A ira de Aquiles, a morte de Heitor e a compaixão que encerra o poema.","Iliad Homer",US + " Texto integral em tradução antiga em inglês; confira a licença na fonte."],
  ["odisseia","Odisseia","Homero",null,"séc. VIII a.C.","en","Épico","#386FA4","Odisseu volta para casa com astúcia, e Penélope guarda o lar com a sua.","Odyssey Homer",US + " Texto integral em tradução antiga em inglês; confira a licença na fonte."],
];

// MP3s reais em /public/audio (gerados com scripts/gen_audio.py, voz neural gratuita edge-tts)
const MP3: Record<string, { narrator: string; seconds: number }> = {
  "dom-casmurro": { narrator: "Francisca (voz neural)", seconds: 1189 },
  "o-principe": { narrator: "Antonio (voz neural)", seconds: 1096 },
  "alice-no-pais-das-maravilhas": { narrator: "Francisca (voz neural)", seconds: 840 },
};

const WORDS_PER_MIN_READ = 200;
const WORDS_PER_MIN_LISTEN = 150;

function build(r: Row): Book {
  const [slug, title, author, death, year, lang, category, color, desc, query, note] = r;
  const blocks: SummaryBlock[] = summaries[slug].summary;
  const words = blocks.reduce((n, b) => n + b.text.split(/\s+/).length, 0);
  return {
    id: slug, slug, title, author, authorDeathYear: death, originalYear: year, language: lang,
    category, tags: [category, author], description: desc, coverColor: color,
    coverText: title.replace(/^(O|A|As|Os) /, ""), readingTimeMinutes: Math.max(1, Math.round(words / WORDS_PER_MIN_READ)),
    listeningTimeMinutes: Math.max(1, Math.round((MP3[slug]?.seconds ?? (words / WORDS_PER_MIN_LISTEN) * 60) / 60)),
    sourceName: "Project Gutenberg / Domínio Público", sourceUrl: GUT(query), license: "Domínio Público",
    publicDomainNote: note, summary: blocks, fullTextUrl: GUT(query),
    audio: MP3[slug]
      ? { summaryMp3Url: `/audio/${slug}-resumo.mp3`, durationSeconds: MP3[slug].seconds, narrator: MP3[slug].narrator, voiceType: "neural" }
      : { durationSeconds: Math.round((words / WORDS_PER_MIN_LISTEN) * 60), narrator: "Voz do aparelho", voiceType: "natural" },
  };
}

export const catalog: Book[] = rows.map(build);
export const getBook = (slug: string) => catalog.find((b) => b.slug === slug);
export const categories = [...new Set(catalog.map((b) => b.category))];
