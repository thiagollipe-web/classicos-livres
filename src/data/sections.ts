import { catalog } from "./catalog";
import type { Book } from "./types";

export type Section = {
  id: string;
  title: string;
  subtitle: string;
  filter: (b: Book) => boolean;
  href: string;
};

export const sections: Section[] = [
  {
    id: "brasileira",
    title: "Literatura brasileira",
    subtitle: "Machado, Alencar, Aluísio Azevedo, Lima Barreto e Euclides da Cunha — o Brasil em romance.",
    filter: (b) => b.origin === "Brasil",
    href: "/biblioteca?origem=Brasil",
  },
  {
    id: "russa",
    title: "Literatura russa",
    subtitle: "Tolstói, Dostoiévski, Gogol, Tchekhov, Pushkin e Turguêniev — a alma russa em 15 obras.",
    filter: (b) => b.origin === "Rússia",
    href: "/biblioteca?origem=Rússia",
  },
  {
    id: "internacional",
    title: "Literatura internacional",
    subtitle: "Austen, Brontë, Flaubert, Hugo, Cervantes, Verne, Wells e os grandes épicos da humanidade.",
    filter: (b) => b.origin === "Internacional",
    href: "/biblioteca?origem=Internacional",
  },
  {
    id: "terror",
    title: "Terror",
    subtitle: "Drácula, Frankenstein, Poe, Le Fanu e Henry James — para ler de luz acesa.",
    filter: (b) => b.category === "Terror",
    href: "/biblioteca?categoria=Terror",
  },
  {
    id: "fantasia",
    title: "Fantasia e aventura",
    subtitle: "Alice, Oz, Peter Pan, Gulliver, Verne e Stevenson — mundos impossíveis, viagens reais.",
    filter: (b) => b.category === "Fantasia" || b.category === "Aventura" || b.category === "Ficção científica",
    href: "/biblioteca?categoria=Fantasia",
  },
  {
    id: "misterio",
    title: "Mistério",
    subtitle: "Sherlock Holmes, Dupin e o Cão dos Baskerville — o método contra o impossível.",
    filter: (b) => b.category === "Mistério",
    href: "/biblioteca?categoria=Mistério",
  },
  {
    id: "pensamento",
    title: "Filosofia e estratégia",
    subtitle: "Maquiavel, Marco Aurélio, Sun Tzu, Goethe e os clássicos do pensamento.",
    filter: (b) => ["Filosofia", "Estratégia", "Poesia", "Épico", "História", "Teatro", "Conto"].includes(b.category),
    href: "/biblioteca?categoria=Filosofia",
  },
];

export const sectionBooks = (s: Section) => catalog.filter(s.filter);
