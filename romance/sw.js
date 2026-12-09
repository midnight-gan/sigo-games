const CACHE_NAME = "romance-439353d3c2";
const PRECACHE_URLS = [
  "./",
  "./assets/avatar-luna-DwMmwpCr.webp",
  "./assets/avatar-seola-404-DwajOncL.webp",
  "./assets/cg-convenience-rain-DP6OBbSD.webp",
  "./assets/cg-han-river-night-BTriKKUd.webp",
  "./assets/cg-record-shop-rain-DEqGf5eH.webp",
  "./assets/cg-rehearsal-dark-Dc2HZy15.webp",
  "./assets/cg-showcase-stage-Bj88qSCF.webp",
  "./assets/index-Bl727PGu.css",
  "./assets/index-BzRGhMOU.js",
  "./assets/sns-amp-cat-DbAHce-U.webp",
  "./assets/sns-contract-coffee-DS5OlUSn.webp",
  "./assets/sns-dark-stage-memo-C7KIq8O_.webp",
  "./assets/sns-daw-monitor-B7HMJT_n.webp",
  "./assets/sns-demo-cassette-B0Nt5OgE.webp",
  "./assets/sns-lemonade-selfie-Cy9ZTGY7.webp",
  "./assets/sns-lyric-note-JR-dUCQy.webp",
  "./assets/sns-pharmacy-desk-DPGebtCL.webp",
  "./assets/sns-showcase-poster-dX8T_xxz.webp",
  "./assets/sns-studio-desk-BTh4tZwS.webp",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./index.html",
  "./manifest.webmanifest",
  "./screenshots/romance-desktop-1-chat.png",
  "./screenshots/romance-desktop-2-sns.png"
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
