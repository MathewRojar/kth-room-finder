/* My KTH Buddy service worker: makes the app installable and usable offline.
   App files and room data are cached on install; map tiles and floor plans are cached as you view them. */
const VERSION = "rf-v2";
const APP = ["./", "index.html", "rooms.json", "campusmap.json", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
const EXTRA = ["https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"];
const TILE_LIMIT = 400;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(APP).then(() => Promise.all(EXTRA.map(u => c.add(u).catch(() => {}))))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("rf-") && k !== VERSION && k !== "rf-tiles").map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function trimTiles(cache) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - TILE_LIMIT; i++) await cache.delete(keys[i]);
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Routing requests must always be live.
  if (url.hostname.includes("routing.openstreetmap.de")) return;

  // Map tiles and KTH floor plans: cache-first, filled as the user browses.
  if (url.hostname === "tile.openstreetmap.org" || url.pathname.includes("/places/floorplan/")) {
    e.respondWith(caches.open("rf-tiles").then(async cache => {
      const hit = await cache.match(req);
      if (hit) return hit;
      try {
        const res = await fetch(req);
        if (res.ok || res.type === "opaque") { cache.put(req, res.clone()); trimTiles(cache); }
        return res;
      } catch (err) { return hit || Response.error(); }
    }));
    return;
  }

  // App files: network first (so updates arrive), fall back to the cache offline.
  e.respondWith(fetch(req).then(res => {
    if (res.ok && (url.origin === location.origin || url.hostname === "cdnjs.cloudflare.com")) {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy));
    }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match("index.html"))));
});
