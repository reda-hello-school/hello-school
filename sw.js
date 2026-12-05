/* The book moved. This worker clears the old offline cache and sends
   anyone still landing on the old address to the new one. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    try { const keys = await caches.keys(); await Promise.all(keys.map(function (k) { return caches.delete(k); })); } catch (e) {}
    try { await self.registration.unregister(); } catch (e) {}
    try {
      const clients = await self.clients.matchAll({ type: 'window' });
      clients.forEach(function (c) { c.navigate('https://reda-hello-school.github.io/english-grade-1/'); });
    } catch (e) {}
  })());
});
