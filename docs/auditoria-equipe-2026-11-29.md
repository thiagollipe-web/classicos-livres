# Auditoria da equipe — Clássicos Livres

**Data:** 29 de novembro de 2026
**Equipe:** redatores, editores, revisores, especialista em letras, marketing, webdesigner e testadores (7 subagentes, um por papel)
**Escopo:** repositório `~/workspace/classicos-livres` e site no ar em https://thiagollipe-web.github.io/classicos-livres/
**Método:** cada papel trabalhou só com leitura e testes — nenhum arquivo do projeto foi alterado.
**Verificação de base (confirmada por editores e testadores):** 108 obras no catálogo; origens Brasil 23, Rússia 16, Portugal 5, Internacional 64; 15 categorias; 70 autores distintos; build gera 227 páginas; ESLint limpo nos arquivos principais.

## Resumo executivo

| Área | Nota | Veredito em uma frase |
| --- | --- | --- |
| Redação (fidelidade dos resumos) | 7/10 | Bons resumos na maioria, mas 4 erros graves de enredo em 14 amostras, 3 deles no lote mais recente. |
| Edição (consistência editorial) | 7/10 | Números e dados consistentes, mas os links "Ver as 25/12" entregam menos obras do que anunciam. |
| Revisão (português) | 9/10 | Só 2 erros em 10 resumos inteiros + toda a interface — o texto está muito limpo. |
| Letras (rigor literário e jurídico) | 9/10 | Todas as datas e a situação de domínio público no Brasil estão corretas; os erros são de categoria. |
| Marketing (posicionamento e SEO) | 6/10 | Sitemap, robots e JSON-LD bons, mas o site não tem imagem de compartilhamento, analytics nem funil de retorno. |
| Design (experiência) | 7/10 | Base de contraste AAA e hierarquia forte, mas o menu estoura no celular e o texto sobre as capas claras falha no contraste. |
| Testes (verificação técnica) | 9/10 | Build limpo, site no ar funcionando, áudio sem link quebrado; 1 filtro não pôde ser verificado pelo extrator de texto. |

**Conclusão geral:** o projeto está sólido e no ar, sem nenhum problema jurídico de domínio público e sem nada quebrado no essencial. O que mais urge corrigir é conteúdo errado em 4 resumos, os links de seção que prometem mais obras do que entregam e o rodapé com o número antigo (84 em vez de 108). Nenhum desses itens exige redesenho — são correções pontuais.

## Achados por papel

### 1. Redatores — qualidade dos resumos

Amostra: 14 resumos lidos integralmente (`a-princesa-de-marte`, `o-alienista`, `macunaima`, `o-mestre-e-margarida`, `os-assassinatos-da-rua-morgue`, `o-castelo-de-otranto`, `dom-casmurro`, `memorias-postumas-bras-cubas`, `crime-e-castigo`, `anna-karenina`, `dracula`, `o-conde-de-monte-cristo`, `a-metamorfose`, `frankenstein`).

**Alta gravidade (erros de enredo):**

- **R1 — `a-princesa-de-marte.json`, bloco 7.** Trecho: "O livro termina com John Carter feliz ao lado da princesa, entre os homens vermelhos e com a amizade dos tharks." Errado: depois de 9 anos casado, Carter entra na usina de ar em colapso, asfixia-se e acorda de volta na Terra, separado de Dejah Thoris. O desfecho do livro 1 é o retorno involuntário à Terra.
- **R2 — `anna-karenina.json`, bloco 6 (contradição interna).** Trecho: "Anna e Vronski viajam pela Itália, onde nasce a filha deles, e depois voltam à Rússia." Errado: a filha (Annie) já nasceu no bloco 5, em São Petersburgo, no parto em que Anna quase morre; a viagem à Itália é depois.
- **R3 — `o-castelo-de-otranto.json`, bloco 5.** Trecho: "Manfred, procurando Isabella nos subterrâneos com um punhal na mão, encontra uma figura no escuro e, acreditando que é Theodore, golpeia sem olhar. É Matilda, sua filha…" Errado: Manfred esfaqueia Matilda porque a confunde com **Isabella** — ele fora à igreja/tumba convencido de que Isabella estava ali com Theodore.
- **R4 — `o-alienista.json`, bloco 2.** Trecho: "o Costa, que acredita ter herdado uma fortuna e gasta sem parar". Errado, é o inverso: Costa é o primeiro internado porque **perdeu toda a herança emprestando dinheiro e não consegue cobrar dos devedores**. É um credor arruinado, não um herdeiro gastador.

**Média gravidade:**

- **R5 — `a-princesa-de-marte.json`, bloco 1.** "sob dois sóis pequenos" — Barsoom tem **duas luas** (Cluros e Thuria), não dois sóis.
- **R6 — `a-princesa-de-marte.json`, bloco 2.** "o apresentam a Tars Tarkas, o jeddak, ou chefe, do bando" — nesse ponto Tars Tarkas é um **jed** (chefe menor); o jeddak é Lorquas Ptomel. Tars só se torna jeddak depois.
- **R7 — `o-alienista.json`, bloco 3.** "A Casa Verde cresce até abrigar três quartos da população de Itaguaí" — Machado diz **quatro quintos** ("quatro quintos da população estavam aposentados naquele estabelecimento").
- **R8 — `o-mestre-e-margarida.json`, bloco 7.** "Woland também devolve a Ivan a paz" — a paz/descanso é concedida ao **Mestre e a Margarida**; Ivan torna-se professor e continua assombrado nas noites de lua cheia.
- **R9 — `dracula.json`, bloco 8.** O ataque em que Drácula obriga Mina a beber seu sangue é localizado em "Hillingham", casa da família Westenra; o ataque acontece no quarto dos Harker na casa do Dr. Seward, em Purfleet.
- **R10 — `o-alienista.json`, bloco 4.** "Bacamarte pede ajuda ao governo da província, que manda tropas para proteger a Casa Verde. A revolta é sufocada, Porfírio é preso e depois solto" — impreciso na sequência: Porfírio **toma o governo**, decreta a abolição da Casa Verde e o desterro de Bacamarte, é derrubado por João Pina, e só então a força do vice-rei restabelece a ordem e entrega Porfírio a Bacamarte.

**A verificar (não confirmados pelos redatores):**

