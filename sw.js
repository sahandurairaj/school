// Keeps a copy of the game so it still opens without internet after the first visit.
const CACHE = 'know-it-all-teams';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.add('./')));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  // Online: get the newest version and save it. Offline: use the saved copy.
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const page = await fetch(e.request);
      if (page.ok) await cache.put('./', page.clone());
      return page;
    } catch (err) {
      return (await cache.match('./')) || Response.error();
    }
  })());
});
