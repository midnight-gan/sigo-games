const CACHE_NAME = "bee-a7adc08551";
const PRECACHE_URLS = [
  "./",
  "./art/bee-atlas.webp",
  "./art/bee-directions.webp",
  "./art/cosmetics-backs.webp",
  "./art/cosmetics-hats.webp",
  "./art/enemies.webp",
  "./art/extras-v6.webp",
  "./art/manifest.json",
  "./art/meadow.webp",
  "./art/stage-leaves.jpg",
  "./art/stage-pond.jpg",
  "./art/stage-prison.jpg",
  "./art/stage-sapwall.jpg",
  "./art/stage-storm.jpg",
  "./art/stage-thorns.jpg",
  "./art/stage-throne.jpg",
  "./art/story-act2-end.jpg",
  "./art/story-act2-start.jpg",
  "./art/story-end.webp",
  "./art/story-start.webp",
  "./art/weapons-v5.webp",
  "./assets/index-BIFJBElY.js",
  "./assets/index-p_JAjvHS.css",
  "./assets/vendor-DkvWtiex.js",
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
