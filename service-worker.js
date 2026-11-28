const CACHE_NAME = "chamada-e-notas-v3";
const ARQUIVOS = [
    "./", "./index.html", "./style.css", "./app.js", "./notas.js?v=3",
    "./manifest.json", "./icon-192.png", "./icon-512.png", "./libs/jspdf.umd.min.js"
];

self.addEventListener("install", event => {
    event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
    event.waitUntil(caches.keys().then(chaves => Promise.all(
        chaves.filter(chave => chave.startsWith("chamada-e-notas-") && chave !== CACHE_NAME)
            .map(chave => caches.delete(chave))
    )).then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
    const url = new URL(event.request.url);
    if (event.request.method !== "GET" || !url.href.startsWith(self.registration.scope)) return;

    event.respondWith(caches.open(CACHE_NAME).then(async cache => {
        try {
            return await fetch(event.request);
        } catch (erro) {
            const resposta = await cache.match(event.request);
            if (resposta) return resposta;
            if (event.request.mode === "navigate") return cache.match("./index.html");
            throw erro;
        }
    }));
});
