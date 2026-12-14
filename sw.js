const CACHE = 'jsbc-hub-v15';
const ASSETS = ['./', './index.html', './manifest.json', './logo.png.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = e.request.url;
  if (u.includes('docs.google.com') || u.includes('bible-api.com') || u.includes('gutendex.com') || u.includes('jsdelivr.net') || u.includes('openlibrary.org')) return;
  e.respondWith(
    fetch(e.request).then(r => {
      const cl = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, cl));
      return r;
    }).catch(() => caches.match(e.request))
  );
});
