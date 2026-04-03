const CACHE = 'maumau-v4-cache';
const ASSETS = ['./', './index.html', './styles.css', './app.js', './manifest.json', './logo.png', './favicon-32.png', './apple-touch-icon.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
