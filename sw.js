// Offline support. Uses the newest files when online, and the saved copy when not.
// If you add a new file to the app, add it to this list too.
const CACHE = 'ear-trainer';
const FILES = [
  './', 'index.html', 'style.css', 'manifest.webmanifest',
  'js/theory.js', 'js/synth.js', 'js/player.js', 'js/app.js',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll(FILES.map(file => new Request(file, { cache: 'reload' })))));
});

self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const fresh = await fetch(request.url, { cache: 'no-cache' });
      if (fresh.ok) await cache.put(request.url, fresh.clone());
      return fresh;
    } catch {
      return (await cache.match(request.url, { ignoreSearch: true })) || Response.error();
    }
  })());
});
