const CACHE_NAME = "bee-927096a701";
const PRECACHE_URLS = [
  "./",
  "./art/bee-atlas.png",
  "./art/bee-directions.png",
  "./art/enemies.png",
  "./art/manifest.json",
  "./art/meadow.png",
  "./art/story-end.png",
  "./art/story-start.png",
  "./art/weapons-v5.png",
  "./art/weapons.png",
  "./assets/index-DCjtvgyC.css",
  "./assets/index-DRe2QWzx.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./index.html",
  "./manifest.webmanifest",
  "./screenshots/bee-desktop-1-lobby.png",
  "./screenshots/bee-desktop-2-play.png"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
