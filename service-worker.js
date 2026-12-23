// ============================================================
//  ARDUINOLAB PWA SERVICE WORKER (OFFLINE / BLACKOUT READY)
// ============================================================
const CACHE_NAME = "arduinolab-offline-v85";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.json",
  "./lab-doctor.js",
  "./slide-visuals.js",
  "./component-lab.js",
  "./lessons.js",
  "./lessons-part2.js",
  "./lessons-part3.js",
  "./textbook-content.js",
  "./pro-challenges.js",
  "./scheme-drills.js",
  "./schematic-engine.js",
  "./v8-features.js",
  "./slides-config.js",
  "./app.js",
  "./extension/icons/icon48.png",
  "./extension/icons/icon128.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Stale-while-revalidate: instant offline load + background refresh when online
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((resp) => {
          if (resp && resp.status === 200) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return resp;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
