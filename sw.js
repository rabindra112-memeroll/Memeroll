// MemeRoll service worker: makes the site installable as an app.
// Pages are always loaded from the network first, so updates show up quickly.
const CACHE = "memeroll-v1";

self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== CACHE) return caches.delete(key);
        return null;
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // never cache Supabase

  // Pages: network first, cache only as an offline fallback
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).catch(function () { return caches.match(req); })
    );
    return;
  }

  // Files: use the cache, refresh it in the background
  event.respondWith(
    caches.match(req).then(function (hit) {
      const fresh = fetch(req).then(function (res) {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || fresh;
    })
  );
});