- **R11 — `o-mestre-e-margarida.json`, bloco 5.** "quebra tudo com a ajuda de um hipopótamo invisível" — Behemoth é um **gato preto enorme** ("begemot" significa hipopótamo em russo — provável origem da confusão); não confirmado que ele ajude Margarida a destruir o apartamento de Latunski.
- **R12 — `macunaima.json`, bloco 5.** "O herói tenta de tudo: seduz a filha do gigante…" — não confirmado que Macunaíma seduza a filha de Venceslau Pietro Pietra (Piamã).
- **R13 — `o-alienista.json`, bloco 2.** "o Mateus, obcecado por bajular os outros" — mania não confirmada nas fontes consultadas.
- **R14 — `frankenstein.json`, bloco 12.** "confessa que, se tivesse a chance, faria tudo de novo, em nome da ciência" — as palavras finais de Victor a Walton são sobretudo advertência contra a ambição; precisa checar no texto.
- **R15 — `o-mestre-e-margarida.json`, bloco 1.** "ao atravessar a rua escorrega nos trilhos e um bonde o decapita" — impreciso: Berlioz escorrega no **óleo de girassol derramado por Annushka** sobre os trilhos.

**Problema sistêmico (média):** o padrão anunciado é de 8 blocos com 2 parágrafos, mas os resumos avaliados variam de **7 a 14 blocos** (`a-metamorfose` 7, `dom-casmurro` 14, `memorias-postumas-bras-cubas` 14, `frankenstein` 12, `crime-e-castigo` 11, `dracula` 10); em `crime-e-castigo` vários blocos têm 4 parágrafos. Lotes escritos com instruções diferentes quebram a uniformidade prometida ao leitor.

**Pontos fortes:** fidelidade ao mecanismo do mistério em `os-assassinatos-da-rua-morgue` (prego partido, tufo de pelos, marinheiro maltês, libertação de Le Bon, tudo na ordem certa); precisão dos detalhes em `dracula` (quatro transfusões, "Bloofer Lady", desfecho com o kukri e Quincey); `crime-e-castigo` acerta o arco completo (teoria dos homens extraordinários, Lisavieta, Porfíri, Lújin desmascarado, suicídio de Svidrigáilov, 8 anos na Sibéria).

### 2. Editores — estrutura e consistência editorial

Números verificados por contagem direta de `src/data/catalog.ts` (108 linhas): origens 23/16/5/64; categorias Romance 44, Fantasia 12, Aventura 11, Terror 9, Mistério 9, Suspense policial 6, Épico 4, Realismo mágico 3, Filosofia 2, Ficção científica 2, Poesia 2, Estratégia 1, História 1, Conto 1, Teatro 1; 70 autores; idiomas pt-BR 23, pt-PT 5, en 80. Nenhum ano errado e nenhuma descrição duplicada nas 108 obras; as 3 publicações póstumas (Maquiavel 1527/1532, Eça 1900/1901, Bulgakov 1940/1966) são legítimas, não erros.

**Achados:**

- **E1 (alta) — Links "Ver as N" das seções agregadas mostram menos obras do que prometem.** `src/data/sections.ts:37-44` e `:66-73`; `src/components/Library.tsx:20-23`. A seção "Fantasia e aventura" filtra Fantasia+Aventura+Ficção científica (= 25) mas o `href` é `/biblioteca?categoria=Fantasia`, que entrega 12 obras (a biblioteca filtra por igualdade exata). "Filosofia e estratégia" soma 7 categorias (= 12) mas o link entrega 2. Correção: criar parâmetro de seção (ex.: `/biblioteca?secao=fantasia`) ou ajustar os `href`s ao filtro real.
- **E2 (média) — Sherlock Holmes dividido entre "Mistério" e "Suspense policial" sem critério.** `catalog.ts:30,75,115,116,122`: "As Aventuras de Sherlock Holmes" e "O Cão dos Baskerville" em Mistério; "Um Estudo em Vermelho", "O Signo dos Quatro" e "O Vale do Medo" em Suspense policial. Mesmo autor, mesmo detetive. Correção: unificar os 5 em "Mistério" ou documentar o critério e aplicá-lo a Poe e Chesterton também.
- **E3 (média) — "O Alienista" como "Realismo mágico".** `catalog.ts:107`. Conto satírico-realista de 1882, anterior em décadas ao realismo mágico. Correção: "Conto" (categoria já existente) ou "Romance".
- **E4 (média) — Filtro "Idioma do original" mostra o idioma da tradução.** `src/components/Library.tsx:56-58`. O campo `language` registra o idioma do texto-fonte no Gutenberg: `Crime e Castigo` (russo), `Madame Bovary` (francês), `Fausto` (alemão) e `O Príncipe` (italiano) estão todos como `"en"`. Correção: renomear para "Idioma do texto-fonte" ou trocar o campo para o idioma original real.
- **E5 (média) — Transliteração russa em duas convenções.** `catalog.ts`: "Fiódor Dostoiévski", "Liev Tolstói", "Ivan Turguêniev", "Anton Tchekhov" (aportuguesado) vs. "Alexander Pushkin", "Nikolai Gogol", "Mikhail Lermontov", "Mikhail Bulgakov" (inglês). Correção: padronizar para a forma portuguesa.
- **E6 (média) — README lista "Literatura portuguesa" como seção, mas o site não tem essa seção.** `README.md:17` vs. `src/data/sections.ts:9-73` (9 seções, nenhuma portuguesa). Correção: criar a seção portuguesa ou separar a tabela do README entre "por origem" e "por seção".
- **E7 (média) — Nota de domínio público inconsistente em obras inglesas pré-1929.** `catalog.ts:30,75`: "As Aventuras de Sherlock Holmes" traz fragmento ad hoc ("Nos EUA, obra de 1892.") e "O Cão dos Baskerville" traz só `BR`, embora tenham o mesmo status de "Um Estudo em Vermelho" (1887, nota `US`). Inversamente, `O Príncipe` (1532, original italiano) é a única obra traduzida com nota `US + atenção`. Correção: regra única — original em inglês pré-1929 → `US`; original traduzido → `BR + atenção`.
- **E8 (baixa) — README omite o Romance (44 obras, a maior categoria).** `README.md:15-24`: as linhas de gênero somam 64, não 108. Correção: incluir a linha de Romance e renomear "Filosofia, poesia e épico" para "Filosofia e estratégia", como no site.
- **E9 (baixa) — Anos em século sem era em 2 dos 5 casos.** `catalog.ts:35,101`: "séc. II" e "séc. IX" sem "d.C.", contra "séc. V a.C." e "séc. VIII a.C.". Correção: "séc. II d.C." e "séc. IX d.C.".
- **E10 (baixa) — "A Metamorfose" como "Romance".** `catalog.ts:33`: novela curta (~70 páginas). Correção: "Conto" ou criar "Novela".
- **E11 (baixa) — Iniciais sem espaço em "E.T.A. Hoffmann".** `catalog.ts:103,108`, contra "J. M. Barrie", "G. K. Chesterton", "H. G. Wells". Correção: "E. T. A. Hoffmann".
- **E12 (baixa) — Introdução da biblioteca omite 3 grupos.** `src/components/Library.tsx:31`: "Literatura brasileira, russa e internacional, terror, fantasia, mistério e filosofia" — não menciona literatura portuguesa, suspense policial nem realismo mágico.
- **E13 (baixa) — Subtítulo da seção brasileira diz "o Brasil em romance", mas inclui não-romance.** `src/data/sections.ts:12`: a seção inclui `Os Sertões` (História), `Macunaíma` e `O Alienista` (Realismo mágico).
- **E14 (baixa) — Sobre afirma regra de 70 anos que não se aplica a 3 obras sem falecimento.** `src/app/sobre/page.tsx:21-22`: "Só entram obras de autores falecidos há mais de 70 anos" — Homero, Sun Tzu e "Anônimo" têm `death: null`. Correção: "Só entram obras em domínio público: autores falecidos há mais de 70 anos, ou obras antigas de autoria desconhecida."

