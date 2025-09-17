// Einfacher Service Worker: Cache der Startseite (für schnellen Start)
// Hinweis: Karten/Geocoding/Routing bleiben online.
const CACHE = 'live-loc-v1';
const ASSETS = ['./', './index.html'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k!==CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin === location.origin && (url.pathname === '/' || url.pathname.endsWith('/index.html'))) {
    e.respondWith(caches.match('./index.html').then(r => r || fetch(e.request)));
  }
});