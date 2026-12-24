const CACHE = "rustili-v16";
const FILES = ["./", "./index.html", "./data.js", "./lessons2.js", "./lessons3.js", "./lessons4.js", "./lessons5.js", "./stress.js", "./video.js", "./kids.js", "./duel.js", "./online.js", "./speak.js", "./mqtt.min.js", "./manifest.json", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// Avval internetdan (yangilanishlar uchun), internet boʻlmasa — keshdan
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match("./index.html"))));
});
