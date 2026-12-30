const CACHE_NAME = 'english-game-v27';
const ASSETS = [
  './',
  './index.html',
  './card-art.js',
  './task-sets.js',
  './touch-drag.js',
  './there_is_are.html',
  './everything_about_food.html',
  './big_small.html',
  './where_is_the_cat.html',
  './dress_for_the_weather.html',
  './my_day_and_clock.html',
  './numbers_and_candies.html',
  './colours_and_shapes.html',
  './can_cant_animals.html',
  './word_train.html',
  './my_family_tree.html',
  './pack_my_schoolbag.html',
  './my_room_makeover.html',
  './feelings_mirror.html',
  './toy_shop_checkout.html',
  './seasons_and_months.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const req = event.request;
  const isHTML = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');

  if (isHTML) {
    // Network-first for HTML so new games/updates show up immediately on phones
    event.respondWith(
      fetch(req)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          return res;
        })
        .catch(() => caches.match(req).then((c) => c || caches.match('./index.html')))
    );
    return;
  }

  // Cache-first for static assets (icons, manifest)
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        return res;
      });
    })
  );
});
