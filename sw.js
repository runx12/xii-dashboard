// Consul service worker: keeps the app shell available and opening fast.
// The page itself is always fetched fresh when online, so updates show up right away.
// Google Sheets / Fonts / other-origin requests are never cached (numbers must stay current).
var CACHE = 'consul-shell-v1';
var SHELL = ['./', 'index.html', 'consul-config.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png'];
self.addEventListener('install', function(e) {
  e.waitUntil(caches.open(CACHE).then(function(c) { return c.addAll(SHELL).catch(function() {}); }).then(function() { return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e) {
  e.waitUntil(caches.keys().then(function(ks) { return Promise.all(ks.filter(function(k) { return k !== CACHE; }).map(function(k) { return caches.delete(k); })); }).then(function() { return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;       // let the network handle everything else
  e.respondWith(fetch(req).then(function(res) {
    var copy = res.clone(); caches.open(CACHE).then(function(c) { c.put(req, copy); }); return res;
  }).catch(function() { return caches.match(req).then(function(r) { return r || caches.match('index.html'); }); }));
});
