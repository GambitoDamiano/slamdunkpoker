// Service worker mínimo: sin caché, todo va a la red. Solo existe para que Chrome ofrezca «Instalar app».
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => e.respondWith(fetch(e.request)));
