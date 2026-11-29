import type { Book, SummaryBlock } from "./types";
import { summaries } from "./summaries";
import { withBase } from "@/lib/site";

type Row = [
  slug: string, title: string, author: string, death: number | null, year: string,
  lang: Book["language"], category: string, color: string, desc: string, query: string, note: string, origin: Book["origin"],
];

const GUT = (q: string) => `https://www.gutenberg.org/ebooks/search/?query=${encodeURIComponent(q)}`;
const BR = "Domínio público no Brasil (autor falecido há mais de 70 anos).";
const US = "Domínio público no Brasil e nos EUA (obra anterior a 1929, autor falecido há mais de 70 anos).";

const rows: Row[] = [
  ["dom-casmurro","Dom Casmurro","Machado de Assis",1908,"1899","pt-BR","Romance","#1E4D3B","Bentinho jura que foi traído por Capitu. Ou será que o ciúme é o verdadeiro traidor?","Dom Casmurro Machado de Assis",BR,"Brasil"],
  ["memorias-postumas-bras-cubas","Memórias Póstumas de Brás Cubas","Machado de Assis",1908,"1881","pt-BR","Romance","#5B3A29","Um defunto autor conta a vida com ironia e sem pudor. Marco do realismo brasileiro.","Memórias póstumas de Brás Cubas",BR,"Brasil"],
  ["o-cortico","O Cortiço","Aluísio Azevedo",1913,"1890","pt-BR","Romance","#8A3B2E","Um cortiço do Rio como organismo vivo: ambição, miséria e desejo no naturalismo brasileiro.","O cortiço Aluísio Azevedo",BR,"Brasil"],
  ["o-guarani","O Guarani","José de Alencar",1877,"1857","pt-BR","Romance","#2F5D50","Peri e Cecília em um mito de origem do Brasil, entre lealdade, cerco e dilúvio.","O guarani José de Alencar",BR,"Brasil"],
  ["iracema","Iracema","José de Alencar",1877,"1865","pt-BR","Romance","#7A4E2D","A lenda do Ceará: o amor entre a índia e o português que funda um povo.","Iracema José de Alencar",BR,"Brasil"],
  ["a-moreninha","A Moreninha","Joaquim Manuel de Macedo",1882,"1844","pt-BR","Romance","#B5547A","Uma aposta de estudantes, uma ilha e uma promessa de infância. O romance que formou leitores.","A moreninha Joaquim Manuel de Macedo",BR,"Brasil"],
  ["o-primo-basilio","O Primo Basílio","Eça de Queirós",1900,"1878","pt-PT","Romance","#3C4F76","Adultério, chantagem e tédio na Lisboa burguesa. Realismo português em tom afiado.","O primo Basílio Eça de Queirós",BR,"Portugal"],
  ["os-maias","Os Maias","Eça de Queirós",1900,"1888","pt-PT","Romance","#4A3B5C","Crônica de uma família e de um país em declínio, com um segredo trágico.","Os Maias Eça de Queirós",BR,"Portugal"],
  ["o-crime-do-padre-amaro","O Crime do Padre Amaro","Eça de Queirós",1900,"1875","pt-PT","Romance","#2B2B2B","Um padre sem vocação, uma cidade de aparências e a crítica à hipocrisia religiosa.","O crime do Padre Amaro Eça de Queirós",BR,"Portugal"],
  ["triste-fim-de-policarpo-quaresma","Triste Fim de Policarpo Quaresma","Lima Barreto",1922,"1915","pt-BR","Romance","#9A6B1F","O patriota ingênuo que queria um Brasil de livros e encontrou o Brasil real.","Triste fim de Policarpo Quaresma",BR,"Brasil"],
  ["orgulho-e-preconceito","Orgulho e Preconceito","Jane Austen",1817,"1813","en","Romance","#C06C84","Elizabeth, Darcy e o aprendizado de enxergar o outro sem máscaras.","Pride and Prejudice Jane Austen",US,"Internacional"],
  ["alice-no-pais-das-maravilhas","Alice no País das Maravilhas","Lewis Carroll",1898,"1865","en","Fantasia","#2E86AB","Uma queda na toca do coelho e um mundo onde a lógica vira jogo.","Alice's Adventures in Wonderland",US,"Internacional"],
  ["frankenstein","Frankenstein","Mary Shelley",1851,"1818","en","Terror","#3A4A3F","O cientista que abandona sua criatura e a vingança que nasce da solidão.","Frankenstein Mary Shelley",US,"Internacional"],
  ["dracula","Drácula","Bram Stoker",1912,"1897","en","Terror","#6E1423","Diários, cartas e um conde da Transilvânia que invade a Londres moderna.","Dracula Bram Stoker",US,"Internacional"],
  ["moby-dick","Moby Dick","Herman Melville",1891,"1851","en","Aventura","#1D3557","A obsessão do capitão Ahab pela baleia branca e o mistério do mar.","Moby Dick Herman Melville",US,"Internacional"],
  ["sherlock-holmes","As Aventuras de Sherlock Holmes","Arthur Conan Doyle",1930,"1892","en","Mistério","#4B3F2F","Doze casos, um detetive e o método que moldou a ficção policial.","Adventures of Sherlock Holmes",BR + " Nos EUA, obra de 1892.","Internacional"],
  ["o-retrato-de-dorian-gray","O Retrato de Dorian Gray","Oscar Wilde",1900,"1890","en","Romance","#5C2A4D","Um pacto de juventude eterna e o retrato que guarda a consciência.","The Picture of Dorian Gray",US,"Internacional"],
  ["crime-e-castigo","Crime e Castigo","Fiódor Dostoiévski",1881,"1866","en","Romance","#33415C","Raskólnikov, o machado e a teoria que desaba diante da culpa.","Crime and Punishment Dostoyevsky",US + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Rússia"],
  ["a-metamorfose","A Metamorfose","Franz Kafka",1924,"1915","en","Romance","#4F4A45","Gregor acorda inseto e descobre quanto vale para a família.","Metamorphosis Kafka",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["o-principe","O Príncipe","Nicolau Maquiavel",1527,"1532","en","Filosofia","#7B2D26","O manual de poder que descreve a política como ela é.","The Prince Machiavelli",US + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["meditacoes","Meditações","Marco Aurélio",180,"séc. II","en","Filosofia","#566246","Anotações de um imperador estoico para governar a si mesmo.","Meditations Marcus Aurelius",US + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["a-arte-da-guerra","A Arte da Guerra","Sun Tzu",null,"séc. V a.C.","en","Estratégia","#8C2F39","Treze capítulos sobre vencer sem lutar, informação e flexibilidade.","The Art of War Sun Tzu",US + " Autoria antiga e debatida; a tradução precisa ser conferida na fonte.","Internacional"],
  ["iliada","Ilíada","Homero",null,"séc. VIII a.C.","en","Épico","#9C6644","A ira de Aquiles, a morte de Heitor e a compaixão que encerra o poema.","Iliad Homer",US + " Texto integral em tradução antiga em inglês; confira a licença na fonte.","Internacional"],
  ["odisseia","Odisseia","Homero",null,"séc. VIII a.C.","en","Épico","#386FA4","Odisseu volta para casa com astúcia, e Penélope guarda o lar com a sua.","Odyssey Homer",US + " Texto integral em tradução antiga em inglês; confira a licença na fonte.","Internacional"],
  ["senhora","Senhora","José de Alencar",1877,"1875","pt-BR","Romance","#7A3B4F","Aurélia usa a fortuna para comprar o marido que a desprezou — e cobrar a dívida em amor.","Senhora José de Alencar",BR,"Brasil"],
  ["luciola","Lucíola","José de Alencar",1877,"1862","pt-BR","Romance","#8C4A6B","Paulo se apaixona por Lúcia, a cortesã mais desejada do Rio, e descobre o preço do julgamento.","Lucíola José de Alencar",BR,"Brasil"],
  ["o-ateneu","O Ateneu","Raul Pompeia",1895,"1888","pt-BR","Romance","#2F4A5C","Sérgio entra no colégio interno do Dr. Aristarco e aprende como o mundo premia a aparência.","O Ateneu Raul Pompeia",BR,"Brasil"],
  ["o-mulato","O Mulato","Aluísio Azevedo",1913,"1881","pt-BR","Romance","#6B3A2A","Raimundo volta ao Maranhão formado e rico, mas o preconceito racial decide o seu destino.","O mulato Aluísio Azevedo",BR,"Brasil"],
  ["a-escrava-isaura","A Escrava Isaura","Bernardo Guimarães",1884,"1875","pt-BR","Romance","#5C6650","Isaura, escravizada e branca, foge do assédio do senhor Leôncio em busca de liberdade.","A escrava Isaura Bernardo Guimarães",BR,"Brasil"],
  ["memorias-de-um-sargento-de-milicias","Memórias de um Sargento de Milícias","Manuel Antônio de Almeida",1861,"1854","pt-BR","Romance","#8A6D3B","Leonardo, o malandro do Rio, escapa de cada enrascada com sorte, humor e ginga.","Memórias de um sargento de milícias",BR,"Brasil"],
  ["quincas-borba","Quincas Borba","Machado de Assis",1908,"1891","pt-BR","Romance","#4A3B5C","Rubião herda uma fortuna e aprende que, para os bajuladores, ao vencedor as batatas.","Quincas Borba Machado de Assis",BR,"Brasil"],
  ["inocencia","Inocência","Visconde de Taunay",1899,"1872","pt-BR","Romance","#3E6B4F","No sertão, Inocência e o médico Cirino vivem um amor proibido pela honra do pai.","Inocência Visconde de Taunay",BR,"Brasil"],
  ["helena","Helena","Machado de Assis",1908,"1876","pt-BR","Romance","#9A4A6B","Helena entra na família Vale como filha reconhecida — e um segredo muda tudo.","Helena Machado de Assis",BR,"Brasil"],
  ["a-cidade-e-as-serras","A Cidade e as Serras","Eça de Queirós",1900,"1901","pt-PT","Romance","#3C4F76","Jacinto troca o luxo de Paris pela vida simples nas serras e redescobre a felicidade.","A cidade e as serras Eça de Queirós",BR,"Portugal"],
  ["casa-de-pensao","Casa de Pensão","Aluísio Azevedo",1913,"1884","pt-BR","Romance","#8A3B2E","Numa pensão do Rio, uma armadilha de casamento vira escândalo, julgamento e tragédia.","Casa de pensão Aluísio Azevedo",BR,"Brasil"],
  ["o-seminarista","O Seminarista","Bernardo Guimarães",1884,"1872","pt-BR","Romance","#7A4E2D","Eugênio é obrigado a ser padre, ama em segredo e enlouquece na primeira missa.","O seminarista Bernardo Guimarães",BR,"Brasil"],
  ["a-carne","A Carne","Júlio Ribeiro",1890,"1888","pt-BR","Romance","#6E1423","Lenita, educada como homem, descobre o desejo e desafia as regras da sociedade.","A carne Júlio Ribeiro",BR,"Brasil"],
  ["os-sertoes","Os Sertões","Euclides da Cunha",1909,"1902","pt-BR","História","#5B3A29","A Terra, o Homem e a Luta: o retrato de Canudos e do Brasil do sertão.","Os sertões Euclides da Cunha",BR,"Brasil"],
  ["jane-eyre","Jane Eyre","Charlotte Brontë",1855,"1847","en","Romance","#5B4A6B","Órfã e pobre, Jane enfrenta Thornfield e o segredo do Sr. Rochester sem abrir mão de si.","Jane Eyre Charlotte Bronte",US,"Internacional"],
  ["o-morro-dos-ventos-uivantes","O Morro dos Ventos Uivantes","Emily Brontë",1848,"1847","en","Romance","#3A3F4A","Heathcliff e Catherine: um amor que atravessa a morte e assombra duas gerações.","Wuthering Heights Emily Bronte",US,"Internacional"],
  ["madame-bovary","Madame Bovary","Gustave Flaubert",1880,"1857","en","Romance","#7A2E3A","Emma sonha com a vida dos romances e afunda em dívidas, amantes e desilusão.","Madame Bovary Flaubert",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["o-conde-de-monte-cristo","O Conde de Monte Cristo","Alexandre Dumas",1870,"1844","en","Aventura","#1D3557","Preso injustamente, Edmond Dantès escapa, encontra um tesouro e volta para se vingar.","The Count of Monte Cristo Dumas",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["anna-karenina","Anna Karenina","Liev Tolstói",1910,"1878","en","Romance","#6E1423","Anna abandona tudo por Vrónski, enquanto Liévin busca outro sentido para a vida.","Anna Karenina Tolstoy",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Rússia"],
  ["dom-quixote","Dom Quixote","Miguel de Cervantes",1616,"1605","en","Aventura","#8C6D2F","Um fidalgo louco de livros sai pelo mundo como cavaleiro, com Sancho Pança ao lado.","Don Quixote Cervantes",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["robinson-crusoe","Robinson Crusoé","Daniel Defoe",1731,"1719","en","Aventura","#2F5D50","Náufrago numa ilha deserta, Robinson reconstrói a vida do zero — até encontrar Sexta-feira.","Robinson Crusoe Defoe",US,"Internacional"],
  ["os-miseraveis","Os Miseráveis","Victor Hugo",1885,"1862","en","Romance","#33415C","Jean Valjean foge do passado, Javert o persegue e Paris se levanta em barricadas.","Les Misérables Victor Hugo",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["guerra-e-paz","Guerra e Paz","Liev Tolstói",1910,"1869","en","Romance","#4B3F2F","Natasha, Pierre e Andrei atravessam a invasão de Napoleão e o sentido da história.","War and Peace Tolstoy",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Rússia"],
  ["os-tres-mosqueteiros","Os Três Mosqueteiros","Alexandre Dumas",1870,"1844","en","Aventura","#2E86AB","D'Artagnan e os três mosqueteiros enfrentam Richelieu e Milady: um por todos, todos por um.","The Three Musketeers Dumas",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["o-corcunda-de-notre-dame","O Corcunda de Notre-Dame","Victor Hugo",1885,"1831","en","Romance","#5C2A4D","Quasímodo protege Esmeralda na catedral, entre o amor, a fé e a perseguição.","The Hunchback of Notre Dame Hugo",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["ivanhoe","Ivanhoé","Walter Scott",1832,"1819","en","Aventura","#9C6644","Cavaleiros, torneios e o mistério do Cavaleiro Negro na Inglaterra medieval.","Ivanhoe Walter Scott",US,"Internacional"],
  ["o-ultimo-dos-moicanos","O Último dos Moicanos","James Fenimore Cooper",1851,"1826","en","Aventura","#386FA4","Na guerra entre franceses e ingleses, Hawkeye protege Cora e Alice na fronteira.","The Last of the Mohicans Cooper",US,"Internacional"],
  ["tess","Tess","Thomas Hardy",1928,"1891","en","Romance","#C06C84","Tess busca uma vida honesta e é punida por um mundo que não perdoa as mulheres.","Tess of the d'Urbervilles Hardy",US,"Internacional"],
  ["o-medico-e-o-monstro","O Médico e o Monstro","Robert Louis Stevenson",1894,"1886","en","Terror","#2B2B2B","Dr. Jekyll cria uma poção que liberta Mr. Hyde — e perde o controle sobre ele.","Dr Jekyll and Mr Hyde Stevenson",US,"Internacional"],
  ["a-queda-da-casa-de-usher","A Queda da Casa de Usher","Edgar Allan Poe",1849,"1839","en","Terror","#4B2E3A","Um amigo visita a mansão dos Usher e assiste à casa — e à família — ruir.","The Fall of the House of Usher Poe",US,"Internacional"],
  ["carmilla","Carmilla","Joseph Sheridan Le Fanu",1873,"1872","en","Terror","#5C2A4D","Uma visitante misteriosa suga a vida de Laura, noite após noite, no castelo da Estíria.","Carmilla Le Fanu",US,"Internacional"],
  ["a-volta-do-parafuso","A Volta do Parafuso","Henry James",1916,"1898","en","Terror","#3A4A3F","Uma governanta vê fantasmas nas crianças — ou vê o que o medo quer que ela veja?","The Turn of the Screw Henry James",US,"Internacional"],
  ["o-magico-de-oz","O Mágico de Oz","L. Frank Baum",1919,"1900","en","Fantasia","#2E86AB","Dorothy segue a estrada de tijolos amarelos com o Espantalho, o Lenhador e o Leão.","The Wonderful Wizard of Oz Baum",US,"Internacional"],
  ["peter-pan","Peter Pan","J. M. Barrie",1937,"1911","en","Fantasia","#386FA4","Peter Pan leva Wendy e os irmãos à Terra do Nunca, onde ninguém precisa crescer.","Peter Pan J M Barrie",US,"Internacional"],
  ["viagem-ao-centro-da-terra","Viagem ao Centro da Terra","Júlio Verne",1905,"1864","en","Aventura","#9C6644","Um manuscrito leva o professor Lidenbrock e Axel ao interior da Terra, por um vulcão.","Journey to the Centre of the Earth Verne",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["a-maquina-do-tempo","A Máquina do Tempo","H. G. Wells",1946,"1895","en","Ficção científica","#566246","Um viajante salta para o ano 802.701 e encontra a humanidade dividida em Eloi e Morlocks.","The Time Machine H G Wells",US,"Internacional"],
  ["o-cao-dos-baskerville","O Cão dos Baskerville","Arthur Conan Doyle",1930,"1902","en","Mistério","#4B3F2F","Holmes investiga a maldição dos Baskerville e o cão que assombra o brejo de Dartmoor.","The Hound of the Baskervilles Doyle",BR,"Internacional"],
  ["a-carta-roubada","A Carta Roubada","Edgar Allan Poe",1849,"1844","en","Mistério","#33415C","Dupin recupera uma carta roubada que a polícia procurou em vão — estava à vista de todos.","The Purloined Letter Poe",US,"Internacional"],
  ["o-horla","O Horla","Guy de Maupassant",1893,"1887","en","Terror","#6E1423","Um homem sente uma presença invisível sugar suas noites — e não sabe se é loucura.","The Horla Maupassant",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["a-lenda-do-cavaleiro-sem-cabeca","A Lenda do Cavaleiro sem Cabeça","Washington Irving",1859,"1820","en","Terror","#4F4A45","Ichabod Crane corteja Katrina em Sleepy Hollow — até encontrar o cavaleiro sem cabeça.","The Legend of Sleepy Hollow Irving",US,"Internacional"],
  ["vinte-mil-leguas-submarinas","Vinte Mil Léguas Submarinas","Júlio Verne",1905,"1870","en","Aventura","#1D3557","A bordo do Nautilus, o capitão Nemo mostra as maravilhas e os perigos dos oceanos.","Twenty Thousand Leagues Under the Seas Verne",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["a-ilha-do-tesouro","A Ilha do Tesouro","Robert Louis Stevenson",1894,"1883","en","Aventura","#2F5D50","Jim Hawkins encontra o mapa de Flint e embarca com piratas atrás do tesouro.","Treasure Island Stevenson",US,"Internacional"],
  ["o-livro-da-selva","O Livro da Selva","Rudyard Kipling",1936,"1894","en","Aventura","#5C6650","Mowgli, criado por lobos, aprende a Lei da Selva e enfrenta o tigre Shere Khan.","The Jungle Book Kipling",US,"Internacional"],
  ["as-viagens-de-gulliver","As Viagens de Gulliver","Jonathan Swift",1745,"1726","en","Fantasia","#2E86AB","Gulliver naufraga em Lilipute, Brobdingnag e na terra dos cavalos que falam.","Gulliver's Travels Swift",US,"Internacional"],
  ["a-divina-comedia","A Divina Comédia","Dante Alighieri",1321,"1320","en","Épico","#9C6644","Guiado por Virgílio e Beatriz, Dante atravessa o Inferno, o Purgatório e o Paraíso.","Divine Comedy Dante",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["fausto","Fausto","Johann Wolfgang von Goethe",1832,"1808","en","Poesia","#4A3B5C","Fausto vende a alma a Mefistófeles por conhecimento — e paga o preço com Margarida.","Faust Goethe",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["os-lusiadas","Os Lusíadas","Luís de Camões",1580,"1572","pt-PT","Épico","#386FA4","A viagem de Vasco da Gama à Índia, cantada em dez cantos, com deuses e tempestades.","Os Lusíadas Camões",BR,"Portugal"],
  ["a-guerra-dos-mundos","A Guerra dos Mundos","H. G. Wells",1946,"1898","en","Ficção científica","#566246","Marcianos invadem a Terra com máquinas de guerra — e só as bactérias os detêm.","The War of the Worlds Wells",US,"Internacional"],
  ["ressurreicao","Ressurreição","Liev Tolstói",1910,"1899","en","Romance","#7B2D26","Nekhliudov, jurado, reconhece a ré: é Maslova, a quem arruinou anos antes — e tenta reparar.","Resurrection Tolstoy",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Rússia"],
  ["a-morte-de-ivan-ilitch","A Morte de Ivan Ilitch","Liev Tolstói",1910,"1886","en","Romance","#33415C","Um juiz bem-sucedido descobre que está morrendo — e que viveu uma vida de mentira.","The Death of Ivan Ilyich Tolstoy",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Rússia"],
  ["os-irmaos-karamazov","Os Irmãos Karamazov","Fiódor Dostoiévski",1881,"1880","en","Romance","#3A3F4A","Três irmãos, um pai assassinado e a pergunta: se Deus não existe, tudo é permitido?","The Brothers Karamazov Dostoevsky",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Rússia"],
  ["o-idiota","O Idiota","Fiódor Dostoiévski",1881,"1869","en","Romance","#5B4A6B","O príncipe Michkin, bom demais para o mundo, é destruído pela sociedade de São Petersburgo.","The Idiot Dostoevsky",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Rússia"],
  ["memorias-do-subsolo","Memórias do Subsolo","Fiódor Dostoiévski",1881,"1864","en","Romance","#2B2B2B","Um homem do subsolo declara guerra ao mundo, à razão e a si mesmo.","Notes from Underground Dostoevsky",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Rússia"],
  ["noites-brancas","Noites Brancas","Fiódor Dostoiévski",1881,"1848","en","Romance","#C06C84","Um sonhador e Nástenka vivem quatro noites brancas de amor em São Petersburgo.","White Nights Dostoevsky",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Rússia"],
  ["almas-mortas","Almas Mortas","Nikolai Gogol",1852,"1842","en","Romance","#6B3A2A","Tchítchikov compra servos mortos no papel para parecer rico — e desmascara a Rússia.","Dead Souls Gogol",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Rússia"],
  ["o-capote","O Capote","Nikolai Gogol",1852,"1842","en","Conto","#4F4A45","Akaki Akakievitch economiza tudo por um capote novo — e o perde na primeira noite de uso.","The Overcoat Gogol",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Rússia"],
  ["pais-e-filhos","Pais e Filhos","Ivan Turguêniev",1883,"1862","en","Romance","#2F4A5C","Bazarov, o niilista, desafia a geração dos pais — e descobre que o coração não obedece.","Fathers and Sons Turgenev",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Rússia"],
  ["eugene-onegin","Eugene Onegin","Alexander Pushkin",1837,"1833","en","Poesia","#7A2E3A","Onegin rejeita o amor de Tatiana e passa a vida tentando recuperar o que perdeu.","Eugene Onegin Pushkin",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Rússia"],
  ["um-heroi-do-nosso-tempo","Um Herói do Nosso Tempo","Mikhail Lermontov",1841,"1840","en","Romance","#3C4F76","Petchorin, o herói cínico do Cáucaso, destrói todos ao redor — inclusive a si mesmo.","A Hero of Our Time Lermontov",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Rússia"],
  ["a-gaivota","A Gaivota","Anton Tchekhov",1904,"1896","en","Teatro","#8C4A6B","Numa casa de campo, artistas e amores cruzados discutem a arte — e uma gaivota morre.","The Seagull Chekhov",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Rússia"],
  ["a-princesa-de-marte","A Princesa de Marte","Edgar Rice Burroughs",1950,"1912","en","Fantasia","#7A2E3A","John Carter acorda em Marte e luta por uma princesa entre guerras e estranhos mares secos.","A Princess of Mars Edgar Rice Burroughs",US,"Internacional"],
  ["o-castelo-de-otranto","O Castelo de Otranto","Horace Walpole",1797,"1764","en","Fantasia","#3A3F4A","Uma profecia, um elmo gigante e um castelo assombrado: o romance gótico que inventou o gênero.","The Castle of Otranto Horace Walpole",US,"Internacional"],
  ["as-mil-e-uma-noites","As Mil e Uma Noites","Anônimo",null,"séc. IX","en","Fantasia","#8C6D2F","Sherazade conta uma história por noite para adiar a morte — e salvar um reino.","One Thousand and One Nights",US + " Autoria antiga; a tradução precisa ser conferida na fonte.","Internacional"],
  ["contos-dos-irmaos-grimm","Contos dos Irmãos Grimm","Jacob e Wilhelm Grimm",1863,"1812","en","Fantasia","#2F5D50","Chapeuzinho, Cinderela, Branca de Neve e os contos que ensinaram o mundo a sonhar.","Grimm's Fairy Tales",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["o-quebra-nozes","O Quebra-Nozes","E.T.A. Hoffmann",1822,"1816","en","Fantasia","#5B4A6B","Na noite de Natal, Marie vê seu quebra-nozes ganhar vida e partir para a guerra contra o Rei dos Ratos.","The Nutcracker Hoffmann",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["reinacoes-de-narizinho","Reinações de Narizinho","Monteiro Lobato",1948,"1931","pt-BR","Fantasia","#C06C84","Narizinho, Pedrinho e a boneca Emília vivem aventuras no Sítio do Picapau Amarelo.","Reinações de Narizinho Monteiro Lobato",BR,"Brasil"],
  ["o-mestre-e-margarida","O Mestre e Margarida","Mikhail Bulgakov",1940,"1966","en","Realismo mágico","#1E4D3B","O diabo visita Moscou com um gato falante, enquanto um escritor proibido reencontra seu amor.","The Master and Margarita Bulgakov",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Rússia"],
  ["macunaima","Macunaíma","Mário de Andrade",1945,"1928","pt-BR","Realismo mágico","#9A6B1F","O herói sem caráter nasce na selva, perde a muiraquitã e atravessa o Brasil atrás dela.","Macunaíma Mário de Andrade",BR,"Brasil"],
  ["o-alienista","O Alienista","Machado de Assis",1908,"1882","pt-BR","Realismo mágico","#4A3B5C","O Dr. Simão Bacamarte decide internar a cidade inteira em nome da ciência — e a loucura muda de lado.","O Alienista Machado de Assis",BR,"Brasil"],
  ["o-homem-da-areia","O Homem da Areia","E.T.A. Hoffmann",1822,"1816","en","Terror","#2B2B2B","Natanael teme o Homem da Areia desde criança — e o medo cresce com ele até a tragédia.","The Sandman Hoffmann",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["as-aventuras-do-barao-de-munchhausen","As Aventuras do Barão de Münchhausen","Rudolf Erich Raspe",1794,"1785","en","Fantasia","#386FA4","O Barão voa em bala de canhão, viaja à Lua e conta as maiores mentiras já contadas.","Baron Munchausen Raspe",US,"Internacional"],
  ["o-sonho-de-uma-noite-de-verao","O Sonho de uma Noite de Verão","William Shakespeare",1616,"1595","en","Fantasia","#7A4E2D","Numa noite na floresta, fadas, amantes e atores se perdem num feitiço de amor e enganos.","A Midsummer Night's Dream Shakespeare",US,"Internacional"],
  ["os-assassinatos-da-rua-morgue","Os Assassinatos da Rua Morgue","Edgar Allan Poe",1849,"1841","en","Mistério","#33415C","Duas mulheres mortas num quarto trancado — e o detetive Dupin enxerga o que ninguém viu.","The Murders in the Rue Morgue Poe",US,"Internacional"],
  ["o-misterio-do-quarto-amarelo","O Mistério do Quarto Amarelo","Gaston Leroux",1927,"1907","en","Suspense policial","#4B3F2F","Um quarto trancado por dentro, uma vítima ferida e um repórter que desafia o impossível.","The Mystery of the Yellow Room Leroux",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["o-fantasma-da-opera","O Fantasma da Ópera","Gaston Leroux",1927,"1910","en","Mistério","#6E1423","Na Ópera de Paris, uma voz na sombra ama Christine e exige o palco só para ela.","The Phantom of the Opera Leroux",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["arsene-lupin-ladrao-de-casaca","Arsène Lupin, Ladrão de Casaca","Maurice Leblanc",1941,"1907","en","Suspense policial","#1D3557","O ladrão mais elegante da França rouba, some e assina o crime — sempre um passo à frente.","Arsene Lupin Gentleman Burglar Leblanc",BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte.","Internacional"],
  ["um-estudo-em-vermelho","Um Estudo em Vermelho","Arthur Conan Doyle",1930,"1887","en","Suspense policial","#5C2A4D","Watson conhece Holmes e o primeiro caso: um morto, a palavra RACHE e uma vingança antiga.","A Study in Scarlet Conan Doyle",US,"Internacional"],
  ["o-signo-dos-quatro","O Signo dos Quatro","Arthur Conan Doyle",1930,"1890","en","Suspense policial","#2F4A5C","Um tesouro de Agra, um pacto de quatro homens e um mistério que atravessa o Império.","The Sign of the Four Conan Doyle",US,"Internacional"],
  ["o-escaravelho-de-ouro","O Escaravelho de Ouro","Edgar Allan Poe",1849,"1843","en","Mistério","#8A6D3B","Um escaravelho de ouro, um pergaminho e um código que leva a um tesouro enterrado.","The Gold-Bug Poe",US,"Internacional"],
  ["o-misterio-de-marie-roget","O Mistério de Marie Rogêt","Edgar Allan Poe",1849,"1842","en","Mistério","#3E6B4F","Dupin investiga a morte real de uma jovem de Paris usando só os jornais.","The Mystery of Marie Roget Poe",US,"Internacional"],
  ["a-inocencia-do-padre-brown","A Inocência do Padre Brown","G. K. Chesterton",1936,"1911","en","Mistério","#566246","Um padre baixinho e distraído resolve crimes que a polícia não entende.","The Innocence of Father Brown Chesterton",US,"Internacional"],
  ["o-homem-que-era-quinta-feira","O Homem que Era Quinta-Feira","G. K. Chesterton",1936,"1908","en","Suspense policial","#7B2D26","Um poeta infiltrado numa conspiração anarquista descobre que ninguém é quem parece.","The Man Who Was Thursday Chesterton",US,"Internacional"],
  ["o-misterio-de-edwin-drood","O Mistério de Edwin Drood","Charles Dickens",1870,"1870","en","Mistério","#9C6644","Edwin some na noite de Natal e Dickens morre sem revelar o final — o maior mistério da literatura.","The Mystery of Edwin Drood Dickens",US,"Internacional"],
  ["o-vale-do-medo","O Vale do Medo","Arthur Conan Doyle",1930,"1915","en","Suspense policial","#6B3A2A","Um bilhete cifrado leva Holmes a uma sociedade secreta no vale dos mineiros.","The Valley of Fear Conan Doyle",US,"Internacional"],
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
  const [slug, title, author, death, year, lang, category, color, desc, query, note, origin] = r;
  const blocks: SummaryBlock[] = summaries[slug].summary;
  const words = blocks.reduce((n, b) => n + b.text.split(/\s+/).length, 0);
  return {
    id: slug, slug, title, author, authorDeathYear: death, originalYear: year, language: lang,
    category, origin, tags: [category, origin, author], description: desc, coverColor: color,
    coverText: title.replace(/^(O|A|As|Os) /, ""), readingTimeMinutes: Math.max(1, Math.round(words / WORDS_PER_MIN_READ)),
    listeningTimeMinutes: Math.max(1, Math.round((MP3[slug]?.seconds ?? (words / WORDS_PER_MIN_LISTEN) * 60) / 60)),
    sourceName: "Project Gutenberg / Domínio Público", sourceUrl: GUT(query), license: "Domínio Público",
    publicDomainNote: note, summary: blocks, fullTextUrl: GUT(query),
    audio: MP3[slug]
      ? { summaryMp3Url: withBase(`/audio/${slug}-resumo.mp3`), durationSeconds: MP3[slug].seconds, narrator: MP3[slug].narrator, voiceType: "neural" }
      : { durationSeconds: Math.round((words / WORDS_PER_MIN_LISTEN) * 60), narrator: "Voz do aparelho", voiceType: "natural" },
  };
}

export const catalog: Book[] = rows.map(build);
export const getBook = (slug: string) => catalog.find((b) => b.slug === slug);
export const categories = [...new Set(catalog.map((b) => b.category))];
export const origins = [...new Set(catalog.map((b) => b.origin))];
export const getBooksByOrigin = (origin: string) => catalog.filter((b) => b.origin === origin);
export const getBooksByCategory = (category: string) => catalog.filter((b) => b.category === category);
