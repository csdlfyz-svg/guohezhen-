const CACHE_NAME = 'bodapao-app-a-v1';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icon-192.png',
  '../assets/sprite/happy.png',
  '../assets/sprite/proud.png',
  '../assets/sprite/sad.png',
  '../assets/sprite/surprised.png',
  '../assets/sprite/calm.png',
  '../assets/sprite/thinking.png',
  '../assets/sprite/celebrate.png',
  '../assets/sprite/pose-share.png',
  '../assets/sprite/pose-think.png',
  '../assets/sprite/pose-clover.png'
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
