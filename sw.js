/* Service Worker ATV 1845 – Version wird von deploy.sh gesetzt. */
const VERSION = "8a805feeb5";
const SHELL = "atv-shell-" + VERSION;
const RUNTIME = "atv-runtime";
const SHELL_FILES = ["./", "index.html", "style.css", "script.js", "editor.js", "archiv.js",
  "header.jpg", "ATV-Logo.svg", "manifest.json", "icons/icon-192.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((k) => k.startsWith("atv-shell-") && k !== SHELL).map((k) => caches.delete(k))
  )).then(() => self.clients.claim()));
});

// Eigene Dateien: erst Netz (damit der tägliche Spielplan sofort da ist), offline aus dem Cache.
async function networkFirst(req) {
  const cache = await caches.open(SHELL);
  try {
    const res = await fetch(req);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch (err) {
    return (await cache.match(req, { ignoreSearch: true })) ||
      (req.mode === "navigate" ? cache.match("index.html") : Response.error());
  }
}

// Fremde Inhalte (Meldungen, Bilder, Schriften): sofort aus dem Cache, im Hintergrund auffrischen.
async function staleWhileRevalidate(req) {
  const cache = await caches.open(RUNTIME);
  const hit = await cache.match(req);
  const fresh = fetch(req).then(async (res) => {
    if (res.ok || res.type === "opaque") {
      await cache.put(req, res.clone());
      trim(cache, 250);
    }
    return res;
  }).catch(() => hit || Response.error());
  return hit || fresh;
}

async function trim(cache, max) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) e.respondWith(networkFirst(req));
  else if (/(^|\.)atv1845\.de$|fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) e.respondWith(staleWhileRevalidate(req));
});
