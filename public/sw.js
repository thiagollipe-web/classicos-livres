// Service worker: app shell + cache dinâmico de páginas e assets. Áudio offline fica no IndexedDB (não aqui).
// O site vive sob /classicos-livres no GitHub Pages, por isso todos os caminhos levam o prefixo.
const BASE = "/classicos-livres";
const CACHE = "classicos-v2";
const SHELL = [`${BASE}/`, `${BASE}/biblioteca/`, `${BASE}/offline/`, `${BASE}/sobre/`];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith(`${BASE}/audio/`)) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      })
      .catch(async () => (await caches.match(req)) || (req.mode === "navigate" ? caches.match(`${BASE}/offline/`) : Response.error()))
  );
});
