const CACHE_NAME = "chamada-escolar-v2";

const ARQUIVOS = [
    "/",
    "/index.html",
    "/style.css",
    "/app.js",
    "/manifest.json",
    "/libs/jspdf.umd.min.js"
];

self.addEventListener("install", event => {

    event.waitUntil(

        caches.open(CACHE_NAME)
            .then(cache => {

                return cache.addAll(ARQUIVOS);

            })

    );

    self.skipWaiting();
});


self.addEventListener("activate", event => {

    event.waitUntil(

        caches.keys()
            .then(chaves => {

                return Promise.all(

                    chaves
                        .filter(chave =>
                            chave !== CACHE_NAME
                        )
                        .map(chave =>
                            caches.delete(chave)
                        )

                );

            })

    );

    self.clients.claim();
});


self.addEventListener("fetch", event => {

    event.respondWith(

        caches.match(event.request)
            .then(resposta => {

                if (resposta) {

                    return resposta;

                }

                return fetch(event.request);

            })

    );

});