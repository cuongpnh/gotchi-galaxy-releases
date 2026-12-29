// Takes the place of the web game's offline worker (public/sw.js), at the address browsers ask again by themselves: the kept game goes, then this does.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((n) => n.startsWith('gotchi-galaxy-')).map((n) => caches.delete(n))))
      .then(() => self.registration.unregister()),
  );
});
