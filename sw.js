const CACHE_NAME = 'waon-analyzer-shell-v53';
const APP_SHELL = ['', 'index.html', 'analyzer.html', 'analyzer', 'guide', 'style.css?v=38', 'app.js?v=38', 'manifest.webmanifest', 'icons/horn-watermark.svg?v=4', 'icons/harmonia.svg?v=2', 'icons/harmonia-192.png?v=2', 'icons/harmonia-512.png?v=2', 'icons/apple-touch-icon.png?v=2'].map(path => new URL(path, self.registration.scope).toString());

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))));
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(response => {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(request.url, copy));
      return response;
    }).catch(() => caches.match(request.url).then(cached => cached || caches.match(new URL('index.html', self.registration.scope).toString()))));
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
    return response;
  })));
});
