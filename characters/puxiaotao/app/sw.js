const CACHE_PREFIX = 'jogee-pwa-v';
const CACHE_NAME = `${CACHE_PREFIX}3`;
const ASSETS = [
  './index.html',
  './manifest.json',
  '../../../css/common.css?v=13',
  '../shared/theme.css',
  '../shared/i18n.js',
  '../app-a/index.html',
  '../app-a/app.js',
  '../app-b/index.html',
  '../app-b/game.js',
  '../assets/jogee-hero.png',
  '../assets/icons/icon-192.png',
  '../assets/icons/icon-512.png',
  '../assets/expressions/normal.png',
  '../assets/expressions/happy.png',
  '../assets/expressions/proud.png',
  '../assets/expressions/sad.png',
  '../assets/expressions/surprised.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.open(CACHE_NAME).then((cache) => cache.match(event.request)))
  );
});
