#!/usr/bin/env python3
"""Integra as 60 obras novas (48 + 12 russas) ao catálogo do Clássicos Livres.
Uso: python3 scripts/integrate_new_books.py
Regenera src/data/summaries/index.ts e aplica origem + novas linhas em src/data/catalog.ts.
"""
import json, glob, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# --- 1. summaries/index.ts -------------------------------------------------
files = sorted(glob.glob(os.path.join(ROOT, "src/data/summaries/*.json")))
slugs = []
for f in files:
    d = json.load(open(f, encoding="utf-8"))
    slug = os.path.basename(f)[:-5]
    assert d["slug"] == slug, f
    assert len(d["summary"]) >= 6, f
    slugs.append(slug)

def varname(slug):
    return slug.replace("-", "_")

lines = []
for s in slugs:
    lines.append(f'import {varname(s)} from "./{s}.json";')
lines.append("")
lines.append('import type { SummaryBlock } from "../types";')
lines.append('type S = { slug: string; title: string; author: string; summary: SummaryBlock[] };')
lines.append("export const summaries: Record<string, S> = {")
for s in slugs:
    lines.append(f'  "{s}": {varname(s)},')
lines.append("};")
open(os.path.join(ROOT, "src/data/summaries/index.ts"), "w", encoding="utf-8").write("\n".join(lines) + "\n")
print(f"index.ts: {len(slugs)} resumos")

