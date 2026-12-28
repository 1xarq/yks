const CACHE_NAME = 'yks-asistan-v33';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './bg.jpg',
  './bg-desktop.jpg',
  './logo.png',
  './logo-icon.png',
  './clock-frame.png',
  './ataturk-goz.png',
  './hand-hour.png',
  './hand-min.png',
  './frame-border.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Network-first: çevrimiçiyken her zaman en güncel siteyi yükle, çevrimdışıysa önbellekten aç
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
