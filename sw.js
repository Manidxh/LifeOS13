/* LifeOS service worker — network-first for HTML so edits show up */
const CACHE = "lifeos-v23";
const ASSETS = ["./manifest.webmanifest"];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).catch(() => {}));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const path = url.pathname;
  const isHtml = e.request.mode === "navigate"
    || path.endsWith(".html")
    || path.endsWith("/")
    || path.endsWith("/LifeOS13")
    || path.endsWith("/LIFEOS");
  const isSw = path.endsWith("/sw.js");
  const isAvatar = path.includes("/avatars/") || path.includes("/assets/character/");

  // Always take network for shell + SW so local edits are not stuck in cache.
  if (isHtml || isSw || isAvatar) {
    e.respondWith(
      fetch(e.request).then((resp) => {
        if (resp && resp.ok && !isSw) {
          const copy = resp.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return resp;
      }).catch(() => caches.match(e.request))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then((cached) => {
      const fetchPromise = fetch(e.request)
        .then((resp) => {
          if (resp && resp.status === 200 && resp.type === "basic") {
            const copy = resp.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copy));
          }
          return resp;
        })
        .catch(() => cached);
      return fetchPromise.catch(() => cached);
    })
  );
});
