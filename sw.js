/* Service worker — Codex (PWA)
   Stratégie : "réseau d'abord". Le HTML est récupéré en contournant le cache
   HTTP (no-store) pour toujours servir la dernière version quand il y a du réseau,
   avec repli sur le cache hors-ligne. Bump CACHE à chaque mise à jour du contenu. */
const CACHE = 'codex-v3.5';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // le document (navigation) est demandé en contournant le cache HTTP du navigateur
  const isDoc = req.mode === 'navigate' || req.destination === 'document';
  const net = isDoc ? fetch(req.url, { cache: 'no-store' }) : fetch(req);
  e.respondWith(
    net
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
  );
});
