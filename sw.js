const CACHE_NAME = "mate-interactiva-v3";
const ASSETS = [
  "./",
  "./index.html",
  "./estilos.css",
  "./ejercicios.js",
  "./ejercicios_extra.js",
  "./manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
