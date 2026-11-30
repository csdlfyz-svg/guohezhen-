const CACHE_NAME = 'jogee-room-v2';
const ASSETS = [
  './',
  './index.html',
  './main.js',
  './follow.js',
  './manifest.json',
  './shared/theme.css',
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
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
