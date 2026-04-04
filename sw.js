const CACHE = 'maumau-v6-1-cache';
const ASSETS = [
  './',
  './index.html?v=6.1',
  './styles.css?v=6.1',
  './app.js?v=6.1',
  './manifest.json?v=6.1',
  './logo.png?v=6.1',
  './favicon-32.png?v=6.1',
  './apple-touch-icon.png?v=6.1',
  './icon-192.png?v=6.1',
  './icon-512.png?v=6.1'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key !== CACHE && key.startsWith('maumau-')).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const requestURL = new URL(event.request.url);
  const isHTML = event.request.mode === 'navigate' || requestURL.pathname.endsWith('/') || requestURL.pathname.endsWith('/index.html');

  if (isHTML) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(event.request, { cache: 'no-store' });
        const cache = await caches.open(CACHE);
        cache.put('./index.html?v=6.1', fresh.clone());
        return fresh;
      } catch (error) {
        return (await caches.match('./index.html?v=6.1')) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(event.request) || await caches.match(requestURL.pathname + requestURL.search);
    if (cached) return cached;
    const response = await fetch(event.request);
    return response;
  })());
});
