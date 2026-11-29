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
    href: "/biblioteca?secao=brasileira",
  },
  {
    id: "russa",
    title: "Literatura russa",
    subtitle: "Tolstói, Dostoiévski, Gogol, Tchekhov, Pushkin, Turguêniev e Bulgakov — a alma russa em 16 obras.",
    filter: (b) => b.origin === "Rússia",
    href: "/biblioteca?secao=russa",
  },
  {
    id: "internacional",
    title: "Literatura internacional",
    subtitle: "Austen, Brontë, Flaubert, Hugo, Cervantes, Verne, Wells e os grandes épicos da humanidade.",
    filter: (b) => b.origin === "Internacional",
    href: "/biblioteca?secao=internacional",
  },
  {
    id: "filosofia",
    title: "Filosofia",
    subtitle: "Platão, Aristóteles, Descartes, Kant, Nietzsche, Wittgenstein e os pensadores que mudaram o mundo.",
    filter: (b) => b.category === "Filosofia",
    href: "/biblioteca?secao=filosofia",
  },
  {
    id: "ciencias-sociais",
    title: "Ciências sociais",
    subtitle: "Marx, Weber, Durkheim, Freud, Tocqueville e Gramsci — como a sociedade funciona e por que ela muda.",
    filter: (b) => b.category === "Ciências sociais",
    href: "/biblioteca?secao=ciencias-sociais",
  },
  {
    id: "terror",
    title: "Terror",
    subtitle: "Drácula, Frankenstein, Poe, Le Fanu e Henry James — para ler de luz acesa.",
    filter: (b) => b.category === "Terror",
    href: "/biblioteca?secao=terror",
  },
  {
    id: "fantasia",
    title: "Fantasia e aventura",
    subtitle: "Alice, Oz, Peter Pan, Gulliver, Verne, Stevenson, Grimm, Burroughs e Lobato — mundos impossíveis, viagens reais.",
    filter: (b) => b.category === "Fantasia" || b.category === "Aventura" || b.category === "Ficção científica",
    href: "/biblioteca?secao=fantasia",
  },
  {
    id: "misterio",
    title: "Mistério",
    subtitle: "Sherlock Holmes, Dupin, Padre Brown e o Cão dos Baskerville — o método contra o impossível.",
    filter: (b) => b.category === "Mistério",
    href: "/biblioteca?secao=misterio",
  },
  {
    id: "suspense",
    title: "Suspense policial",
    subtitle: "Leroux, Leblanc, Conan Doyle e Chesterton — quartos trancados, ladrões elegantes e vinganças antigas.",
    filter: (b) => b.category === "Suspense policial",
    href: "/biblioteca?secao=suspense",
  },
  {
    id: "realismo-magico",
    title: "Realismo mágico",
    subtitle: "Bulgakov e Mário de Andrade — quando o impossível entra na vida comum.",
    filter: (b) => b.category === "Realismo mágico",
    href: "/biblioteca?secao=realismo-magico",
  },
  {
    id: "pensamento",
    title: "Estratégia, poesia e épico",
    subtitle: "Maquiavel, Sun Tzu, Goethe, Homero e os clássicos do pensamento em verso e prosa.",
    filter: (b) => ["Estratégia", "Poesia", "Épico", "História", "Teatro", "Conto"].includes(b.category),
    href: "/biblioteca?secao=pensamento",
  },
];

export const sectionBooks = (s: Section) => catalog.filter(s.filter);