**Pontos fortes:** números dinâmicos e consistentes (home, Sobre e biblioteca calculam tudo a partir do catálogo); notas de domínio público cuidadosas (distinguem Brasil/EUA e avisam quando o texto integral depende da tradução); descrições precisas e sem repetição (12 casos de Sherlock Holmes, 13 capítulos de A Arte da Guerra, 10 cantos de Os Lusíadas, ano 802.701 em A Máquina do Tempo — todos corretos).

### 3. Revisores — português

Escopo: 10 resumos inteiros (8.491 palavras) + todos os textos de interface e o README. Varredura automática complementar por palavra repetida, espaço duplo e pontuação colada não achou nada além de falsos positivos.

**Erros encontrados: 2 no total (0 alta, 1 média, 1 baixa).**

- **P1 (média) — Número (singular/plural).** `src/data/summaries/um-estudo-em-vermelho.json`, bloco 4 ("O segundo morto"): "com as palavras RACHE escritas na parede". Correção: "com a palavra RACHE escrita na parede" — RACHE é uma só palavra, como o próprio resumo diz no bloco 2 ("uma única palavra: RACHE").
- **P2 (baixa) — Incoerência de gênero do mesmo referente.** `src/data/summaries/macunaima.json`, bloco 7 ("A volta à mata e as novas perdas"): "Vei, a Sol, que o toma para si […] mas o Sol não cede." Correção: uniformizar para "Vei, o Sol" (forma usada na ideia-chave do bloco: "perde os irmãos e a muiraquitã para o Sol").

**Observações de conteúdo (fora do escopo de português, repassadas aos redatores):** `a-princesa-de-marte.json`, bloco 1: "sob dois sóis pequenos" — Marte tem duas luas, não dois sóis; `contos-dos-irmaos-grimm.json`, bloco 3: contradição interna — primeiro diz que "sua fada madrinha aparece", depois que "na versão dos Grimm, são pombinhas e uma aveleira […] que ajudam a moça" (na versão dos Grimm não há fada madrinha); rodapé `src/app/layout.tsx` diz "84 obras" — desatualizado (são 108).

**Arquivos limpos:** os outros 8 resumos da amostra (`a-princesa-de-marte`, `o-mestre-e-margarida`, `o-alienista`, `os-assassinatos-da-rua-morgue`, `o-misterio-do-quarto-amarelo`, `o-vale-do-medo`, `contos-dos-irmaos-grimm`, `reinacoes-de-narizinho`); `src/app/page.tsx`, `sobre/page.tsx`, `biblioteca/page.tsx`, `offline/page.tsx`, `obra/[slug]/page.tsx`, `README.md`, todos os 11 componentes, `sections.ts`, `catalog.ts`, `lib/export.ts`, `lib/epub.ts`. Crases conferidas e corretas ("pede à Câmara", "não desobedecer à mãe", "assiste à casa — e à família — ruir").

**Estilo (não são erros):** repetição de "quarto" em "no quarto fechado do quarto andar" (Rua Morgue, bloco 1); "espingarda serrada" vs. "espingarda de cano serrado" (Vale do Medo); "{list.length} obra(s)" na biblioteca; "Sono: off" no PlayerBar (anglicismo); "até a Cuca distante" (ideia-chave vaga, Reinações bloco 5).

### 4. Especialista em letras — rigor literário e jurídico

Base jurídica aplicada: Lei 9.610/98, art. 41 (domínio público a partir de 1º de janeiro do ano seguinte ao 70º aniversário da morte do autor) e art. 43 (obra anônima: 70 anos após a primeira publicação). Amostra de 26 obras; casos de risco verificados na web; demais datas conferidas pelo conhecimento canônico.

**Vereditos obrigatórios:**

| Obra | Veredito |
| --- | --- |
| O Mestre e Margarida | **OK no Brasil** (Bulgakov m. 10/03/1940; PD desde 01/01/2011; publicação póstuma em 1966 não prorroga o prazo brasileiro). **Não** é domínio público nos EUA — e o catálogo acerta ao não reivindicar "US" nessa linha. |
| Macunaíma | **OK** (m. 25/02/1945; obra 1928; PD desde 01/01/2016). "Realismo mágico" é leitura corrente e aceitável. |
| Reinações de Narizinho | **OK** (Lobato m. 1948; obra 1931; PD desde 01/01/2019). |
| O Homem que Era Quinta-Feira | **OK** em datas e PD (Chesterton m. 14/06/1936; obra 1908; PD desde 01/01/2007); **duvidoso** na categoria "Suspense policial" (romance metafísico/alegórico, sem detetive). |
| As Mil e Uma Noites | **OK** (anônima, compilada a partir do séc. IX; PD por antiguidade, art. 43). |
| O Alienista | **OK** em datas e PD (1882); **ERRADO** na categoria "Realismo mágico". |
| A Gaivota | **OK** (escrita 1895, estreia 17/10/1896; Teatro correto). |
| Eugene Onegin | **OK** em datas e PD (edição completa 1833); **duvidoso** em "Poesia" (é romance em versos). |
| Os Sertões | **OK** em datas e PD (1902); **duvidoso** em "História" (ensaio/reportagem literária; "Ensaio" seria mais exato). |
| A Arte da Guerra | **OK** (séc. V a.C. convencional; autoria debatida, como a própria nota já adverte). |

