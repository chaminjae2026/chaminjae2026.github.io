/* 선생님 레터지 — 오프라인에서도 열리도록 (네트워크 우선, 실패 시 캐시)
   화면(HTML)은 캐시를 건너뛰고 늘 새로 받아, 고친 내용이 바로 보이게 한다. */
const CACHE = 'cls-teacher-letter-v5';
const ASSETS = ['./', './index.html', './cheer-data.js', './letter-quotes.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-180.png', './html2canvas.min.js'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const req = event.request;
  const isDoc = req.mode === 'navigate' || req.destination === 'document';
  event.respondWith(
    (isDoc ? fetch(req, { cache: 'no-store' }) : fetch(req))
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(cache => cache.put(req, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(req).then(hit => hit || caches.match('./index.html')))
  );
});
