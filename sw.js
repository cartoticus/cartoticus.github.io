// Lets the projects page open offline once it is installed.
// It is registered with the scope /index.html, so it never controls the other sites on cartoticus.github.io.
// Those sites share this address's cache storage, so only ever touch caches that start with PREFIX.
const PREFIX = 'projects-hub-';
const CACHE = PREFIX + 'v1'; // index.html uses this name too
const CORE = ['/index.html', '/manifest.webmanifest', '/icons/icon-192.png'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Network first, so a new project shows up straight away. The saved copy is for when there is no connection.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(e.request);
      if (res.ok) e.waitUntil(cache.put(e.request, res.clone()));
      return res;
    } catch (err) {
      return (await cache.match(e.request, { ignoreSearch: true })) || Response.error();
    }
  })());
});