**Demais achados:**

- **L1 (alta) — O Alienista como "Realismo mágico".** `catalog.ts:107`. Conto/novela realista-satírica de 1882; o realismo mágico é um movimento do século XX, posterior em décadas. Correção: "Conto" ou "Romance".
- **L2 (média) — "Romance" como rótulo genérico para prosa curta.** `catalog.ts:33` (`A Metamorfose`, novela de Kafka). O mesmo padrão aparece em `A Morte de Ivan Ilitch` e `Memórias do Subsolo`. Correção: "Novela".
- **L3 (média) — O Castelo de Otranto: categoria contradiz a descrição.** `catalog.ts:100`: categoria "Fantasia", mas a descrição diz "o romance gótico que inventou o gênero". Correção: "Terror" (ou "Gótico").
- **L4 (média) — O Homem que Era Quinta-Feira como "Suspense policial".** `catalog.ts:120`. Correção: "Romance" ou "Fantasia".
- **L5 (baixa/média) — A Princesa de Marte como "Fantasia".** `catalog.ts:99`. Gênero canônico: ficção científica / romance planetário (não há magia). Correção: "Ficção científica".
- **L6 (baixa) — Fausto e Eugene Onegin como "Poesia".** `catalog.ts:84,96`: drama em versos e romance em versos; "Poesia" esconde a forma.
- **L7 (baixa) — Os Sertões como "História".** `catalog.ts:52`. Decisão editorial, não erro factual.
- **L8 (baixa) — Campo `originalYear` mistura critérios.** A maioria usa a 1ª publicação em livro, mas `O Sonho de uma Noite de Verão` traz 1595 (ano provável de escrita; 1ª publicação 1600). Recomendação: sempre 1ª publicação, com nota quando for composição.
- **L9 (baixa) — As Mil e Uma Noites: "séc. IX" simplifica demais.** `catalog.ts:101`: a forma atual fixa-se nos sécs. XIII–XIV. Sugestão: "séc. IX–XIV" ou nota explicativa.
- **L10 (informativo) — O Mestre e Margarida: o ano 1966 esconde a história da obra.** Escrita 1928–1940, publicada censurada 1966–67, integral 1973. Uma nota curta no resumo resolveria.

**Nenhum erro de data de falecimento ou de ano de obra foi encontrado na amostra de 26** — incluindo os casos armadilha (publicações póstumas de Maquiavel, Eça e Bulgakov; coautoria dos Grimm; Peter Pan 1911 vs. peça 1904).

**Pontos fortes:** datas e falecimentos rigorosos inclusive nos casos difíceis; as notas de domínio público distinguem corretamente Brasil e EUA (Mestre e Margarida, Macunaíma e Reinações reivindicam só "BR"); origens corretas na amostra (Rússia vs. Internacional; Portugal vs. Brasil).

### 5. Marketing — posicionamento e descoberta

Verificado no código e no site no ar (home, `sitemap.xml`, `robots.txt`, 29/11 ~14:46 UTC).

**Pontos fortes:** sitemap completo e correto no ar (111 URLs: home + biblioteca + sobre + 108 obras, com prefixo e barra final); `robots.txt` correto; JSON-LD `Book`/`Audiobook` por obra (`src/app/obra/[slug]/page.tsx:19-27`); metadados por obra com Open Graph (`locale: "pt_BR"`, `type: "book"`); manifest PWA completo com os 3 ícones existindo; textos da home e do manifesto bons; favoritos/progresso/offline já implementados.

**Pontos fracos:**

- **M1 (alta) — Sem imagem de compartilhamento em lugar nenhum.** Nenhuma ocorrência de `metadataBase`, `og:image` ou `twitter:` em `src/`. Links compartilhados no WhatsApp/Instagram/Telegram aparecem sem capa — o pior defeito de divulgação, porque o site já tem capas tipográficas prontas (`BookCover`) que poderiam virar a imagem.
- **M2 (média) — Sem Open Graph na home e sem `canonical`.** O `metadata` raiz (`layout.tsx:9-12`) tem só `title` e `description`; não há `openGraph`, `twitter` nem `alternates.canonical` em nenhuma página.
- **M3 (média) — Sem `metadata` nas páginas de leitura e offline.** `/biblioteca` tem só `title: "Biblioteca"`; `/obra/[slug]/ler` e `/offline` caem no título genérico "Clássicos Livres".
- **M4 (média) — Rodapé desatualizado (erro factual).** `src/app/layout.tsx:43`: "Resumos originais · 84 obras em domínio público" — são 108. Aparece em todas as páginas.
- **M5 (baixa) — Inconsistência de cor de tema.** `manifest.ts`: `theme_color: "#1E4D3B"`; `layout.tsx:13`: `themeColor: "#0C0E0D"`.
- **M6 (baixa) — Sitemap sem `lastmod`/`changefreq`.** O Google não sabe o que mudou quando novas obras entram (relevante: o catálogo cresceu de 84 para 108).
- **M7 (média) — Zero medição.** Nenhuma ocorrência de analytics (`gtag`, Plausible, Umami) no código. Não há como saber de onde vem o tráfego nem qual obra converte.
- **M8 (média) — Funil vaza no retorno.** A página `/offline` é órfã: nenhum link para ela existe no `layout.tsx`, na home ou em qualquer componente (busca por `href="/offline"` retornou zero) — favoritos e progresso existem, mas o usuário não tem como voltar a eles pela navegação. Não há "Continue de onde parou" na home (busca por `Continue|continuar|de onde parou` retornou zero), embora o progresso seja registrado. O botão "Instalar o app" some em desktop depois de dispensado (`InstallPWAButton.tsx:18` retorna `null` sem `beforeinstallprompt` e fora do iOS). Sem e-mail, notificações ou "obra da semana": o retorno depende 100% da memória do usuário.
- **M9 (média) — Público não nomeado.** Nenhum texto diz para quem é o site — estudante de vestibular/ENEM, professor, leitor casual, concurseiro. "Os grandes livros da humanidade" é genérico; não há promessa de resultado (ex.: "entenda Dom Casmurro em 15 minutos"). Sem prova social, sem chamada para compartilhar (zero botões de compartilhar em todo o `src/`), sem captura de e-mail/newsletter, sem convite para sugerir a próxima obra. O Sobre é informativo e honesto ("Sem cadastro, sem paywall, sem anúncios"), mas não vende.

