const CACHE="nobatyartaranom-final-v5-guide";
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./index.html","./manifest.webmanifest","./icon.svg","./clients-template.csv","./coaches-template.csv"])).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => { if(e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return; if(e.request.mode === "navigate") { e.respondWith(fetch(e.request).catch(() => caches.match("./index.html"))); return; } e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))); });
