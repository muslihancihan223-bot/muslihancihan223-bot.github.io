// HemenOyna service worker: sayfalar once internetten, yoksa onbellekten; internet hic yoksa offline.html
const V = "ho-v1";
const SHELL = ["/", "/offline.html", "/assets/site.css", "/assets/langs.js", "/assets/icon-192.png", "/manifest.webmanifest"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;   // oyunlar, reklam, sayac: dokunma
  if (r.mode === "navigate") {
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); return res; })
      .catch(() => caches.match(r).then(m => m || caches.match("/offline.html"))));
    return;
  }
  if (u.pathname.startsWith("/assets/")) {
    e.respondWith(caches.match(r).then(m => {
      const net = fetch(r).then(res => { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); return res; });
      return m || net;
    }));
  }
});