**3 ações concretas de divulgação:**

1. **Imagem de compartilhamento (OG) por obra + na home** (canal: WhatsApp/Telegram/redes; formato: imagem de capa). Reaproveitar o `BookCover` para gerar uma `og-image` por obra e uma para a home; declarar `openGraph.images` + `twitter:card: summary_large_image` + `metadataBase` no `layout.tsx`. Efeito imediato em qualquer compartilhamento, sem custo.
2. **Série "1 clássico por dia" no Instagram/TikTok do Thiago** (@thiagofillipesoares no Instagram, @thiagollipe no TikTok; formato: Reel/carrossel curto, 30–60 s). 108 obras, cada uma com descrição de uma frase pronta no catálogo (ex.: Dom Casmurro, `catalog.ts:15`: "Bentinho jura que foi traído por Capitu. Ou será que o ciúme é o verdadeiro traidor?"). Um vídeo por dia dá conteúdo para 108 dias; começar pelos 5 mais buscados por estudantes: Dom Casmurro, Memórias Póstumas, O Cortiço, Crime e Castigo e Frankenstein.
3. **Kit para professores: página "Para professores" + PDF imprimível** (canal: e-mail/WhatsApp de professores e grupos de Língua Portuguesa; formato: página + PDF de 1 folha). Uma página listando as obras por ano escolar/BNCC (os dados de origem e categoria já existem) + um PDF "108 clássicos gratuitos para sua turma" com QR para o site. Cada professor vira multiplicador de dezenas de alunos.

**Limitação:** não foi possível verificar o PWA instalado nem como os cards aparecem de fato no WhatsApp (exige navegador ao vivo).

### 6. Webdesigner — design e experiência

**Método e limite:** lidos 9 arquivos indicados + `Reader.tsx`, `ActionButtons.tsx`, `DownloadMenu.tsx`, `InstallPWAButton.tsx`, `Reveal.tsx`, `biblioteca/page.tsx`, `catalog.ts`, `sections.ts`. Site no ar conferido só por leitura de texto (29/11 14:46 UTC): confirma 108 obras, 70 autores, 15 gêneros. **Nenhum print foi visto** — tudo sobre layout é inferência a partir do código e de medidas calculadas (contrastes pela fórmula WCAG). Os achados de responsividade 1, 5, 11 e 13 valem uma conferência com print real antes de fechar.

**Contraste calculado (fórmula WCAG):** texto `#f2ece0` sobre `#0c0e0d` 16,46:1 (AAA); muted `#a9a79f` 8,04:1 (AAA); accent `#f5c518` 11,88:1 (AAA); preto sobre accent 12,88:1 (AAA); branco sobre verde `#1e4d3b` 9,63:1 (AAA); sépia `#4a3b27` sobre `#f4ecd8` 9,17:1 (AAA). **Falham:** accent `#f5c518` sobre capa `#C06C84` 2,25:1; sobre `#2E86AB` 2,52:1; sobre `#9A6B1F` 2,86:1; branco 90% sobre `#C06C84` 3,28:1; branco 80% sobre `#C06C84` 2,94:1.

**Achados:**

