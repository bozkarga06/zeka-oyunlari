const CACHE_NAME = 'oyun-merkezi-offline-v2';

const OFFLINE_ASSETS = [
  './',
  './index.html',
  './arena.html',
  './gizlilik.html',
  './kelime.html',
  './klasik.html',
  './satranc.html',
  './amiral.js',
  './anlamlar.js',
  './arena.js',
  './dama.js',
  './dino.js',
  './efektler.js',
  './online.js',
  './ortak.js',
  './queens.js',
  './satranc.js',
  './sorular.js',
  './sozluk.js',
  './tavla.js',
  './xox.js',
  './zip.js'
];

// İlk açılışta tüm oyun dosyalarını cihaz hafızasına indir
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        OFFLINE_ASSETS.map((url) => cache.add(url))
      );
    })
  );
});

// Eski önbellek sürümlerini temizle
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// İnternet varsa günceli al ve önbelleği yenile; internet yoksa önbellekten aç
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const reqUrl = event.request.url;

  // Sadece http/https isteklerini yakala (chrome-extension vb. istekleri yoksay)
  if (!reqUrl.startsWith('http')) return;

  // Sadece kendi sitemizin dosyalarını önbelleğe al, harici API/Firebase isteklerini atla
  if (
    !reqUrl.startsWith(self.location.origin) ||
    reqUrl.includes('firebase') ||
    reqUrl.includes('googleapis') ||
    reqUrl.includes('gstatic')
  ) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const cloned = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, cloned));
        }
        return networkResponse;
      })
      .catch(() => {
        return caches.match(event.request, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
        });
      })
  );
});
