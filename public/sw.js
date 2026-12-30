/* 오프라인 준비. 인터넷이 되면 항상 최신 파일을 쓰고, 끊겼을 때만 저장해 둔 파일을 씁니다. */
const CACHE = 'aptifit-intro-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

async function save(request) {
  const response = await fetch(request.mode === 'navigate' ? request.url : request, { cache: 'no-cache' });
  if (response.ok) (await caches.open(CACHE)).put(request, response.clone());
  return response;
}

// 화면이 열린 뒤 필요한 파일을 미리 받아 둡니다.
self.addEventListener('message', (e) => {
  if (!Array.isArray(e.data)) return;
  const urls = e.data.map((u) => new URL(u, self.registration.scope)).filter((u) => u.origin === location.origin);
  e.waitUntil(Promise.allSettled(urls.map((u) => save(new Request(u)))));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  // 신청 접수처럼 다른 주소로 가는 요청은 건드리지 않습니다.
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const saved = () => caches.match(e.request, { ignoreSearch: true });
  e.respondWith(
    Promise.race([
      save(e.request),
      // 부스 인터넷이 느릴 때는 4초만 기다립니다.
      new Promise((resolve) =>
        setTimeout(async () => {
          const hit = await saved();
          if (hit) resolve(hit);
        }, 4000),
      ),
    ]).catch(async () => (await saved()) || Response.error()),
  );
});