- **D1 (alta, inferência de código) — Navegação do header estoura em celular de 360 px.** `src/app/layout.tsx:30-33`: logo + 6 links em `flex … whitespace-nowrap`, sem quebra, sem hambúrguer e sem `overflow-x`. Estimativa: ~592 px de conteúdo contra ~320 px úteis. Sugestão: menu hambúrguer/colapsável no celular, ou `nav` com `overflow-x-auto`; dar `px-2 py-2` aos links.
- **D2 (alta) — Rótulo de categoria da capa é ilegível nas capas claras.** `src/components/BookCover.tsx:13`: categoria em `text-[10px] uppercase text-accent` (`#f5c518`) direto sobre `coverColor` — contraste 2,25:1 em `#C06C84` (Orgulho e Preconceito, Noites Brancas, Reinações de Narizinho), 2,52:1 em `#2E86AB` (Alice, Oz, Três Mosqueteiros), 2,86:1 em `#9A6B1F`. Sugestão: scrim escuro (`bg-black/45` ou gradiente) atrás da linha superior, ou cor do texto pela luminância de cada `coverColor`.
- **D3 (alta) — Texto branco sobre a cor sólida da capa no header da obra.** `src/app/obra/[slug]/page.tsx:29-38`: `header style={{ backgroundColor: b.coverColor }}` sem overlay. Nas capas claras, descrição (`text-white/90`) 3,28:1 e eyebrow (`text-white/80`) 2,94:1 — abaixo de 4,5:1. Sugestão: `linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.55))` sobre a cor, ou escurecer com `color-mix`.
- **D4 (média) — Rodapé com número desatualizado.** `src/app/layout.tsx:39` (verificado no ar): "84 obras em domínio público" — são 108. Sugestão: usar `{catalog.length}` ou remover o número.
- **D5 (média, inferência) — PlayerBar flutua e pode cobrir conteúdo no celular.** `src/components/PlayerBar.tsx:16` + `layout.tsx:26`: `fixed bottom-14 … md:bottom-0`; no celular o player fica 56 px acima da borda e o conteúdo interno quebra em 2–3 linhas, com altura variável que o `pb-40` do `body` pode não cobrir. Sugestão: `bottom-0` em todos os breakpoints; colapsar velocidade e timer de sono num menu no celular.
- **D6 (média) — Alvos de toque abaixo de 44 px.** Links do nav sem padding (~20 px, `layout.tsx:33`); `.chip` ~36 px (`globals.css:34`); botões do PlayerBar ~36 px (`PlayerBar.tsx:22-24`); botões da toolbar do Reader ~30 px (`Reader.tsx:31`). Sugestão: `min-height: 44px` em nav, chips e botões do player/leitor.
- **D7 (média) — Título da capa com entrelinha muito apertada.** `src/components/BookCover.tsx:16`: `leading-[.95]`; o `coverText` mais longo tem 35 caracteres ("Memórias de um Sargento de Milícias"). Sugestão: `leading-[1.02]` nas capas e `leading-[1.0]` no h1 da obra (`obra/[slug]/page.tsx:34`).
- **D8 (média) — Hierarquia fraca na página de leitura e coluna estreita no celular.** `src/app/obra/[slug]/ler/page.tsx:12-14` + `Reader.tsx:44-48`: h1 `text-3xl` (30 px) contra h2 `text-2xl` (24 px); em 360 px a coluna fica em ~280 px (~30 caracteres por linha a 18 px). Sugestão: h1 `text-4xl`, h2 `text-xl`, `p-4` no card em telas pequenas.
- **D9 (média) — Busca só existe na biblioteca e filtros não sincronizam com a URL.** `src/components/Library.tsx:14-17,38`: o estado é inicializado a partir dos `searchParams`, mas nunca escrito de volta — não dá para compartilhar ou favoritar uma busca/filtro, e clicar num chip descarta a busca digitada. A home não tem busca. Sugestão: sincronizar filtros com a URL (`router.replace` com debounce) e adicionar busca no hero.
- **D10 (média) — Prateleira "Para começar" sem affordance de rolagem.** `src/app/page.tsx:66-76` + `globals.css` (`.shelf { scrollbar-width: none }`): carrossel com 12 capas, barra oculta, sem setas, sem fade, sem `aria-label`. Sugestão: setas, fade na borda direita e `aria-label`.
- **D11 (baixa, inferência) — Seção de download da home aperta em 360 px.** `src/app/page.tsx:125-127`: capa `w-40` + cartão `w-40` + `gap-6` = 344 px contra 320 px úteis. Sugestão: `w-36` no celular ou empilhar abaixo de `sm`.
- **D12 (baixa) — Título do índice salta de 24 px para 48 px e autor/ano somem no celular.** `src/app/page.tsx:106-110`: `text-2xl md:text-5xl`; autor e ano `hidden md:block`. Sugestão: `text-3xl` no celular e autor em `text-sm` abaixo do título nas linhas móveis.
- **D13 (baixa, inferência) — Estado ativo do tema do leitor só existe para leitor de tela.** `src/components/Reader.tsx:34-35`: botões Claro/Escuro/Sépia usam `aria-pressed`, sem estilo visual para `[aria-pressed="true"]`. Sugestão: `aria-pressed:true` com `bg-accent text-black`.
- **D14 (baixa) — Título duplicado e alturas desiguais nos cards.** `src/components/BookCard.tsx:10`: título na capa e de novo no `h3`, sem `line-clamp`. Sugestão: `line-clamp-2` no `h3` com `min-h` para alinhar.

**Responsividade (inferência):** em 360 px os grids colapsam corretamente para 1 coluna e o título do hero cabe por cálculo (45 px a 12,5 vw → "CLÁSSICOS" ≈ 251 px); as quebras reais prováveis são o nav do header (D1) e o aperto dos cards de download (D11). Em desktop a escala é coerente; o risco é o h1 da obra com `leading-[.92]` em títulos longos (D7).

**Pontos fortes:** base de contraste excelente no tema escuro (tudo acima de AAA, muted passa até em corpo 12 px); hierarquia editorial forte e consistente (display serif com `clamp()`, eyebrow, manifesto, escala repetida em todas as páginas; medidas certas: leitor `max-w-2xl` com 18 px e `leading-relaxed`); acessibilidade estrutural acima do básico (`:focus-visible` com outline de 3 px, `prefers-reduced-motion`, `aria-label`, `sr-only`, leitor com 3 temas acima de 9:1 e 4 tamanhos de fonte).

### 7. Testadores — verificação técnica

Data: 29/11/2026, ~14:45–14:55. Nenhum arquivo alterado (`npm run build` regenerou `out/`, que é gitignored).

| # | Teste | Resultado | Evidência |
| --- | --- | --- | --- |
| 1 | `npm run build` | PASSOU | `✓ Compiled successfully in 41s`; `✓ Generating static pages … (227/227)`; 223 `.html` em `out/`, 108 dirs em `out/obra`, 108 `ler`. |
| 2 | `npx eslint` nos arquivos principais | PASSOU | Saída vazia, exit 0 — zero erros, zero avisos. |
| 3 | Home no ar (`/`) | PASSOU | "Biblioteca viva · 108 clássicos"; 108 obras, 70 autores, 15 gêneros; seções com contagens corretas; índice 01–108. |
| 4 | Biblioteca no ar (`/biblioteca/`) | PASSOU | "108 obra(s)", listagem completa. |
| 5 | Biblioteca `?categoria=Terror` | PASSOU | "9 obra(s)", só Terror. |
| 6 | Biblioteca `?origem=Rússia` | NÃO VERIFICADO | `browser.open` falhou: "Page not found … (page had no extractable content)", HTTP 200 segundo o serviço. Não repetido (instrução do runtime). **Precisa de rechecagem no navegador ao vivo.** |
| 7 | Obra `dom-casmurro` | PASSOU | Título, "Romance · 1899 · pt-BR", "15 min de leitura · 20 min de áudio", 14 ideias, prova de domínio público (Machado, 1908). |
| 8 | Obra `o-mestre-e-margarida` | PASSOU | "Realismo mágico · 1966", Bulgakov, 8 ideias, aviso de tradução. |
| 9 | Obra `um-estudo-em-vermelho` | PASSOU | "Suspense policial · 1887", Conan Doyle, 8 ideias, nota US. |
| 10 | `/offline/` | PASSOU | "Meus downloads e progresso", "0 min ouvidos", "Nada baixado ainda". |
| 11 | `manifest.webmanifest` | PASSOU | JSON idêntico ao gerado: `start_url: /classicos-livres/`, 3 ícones. |
| 12 | `sitemap.xml` | PASSOU | 111 URLs, igual ao local. |
| 13 | `robots.txt` | PASSOU | `Allow: /` + sitemap correto. |
| 14 | Áudios existem | PASSOU | `public/audio/`: exatamente 3 MP3s (dom-casmurro 7,1 MB; o-príncipe 6,6 MB; alice 5,0 MB), também em `out/audio/`. |
| 15 | Links de áudio | PASSOU | Mapa `MP3` em `catalog.ts:125-147` com exatamente esses 3 slugs; só 3 HTMLs referenciam `resumo.mp3`; demais obras usam voz do aparelho, sem link quebrado. |
| 16 | Ícones do manifest | PASSOU | Os 3 PNGs existem em `public/icons/` e `out/icons/`. |
| 17 | Links internos | PASSOU | Todos os `href`s internos apontam para rotas existentes; 108 slugs = 108 dirs em `out/obra`. |