# --- 2. catalog.ts ----------------------------------------------------------
# (slug, title, author, death, year, lang, category, color, desc, query, note_kind, origin)
# note_kind: BR = domínio público no Brasil; US = Brasil+EUA; TR = BR + atenção à tradução
NEW = [
 ("senhora","Senhora","José de Alencar",1877,"1875","pt-BR","Romance","#7A3B4F","Aurélia usa a fortuna para comprar o marido que a desprezou — e cobrar a dívida em amor.","Senhora José de Alencar","BR","Brasil"),
 ("luciola","Lucíola","José de Alencar",1877,"1862","pt-BR","Romance","#8C4A6B","Paulo se apaixona por Lúcia, a cortesã mais desejada do Rio, e descobre o preço do julgamento.","Lucíola José de Alencar","BR","Brasil"),
 ("o-ateneu","O Ateneu","Raul Pompeia",1895,"1888","pt-BR","Romance","#2F4A5C","Sérgio entra no colégio interno do Dr. Aristarco e aprende como o mundo premia a aparência.","O Ateneu Raul Pompeia","BR","Brasil"),
 ("o-mulato","O Mulato","Aluísio Azevedo",1913,"1881","pt-BR","Romance","#6B3A2A","Raimundo volta ao Maranhão formado e rico, mas o preconceito racial decide o seu destino.","O mulato Aluísio Azevedo","BR","Brasil"),
 ("a-escrava-isaura","A Escrava Isaura","Bernardo Guimarães",1884,"1875","pt-BR","Romance","#5C6650","Isaura, escravizada e branca, foge do assédio do senhor Leôncio em busca de liberdade.","A escrava Isaura Bernardo Guimarães","BR","Brasil"),
 ("memorias-de-um-sargento-de-milicias","Memórias de um Sargento de Milícias","Manuel Antônio de Almeida",1861,"1854","pt-BR","Romance","#8A6D3B","Leonardo, o malandro do Rio, escapa de cada enrascada com sorte, humor e ginga.","Memórias de um sargento de milícias","BR","Brasil"),
 ("quincas-borba","Quincas Borba","Machado de Assis",1908,"1891","pt-BR","Romance","#4A3B5C","Rubião herda uma fortuna e aprende que, para os bajuladores, ao vencedor as batatas.","Quincas Borba Machado de Assis","BR","Brasil"),
 ("inocencia","Inocência","Visconde de Taunay",1899,"1872","pt-BR","Romance","#3E6B4F","No sertão, Inocência e o médico Cirino vivem um amor proibido pela honra do pai.","Inocência Visconde de Taunay","BR","Brasil"),
 ("helena","Helena","Machado de Assis",1908,"1876","pt-BR","Romance","#9A4A6B","Helena entra na família Vale como filha reconhecida — e um segredo muda tudo.","Helena Machado de Assis","BR","Brasil"),
 ("a-cidade-e-as-serras","A Cidade e as Serras","Eça de Queirós",1900,"1901","pt-PT","Romance","#3C4F76","Jacinto troca o luxo de Paris pela vida simples nas serras e redescobre a felicidade.","A cidade e as serras Eça de Queirós","BR","Portugal"),
 ("casa-de-pensao","Casa de Pensão","Aluísio Azevedo",1913,"1884","pt-BR","Romance","#8A3B2E","Numa pensão do Rio, uma armadilha de casamento vira escândalo, julgamento e tragédia.","Casa de pensão Aluísio Azevedo","BR","Brasil"),
 ("o-seminarista","O Seminarista","Bernardo Guimarães",1884,"1872","pt-BR","Romance","#7A4E2D","Eugênio é obrigado a ser padre, ama em segredo e enlouquece na primeira missa.","O seminarista Bernardo Guimarães","BR","Brasil"),
 ("a-carne","A Carne","Júlio Ribeiro",1890,"1888","pt-BR","Romance","#6E1423","Lenita, educada como homem, descobre o desejo e desafia as regras da sociedade.","A carne Júlio Ribeiro","BR","Brasil"),
 ("os-sertoes","Os Sertões","Euclides da Cunha",1909,"1902","pt-BR","História","#5B3A29","A Terra, o Homem e a Luta: o retrato de Canudos e do Brasil do sertão.","Os sertões Euclides da Cunha","BR","Brasil"),
 ("jane-eyre","Jane Eyre","Charlotte Brontë",1855,"1847","en","Romance","#5B4A6B","Órfã e pobre, Jane enfrenta Thornfield e o segredo do Sr. Rochester sem abrir mão de si.","Jane Eyre Charlotte Bronte","US","Internacional"),
 ("o-morro-dos-ventos-uivantes","O Morro dos Ventos Uivantes","Emily Brontë",1848,"1847","en","Romance","#3A3F4A","Heathcliff e Catherine: um amor que atravessa a morte e assombra duas gerações.","Wuthering Heights Emily Bronte","US","Internacional"),
 ("madame-bovary","Madame Bovary","Gustave Flaubert",1880,"1857","en","Romance","#7A2E3A","Emma sonha com a vida dos romances e afunda em dívidas, amantes e desilusão.","Madame Bovary Flaubert","TR","Internacional"),
 ("o-conde-de-monte-cristo","O Conde de Monte Cristo","Alexandre Dumas",1870,"1844","en","Aventura","#1D3557","Preso injustamente, Edmond Dantès escapa, encontra um tesouro e volta para se vingar.","The Count of Monte Cristo Dumas","TR","Internacional"),
 ("anna-karenina","Anna Karenina","Liev Tolstói",1910,"1878","en","Romance","#6E1423","Anna abandona tudo por Vrónski, enquanto Liévin busca outro sentido para a vida.","Anna Karenina Tolstoy","TR","Rússia"),
 ("dom-quixote","Dom Quixote","Miguel de Cervantes",1616,"1605","en","Aventura","#8C6D2F","Um fidalgo louco de livros sai pelo mundo como cavaleiro, com Sancho Pança ao lado.","Don Quixote Cervantes","TR","Internacional"),
 ("robinson-crusoe","Robinson Crusoé","Daniel Defoe",1731,"1719","en","Aventura","#2F5D50","Náufrago numa ilha deserta, Robinson reconstrói a vida do zero — até encontrar Sexta-feira.","Robinson Crusoe Defoe","US","Internacional"),
 ("os-miseraveis","Os Miseráveis","Victor Hugo",1885,"1862","en","Romance","#33415C","Jean Valjean foge do passado, Javert o persegue e Paris se levanta em barricadas.","Les Misérables Victor Hugo","TR","Internacional"),
 ("guerra-e-paz","Guerra e Paz","Liev Tolstói",1910,"1869","en","Romance","#4B3F2F","Natasha, Pierre e Andrei atravessam a invasão de Napoleão e o sentido da história.","War and Peace Tolstoy","TR","Rússia"),
 ("os-tres-mosqueteiros","Os Três Mosqueteiros","Alexandre Dumas",1870,"1844","en","Aventura","#2E86AB","D'Artagnan e os três mosqueteiros enfrentam Richelieu e Milady: um por todos, todos por um.","The Three Musketeers Dumas","TR","Internacional"),
 ("o-corcunda-de-notre-dame","O Corcunda de Notre-Dame","Victor Hugo",1885,"1831","en","Romance","#5C2A4D","Quasímodo protege Esmeralda na catedral, entre o amor, a fé e a perseguição.","The Hunchback of Notre Dame Hugo","TR","Internacional"),
 ("ivanhoe","Ivanhoé","Walter Scott",1832,"1819","en","Aventura","#9C6644","Cavaleiros, torneios e o mistério do Cavaleiro Negro na Inglaterra medieval.","Ivanhoe Walter Scott","US","Internacional"),
 ("o-ultimo-dos-moicanos","O Último dos Moicanos","James Fenimore Cooper",1851,"1826","en","Aventura","#386FA4","Na guerra entre franceses e ingleses, Hawkeye protege Cora e Alice na fronteira.","The Last of the Mohicans Cooper","US","Internacional"),
 ("tess","Tess","Thomas Hardy",1928,"1891","en","Romance","#C06C84","Tess busca uma vida honesta e é punida por um mundo que não perdoa as mulheres.","Tess of the d'Urbervilles Hardy","US","Internacional"),
 ("o-medico-e-o-monstro","O Médico e o Monstro","Robert Louis Stevenson",1894,"1886","en","Terror","#2B2B2B","Dr. Jekyll cria uma poção que liberta Mr. Hyde — e perde o controle sobre ele.","Dr Jekyll and Mr Hyde Stevenson","US","Internacional"),
 ("a-queda-da-casa-de-usher","A Queda da Casa de Usher","Edgar Allan Poe",1849,"1839","en","Terror","#4B2E3A","Um amigo visita a mansão dos Usher e assiste à casa — e à família — ruir.","The Fall of the House of Usher Poe","US","Internacional"),
 ("carmilla","Carmilla","Joseph Sheridan Le Fanu",1873,"1872","en","Terror","#5C2A4D","Uma visitante misteriosa suga a vida de Laura, noite após noite, no castelo da Estíria.","Carmilla Le Fanu","US","Internacional"),
 ("a-volta-do-parafuso","A Volta do Parafuso","Henry James",1916,"1898","en","Terror","#3A4A3F","Uma governanta vê fantasmas nas crianças — ou vê o que o medo quer que ela veja?","The Turn of the Screw Henry James","US","Internacional"),
 ("o-magico-de-oz","O Mágico de Oz","L. Frank Baum",1919,"1900","en","Fantasia","#2E86AB","Dorothy segue a estrada de tijolos amarelos com o Espantalho, o Lenhador e o Leão.","The Wonderful Wizard of Oz Baum","US","Internacional"),
 ("peter-pan","Peter Pan","J. M. Barrie",1937,"1911","en","Fantasia","#386FA4","Peter Pan leva Wendy e os irmãos à Terra do Nunca, onde ninguém precisa crescer.","Peter Pan J M Barrie","US","Internacional"),
 ("viagem-ao-centro-da-terra","Viagem ao Centro da Terra","Júlio Verne",1905,"1864","en","Aventura","#9C6644","Um manuscrito leva o professor Lidenbrock e Axel ao interior da Terra, por um vulcão.","Journey to the Centre of the Earth Verne","TR","Internacional"),
 ("a-maquina-do-tempo","A Máquina do Tempo","H. G. Wells",1946,"1895","en","Ficção científica","#566246","Um viajante salta para o ano 802.701 e encontra a humanidade dividida em Eloi e Morlocks.","The Time Machine H G Wells","US","Internacional"),
 ("o-cao-dos-baskerville","O Cão dos Baskerville","Arthur Conan Doyle",1930,"1902","en","Mistério","#4B3F2F","Holmes investiga a maldição dos Baskerville e o cão que assombra o brejo de Dartmoor.","The Hound of the Baskervilles Doyle","BR","Internacional"),
 ("a-carta-roubada","A Carta Roubada","Edgar Allan Poe",1849,"1844","en","Mistério","#33415C","Dupin recupera uma carta roubada que a polícia procurou em vão — estava à vista de todos.","The Purloined Letter Poe","US","Internacional"),
 ("o-horla","O Horla","Guy de Maupassant",1893,"1887","en","Terror","#6E1423","Um homem sente uma presença invisível sugar suas noites — e não sabe se é loucura.","The Horla Maupassant","TR","Internacional"),
 ("a-lenda-do-cavaleiro-sem-cabeca","A Lenda do Cavaleiro sem Cabeça","Washington Irving",1859,"1820","en","Terror","#4F4A45","Ichabod Crane corteja Katrina em Sleepy Hollow — até encontrar o cavaleiro sem cabeça.","The Legend of Sleepy Hollow Irving","US","Internacional"),
 ("vinte-mil-leguas-submarinas","Vinte Mil Léguas Submarinas","Júlio Verne",1905,"1870","en","Aventura","#1D3557","A bordo do Nautilus, o capitão Nemo mostra as maravilhas e os perigos dos oceanos.","Twenty Thousand Leagues Under the Seas Verne","TR","Internacional"),
 ("a-ilha-do-tesouro","A Ilha do Tesouro","Robert Louis Stevenson",1894,"1883","en","Aventura","#2F5D50","Jim Hawkins encontra o mapa de Flint e embarca com piratas atrás do tesouro.","Treasure Island Stevenson","US","Internacional"),
 ("o-livro-da-selva","O Livro da Selva","Rudyard Kipling",1936,"1894","en","Aventura","#5C6650","Mowgli, criado por lobos, aprende a Lei da Selva e enfrenta o tigre Shere Khan.","The Jungle Book Kipling","US","Internacional"),
 ("as-viagens-de-gulliver","As Viagens de Gulliver","Jonathan Swift",1745,"1726","en","Fantasia","#2E86AB","Gulliver naufraga em Lilipute, Brobdingnag e na terra dos cavalos que falam.","Gulliver's Travels Swift","US","Internacional"),
 ("a-divina-comedia","A Divina Comédia","Dante Alighieri",1321,"1320","en","Épico","#9C6644","Guiado por Virgílio e Beatriz, Dante atravessa o Inferno, o Purgatório e o Paraíso.","Divine Comedy Dante","TR","Internacional"),
 ("fausto","Fausto","Johann Wolfgang von Goethe",1832,"1808","en","Poesia","#4A3B5C","Fausto vende a alma a Mefistófeles por conhecimento — e paga o preço com Margarida.","Faust Goethe","TR","Internacional"),
 ("os-lusiadas","Os Lusíadas","Luís de Camões",1580,"1572","pt-PT","Épico","#386FA4","A viagem de Vasco da Gama à Índia, cantada em dez cantos, com deuses e tempestades.","Os Lusíadas Camões","BR","Portugal"),
 ("a-guerra-dos-mundos","A Guerra dos Mundos","H. G. Wells",1946,"1898","en","Ficção científica","#566246","Marcianos invadem a Terra com máquinas de guerra — e só as bactérias os detêm.","The War of the Worlds Wells","US","Internacional"),
 ("ressurreicao","Ressurreição","Liev Tolstói",1910,"1899","en","Romance","#7B2D26","Nekhliudov, jurado, reconhece a ré: é Maslova, a quem arruinou anos antes — e tenta reparar.","Resurrection Tolstoy","TR","Rússia"),
 ("a-morte-de-ivan-ilitch","A Morte de Ivan Ilitch","Liev Tolstói",1910,"1886","en","Romance","#33415C","Um juiz bem-sucedido descobre que está morrendo — e que viveu uma vida de mentira.","The Death of Ivan Ilyich Tolstoy","TR","Rússia"),
 ("os-irmaos-karamazov","Os Irmãos Karamazov","Fiódor Dostoiévski",1881,"1880","en","Romance","#3A3F4A","Três irmãos, um pai assassinado e a pergunta: se Deus não existe, tudo é permitido?","The Brothers Karamazov Dostoevsky","TR","Rússia"),
 ("o-idiota","O Idiota","Fiódor Dostoiévski",1881,"1869","en","Romance","#5B4A6B","O príncipe Michkin, bom demais para o mundo, é destruído pela sociedade de São Petersburgo.","The Idiot Dostoevsky","TR","Rússia"),
 ("memorias-do-subsolo","Memórias do Subsolo","Fiódor Dostoiévski",1881,"1864","en","Romance","#2B2B2B","Um homem do subsolo declara guerra ao mundo, à razão e a si mesmo.","Notes from Underground Dostoevsky","TR","Rússia"),
 ("noites-brancas","Noites Brancas","Fiódor Dostoiévski",1881,"1848","en","Romance","#C06C84","Um sonhador e Nástenka vivem quatro noites brancas de amor em São Petersburgo.","White Nights Dostoevsky","TR","Rússia"),
 ("almas-mortas","Almas Mortas","Nikolai Gogol",1852,"1842","en","Romance","#6B3A2A","Tchítchikov compra servos mortos no papel para parecer rico — e desmascara a Rússia.","Dead Souls Gogol","TR","Rússia"),
 ("o-capote","O Capote","Nikolai Gogol",1852,"1842","en","Conto","#4F4A45","Akaki Akakievitch economiza tudo por um capote novo — e o perde na primeira noite de uso.","The Overcoat Gogol","TR","Rússia"),
 ("pais-e-filhos","Pais e Filhos","Ivan Turguêniev",1883,"1862","en","Romance","#2F4A5C","Bazarov, o niilista, desafia a geração dos pais — e descobre que o coração não obedece.","Fathers and Sons Turgenev","TR","Rússia"),
 ("eugene-onegin","Eugene Onegin","Alexander Pushkin",1837,"1833","en","Poesia","#7A2E3A","Onegin rejeita o amor de Tatiana e passa a vida tentando recuperar o que perdeu.","Eugene Onegin Pushkin","TR","Rússia"),
 ("um-heroi-do-nosso-tempo","Um Herói do Nosso Tempo","Mikhail Lermontov",1841,"1840","en","Romance","#3C4F76","Petchorin, o herói cínico do Cáucaso, destrói todos ao redor — inclusive a si mesmo.","A Hero of Our Time Lermontov","TR","Rússia"),
 ("a-gaivota","A Gaivota","Anton Tchekhov",1904,"1896","en","Teatro","#8C4A6B","Numa casa de campo, artistas e amores cruzados discutem a arte — e uma gaivota morre.","The Seagull Chekhov","TR","Rússia"),
]

