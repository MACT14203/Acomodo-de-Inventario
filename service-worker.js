
const CACHE_NAME = 'acomodo-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png'
];
const EXTERNAL_ASSETS = ["https://i.imgur.com/rVaCPsX.png", "https://i.imgur.com/uWSdidD.png", "https://i.imgur.com/PoMlcOI.png", "https://i.imgur.com/n2E3gC7.png", "https://i.imgur.com/Kf6086r.png", "https://i.imgur.com/yHfXaeU.png", "https://i.imgur.com/ssqHAuB.png", "https://i.imgur.com/RR2rDvc.png", "https://i.imgur.com/3CpwbWT.png", "https://i.imgur.com/7teHNIv.png", "https://i.imgur.com/XhQxwUa.png", "https://i.imgur.com/IOwdjEP.png", "https://i.imgur.com/ITJFWxB.png", "https://i.imgur.com/cZjTZUi.png", "https://i.imgur.com/93iEQ62.png", "https://i.imgur.com/AhjAyI6.png"];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS.concat(EXTERNAL_ASSETS))).then(self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE_NAME && caches.delete(k)))) .then(() => self.clients.claim())
  );
});

// Cache-first for everything; network fallback; dynamic caching.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  e.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(resp => {
      const copy = resp.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(req, copy)).catch(()=>{});
      return resp;
    }).catch(() => cached))
  );
});