**Falhas:**

- **T1 (média) — Contagem da seção ≠ resultado do filtro em 2 seções.** Mesmo achado E1: "Filosofia e estratégia" anuncia 12 e entrega 2; "Fantasia e aventura" anuncia 25 e entrega 12. Os chips de seção na biblioteca usam os mesmos `href`s, então o problema se repete lá.
- **T2 (não verificado, não é falha do site) — filtro `?origem=Rússia` no ar.** Evidência indireta de que funciona: o mecanismo é o mesmo do `?categoria=Terror`, que passou; `Library.tsx` lê `params.get("origem")`; o catálogo tem 16 obras com origem `Rússia`. Precisa de rechecagem no navegador ao vivo.
- **T3 (baixa) — Aviso no build.** `⚠ Warning: Next.js ignored package-lock.json … outside the current Git repository … set turbopack.root in your Next.js config.` Não quebra nada.

**Não testado (não afirmar como ok):** download/áudio dos MP3s no ar, reprodução de áudio, geração de PDF/EPUB, service worker offline real, PWA instalável — exigem navegador ao vivo. Observação: o sitemap exclui `/ler` (108) e `/offline` por decisão no código (`src/app/sitemap.ts`).

**Pontos fortes:** build limpo e completo (227 páginas, TypeScript e ESLint sem erro); áudio sem link quebrado; PWA e SEO consistentes (manifest idêntico ao gerado, sitemap e robots conferem ao vivo).

## Lista priorizada de correções

### P0 — erro factual/jurídico ou site quebrado (corrigir antes de divulgar)

| # | Correção | Evidência |
| --- | --- | --- |
| P0-1 | Corrigir o desfecho de `a-princesa-de-marte` (bloco 7): Carter volta à Terra, separado de Dejah Thoris — não termina feliz ao lado dela em Barsoom. | R1 |
| P0-2 | Corrigir a contradição interna de `anna-karenina` (bloco 6): a filha nasce em São Petersburgo, antes da viagem à Itália. | R2 |
| P0-3 | Corrigir `o-castelo-de-otranto` (bloco 5): Manfred confunde Matilda com **Isabella**, não com Theodore. | R3 |
| P0-4 | Corrigir `o-alienista` (bloco 2): Costa **perdeu** a herança emprestando dinheiro — não herdou e gastou. | R4 |
| P0-5 | Corrigir a categoria de `o-alienista`: "Realismo mágico" → "Conto" (ou "Romance"). É o erro conceitual mais grave da amostra (movimento do séc. XX projetado sobre 1882). | L1, E3 |
| P0-6 | Corrigir os links "Ver as 25/12": "Fantasia e aventura" entrega 12 em vez de 25; "Filosofia e estratégia" entrega 2 em vez de 12. Criar parâmetro de seção ou ajustar os `href`s. | E1, T1 |
| P0-7 | Corrigir o rodapé: "84 obras" → 108 (ou usar `{catalog.length}`). Aparece em todas as páginas. | E/M/D/T (layout.tsx:39-43) |

### P1 — erro de português ou UX que confunde (corrigir na próxima leva)

| # | Correção | Evidência |
| --- | --- | --- |
| P1-1 | Corrigir os erros médios de enredo: "dois sóis" → duas luas (Princesa de Marte, bloco 1); Tars Tarkas é `jed`, não `jeddak` (bloco 2); "três quartos" → quatro quintos (Alienista, bloco 3); paz de Woland é do Mestre e Margarida, não de Ivan (bloco 7); ataque a Mina na casa de Seward, não em Hillingham (Drácula, bloco 8); sequência da revolta de Porfírio (Alienista, bloco 4). | R5–R10 |
| P1-2 | Corrigir os 2 erros de português: "as palavras RACHE escritas" → "a palavra RACHE escrita" (`um-estudo-em-vermelho`, bloco 4); "Vei, a Sol" → "Vei, o Sol" (`macunaima`, bloco 7). | P1, P2 |
| P1-3 | Corrigir o contraste do texto sobre capas claras: rótulo da capa (2,25:1–2,86:1) e header da obra (2,94:1–3,28:1) — scrim escuro ou cor por luminância. | D2, D3 |
| P1-4 | Confirmar com print real e corrigir o menu do header em celular de 360 px (estimativa de ~592 px de conteúdo contra ~320 px úteis, sem hambúrguer nem rolagem). | D1 |
| P1-5 | Unificar Sherlock Holmes numa categoria só (Mistério) ou documentar o critério; hoje 2 obras estão em Mistério e 3 em Suspense policial. | E2 |
| P1-6 | Corrigir o rótulo "Idioma do original": o campo registra o idioma do texto-fonte (Crime e Castigo, Madame Bovary, Fausto e O Príncipe estão como "en"). | E4 |
| P1-7 | Criar imagens de compartilhamento (OG) por obra e na home + `metadataBase`, `openGraph` e `twitter:card` — hoje links compartilhados saem sem capa. | M1, M2 |
| P1-8 | Dar um caminho visível para a página `/offline` (favoritos e progresso): hoje ela é órfã, sem nenhum link. | M8 |
| P1-9 | Padronizar as categorias duvidosas: `A Metamorfose` ("Romance" → "Novela"/"Conto"), `O Castelo de Otranto` ("Fantasia" → "Terror"), `O Homem que Era Quinta-Feira` ("Suspense policial" → "Romance"/"Fantasia"), `A Princesa de Marte` ("Fantasia" → "Ficção científica"). | L2–L5, E10 |
| P1-10 | Verificar no navegador ao vivo o filtro `?origem=Rússia` (o extrator de texto falhou; evidência indireta diz que funciona). | T2 |

