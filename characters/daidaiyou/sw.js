const CACHE_PREFIX = 'daidaiyou-corner-v';
const CACHE_NAME = `${CACHE_PREFIX}17`;
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  '../../css/common.css?v=13',
  '../../css/town.css?v=6',
  './css/style.css?v=18',
  './css/style.css',
  './js/i18n.js?v=18',
  './js/i18n.js?v=16',
  './js/home.js?v=19',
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
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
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
        caches.open(CACHE_NAME).then(async (cache) => {
          const navigation = event.request.mode === 'navigate';
          const cached = await cache.match(event.request, { ignoreSearch: !navigation });
          if (cached) return cached;
          const roomPath = new URL('./', self.location.href).pathname;
          if (navigation && [roomPath, roomPath + 'index.html'].includes(url.pathname)) {
            return (await cache.match('./index.html')) || Response.error();
          }
          return Response.error();
        })
      )
  );
});
