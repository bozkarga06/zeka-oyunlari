const CACHE_NAME = 'oyun-merkezi-offline-v5';

const OFFLINE_ASSETS = [
  './',
  './index.html',
  './amiral.js',
  './anagram-caprazi.js',
  './anagramcaprazi.html',
  './anlamlar.js',
  './arena.html',
  './arena.js',
 './baloncuk-grup.html',
  './bilgi-carki.js',
  './bilgicarki.html',
  './blok.html',
  './bozkarga.html',
  './cagrisim.html',
  './carpan.html',
  './dama.js',
  './dino.js',
  './efektler.js',
  './futbol-halkasi.html',
  './futbol-sorulari.js',
  './gizlilik.html',
  './hafiza.html',
  './harfcarki.html',
  './harfmerdiveni.html',
  './harita.html',
  './hizliduel.html',
  './isimsehir.html',
  './kelime.html',
  './kelimeara.html',
  './kervanterazisi.html',
  './klasik.html',
  './labirent.html',
  './mahjong.html',
  './mangala.html',
  './maskeli-duello.js',
  './maskeliduello.html',
  './matkare.html',
  './milyon-sorular.js',
  './milyonyolu.html',
  './nonogram.html',
  './oklabirenti.html',
  './okpuzzle.html',
  './online.js',
  './ortak.js',
  './othello.html',
  './patibahce.html',
  './plaka.html',
  './queens.js',
  './rekor-takip.js',
  './renkkoprusu.html',
  './ruzgargulu.html',
  './satranc.html',
  './satranc.js',
  './sayiesles.html',
  './sevimlihuni.html',
  './sifreli-soz.js',
  './sifrelisoz.html',
  './sorular.js',
  './sos.html',
  './sozluk.js',
  './sozluk_veri.js',
  './susiralama.html',
  './naravcisi.html',
  './tangram.html',
  './tavla.js',
  './tekcizgi.html',
  './vidasomun.html',
  './xox.js',
  './yankiodasi.html',
  './zip.js'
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
