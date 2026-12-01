const CACHE_PREFIX = 'jogee-room-v';
const CACHE_NAME = `${CACHE_PREFIX}3`;
const ASSETS = [
  './',
  './index.html',
  '../../css/common.css?v=13',
  '../../css/town.css?v=6',
  '../../css/common.css?v=9',
  './home.css?v=1',
  './main.js?v=2',
  './follow.js?v=1',
  './manifest.json',
  './shared/theme.css?v=1',
  './shared/theme.css',
  './shared/i18n.js?v=1',
  './shared/i18n.js',
  './app-a/index.html',
  './app-a/app.js',
  './app-b/index.html',
  './app-b/game.js',
  './app/index.html',
  './assets/jogee-hero.png',
  './assets/turnaround.png',
  './assets/details.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/expressions/normal.png',
  './assets/expressions/happy.png',
  './assets/expressions/proud.png',
  './assets/expressions/sad.png',
  './assets/expressions/surprised.png',
  './assets/expressions/angry.png',
  './assets/expressions/shy.png',
  './assets/poses/walk.png',
  './assets/poses/think.png',
  './assets/poses/drink.png'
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
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(event.request);
      if (cached) return cached;
      try {
        const res = await fetch(event.request);
        if (res.status === 200 && res.type === 'basic') {
          await cache.put(event.request, res.clone()).catch(() => {});
        }
        return res;
      } catch {
        const cached = await cache.match(event.request, { ignoreSearch: event.request.mode !== 'navigate' });
        return cached || Response.error();
      }
    })
  );
});
