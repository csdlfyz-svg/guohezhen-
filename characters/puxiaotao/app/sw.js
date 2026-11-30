const CACHE_NAME = 'jogee-pwa-v1';
const ASSETS = [
  './index.html',
  './manifest.json',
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
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
