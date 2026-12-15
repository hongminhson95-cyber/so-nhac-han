// Giữ một bản giao diện trong máy để mở nhanh và mở được lúc mạng chập chờn.
// Dữ liệu (văn bản, lịch) luôn lấy mới từ máy chủ, không lưu ở đây.
var TEN = "so-nhac-han-v1";
self.addEventListener("install", function (e) { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ds) {
    return Promise.all(ds.filter(function (k) { return k !== TEN; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(function (tl) {
    var ban = tl.clone();
    caches.open(TEN).then(function (c) { c.put(r, ban); });
    return tl;
  }, function () { return caches.match(r).then(function (m) { return m || caches.match("./"); }); }));
});
