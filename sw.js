
var CACHE = "agrez-radio-5aa-v3";
var CORE = ["./manifest.webmanifest", "./assets/icon-192.png",
            "./assets/icon-512.png", "./assets/icon-maskable-512.png"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(CORE);
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE && k !== 'agrez-radio-offline-v1'; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (_) { return; }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf("https://radio.agrezdraca.dpdns.org/api/") === 0 ||
      url.pathname.indexOf("/panel") === 0) return;
  var accept = req.headers.get("accept") || "";
  if (req.mode === "navigate" || accept.indexOf("text/html") !== -1) {
    e.respondWith(fetch(req).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); });
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) {
        return hit || caches.match("./");
      });
    }));
    return;
  }
  e.respondWith(caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () { return hit; });
    return hit || net;
  }));
});


var OFFLINE_CACHE = 'agrez-radio-offline-v1';
self.addEventListener('fetch', function (e) {
  var url;
  try { url = new URL(e.request.url); } catch (_) { return; }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf('./offline/audio/') === 0) {
    e.respondWith(caches.open(OFFLINE_CACHE).then(function (cache) {
      return cache.match(url.pathname).then(function (hit) {
        if (!hit) return fetch(e.request);
        var range = e.request.headers.get('range');
        if (!range) return hit;
        return hit.arrayBuffer().then(function (buf) {
          var m = /bytes=(\d+)-(\d*)/.exec(range);
          var start = m ? Number(m[1]) : 0;
          var end = m && m[2] ? Number(m[2]) + 1 : buf.byteLength;
          return new Response(buf.slice(start, end), { status: 206, headers: {
            'Content-Type': 'audio/mpeg',
            'Content-Range': 'bytes ' + start + '-' + (end - 1) + './index.html' + buf.byteLength,
            'Accept-Ranges': 'bytes' } });
        });
      });
    }));
    return;
  }
  if (url.pathname === './offline/offline-manifest.json') {
    e.respondWith(fetch(e.request).then(function (res) {
      var copy = res.clone();
      caches.open(OFFLINE_CACHE).then(function (c) { c.put(url.pathname, copy); });
      return res;
    }).catch(function () { return caches.match(url.pathname); }));
  }
});