ORIGINS_EXISTING = {
 "dom-casmurro": "Brasil", "memorias-postumas-bras-cubas": "Brasil", "o-cortico": "Brasil",
 "o-guarani": "Brasil", "iracema": "Brasil", "a-moreninha": "Brasil",
 "o-primo-basilio": "Portugal", "os-maias": "Portugal", "o-crime-do-padre-amaro": "Portugal",
 "triste-fim-de-policarpo-quaresma": "Brasil", "orgulho-e-preconceito": "Internacional",
 "alice-no-pais-das-maravilhas": "Internacional", "frankenstein": "Internacional",
 "dracula": "Internacional", "moby-dick": "Internacional", "sherlock-holmes": "Internacional",
 "o-retrato-de-dorian-gray": "Internacional", "crime-e-castigo": "Rússia",
 "a-metamorfose": "Internacional", "o-principe": "Internacional", "meditacoes": "Internacional",
 "a-arte-da-guerra": "Internacional", "iliada": "Internacional", "odisseia": "Internacional",
}

def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')

def row_ts(r):
    slug, title, author, death, year, lang, cat, color, desc, query, kind, origin = r
    death_s = "null" if death is None else str(death)
    note = {"BR": "BR", "US": "US", "TR": 'BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte."'}[kind]
    return (f'  ["{slug}","{esc(title)}","{esc(author)}",{death_s},"{year}","{lang}","{esc(cat)}","{color}",'
            f'"{esc(desc)}","{esc(query)}",{note},"{origin}"],')

