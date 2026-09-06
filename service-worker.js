const CACHE = 'khi-gauge-v202609060745';
const ASSETS = [
  '/khi-gauge-tool/',
  '/khi-gauge-tool/index.html',
  '/khi-gauge-tool/manifest.json',
  '/khi-gauge-tool/icon-192.png',
  '/khi-gauge-tool/icon-512.png'
];

// Install - cache all assets
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Activate - clean old caches
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch - serve from cache, fallback to network
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
