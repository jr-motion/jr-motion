// Ikasi! se ha mudado a https://latxi.app. Este service worker solo borra la caché
// de la app vieja y se da de baja, para que la página de mudanza llegue siempre de la red.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith("ikasi-")).map(k => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll({type: "window"}))
    .then(cs => cs.forEach(c => c.navigate(c.url))));
});
