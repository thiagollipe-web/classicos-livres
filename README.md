# 📚 Clássicos Livres

> **132 clássicos em domínio público, resumidos em português — para ler, ouvir e baixar. Grátis, para sempre.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38BDF8)](https://tailwindcss.com/)
[![PWA](https://img.shields.io/badge/PWA-offline-green)](https://web.dev/progressive-web-apps/)
[![Licença](https://img.shields.io/badge/licença-MIT-blue)](LICENSE)
[![Obras](https://img.shields.io/badge/obras-132-f5c518)](src/data/catalog.ts)

PWA em pt-BR com resumos originais de **132 clássicos em domínio público**. Next.js 16 + Tailwind 4, sem backend, sem login, sem anúncios. Funciona offline depois da primeira visita.

🌐 **Site no ar:** https://thiagollipe-web.github.io/classicos-livres — deploy automático no GitHub Pages a cada push na `main` (`.github/workflows/deploy-pages.yml`, export estático com `basePath: /classicos-livres`).

## ✨ O que tem aqui

| Seção | Obras | Exemplos |
| --- | ---: | --- |
| 🇧🇷 Literatura brasileira | 23 | Dom Casmurro, Senhora, O Cortiço, Macunaíma |
| 🇷🇺 Literatura russa | 16 | Crime e Castigo, Anna Karenina, O Mestre e Margarida |
| 🇵🇹 Literatura portuguesa | 5 | Os Maias, A Cidade e as Serras, Os Lusíadas |
| 🌍 Literatura internacional | 64 | Jane Eyre, Dom Quixote, Os Miseráveis, Ilíada |
| 👻 Terror | 9 | Drácula, Frankenstein, Carmilla, O Homem da Areia |
| 🧚 Fantasia e aventura | 25 | Alice, O Mágico de Oz, Verne, Grimm, Lobato |
| 🔍 Mistério | 9 | Sherlock Holmes, Dupin, Padre Brown, Edwin Drood |
| 🕵️ Suspense policial | 6 | O Quarto Amarelo, Arsène Lupin, Um Estudo em Vermelho |
| 🪄 Realismo mágico | 2 | O Mestre e Margarida, Macunaíma |
| 🏛️ Filosofia | 14 | A República, O Contrato Social, Zaratustra, Tractatus |
| 🌐 Ciências sociais | 12 | Manifesto Comunista, O Capital, A Ética Protestante, O Suicídio |
| 🧠 Estratégia, poesia e épico | 11 | O Príncipe, Meditações, A Arte da Guerra, Fausto |

- **Ler** — resumos em capítulos, com ideia-chave em cada bloco
- **Ouvir** — áudio neural gratuito (Edge TTS) ou voz do aparelho
- **Baixar** — PDF e EPUB com capa tipográfica e sumário navegável (conta gratuita)
- **Offline** — PWA instalável, com service worker e downloads no aparelho (conta gratuita)

## 🔐 Conta (Amazon Cognito)

Cadastro gratuito por e-mail, com verificação por código. A leitura e o áudio continuam
abertos; a conta libera os downloads em PDF, EPUB e TXT e o modo offline. As credenciais
ficam no Amazon Cognito (região us-east-2); o site não tem banco de dados próprio.
Configure o User Pool em `src/lib/auth-config.ts` (`userPoolId` e `userPoolClientId` —
identificadores públicos, o app client não tem segredo). Política de privacidade em
`src/app/privacidade/page.tsx` (LGPD).

## 🚀 Como rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build && npm start   # produção (o service worker só registra em produção)
```

## ➕ Adicionar uma obra em 5 minutos

1. Crie `src/data/summaries/<slug>.json` com `slug`, `title`, `author` e `summary` (blocos com `id`, `title`, `text`, `keyIdea`). Modelo: `dom-casmurro.json`.
2. Importe o arquivo em `src/data/summaries/index.ts` (uma linha de import e uma entrada no objeto) — ou rode `python3 scripts/integrate_new_books.py`, que regenera o índice.
3. Adicione uma linha em `rows` de `src/data/catalog.ts` (slug, título, autor, ano de falecimento, ano, idioma, categoria, cor, descrição, busca no Gutenberg, nota de domínio público, origem: `Brasil`, `Portugal`, `Rússia` ou `Internacional`).
4. Só inclua obra com autor falecido há mais de 70 anos. Não afirme que uma tradução é livre sem conferir a página da fonte.
5. (Opcional) Gere o MP3: `python3 scripts/gen_audio.py <slug>:f` (ou `:m` para voz masculina) e registre o slug em `MP3` no `catalog.ts`.

## 🔊 Áudio gratuito

Os MP3 vêm do `edge-tts` (vozes neurais `pt-BR-FranciscaNeural` e `pt-BR-AntonioNeural`, sem chave). É uma API não oficial da Microsoft: use para gerar arquivos estáticos e releia os termos antes de uso comercial. Sem MP3, o player usa `speechSynthesis` ("Voz do seu aparelho").
Não há rota `/api/tts`: sem provedor pago ela não tem função. Se um dia usar um, crie `src/app/api/tts/route.ts` lendo `TTS_API_KEY` no servidor.

## 💾 Dados no aparelho

IndexedDB (`idb-keyval`): progresso, favoritos, estatísticas e MP3 baixados. O service worker (`public/sw.js`) guarda o app shell e as páginas visitadas.

## 📄 Licença

Código sob [licença MIT](LICENSE). Os resumos são textos originais deste projeto, sobre obras em domínio público — cada obra indica autor, fonte e nota de domínio público.
