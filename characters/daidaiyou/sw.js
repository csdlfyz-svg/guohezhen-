const CACHE_NAME = 'daidaiyou-corner-v16';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css?v=16',
  './js/i18n.js?v=16',
  './js/home.js?v=16',
  './js/card-export.js',
  './follow/follow.js?v=16',
  './app-a/index.html',
  './app-a/style.css',
  './app-a/app.js',
  './app-b/index.html',
  './app-b/style.css',
  './app-b/game.js',
  './assets/expressions/idle.png',
  './assets/expressions/happy.png',
  './assets/expressions/proud.png',
  './assets/expressions/sad.png',
  './assets/expressions/surprised.png',
  './assets/expressions/sleep.png',
  './assets/comics/comic-01.jpg',
  './assets/comics/comic-02.jpg',
  './assets/stickers/sheet-20.jpg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(ASSETS.map((url) => cache.add(url)))
    )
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

// 网络优先（更新即时生效），跳过跨域及视频分片 Range 请求，离线时仅对页面导航回退首页
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (event.request.headers.has('range') || url.pathname.endsWith('.mp4')) return;

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(event.request, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          if (event.request.mode === 'navigate') return caches.match('./index.html');
          return new Response('', { status: 504 });
        })
      )
  );
});
