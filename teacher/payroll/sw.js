/* 선생님 급여 확인 — 오프라인에서도 열리도록 (네트워크 우선, 실패 시 캐시) */
const CACHE = 'cls-teacher-payroll-v4';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-180.png', './html2canvas.min.js'];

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
  // 화면(HTML)은 브라우저 임시저장도 건너뛰고 항상 새로 받아, 고친 내용이 바로 보이게 합니다.
  const isDoc = event.request.mode === 'navigate' || (event.request.destination === 'document');
  event.respondWith(
    fetch(event.request, isDoc ? { cache: 'no-store' } : undefined)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(event.request).then(hit => hit || caches.match('./index.html')))
  );
});
