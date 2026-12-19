/* SpotiGuess service worker.
   Cache solo interfaccia: il gioco richiede rete per anteprime, ricerca e import.
   HTML network-first così gli aggiornamenti arrivano senza svuotare cache. */
const CACHE = 'spotiguess-v1.1-20261219-13';
const SHELL = [
  './',
  './index.html',
  './style.css?v=20261219-13',
  './game-core.js?v=20261219-13',
  './backend.js?v=20261219-13',
  './artist-catalog.js?v=20261219-13',
  './app.js?v=20261219-13',
  './manifest.webmanifest',
  './logo.jpg',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  // API audio/ricerca/import: sempre rete, mai cache.
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')) {
    event.respondWith(
      fetch(request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put('./index.html', copy));
          return response;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(request, copy));
      }
      return response;
    }))
  );
});
