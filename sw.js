const CACHE = 'expensetrack-v2';
const CORE = ['/index.html', '/manifest.json'];
const CDN = [
  'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.0/chart.umd.min.js'
];

// Install — cache core files + CDN libraries
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(async cache => {
      await cache.addAll(CORE);
      // Try CDN (non-blocking — may fail in some networks)
      await Promise.allSettled(CDN.map(url => cache.add(url)));
    })
  );
  self.skipWaiting();
});

// Activate — delete old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch — cache-first, fallback to network, then cache update
self.addEventListener('fetch', event => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      const networkFetch = fetch(event.request).then(response => {
        if (response && response.status === 200 && response.type !== 'opaque') {
          caches.open(CACHE).then(cache => cache.put(event.request, response.clone()));
        }
        return response;
      }).catch(() => null);

      // Return cached immediately; refresh in background
      return cached || networkFetch || caches.match('/index.html');
    })
  );
});

// Background sync for future use
self.addEventListener('sync', event => {
  if (event.tag === 'sync-expenses') {
    console.log('Background sync triggered');
  }
});