path = os.path.join(ROOT, "src/data/catalog.ts")
src = open(path, encoding="utf-8").read()

# Row type: add origin
src = src.replace(
  "  lang: Book[\"language\"], category: string, color: string, desc: string, query: string, note: string,\n];",
  "  lang: Book[\"language\"], category: string, color: string, desc: string, query: string, note: string, origin: Book[\"origin\"],\n];")
assert 'origin: Book["origin"]' in src, "Row type patch failed"

# build(): destructure + return origin
src = src.replace(
  "const [slug, title, author, death, year, lang, category, color, desc, query, note] = r;",
  "const [slug, title, author, death, year, lang, category, color, desc, query, note, origin] = r;")
src = src.replace(
  "    category, tags: [category, author], description: desc, coverColor: color,",
  "    category, origin, tags: [category, origin, author], description: desc, coverColor: color,")
assert "origin," in src, "build patch failed"

# existing rows: append origin before trailing ],
lines = src.split("\n")
for i, ln in enumerate(lines):
    m = re.match(r'\s*\["([^"]+)",', ln)
    if m and m.group(1) in ORIGINS_EXISTING:
        slug = m.group(1)
        # line ends with ],  -> insert ,"Origin" before ],
        assert ln.rstrip().endswith("],"), ln
        lines[i] = ln.rstrip()[:-2] + f',"{ORIGINS_EXISTING[slug]}"],'
src = "\n".join(lines)

# append new rows before the closing "];" of rows array
new_rows = "\n".join(row_ts(r) for r in NEW)
assert new_rows.count("\n") == len(NEW) - 1
# rows array ends at first occurrence of "\n];\n" after "const rows"
idx = src.index("\n];", src.index("const rows"))
src = src[:idx] + "\n" + new_rows + src[idx:]

# exports: origins
src = src.replace(
  "export const categories = [...new Set(catalog.map((b) => b.category))];",
  "export const categories = [...new Set(catalog.map((b) => b.category))];\n"
  "export const origins = [...new Set(catalog.map((b) => b.origin))];\n"
  "export const getBooksByOrigin = (origin: string) => catalog.filter((b) => b.origin === origin);\n"
  "export const getBooksByCategory = (category: string) => catalog.filter((b) => b.category === category);")
open(path, "w", encoding="utf-8").write(src)
print(f"catalog.ts: +{len(NEW)} linhas, total esperado {24+len(NEW)}")
print("OK")