### P2 — melhoria (fazer quando houver fôlego)

| # | Melhoria | Evidência |
| --- | --- | --- |
| P2-1 | Padronizar a transliteração russa para a forma portuguesa (ex.: "Aleksandr Púchkin", "Nicolai Gógol"). | E5 |
| P2-2 | Uniformizar as notas de domínio público: Sherlock Holmes e O Cão dos Baskerville para `US`; O Príncipe para `BR + atenção`. | E7 |
| P2-3 | Criar a seção "Literatura portuguesa" no site ou separar a tabela do README entre origem e seção; incluir a linha Romance (44) no README. | E6, E8 |
| P2-4 | Adicionar "Continue de onde parou" na home e analytics (Plausible/Umami) para medir o que funciona. | M7, M8 |
| P2-5 | Sincronizar busca e filtros com a URL; busca no hero; setas/fade na prateleira "Para começar". | D9, D10 |
| P2-6 | Corrigir alvos de toque abaixo de 44 px, entrelinha das capas (`leading-[.95]` → `1.02`), hierarquia da página de leitura, estado visual do tema do leitor, `line-clamp-2` nos cards. | D5–D8, D11–D14 |
| P2-7 | "séc. II d.C." e "séc. IX d.C."; "E. T. A. Hoffmann"; completar a introdução da biblioteca; ajustar o subtítulo "o Brasil em romance"; precisar a regra dos 70 anos na página Sobre. | E9, E11–E14 |
| P2-8 | `lastmod`/`changefreq` no sitemap; alinhar `theme_color` do manifest com o `themeColor` do layout; `metadata` nas páginas `/ler` e `/offline`; aviso do `turbopack.root` no build. | M5, M6, M3, T3 |
| P2-9 | Verificar os itens "a verificar" dos redatores (Behemoth, sedução em Macunaíma, Mateus em O Alienista, palavras finais de Victor Frankenstein, óleo de Annushka) e a contradição da fada madrinha em `contos-dos-irmaos-grimm` (bloco 3). | R11–R15 |
| P2-10 | Padronizar o número de blocos dos resumos (hoje variam de 7 a 14) e o critério do campo `originalYear` (1ª publicação, com nota quando for composição). | R (sistêmico), L8 |
| P2-11 | Ações de divulgação: série "1 clássico por dia" no Instagram/TikTok e kit para professores (página + PDF com QR). | M (ações 2 e 3) |

## O que está bom e não deve mudar

- **Domínio público no Brasil:** todas as datas de falecimento e anos de obra verificados estão corretos, inclusive os casos armadilha (publicações póstumas, coautoria dos Grimm, Peter Pan 1911). As notas distinguem corretamente Brasil e EUA e avisam quando o texto integral depende da tradução. Não mexer na regra nem nas notas — só aplicar a regra única de E7.
- **Português:** só 2 erros em 10 resumos + interface inteira. O texto está muito limpo; não reescrever os resumos.
- **Números dinâmicos:** home, Sobre e biblioteca calculam totais a partir do catálogo — nenhum número fixo para desatualizar (exceto o rodapé, P0-7).
- **Base técnica:** build limpo (227 páginas, TypeScript e ESLint sem erro), 108/108 obras com página e versão `/ler`, áudio sem link quebrado (só 3 obras têm MP3 e só elas o referenciam), manifest/sitemap/robots conferindo ao vivo.
- **Design:** paleta editorial coerente (fundo `#0c0e0d`, card `#151917`, verde `#1e4d3b`, amarelo `#f5c518`), contraste AAA no tema escuro, hierarquia tipográfica forte e acessibilidade estrutural acima do básico (`:focus-visible`, `prefers-reduced-motion`, 3 temas de leitura acima de 9:1).
- **Textos da home e do manifesto:** claros sobre o que é e o que o leitor ganha; não reescrever — só nomear o público (P2) e acrescentar os mecanismos de retorno.
- **Fidelidade dos resumos na maior parte da amostra:** Rua Morgue, Drácula (blocos 5, 6 e 10) e Crime e Castigo acertam enredos difíceis com detalhes corretos.

## Correções aplicadas (29/11/2026)

Os 7 itens P0 foram corrigidos e publicados no mesmo dia, a pedido do Thiago:

- **P0-1 a P0-4** — blocos de resumo reescritos: `a-princesa-de-marte` (bloco 7: Carter volta à Terra), `anna-karenina` (bloco 6: a filha nasce em São Petersburgo), `o-castelo-de-otranto` (bloco 5: Manfred confunde Matilda com Isabella), `o-alienista` (bloco 2: Costa perdeu a herança emprestando dinheiro).
- **P0-5** — `o-alienista` mudou de "Realismo mágico" para "Conto" (`catalog.ts`); subtítulo da seção Realismo mágico e tabela do README atualizados (Realismo mágico 3 → 2; Filosofia e estratégia 12 → 13).
- **P0-6** — criado o parâmetro `?secao=<id>` na Biblioteca (`Library.tsx`): os links "Ver as N" agora usam o filtro da seção, então "Fantasia e aventura" entrega 25 e "Filosofia e estratégia" entrega 13.
- **P0-7** — rodapé agora usa `{catalog.length}` (`layout.tsx`): "108 obras em domínio público", sem número fixo para desatualizar.

Build validado (108 páginas de obra, ESLint limpo) e conferido no `out/` antes da publicação. Os itens P1 e P2 seguem pendentes.

## Limites desta auditoria

- Os achados de responsividade do webdesigner (D1, D5, D11, D13) são inferências a partir do código e de medidas calculadas — nenhum print foi visto; valem conferência visual antes de fechar.
- O filtro `?origem=Rússia` não pôde ser verificado por leitura de texto (falha do extrator, HTTP 200); evidência indireta indica que funciona.
- Áudio no ar, PDF/EPUB, service worker offline real e PWA instalável não foram testados — exigem navegador ao vivo.
- Amostras: redatores 14 resumos, revisores 10 resumos, letras 26 obras, editores 108 linhas do catálogo. Erros fora das amostras podem existir — a lista acima não é exaustiva.
