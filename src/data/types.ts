export type SummaryBlock = {
  id: string;
  title: string;
  text: string;
  keyIdea: string;
  quote?: string;
};

export type Book = {
  id: string;
  slug: string;
  title: string;
  author: string;
  authorDeathYear: number | null; // null = autor anônimo/incerto
  originalYear: string; // texto: "1899", "séc. II"
  language: "pt-BR" | "en" | "pt-PT";
  category: string;
  origin: "Brasil" | "Portugal" | "Rússia" | "Internacional";
  tags: string[];
  description: string;
  coverColor: string;
  coverText: string;
  readingTimeMinutes: number;
  listeningTimeMinutes: number;
  sourceName: string;
  sourceUrl: string;
  license: string;
  publicDomainNote: string;
  summary: SummaryBlock[];
  fullTextUrl?: string;
  audio: {
    summaryMp3Url?: string;
    fullMp3Url?: string;
    durationSeconds: number;
    narrator: string;
    voiceType: "neural" | "natural";
  };
};

export type CatalogEntry = Omit<Book, "summary" | "audio" | "readingTimeMinutes" | "listeningTimeMinutes" | "sourceName" | "license">;
