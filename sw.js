const CACHE_NAME = 'oyun-merkezi-offline-v4';

const OFFLINE_ASSETS = [
  './',
  './index.html',
  './hafiza.html',
  './arena.html',
  './gizlilik.html',
  './kelime.html',
  './klasik.html',
  './satranc.html',
  './bozkarga.html',
  './blok.html',
  './mahjong.html',
  './sayiesles.html',
  './carpan.html',
  './matkare.html',
  './kelimeara.html',
  './okpuzzle.html',
  './oklabirenti.html',
  './amiral.js',
  './anlamlar.js',
  './arena.js',
  './dama.js',
  './dino.js',
  './sos.html',
  './isimsehir.html',
  './mangala.html',
  './plaka.html',
  './harita.html',
  './efektler.js',
  './online.js',
  './ortak.js',
  './queens.js',
  './satranc.js',
  './harfcarki.html',
  './sorular.js',
  './sozluk.js',
  './sozluk_veri.js',
  './susiralama.html',
  './tavla.js',
  './hizliduel.html',
  './xox.js',
  './renkkoprusu.html',
  './bilgicarki.html',
  './bilgi-carki.js',
 './nonogram.html',
  './othello.html',
  './tekcizgi.html',
  './labirent.html',
  './patibahce.html',
  './vidasomun.html',
  './sevimlihuni.html',
  './kervanterazisi.html',
  './ruzgargulu.html',
  './yankiodasi.html',
  './tangram.html',
  './zip.js',
  './milyonyolu.html',
  './milyon-sorular.js',
  './cagrisim.html',
  './harfmerdiveni.html',
  './anagramcaprazi.html', 
  './anagram-caprazi.js',
  './sifrelisoz.html', 
  './sifreli-soz.js',
  './rekor-takip.js'
];

// İlk açılışta tüm oyun dosyalarını cihaz hafızasına indir
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        OFFLINE_ASSETS.map((url) =>
          fetch(url, { cache: 'reload' }).then((res) => {
            if (res.ok) return cache.put(url, res);
          })
        )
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
  if (!reqUrl.startsWith('http')) return;

  // Harici Firebase / CDN isteklerini önbellek dışı bırak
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
