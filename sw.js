const CACHE_NAME = 'price-calc-mobile-v3';
const ASSETS = ['./', './index.html', './manifest.json', './icon.svg'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  if (e.request.url.includes('script.google.com')) {
    return; // API 請求直接走網路，不快取
  }
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});