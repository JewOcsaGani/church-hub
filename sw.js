const CACHE = 'jsbc-hub-v25';
const ASSETS = ['./', './index.html', './manifest.json', './logo.png.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => Promise.allSettled(ASSETS.map(u => c.add(u))))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const u = e.request.url;
  if (u.includes('google.com') || u.includes('bible-api.com') || u.includes('jsdelivr.net') || u.includes('gutendex.com') || u.includes('openlibrary.org')) {
    return e.respondWith(fetch(e.request));
  }
  if (e.request.mode === 'navigate') {
    return e.respondWith(
      fetch(e.request).catch(() => caches.match('./index.html') || caches.match('./'))
    );
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
