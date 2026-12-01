const CACHE_PREFIX = 'bodapao-app-a-v';
const CACHE_NAME = `${CACHE_PREFIX}4`;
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
