# Clássicos Livres

PWA em pt-BR com resumos originais de 24 clássicos em domínio público. Next.js 16 + Tailwind 4, sem backend, sem login.

```bash
npm install
npm run dev      # desenvolvimento
npm run build && npm start   # produção (o service worker só registra em produção)
```

## Adicionar uma obra em 5 minutos
1. Crie `src/data/summaries/<slug>.json` com `slug`, `title`, `author` e `summary` (blocos com `id`, `title`, `text`, `keyIdea`). Modelo: `dom-casmurro.json`.
2. Importe o arquivo em `src/data/summaries/index.ts` (uma linha de import e uma entrada no objeto).
3. Adicione uma linha em `rows` de `src/data/catalog.ts` (slug, título, autor, ano de falecimento, ano, idioma, categoria, cor, descrição, busca no Gutenberg, nota de domínio público).
4. Só inclua obra com autor falecido há mais de 70 anos. Não afirme que uma tradução é livre sem conferir a página da fonte.
5. (Opcional) Gere o MP3: `python3 scripts/gen_audio.py <slug>:f` (ou `:m` para voz masculina) e registre o slug em `MP3` no `catalog.ts`.

## Áudio gratuito
Os MP3 vêm do `edge-tts` (vozes neurais `pt-BR-FranciscaNeural` e `pt-BR-AntonioNeural`, sem chave). É uma API não oficial da Microsoft: use para gerar arquivos estáticos e releia os termos antes de uso comercial. Sem MP3, o player usa `speechSynthesis` ("Voz do seu aparelho").
Não há rota `/api/tts`: sem provedor pago ela não tem função. Se um dia usar um, crie `src/app/api/tts/route.ts` lendo `TTS_API_KEY` no servidor.

## Dados no aparelho
IndexedDB (`idb-keyval`): progresso, favoritos, estatísticas e MP3 baixados. O service worker (`public/sw.js`) guarda o app shell e as páginas visitadas.
